-- AlterTable
ALTER TABLE "UserProgress" ADD COLUMN     "lastViewedLessonId" TEXT;

-- CreateIndex
CREATE INDEX "UserProgress_lastViewedLessonId_idx" ON "UserProgress"("lastViewedLessonId");

-- AddForeignKey
ALTER TABLE "UserProgress" ADD CONSTRAINT "UserProgress_lastViewedLessonId_fkey" FOREIGN KEY ("lastViewedLessonId") REFERENCES "Lesson"("id") ON DELETE SET NULL ON UPDATE CASCADE;
