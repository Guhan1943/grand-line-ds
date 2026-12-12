import Link from "next/link";
import { notFound } from "next/navigation";
import { challengeDefinitions, getIndependentCheck } from "@/features/challenges/catalog";
import { ChallengeWorkspace } from "@/features/challenges/challenge-workspace";
import { getChallengeGuidance } from "@/features/challenges/guidance";
import { verdictLabels } from "@/features/challenges/presentation";
import { getChallengeAttempts, getRevealedChallengeGuidance, wasIndependent } from "@/features/challenges/service";
import { javaRunnerEnabled } from "@/features/java-lab/runner";
import { getCurrentUserId } from "@/lib/current-user";
import { getLesson, getLessonHref, getTopic } from "@/lib/curriculum";
import { readOptionalLearningData } from "@/lib/prisma";
import styles from "../practice.module.css";

export const metadata = { title: "Challenge · Grand Line DSA" };

export default async function ChallengePage({ params }: { params: Promise<{ challengeId: string }> }) {
  const [{ challengeId }, userId] = await Promise.all([params, getCurrentUserId()]);
  const challenge = challengeDefinitions.find(({ id }) => id === challengeId);
  if (!challenge) notFound();

  const reference = { challengeId, revision: challenge.revision };
  const guidance = getChallengeGuidance(reference);
  const check = getIndependentCheck(challenge.id);
  const data = userId ? await readOptionalLearningData(async () => {
    const [attempts, revealed] = await Promise.all([
      getChallengeAttempts(userId, challengeId), getRevealedChallengeGuidance(userId, reference),
    ]);
    return { attempts, revealed };
  }) : null;
  const date = new Intl.DateTimeFormat("en", { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" });

  return (
    <article className={`page-stack ${styles.page}`}>
      <header className="page-heading">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/practice">Practice</Link><span aria-hidden="true">/</span>
          <Link href={`/topics/${challenge.topicId}`}>{getTopic(challenge.topicId)?.title}</Link>
        </nav>
        <h1>{challenge.title}</h1>
        <p className={styles.meta}>{challenge.difficulty} · {challenge.pattern} · Java</p>
      </header>
      <div className={styles.workspace}>
        <div className={styles.stack}>
          <section className={styles.panel} aria-labelledby="challenge-task">
            <h2 id="challenge-task">Task</h2>
            <p>{challenge.description}</p>
            {challenge.independent && <p>Independent coding check. Passing the hidden test cases records evidence for this skill.</p>}
            {challenge.assessmentOf && <p>Passing this independent check earns mastery for the <Link className="text-link" href={"/practice/" + challenge.assessmentOf}>linked practice challenge</Link>.</p>}
            <h3>Constraints</h3>
            <ul className={styles.bullets}>{challenge.constraints.map((item) => <li key={item}>{item}</li>)}</ul>
            <h3>Examples</h3>
            {challenge.examples.map((example) => (
              <dl key={example.input} className={styles.example}>
                <div><dt>Input</dt><dd><pre>{example.input}</pre></dd></div>
                <div><dt>Output</dt><dd><pre>{example.output}</pre></dd></div>
              </dl>
            ))}
            <h3>Review the lesson</h3>
            <ul className={styles.bullets}>
              {challenge.relatedLessonIds.map((lessonId) => <li key={lessonId}>
                <Link href={getLessonHref(lessonId, challenge.topicId)}>{getLesson(lessonId)?.title}</Link>
              </li>)}
            </ul>
          </section>
          {data && (
            <section className={styles.panel} aria-labelledby="challenge-history">
              <h2 id="challenge-history">Recent attempts</h2>
              {data.attempts.length > 0 ? (
                <ol className={styles.list}>{data.attempts.map((attempt) => (
                  <li className={styles.attempt} key={attempt.id}>
                    <time dateTime={attempt.startedAt.toISOString()}>{date.format(attempt.startedAt)} UTC</time>
                    <strong>{verdictLabels[attempt.status]}</strong>
                    {attempt.status === "ACCEPTED" && <span>{wasIndependent(attempt) ? "Independent" : "Assisted"}</span>}
                  </li>
                ))}</ol>
              ) : <p className={styles.meta}>Your submissions will appear here.</p>}
            </section>
          )}
        </div>
        {data && userId ? (
          <ChallengeWorkspace userId={userId} reference={reference} initialGuidance={data.revealed ?? { hints: [], solution: null }}
            hintCount={guidance?.hints.length ?? 0} exampleCount={challenge.examples.length} checkId={check?.id} runnerEnabled={javaRunnerEnabled()} />
        ) : (
          <section className={styles.panel}>
            <h2>Your solution</h2>
            {userId ? <p>Challenge history is temporarily unavailable. Reload to try again.</p> : (
              <Link className="button-primary" href={`/login?callbackUrl=${encodeURIComponent(`/practice/${challengeId}`)}`}>
                Sign in to submit
              </Link>
            )}
          </section>
        )}
      </div>
    </article>
  );
}
