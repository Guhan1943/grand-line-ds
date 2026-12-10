import type { MDXComponents } from "mdx/types";
import { Fragment } from "react";

const javaTokenPattern = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b(?:abstract|boolean|break|byte|case|catch|char|class|continue|default|do|double|else|extends|final|finally|float|for|if|implements|import|instanceof|int|interface|long|new|null|package|private|protected|public|return|short|static|super|switch|this|throw|throws|try|void|while|true|false)\b|\b\d+(?:\.\d+)?[fFdDlL]?\b)/g;

function JavaCode({ code }: { code: string }) {
  const pieces = code.split(javaTokenPattern);
  return (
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
  );
}

function LegacyHtml({
  html,
  traceHtml,
  javaCode,
  problemHtml,
  problemJavaCode,
}: {
  html: string;
  traceHtml: string | null;
  javaCode: string | null;
  problemHtml?: string;
  problemJavaCode?: string;
}) {
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: html }} />
      {javaCode ? (
        <details data-lesson-java-example>
          <summary>Java example</summary>
          <JavaCode code={javaCode} />
        </details>
      ) : null}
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
