import generatedSources from "../../../content/dsa/java-sources.generated.json";
import { javaExamples, type JavaExampleId } from "./examples";
import { lessonDemos } from "./lesson-demos";

export type LessonJavaExample = { lessonId: string; title: string; source: string };

const javaSources: Partial<Record<string, { lesson: string | null; practice: string | null }>> = generatedSources;
const shared: Partial<Record<string, JavaExampleId>> = { "1.6": "search", "2.2": "recursion", "3.4": "array", "10.6": "sorting" };

export function getLessonJavaExample(lessonId: string): LessonJavaExample | undefined {
  if (Object.hasOwn(shared, lessonId)) return { lessonId, ...javaExamples[shared[lessonId]!] };
  if (!Object.hasOwn(lessonDemos, lessonId)) return undefined;
  const demo = lessonDemos[lessonId];
  const selectedSource = demo.reference === "practice" ? javaSources[lessonId]?.practice : javaSources[lessonId]?.lesson;
  if (demo.reference && !selectedSource) throw new Error(`Missing Java source for lesson ${lessonId}`);
  if (demo.reference === "program" && selectedSource) return { lessonId, title: demo.title, source: selectedSource };

  const imports = new Set(["import java.util.*;", "import java.math.*;"]);
  const original = (demo.reference ? selectedSource ?? "" : "").replace(/^[ \t]*import[ \t]+[^;\n]+;[ \t]*$/gm, (line) => {
    imports.add(line.trim());
    return "";
  }).trim();
  const body = demo.reference === "statements" ? `${original}\n${demo.body}` : demo.body;
  const members = demo.reference === "members" || demo.reference === "practice" ? original : demo.members;
  const indent = (text: string, columns: number) => text.split("\n").map((line) => line ? " ".repeat(columns) + line : "").join("\n");
  const parts = [
    [...imports].join("\n"),
    `class LessonLab {\n    public static void main(String[] args) {\n${indent(body, 8)}\n    }${members ? `\n\n${indent(members, 4)}` : ""}\n}`,
    demo.reference === "types" ? original : "",
  ];

  return { lessonId, title: demo.title, source: parts.filter(Boolean).join("\n\n") };
}
