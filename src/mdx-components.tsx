import type { MDXComponents } from "mdx/types";
import { Fragment } from "react";
import { Lightbulb } from "lucide-react";
import { CopyLessonCode } from "@/features/curriculum/copy-lesson-code";

const javaTokenPattern = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b(?:abstract|boolean|break|byte|case|catch|char|class|continue|default|do|double|else|extends|final|finally|float|for|if|implements|import|instanceof|int|interface|long|new|null|package|private|protected|public|return|short|static|super|switch|this|throw|throws|try|void|while|true|false)\b|\b\d+(?:\.\d+)?[fFdDlL]?\b)/g;

function JavaCode({ code }: { code: string }) {
  const pieces = code.split(javaTokenPattern);
  return (
    <figure className="java-code-frame">
      <figcaption className="java-code-caption">Java <CopyLessonCode code={code} /></figcaption>
      <pre className="java-code"><code>
        {pieces.map((piece, index) => {
          let tokenClass: string | undefined;
          if (/^(\/\/|\/\*)/.test(piece)) tokenClass = "java-comment";
          else if (/^["']/.test(piece)) tokenClass = "java-string";
          else if (/^\d/.test(piece)) tokenClass = "java-number";
          else if (/^(abstract|boolean|break|byte|case|catch|char|class|continue|default|do|double|else|extends|final|finally|float|for|if|implements|import|instanceof|int|interface|long|new|null|package|private|protected|public|return|short|static|super|switch|this|throw|throws|try|void|while|true|false)$/.test(piece)) tokenClass = "java-keyword";
          return tokenClass ? <span className={tokenClass} key={index}>{piece}</span> : <Fragment key={index}>{piece}</Fragment>;
        })}
      </code></pre>
    </figure>
  );
}

function LegacyHtml({
  html,
  traceHtml,
  javaCode,
  problemHtml,
  problemJavaCode,
  takeaway,
}: {
  html: string;
  traceHtml: string | null;
  javaCode: string | null;
  problemHtml?: string;
  problemJavaCode?: string;
  takeaway?: string;
}) {
  const exampleMarker = "<!-- lesson-java-example -->";
  const examplePosition = javaCode ? html.indexOf(exampleMarker) : -1;
  const inlineExample = examplePosition >= 0;
  const firstPart = inlineExample ? html.slice(0, examplePosition) : html;
  const rest = inlineExample ? html.slice(examplePosition + exampleMarker.length) : null;

  return (
    <>
      {takeaway && (
        <aside aria-label="Key takeaway" className="lesson-takeaway">
          <Lightbulb aria-hidden="true" size={17} />
          <div><strong>Key takeaway</strong><p>{takeaway}</p></div>
        </aside>
      )}
      <div dangerouslySetInnerHTML={{ __html: firstPart }} />
      {javaCode && (inlineExample ? (
        <div data-lesson-java-example><JavaCode code={javaCode} /></div>
      ) : (
        <details data-lesson-java-example>
          <summary>Java example</summary>
          <JavaCode code={javaCode} />
        </details>
      ))}
      {rest && <div dangerouslySetInnerHTML={{ __html: rest }} />}
      {traceHtml ? (
        <section aria-label="Worked trace" data-lesson-trace>
          <h2>Worked trace</h2>
          <div dangerouslySetInnerHTML={{ __html: traceHtml }} />
        </section>
      ) : null}
      {problemHtml && <div id="practice-problems" tabIndex={-1} dangerouslySetInnerHTML={{ __html: problemHtml }} />}
      {problemJavaCode && (
        <details>
          <summary>Practice Java examples</summary>
          <JavaCode code={problemJavaCode} />
        </details>
      )}
    </>
  );
}

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    LegacyHtml,
    ...components,
  };
}
