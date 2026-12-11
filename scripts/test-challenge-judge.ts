import assert from "node:assert/strict";
import { gradeChallenge, runPublicChallengeExample } from "../src/features/challenges/judge";

const sourceFor = (body: string) => `import java.util.Scanner;
class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        ${body}
    }
}`;

async function main() {
  assert(!process.env.JAVA_LAB_SANDBOX_IMAGE, "Use the local Docker image for this judge test.");
  const programs = [
    ["array-value-at-index", "int n = in.nextInt(), index = in.nextInt(); for (int i = 0; i < n; i++) { int x = in.nextInt(); if (i == index) System.out.println(x); }"],
    ["linear-search-first-match", "int n = in.nextInt(), target = in.nextInt(), found = -1; for (int i = 0; i < n; i++) { if (in.nextInt() == target && found < 0) found = i; } System.out.println(found);"],
    ["binary-search-insertion-point", "int n = in.nextInt(), target = in.nextInt(); int[] a = new int[n]; for (int i = 0; i < n; i++) a[i] = in.nextInt(); int low = 0, high = n; while (low < high) { int mid = low + (high - low) / 2; if (a[mid] < target) low = mid + 1; else high = mid; } System.out.println(low);"],
    ["array-index-difference","int n=in.nextInt(),i=in.nextInt(),j=in.nextInt(); int[] a=new int[n]; for(int k=0;k<n;k++)a[k]=in.nextInt(); System.out.println(a[j]-a[i]);"],
    ["linear-search-last-match","int n=in.nextInt(),t=in.nextInt(),last=-1; for(int i=0;i<n;i++)if(in.nextInt()==t)last=i; System.out.println(last);"],
    ["binary-search-first-greater","int n=in.nextInt(),t=in.nextInt(); int[] a=new int[n]; for(int i=0;i<n;i++)a[i]=in.nextInt(); int low=0,high=n; while(low<high){int m=(low+high)/2;if(a[m]<=t)low=m+1;else high=m;} System.out.println(low);"],
    ["balanced-parentheses","int open=0; for(char c:in.next().toCharArray()){open += c=='('?1:-1;if(open<0){System.out.println(false);return;}} System.out.println(open==0);"],
    ["parentheses-nesting-depth","int open=0,max=0; for(char c:in.next().toCharArray()){open += c=='('?1:-1;max=Math.max(max,open);} System.out.println(max);"],
    ["selection-sort-ascending","int n=in.nextInt();int[] a=new int[n]; for(int i=0;i<n;i++)a[i]=in.nextInt(); for(int i=0;i<n;i++){int k=i;for(int j=i+1;j<n;j++)if(a[j]<a[k])k=j;int x=a[i];a[i]=a[k];a[k]=x;} for(int i=0;i<n;i++)System.out.print((i==0?\"\":\" \")+a[i]);"],
    ["selection-sort-descending","int n=in.nextInt();int[] a=new int[n]; for(int i=0;i<n;i++)a[i]=in.nextInt(); for(int i=0;i<n;i++){int k=i;for(int j=i+1;j<n;j++)if(a[j]>a[k])k=j;int x=a[i];a[i]=a[k];a[k]=x;} for(int i=0;i<n;i++)System.out.print((i==0?\"\":\" \")+a[i]);"],
    ["graph-reachable-count","int n=in.nextInt(),m=in.nextInt(),s=in.nextInt(); boolean[][] g=new boolean[n][n];while(m-->0){int a=in.nextInt(),b=in.nextInt();g[a][b]=g[b][a]=true;} java.util.ArrayDeque<Integer> q=new java.util.ArrayDeque<>(); boolean[] seen=new boolean[n];q.add(s);seen[s]=true;int count=0;while(!q.isEmpty()){int a=q.remove();count++;for(int b=0;b<n;b++)if(g[a][b]&&!seen[b]){seen[b]=true;q.add(b);}} System.out.println(count);"],
    ["graph-minimum-hops","int n=in.nextInt(),m=in.nextInt(),s=in.nextInt(),t=in.nextInt();boolean[][] g=new boolean[n][n];while(m-->0){int a=in.nextInt(),b=in.nextInt();g[a][b]=g[b][a]=true;}int[] d=new int[n];java.util.Arrays.fill(d,-1);d[s]=0;java.util.ArrayDeque<Integer> q=new java.util.ArrayDeque<>();q.add(s);while(!q.isEmpty()){int a=q.remove();for(int b=0;b<n;b++)if(g[a][b]&&d[b]<0){d[b]=d[a]+1;q.add(b);}}System.out.println(d[t]);"],
  ] as const;
  for (const [challengeId, body] of programs) {
    assert.equal(await gradeChallenge({ challengeId, revision: 1 }, sourceFor(body), new AbortController().signal), "ACCEPTED", challengeId);
  }
  const first = { challengeId: programs[0][0], revision: 1 };
  for (const [source, expected] of [
    [sourceFor("System.out.println(99);"), "WRONG_ANSWER"],
    [sourceFor("throw new RuntimeException();"), "RUNTIME_ERROR"],
    [sourceFor("while (true) {}"), "TIMED_OUT"],
    ["class Main {", "COMPILE_ERROR"],
  ] as const) {
    assert.equal(await gradeChallenge(first, source, new AbortController().signal), expected);
  }
  const publicCase = await runPublicChallengeExample("test-user", first, sourceFor("System.out.println(99);"), 0, new AbortController().signal);
  assert.deepEqual(publicCase, { outcome: "ran", status: "WRONG_ANSWER", expected: "7", output: "99\n" });
  assert.deepEqual(await runPublicChallengeExample("test-user", first, sourceFor("System.out.println(99);"), 7,
    new AbortController().signal), { outcome: "missing" });
  console.log("Java judge passed " + programs.length + " solutions, public example output, and wrong-answer, compile, runtime and timeout paths.");
}
main().catch((error: unknown) => { console.error(error); process.exitCode = 1; });
