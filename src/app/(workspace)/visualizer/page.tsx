import { JavaLab } from "@/features/java-lab/java-lab";
import { javaExamples, type JavaExampleId } from "@/features/java-lab/examples";
import { getLessonJavaExample } from "@/features/java-lab/lesson-example";

export const metadata = { title: "Java Lab · Grand Line DSA" };

export default async function VisualizerPage({ searchParams }: { searchParams: Promise<{ example?: string | string[]; lesson?: string | string[] }> }) {
  const { example: requested, lesson } = await searchParams;
  const example = typeof requested === "string" && Object.hasOwn(javaExamples, requested) ? requested as JavaExampleId : "search";
  const lessonExample = typeof lesson === "string" ? getLessonJavaExample(lesson) : undefined;
  return (
    <div className="page-stack java-lab-page">
      <header className="page-heading">
        <h1>Java lab</h1>
        <p>Run a Java program and step through the executed lines, variables, arrays, and call stack.</p>
      </header>
      <JavaLab example={example} lessonExample={lessonExample} key={lessonExample?.lessonId ?? example} />
    </div>
  );
}
