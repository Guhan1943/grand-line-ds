import com.sun.jdi.*;
import com.sun.jdi.connect.Connector;
import com.sun.jdi.event.*;
import com.sun.jdi.request.*;
import com.sun.source.tree.ClassTree;
import com.sun.source.tree.CompilationUnitTree;
import com.sun.source.tree.MethodTree;
import com.sun.source.util.JavacTask;

import javax.lang.model.element.Modifier;
import javax.tools.*;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.net.URI;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.*;

public class JavaLessonRunner {
    private static final JavaCompiler COMPILER = ToolProvider.getSystemJavaCompiler();
    private static final int STEP_LIMIT = 160;
    private static final int OUTPUT_LIMIT = 6_000;

    public static void main(String[] args) throws Exception {
        String source = new String(System.in.readAllBytes(), StandardCharsets.UTF_8);
        Path classes = Files.createTempDirectory("lesson-java-");
        DiagnosticCollector<JavaFileObject> parseDiagnostics = new DiagnosticCollector<>();
        CompilationUnitTree tree;
        try (var fileManager = COMPILER.getStandardFileManager(null, Locale.ROOT, StandardCharsets.UTF_8)) {
            var parser = (JavacTask) COMPILER.getTask(null, fileManager, parseDiagnostics,
                List.of("-proc:none"), null, List.of(new Source("Input", source)));
            tree = parser.parse().iterator().next();
        }
        if (!diagnostics(parseDiagnostics).isEmpty()) {
            report("compile-error", diagnostics(parseDiagnostics), List.of(), "", "");
            return;
        }

        var topLevel = tree.getTypeDecls().stream().filter(ClassTree.class::isInstance)
            .map(ClassTree.class::cast).toList();
        var entry = topLevel.stream().filter(JavaLessonRunner::hasMain).findFirst();
        String fileName = topLevel.stream()
            .filter(type -> type.getModifiers().getFlags().contains(Modifier.PUBLIC))
            .findFirst().or(() -> entry).map(type -> type.getSimpleName().toString()).orElse("Input");
        String packagePrefix = tree.getPackageName() == null ? "" : tree.getPackageName() + ".";
        Path sourceFile = classes.resolve(fileName + ".java");
        Files.writeString(sourceFile, source, StandardCharsets.UTF_8);
        DiagnosticCollector<JavaFileObject> compileDiagnostics = new DiagnosticCollector<>();
        try (var fileManager = COMPILER.getStandardFileManager(null, Locale.ROOT, StandardCharsets.UTF_8)) {
            var options = List.of("-proc:none", "-g", "-classpath", classes.toString(), "-d", classes.toString());
            boolean compiled = COMPILER.getTask(null, fileManager, compileDiagnostics, options,
                null, fileManager.getJavaFileObjects(sourceFile)).call();
            if (!compiled) {
                report("compile-error", diagnostics(compileDiagnostics), List.of(), "", "");
                return;
            }
        }
        if (entry.isEmpty()) {
            report("compile-error", List.of(Map.of("line", 0, "message",
                "Add a public static void main(String[] args) method to run this program.")), List.of(), "", "");
            return;
        }

        List<String> userTypes = topLevel.stream().map(type -> packagePrefix + type.getSimpleName()).toList();
        trace(packagePrefix + entry.get().getSimpleName(), classes, userTypes);
    }

    private static boolean hasMain(ClassTree type) {
        return type.getMembers().stream().filter(MethodTree.class::isInstance).map(MethodTree.class::cast)
            .anyMatch(method -> method.getName().contentEquals("main") && method.getParameters().size() == 1
                && method.getModifiers().getFlags().containsAll(Set.of(Modifier.PUBLIC, Modifier.STATIC)));
    }

    private static void trace(String mainClass, Path classes, List<String> userTypes) throws Exception {
        var connector = Bootstrap.virtualMachineManager().defaultConnector();
        Map<String, Connector.Argument> args = connector.defaultArguments();
        args.get("main").setValue(mainClass);
        args.get("options").setValue("-cp " + classes + " -Xmx64m -Xss512k -XX:ActiveProcessorCount=1");
        VirtualMachine vm = connector.launch(args);
        Process process = vm.process();
        process.getOutputStream().close();
        var output = new BoundedOutput(process.getInputStream());
        var errors = new BoundedOutput(process.getErrorStream());
        var stdoutThread = Thread.ofVirtual().start(output);
        var stderrThread = Thread.ofVirtual().start(errors);
        List<Map<String, Object>> frames = new ArrayList<>();
        String status = "complete";
        var requests = vm.eventRequestManager();
        for (String type : userTypes) {
            prepare(requests, type);
            prepare(requests, type + "$*");
        }

        long deadline = System.nanoTime() + 5_000_000_000L;
        try {
            while (true) {
                if (frames.size() >= STEP_LIMIT || System.nanoTime() >= deadline) {
                    status = "limit";
                    vm.exit(1);
                    break;
                }
                EventSet events = vm.eventQueue().remove(100);
                if (events == null) continue;
                for (Event event : events) {
                    if (event instanceof ClassPrepareEvent prepared) {
                        breakpoints(requests, prepared.referenceType());
                    } else if (event instanceof BreakpointEvent hit && frames.size() < STEP_LIMIT) {
                        frames.add(snapshot(hit, userTypes));
                    }
                }
                events.resume();
            }
        } catch (VMDisconnectedException ignored) {
            // The target JVM closes the debugger connection when it exits.
        }
        int exit = process.waitFor();
        stdoutThread.join();
        stderrThread.join();
        if (exit != 0 && !status.equals("limit")) status = "runtime-error";
        report(status, List.of(), frames, output.text(), errors.text());
    }

    private static void prepare(EventRequestManager requests, String pattern) {
        var request = requests.createClassPrepareRequest();
        request.addClassFilter(pattern);
        request.setSuspendPolicy(EventRequest.SUSPEND_ALL);
        request.enable();
    }

    private static void breakpoints(EventRequestManager requests, ReferenceType type) {
        try {
            var visited = new HashSet<Location>();
            for (Location location : type.allLineLocations()) {
                if (location.lineNumber() < 1 || !visited.add(location)) continue;
                var request = requests.createBreakpointRequest(location);
                request.setSuspendPolicy(EventRequest.SUSPEND_ALL);
                request.enable();
            }
        } catch (AbsentInformationException ignored) {
            // Classes without source metadata do not yield line events.
        }
    }

    private static Map<String, Object> snapshot(BreakpointEvent hit, List<String> userTypes)
        throws IncompatibleThreadStateException {
        StackFrame current = hit.thread().frame(0);
        List<String> stack = hit.thread().frames(0, Math.min(16, hit.thread().frameCount())).stream()
            .map(frame -> frame.location().method())
            .filter(method -> userTypes.stream().anyMatch(type ->
                method.declaringType().name().equals(type) || method.declaringType().name().startsWith(type + "$")))
            .map(Method::name).toList();

        List<Map<String, Object>> locals = new ArrayList<>();
        try {
            var visible = current.visibleVariables().stream().limit(12).toList();
            var values = current.getValues(visible);
            for (LocalVariable variable : visible) {
                Value value = values.get(variable);
                var local = new LinkedHashMap<String, Object>();
                local.put("name", variable.name());
                local.put("type", variable.typeName());
                local.put("value", display(value));
                if (value instanceof ArrayReference array) {
                    local.put("length", array.length());
                    local.put("elements", array.getValues(0, Math.min(array.length(), 32)).stream()
                        .map(JavaLessonRunner::display).toList());
                }
                locals.add(local);
            }
        } catch (AbsentInformationException ignored) {
            // Some generated methods have line info but no local variable table.
        }
        return Map.of("line", hit.location().lineNumber(), "method", hit.location().method().name(),
            "stack", stack, "locals", locals, "thread", hit.thread().uniqueID());
    }

    private static String display(Value value) {
        if (value instanceof StringReference text) {
            String raw = text.value();
            return "\"" + (raw.length() > 80 ? raw.substring(0, 80) + "…" : raw) + "\"";
        }
        if (value instanceof ArrayReference array) return array.referenceType().name() + " · " + array.length() + " items";
        if (value instanceof ObjectReference object) return object.referenceType().name() + " #" + object.uniqueID();
        return value == null ? "null" : value.toString();
    }

    private static List<Map<String, Object>> diagnostics(DiagnosticCollector<JavaFileObject> data) {
        return data.getDiagnostics().stream().filter(item -> item.getKind() == Diagnostic.Kind.ERROR)
            .limit(12).map(item -> Map.<String, Object>of(
                "line", Math.max(0, item.getLineNumber()), "message", item.getMessage(Locale.ROOT))).toList();
    }

    private static void report(String status, List<?> diagnostics, List<?> frames, String output, String errors) {
        System.out.println(json(Map.of("status", status, "diagnostics", diagnostics, "steps", frames,
            "stdout", output, "stderr", errors)));
    }

    private static String json(Object value) {
        if (value instanceof Map<?, ?> map) {
            var entries = new StringJoiner(",", "{", "}");
            map.forEach((key, item) -> entries.add(json(key) + ":" + json(item)));
            return entries.toString();
        }
        if (value instanceof List<?> list) {
            var entries = new StringJoiner(",", "[", "]");
            list.forEach(item -> entries.add(json(item)));
            return entries.toString();
        }
        if (value instanceof Number number) return number.toString();
        String text = (String) value;
        var escaped = new StringBuilder("\"");
        for (int index = 0; index < text.length(); index++) {
            char character = text.charAt(index);
            if (character == '"' || character == '\\') escaped.append('\\').append(character);
            else if (character < 32 || Character.isSurrogate(character)) escaped.append(String.format("\\u%04x", (int) character));
            else escaped.append(character);
        }
        return escaped.append('"').toString();
    }

    private static class Source extends SimpleJavaFileObject {
        private final String source;

        Source(String type, String source) {
            super(URI.create("string:///" + type + ".java"), Kind.SOURCE);
            this.source = source;
        }

        @Override
        public CharSequence getCharContent(boolean ignoreEncodingErrors) {
            return source;
        }
    }

    private static class BoundedOutput implements Runnable {
        private final InputStream stream;
        private final ByteArrayOutputStream bytes = new ByteArrayOutputStream();
        private boolean truncated;

        BoundedOutput(InputStream stream) {
            this.stream = stream;
        }

        @Override
        public void run() {
            try (var input = stream) {
                byte[] buffer = new byte[1024];
                for (int count; (count = input.read(buffer)) != -1;) {
                    int kept = Math.min(OUTPUT_LIMIT - bytes.size(), count);
                    bytes.write(buffer, 0, kept);
                    truncated |= kept != count;
                }
            } catch (IOException ignored) {
                // Preserve output already captured when the target terminates.
            }
        }

        String text() {
            return bytes.toString(StandardCharsets.UTF_8) + (truncated ? "\n[Output truncated]\n" : "");
        }
    }
}
