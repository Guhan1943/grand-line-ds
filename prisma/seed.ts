import { Prisma } from "../src/generated/prisma/client";
import { getPrisma } from "../src/lib/prisma";
import manifest from "../content/dsa/manifest.json";
import { starterQuizzes } from "../src/features/quizzes/content";

let prisma: ReturnType<typeof getPrisma> | undefined;

async function main() {
  prisma = getPrisma();
  const now = new Date();

  const phaseValues = manifest.domains.map((phase, order) =>
    Prisma.sql`(${phase.id}, ${phase.title}, ${phase.description}, ${order})`,
  );
  const topicOrderByDomain = new Map<string, number>();
  const topicValues = manifest.topics.map((topic) => {
    const order = topicOrderByDomain.get(topic.domainId) ?? 0;
    topicOrderByDomain.set(topic.domainId, order + 1);
    return Prisma.sql`(${topic.id}, ${topic.domainId}, ${topic.id}, ${topic.title}, ${topic.contentPath}, ${order})`;
  });
  const chapterValues = manifest.chapters.map((chapter) => Prisma.sql`(${chapter.number}, ${chapter.title})`);
  const lessonValues = manifest.lessons.map((lesson) =>
    Prisma.sql`(${lesson.id}, ${lesson.chapterNumber}, ${lesson.title}, ${lesson.order}, ${lesson.contentPath}, ${now}, ${now})`,
  );
  const lessonTopicValues = manifest.lessons.flatMap((lesson) =>
    lesson.topicIds.map((topicId) => Prisma.sql`(${lesson.id}, ${topicId})`),
  );

  await prisma.$transaction(async (tx) => {
    await tx.$executeRaw(Prisma.sql`
      INSERT INTO "Phase" ("id", "title", "description", "order")
      VALUES ${Prisma.join(phaseValues)}
      ON CONFLICT ("id") DO UPDATE SET
        "title" = EXCLUDED."title",
        "description" = EXCLUDED."description",
        "order" = EXCLUDED."order"
    `);

    await tx.$executeRaw(Prisma.sql`
      INSERT INTO "Topic" ("id", "phaseId", "slug", "title", "contentPath", "order")
      VALUES ${Prisma.join(topicValues)}
      ON CONFLICT ("id") DO UPDATE SET
        "phaseId" = EXCLUDED."phaseId",
        "slug" = EXCLUDED."slug",
        "title" = EXCLUDED."title",
        "contentPath" = EXCLUDED."contentPath",
        "order" = EXCLUDED."order"
    `);

    await tx.$executeRaw(Prisma.sql`
      INSERT INTO "CurriculumChapter" ("number", "title")
      VALUES ${Prisma.join(chapterValues)}
      ON CONFLICT ("number") DO UPDATE SET "title" = EXCLUDED."title"
    `);

    await tx.$executeRaw(Prisma.sql`
      INSERT INTO "Lesson" ("id", "chapterNumber", "title", "order", "contentPath", "createdAt", "updatedAt")
      VALUES ${Prisma.join(lessonValues)}
      ON CONFLICT ("id") DO UPDATE SET
        "chapterNumber" = EXCLUDED."chapterNumber",
        "title" = EXCLUDED."title",
        "order" = EXCLUDED."order",
        "contentPath" = EXCLUDED."contentPath",
        "updatedAt" = EXCLUDED."updatedAt"
    `);

    await tx.$executeRaw(Prisma.sql`
      INSERT INTO "LessonTopic" ("lessonId", "topicId")
      VALUES ${Prisma.join(lessonTopicValues)}
      ON CONFLICT ("lessonId", "topicId") DO NOTHING
    `);
  }, { maxWait: 10_000, timeout: 60_000 });

  for (const quiz of starterQuizzes) {
    await prisma.$transaction(async (tx) => {
      await tx.quiz.upsert({
        where: { id: quiz.id },
        create: { id: quiz.id, topicId: quiz.topicId, title: quiz.title, description: quiz.description },
        update: { topicId: quiz.topicId, title: quiz.title, description: quiz.description },
      });
      for (const [index, question] of quiz.questions.entries()) {
        await tx.quizQuestion.upsert({
          where: { id: question.id },
          create: { id: question.id, quizId: quiz.id, prompt: question.prompt, options: question.options, correctAnswer: question.correctAnswer, explanation: question.explanation, order: index },
          update: { quizId: quiz.id, prompt: question.prompt, options: question.options, correctAnswer: question.correctAnswer, explanation: question.explanation, order: index },
        });
      }
    });
  }

  console.info(`Seeded ${manifest.domains.length} phases, ${manifest.topics.length} topics, ${manifest.chapters.length} chapters, ${manifest.lessons.length} lessons and ${starterQuizzes.length} knowledge checks.`);
}

main()
  .catch((error: unknown) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => prisma?.$disconnect());
