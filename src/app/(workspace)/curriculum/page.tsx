import { CodeXml } from "lucide-react";
import Link from "next/link";
import { CurriculumBrowser } from "@/features/curriculum/curriculum-browser";
import { getLearningAnalytics } from "@/features/analytics/service";
import { getTopicProgressStatuses } from "@/features/progress/service";
import { getCurrentUserId } from "@/lib/current-user";
import { curriculumManifest, getLessonHref, describeRelatedLesson, getLessonsForTopic, getRelatedLessonsForTopic } from "@/lib/curriculum";
import { readOptionalLearningData } from "@/lib/prisma";

export const metadata = { title: "Curriculum · Grand Line DSA" };

type CurriculumLesson = ReturnType<typeof getLessonsForTopic>[number];

export default async function CurriculumPage() {
  const userId = await getCurrentUserId();
  const [progress, analytics] = userId ? await Promise.all([
    readOptionalLearningData(() => getTopicProgressStatuses(userId)),
    readOptionalLearningData(() => getLearningAnalytics(userId)),
  ]) : [null, null];
  const completedByTopic = new Map(analytics?.topics.map(({ id, completed }) => [id, completed]));
  const phases = curriculumManifest.domains.map(({ id, title, description }) => ({
    id,
    title,
    description,
    topics: curriculumManifest.topics.filter((topic) => topic.domainId === id).map((topic) => {
      const coreLessons = getLessonsForTopic(topic.id);
      const relatedLessons = getRelatedLessonsForTopic(topic.id);
      const lessonLink = ({ id, title }: CurriculumLesson) => ({ id, title, href: getLessonHref(id, topic.id) });

      return {
        id: topic.id,
        title: topic.title,
        status: progress?.[topic.id],
        coreLessonCount: coreLessons.length,
        completed: completedByTopic.get(topic.id),
        lessons: [
          ...coreLessons.map(lessonLink),
          ...relatedLessons.map((lesson) => ({ ...lessonLink(lesson), related: true, relatedLabel: describeRelatedLesson(lesson.id, topic.id).label })),
        ],
      };
    }),
  }));

  return (
    <div className="page-stack curriculum-page">
      <div className="curriculum-intro">
        <div className="curriculum-title">
          <header className="page-heading">
            <h1>Curriculum</h1>
            <p>Follow a structured path through DSA, with Java explanations and worked examples in every chapter. Each topic lists its core lessons first; related reading after them is optional.</p>
          </header>
          <Link className="button-secondary" href="/visualizer"><CodeXml aria-hidden="true" size={17} />Open Java lab</Link>
        </div>
        <div className="curriculum-overview">
          <span>{curriculumManifest.domains.length} phases</span>
          <span>{curriculumManifest.topics.length} topics</span>
          <span>{curriculumManifest.lessons.length} lessons</span>
        </div>
      </div>
      <CurriculumBrowser phases={phases} />
    </div>
  );
}
