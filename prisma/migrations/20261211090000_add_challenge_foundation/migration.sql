BEGIN;

-- CreateEnum
CREATE TYPE "ChallengeAttemptStatus" AS ENUM ('RUNNING', 'ACCEPTED', 'WRONG_ANSWER', 'COMPILE_ERROR', 'RUNTIME_ERROR', 'TIMED_OUT', 'SERVICE_ERROR');

-- CreateTable
CREATE TABLE "ChallengeDefinition" (
    "challengeId" TEXT NOT NULL,
    "revision" INTEGER NOT NULL,
    "topicId" TEXT NOT NULL,

    CONSTRAINT "ChallengeDefinition_pkey" PRIMARY KEY ("challengeId","revision")
);

-- CreateTable
CREATE TABLE "ChallengeAssistance" (
    "userId" TEXT NOT NULL,
    "challengeId" TEXT NOT NULL,
    "revision" INTEGER NOT NULL,
    "hintsRevealed" INTEGER NOT NULL DEFAULT 0,
    "solutionRevealed" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "ChallengeAssistance_pkey" PRIMARY KEY ("userId","challengeId","revision")
);

-- CreateTable
CREATE TABLE "ChallengeAttempt" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "requestKey" UUID NOT NULL,
    "challengeId" TEXT NOT NULL,
    "revision" INTEGER NOT NULL,
    "sourceDigest" CHAR(64) NOT NULL,
    "status" "ChallengeAttemptStatus" NOT NULL DEFAULT 'RUNNING',
    "hintsRevealed" INTEGER NOT NULL DEFAULT 0,
    "solutionRevealed" BOOLEAN NOT NULL DEFAULT false,
    "startedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "completedAt" TIMESTAMP(3),

    CONSTRAINT "ChallengeAttempt_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "ChallengeDefinition_topicId_idx" ON "ChallengeDefinition"("topicId");

-- CreateIndex
CREATE INDEX "ChallengeAssistance_challengeId_revision_idx" ON "ChallengeAssistance"("challengeId", "revision");

-- CreateIndex
CREATE INDEX "ChallengeAttempt_userId_startedAt_id_idx" ON "ChallengeAttempt"("userId", "startedAt", "id");

-- CreateIndex
CREATE INDEX "ChallengeAttempt_userId_challengeId_startedAt_id_idx" ON "ChallengeAttempt"("userId", "challengeId", "startedAt", "id");

-- CreateIndex
CREATE INDEX "ChallengeAttempt_challengeId_revision_idx" ON "ChallengeAttempt"("challengeId", "revision");

-- CreateIndex
CREATE UNIQUE INDEX "ChallengeAttempt_userId_requestKey_key" ON "ChallengeAttempt"("userId", "requestKey");

-- AddForeignKey
ALTER TABLE "ChallengeDefinition" ADD CONSTRAINT "ChallengeDefinition_topicId_fkey" FOREIGN KEY ("topicId") REFERENCES "Topic"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ChallengeAssistance" ADD CONSTRAINT "ChallengeAssistance_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ChallengeAssistance" ADD CONSTRAINT "ChallengeAssistance_challengeId_revision_fkey" FOREIGN KEY ("challengeId", "revision") REFERENCES "ChallengeDefinition"("challengeId", "revision") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ChallengeAttempt" ADD CONSTRAINT "ChallengeAttempt_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ChallengeAttempt" ADD CONSTRAINT "ChallengeAttempt_challengeId_revision_fkey" FOREIGN KEY ("challengeId", "revision") REFERENCES "ChallengeDefinition"("challengeId", "revision") ON DELETE RESTRICT ON UPDATE CASCADE;

-- Keep revision identities and recorded support valid.
ALTER TABLE "ChallengeDefinition"
    ADD CONSTRAINT "ChallengeDefinition_revision_positive" CHECK ("revision" > 0);
ALTER TABLE "ChallengeAssistance"
    ADD CONSTRAINT "ChallengeAssistance_hints_nonnegative" CHECK ("hintsRevealed" >= 0);
ALTER TABLE "ChallengeAttempt"
    ADD CONSTRAINT "ChallengeAttempt_hints_nonnegative" CHECK ("hintsRevealed" >= 0),
    ADD CONSTRAINT "ChallengeAttempt_valid_timestamps" CHECK (
        "expiresAt" > "startedAt"
        AND ("completedAt" IS NULL OR "completedAt" >= "startedAt")
        AND (("status" = 'RUNNING') = ("completedAt" IS NULL))
    );

COMMIT;
