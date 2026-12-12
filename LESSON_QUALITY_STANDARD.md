# Lesson quality standard

Use the textbook section to define scope. Choose the lesson type by what the learner should be able to do at the end. Review each lesson against its current content, lab, and assessment.

## Algorithm and data structure operation lessons

1. State the concept and the problem it solves. Start with a concrete question, the expected result or operation, input constraints, and linked prerequisite skills. Introduce an unfamiliar representation on the smallest useful input.
2. Ask for a baseline approach and its cost. Explain which repeated work, constraint, or invariant makes a better approach possible. Discuss multiple approaches when they teach a meaningful trade-off. If direct access or another primitive is already optimal for the contract, derive its cost without manufacturing a brute-force implementation.
3. Ask for one observable prediction and provide sequential hints. Move from an observation to a direction, then a named technique, then pseudocode. Release the full walkthrough after a reasoning attempt. Keep the learner’s answer visible during review.
4. Show the initial state and the changed state after each significant operation. Explain termination and show the final output. Match the contract, example inputs, invariants, duplicate behavior, and result to the Java implementation. Name differences when a visualizer models a separate operation or variant.
5. Explain the Java method interface and all meaningful state changes, especially loop ranges, comparisons, reference ownership, return paths, arithmetic width, and null/boundary policy. Use a small, runnable example. Explain call-stack memory for recursive methods.
6. Give a correctness argument covering initialization, preservation and termination, or an equivalent induction, exchange argument or counterexample. Derive time from concrete iteration, operation or recurrence counts. Separate input storage, returned output and auxiliary space. State assumptions for average/expected behavior, the charged sequence for amortized bounds, and cases that genuinely differ.
7. Identify applicable edge cases and common mistakes. Offer an interview follow-up and a separate variation with new constraints or input. A learner should do new work instead of copying the demonstration.
8. Supply evidence for the applicable mastery claims. Assess predictions, assumptions, complexity and independent coding where appropriate. Viewing a walkthrough and marking a lesson complete are study activity. A self-check can help a learner review their reasoning but does not certify mastery.

## Concept, comparison, and theory lessons

Define the term in complete sentences. Give a concrete example, a near-miss or limitation, and a prompt that tests application of the definition. Use classification, a counterexample, a certificate, or a small operation sequence where those demonstrate the idea best. A brute-force algorithm, best/average/worst table, and implementation are only applicable when the lesson compares methods for an explicit task. Record the applicable and exempt criteria during review.

## Practice and reference lessons

State the contract before example outputs, hints, or solutions. Give consistent difficulty, constraints, any indexing or tie conventions, and diagnostic cases. An independently graded variation has its own cases and evidence record. Reference lessons should point to the guided explanation and reinforce a concrete concept. They remain available without advancing the learner’s saved core sequence.

## Evidence and publishing checklist

- Check section number, heading, viewer page, and scope against the supplied edition. Attribute book scope and app-authored examples separately. Record gaps in material we cannot verify.
- Check prerequisite IDs and prior skills. The guided curriculum can group lessons differently from printed chapter order. Preserve lesson IDs and existing progress.
- Walk every example through the algorithm before publication and execute runnable Java. Confirm negative cases and failure output where relevant.
- Verify that the independent problem needs a new decision. Label its evidence as self-reviewed, scored conceptual, or independently judged.
- Review the lesson on mobile and desktop with keyboard navigation. Check that interactive hints, scroll targets, and trace state have accessible names.
- Record which lessons meet the checklist, partially meet it, or still need verification. Availability of content is measured separately from quality.
