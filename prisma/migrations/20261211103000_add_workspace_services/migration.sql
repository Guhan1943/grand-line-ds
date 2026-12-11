BEGIN;

-- CreateEnum
CREATE TYPE "WorkspaceTheme" AS ENUM ('SYSTEM', 'LIGHT', 'DARK');

-- CreateEnum
CREATE TYPE "NotificationKind" AS ENUM ('LESSON_COMPLETE', 'QUIZ_RESULT', 'CHALLENGE_ACCEPTED');

-- CreateTable
CREATE TABLE "WorkspacePreference" (
    "userId" TEXT NOT NULL,
    "theme" "WorkspaceTheme" NOT NULL DEFAULT 'SYSTEM',
    "reduceMotion" BOOLEAN NOT NULL DEFAULT false,
    "playbackPercent" INTEGER NOT NULL DEFAULT 100,
    "lessonNotices" BOOLEAN NOT NULL DEFAULT true,
    "quizNotices" BOOLEAN NOT NULL DEFAULT true,
    "challengeNotices" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "WorkspacePreference_pkey" PRIMARY KEY ("userId")
);

-- CreateTable
CREATE TABLE "Notification" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "kind" "NotificationKind" NOT NULL,
    "reference" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "href" TEXT NOT NULL,
    "readAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Notification_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "Notification_userId_createdAt_idx" ON "Notification"("userId", "createdAt");

-- CreateIndex
CREATE INDEX "Notification_userId_readAt_idx" ON "Notification"("userId", "readAt");

-- CreateIndex
CREATE UNIQUE INDEX "Notification_userId_kind_reference_key" ON "Notification"("userId", "kind", "reference");

-- AddForeignKey
ALTER TABLE "WorkspacePreference" ADD CONSTRAINT "WorkspacePreference_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Notification" ADD CONSTRAINT "Notification_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "WorkspacePreference" ADD CONSTRAINT "WorkspacePreference_supported_speed" CHECK ("playbackPercent" IN (50, 100, 200));

COMMIT;
