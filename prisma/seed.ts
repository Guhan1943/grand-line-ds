import { Prisma } from "../src/generated/prisma/client";
import { prisma } from "../src/lib/prisma";
import manifest from "../content/dsa/manifest.json";

async function main() {
  await prisma.$transaction(async (tx: Prisma.TransactionClient) => {
    for (const [order, phase] of manifest.domains.entries()) {
      await tx.phase.upsert({
        where: { id: phase.id },
        create: { ...phase, order },
        update: { ...phase, order },
      });
    }

    const nextTopicOrder = new Map<string, number>();
    for (const topic of manifest.topics) {
      const order = nextTopicOrder.get(topic.domainId) ?? 0;
      nextTopicOrder.set(topic.domainId, order + 1);
      await tx.topic.upsert({
        where: { id: topic.id },
        create: {
          id: topic.id,
          phaseId: topic.domainId,
          slug: topic.id,
          title: topic.title,
          contentPath: topic.contentPath,
          order,
        },
        update: {
          phaseId: topic.domainId,
          slug: topic.id,
          title: topic.title,
          contentPath: topic.contentPath,
          order,
        },
      });
    }

    for (const chapter of manifest.chapters) {
      await tx.curriculumChapter.upsert({
        where: { number: chapter.number },
        create: { number: chapter.number, title: chapter.title },
        update: { title: chapter.title },
      });
    }

    for (const lesson of manifest.lessons) {
      await tx.lesson.upsert({
        where: { id: lesson.id },
        create: {
          id: lesson.id,
          chapterNumber: lesson.chapterNumber,
          title: lesson.title,
          order: lesson.order,
          contentPath: lesson.contentPath,
        },
        update: {
          chapterNumber: lesson.chapterNumber,
          title: lesson.title,
          order: lesson.order,
          contentPath: lesson.contentPath,
        },
      });

      for (const topicId of lesson.topicIds) {
        await tx.lessonTopic.upsert({
          where: { lessonId_topicId: { lessonId: lesson.id, topicId } },
          create: { lessonId: lesson.id, topicId },
          update: {},
        });
      }
    }
  }, {
    maxWait: 10_000,
    timeout: 120_000,
  });

  console.info(`Seeded ${manifest.chapters.length} chapters and ${manifest.lessons.length} lessons.`);
}

main()
  .catch((error: unknown) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => prisma.$disconnect());
