import type { MDXComponents } from "mdx/types";

function LegacyHtml({
  html,
  traceHtml,
  javaCode,
}: {
  html: string;
  traceHtml: string | null;
  javaCode: string | null;
}) {
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: html }} />
      {javaCode ? (
        <details data-lesson-java-example>
          <summary>Java example</summary>
          <pre><code>{javaCode}</code></pre>
        </details>
      ) : null}
      {traceHtml ? (
        <details data-lesson-trace>
          <summary>Worked trace</summary>
          <div dangerouslySetInnerHTML={{ __html: traceHtml }} />
        </details>
      ) : null}
    </>
  );
}

export function useMDXComponents(): MDXComponents {
  return {
    LegacyHtml,
  };
}
