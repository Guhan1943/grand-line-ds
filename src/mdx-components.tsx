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
        <section aria-label="Java example" data-lesson-java-example>
          <h2>Java example</h2>
          <pre><code>{javaCode}</code></pre>
        </section>
      ) : null}
      {traceHtml ? (
        <section aria-label="Worked trace" data-lesson-trace>
          <h2>Worked trace</h2>
          <div dangerouslySetInnerHTML={{ __html: traceHtml }} />
        </section>
      ) : null}
    </>
  );
}

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    LegacyHtml,
    ...components,
  };
}
