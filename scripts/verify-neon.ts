import { PrismaNeon } from "@prisma/adapter-neon";
import { neonConfig } from "@neondatabase/serverless";
import { PrismaClient } from "../src/generated/prisma/client";
import manifest from "../content/dsa/manifest.json";
import ws from "ws";

neonConfig.webSocketConstructor = ws;

const connectionString = process.env.DATABASE_URL;
if (!connectionString) throw new Error("DATABASE_URL is required for pooled Neon verification.");
const directConnectionString = process.env.DIRECT_URL;
if (!directConnectionString) throw new Error("DIRECT_URL is required for migration verification.");

const prisma = new PrismaClient({ adapter: new PrismaNeon({ connectionString }) });
const migrationPrisma = new PrismaClient({ adapter: new PrismaNeon({ connectionString: directConnectionString }) });

async function main() {
  const [connection, phases, topics, chapters, lessons, lessonTopics] = await Promise.all([
    prisma.$queryRaw<Array<{ db_name: string; db_role: string }>>`SELECT current_database()::text AS db_name, current_user::text AS db_role`,
    prisma.phase.count(),
    prisma.topic.count(),
    prisma.curriculumChapter.count(),
    prisma.lesson.count(),
    prisma.lessonTopic.count(),
  ]);
  const migrations = await migrationPrisma.$queryRaw<Array<{ total: number }>>`SELECT count(*)::int AS total FROM public."_prisma_migrations" WHERE finished_at IS NOT NULL AND rolled_back_at IS NULL`;

  const expectedLessonTopics = manifest.lessons.reduce((total, lesson) => total + lesson.topicIds.length, 0);
  const counts = {
    phases: { actual: phases, expected: manifest.domains.length },
    topics: { actual: topics, expected: manifest.topics.length },
    chapters: { actual: chapters, expected: manifest.chapters.length },
    lessons: { actual: lessons, expected: manifest.lessons.length },
    lessonTopics: { actual: lessonTopics, expected: expectedLessonTopics },
  };

  if (connection[0]?.db_name !== "neondb" || connection[0]?.db_role !== "grand_line_app_rw") {
    throw new Error("Pooled connection did not resolve to the expected production database and application role.");
  }
  if ((migrations[0]?.total ?? 0) < 1) {
    throw new Error("No successfully applied Prisma migration was found.");
  }

  const mismatches = Object.entries(counts).filter(([, value]) => value.actual !== value.expected);
  if (mismatches.length) {
    const summary = mismatches.map(([name, value]) => `${name} ${value.actual}/${value.expected}`).join(", ");
    throw new Error(`Seeded curriculum record counts do not match the manifest: ${summary}.`);
  }

  console.info("Pooled Neon connection verified for the configured database and application role.");
  console.info(`Migration records: ${migrations[0].total}.`);
  for (const [name, value] of Object.entries(counts)) console.info(`${name}: ${value.actual}.`);
  console.info("All seeded curriculum records match the checked-in manifest.");
}

main()
  .catch((error: unknown) => {
    console.error(error instanceof Error ? error.message : "Neon verification failed.");
    process.exitCode = 1;
  })
  .finally(async () => Promise.all([prisma.$disconnect(), migrationPrisma.$disconnect()]));
