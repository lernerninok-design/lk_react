# WORKFLOW.md

The pipeline for the LK React application, from task to browser verification
and publication only after explicit approval. Historical standalone HTML
snapshots are reference material, not current product artifacts. Each stage uses a matching skill
in `skills/`. Do not skip stages. Do not merge stages.

## Step 0. Initialization (once per session)
1. Read `AGENTS.md`.
2. Read `core/rules.md` and `core/guardrails.md`.
3. Read `core/routing.md` and the relevant entries in [project knowledge](../knowledge/knowledge_base.md).

## Reference-page route (finished screenshot or mockup)
- Use the reference for the actual React route. Note its URL, viewport and
  source files in the task record, show it in the browser and iterate there.
- Use the reference skill's visual method, not its standalone-HTML snapshot
  scripts. A preview approval is not permission to publish; see Step 12.

## Step 1. Feature start
- User sends a raw brief into the chat.
- Identify the accepted product page and keep unrelated local edits out.
  Ordinary page work starts in the local `main` checkout and targets remote
  `main`. Create a separate branch only for a user-declared new hypothesis.
  Record the target from the [publication policy](../knowledge/publication.md).
- Create the local feature folder: `features/experiments/YYYY-MM-DD_<slug>/`.
  - `<slug>` = short kebab-case name derived from the brief; confirm with
    the user if ambiguous.
- Route to skill: **`brief-collecting`**.
- Output: `features/experiments/<folder>/brief.md`.

## Step 2. Brief validation
- Route to skill: **`brief-validating`**.
- The skill checks that the brief has: goal, audience, success criteria,
  constraints, out-of-scope. Ask the user for anything missing.
- Do NOT proceed to Step 3 without an explicit "ok" from the user.
- Output: updated `features/experiments/<folder>/brief.md` + user confirmation.

## Step 3. Solutions exploration
- Route to skill: **`solutions-exploring`**.
- Generate 2–3 solution variants (Tree of Thoughts, limit 3 branches).
- Present variants to the user. User picks one.
- Output: `features/experiments/<folder>/solutions.md` with all variants and the
  chosen one marked.

## Step 4. Prototype build
- Route to skill: **`prototype-building`**.
- The prototype builder integrates behavior; `frontend-building` owns markup
  and composition. Follow the [frontend rules](../knowledge/frontend-review.md).
- Preserve accepted behavior; edit the actual React source. Reuse verified DS
  components and tokens, and record relevant Figma matches for changed icons
  and controls. See [DS rules](../knowledge/design-system.md).

## Step 5. Task-fit self-check
- Route to skill: **`taskfit-checking`**.
- Compare the prototype against `brief.md` goal and success criteria.
- Output: `features/experiments/<folder>/reviews/01_taskfit.md` with PASS/FAIL per
  criterion and a list of gaps.

## Step 6. Design-system self-check
- Route to skill: **`ds-checking`**.
- List every visual/interactive primitive used in the prototype.
- For each: either it maps to an existing token/component in
  `design-system/`, or it is flagged as a candidate for extraction.
- Output: `features/experiments/<folder>/reviews/02_ds-check.md`.

## Step 7. States self-check
- Route to skill: **`states-checking`**.
- Enumerate states and edge cases: loading, empty, error, long text,
  overflow, keyboard focus, disabled, hover, active, small viewport.
- For each: confirm the current app behavior, fix it or record the gap.
- Output: `features/experiments/<folder>/reviews/03_states.md`.

## Step 8. Visual testing
- Route to skill: **`visual-testing`**.
- Follow [React verification](../knowledge/frontend-review.md#react-verification).
  Build the candidate and exercise the affected route and states in the browser.
  Save the URL, version and evidence; use the supplied screenshot if applicable.
- Output: `features/experiments/<folder>/reviews/04_visual-test.md` + screenshots in
  the same folder.

## Step 9. Responsive adaptation (optional, on request)
- Fires ONLY when the user explicitly asks: "make it mobile", "add
  mobile", "responsive", etc.
- Route to skill: **`responsive-adapting`**.
- Update the actual React styles and retest in the agreed viewport and desktop.
- Output: changed source files and `reviews/05_responsive.md`.

## Step 10. Design-system extraction
- Route to skill: **`ds-extracting`**.
- Take the "candidates for extraction" list from Step 6 (and any refined
  through 7–9).
- Verify candidates against Figma first. Report an absent component; ask the
  user which verified or explicitly derived candidates to promote.
- For each approved candidate: move/copy into `design-system/` and update
  `design-system/CHANGELOG.md` with an entry referencing the feature.
- Output: DS diffs, updated CHANGELOG, reviews/06_ds-extracted.md.

## Optional review after the build
Only when the user asks, the main agent starts audit or UX editing
under the [review policy](../knowledge/frontend-review.md).

## Step 11. Handoff
- Route to skill: **`handoff-writing`**.
- Apply the final verification in [review policy](../knowledge/frontend-review.md#frontend-review-and-ownership).
- Assemble `features/experiments/<folder>/handoff.md`:
  - what was built
  - which DS tokens/components were used and which were newly extracted
  - unresolved gaps and known issues
  - links to reviews
- Include the React route, source and tested version, work mode and
  publication target from the [publication policy](../knowledge/publication.md).
- Output: `features/experiments/<folder>/handoff.md`.

## Step 12. Publish to GitHub
- Route to skill: **`git-pushing`**.
- Apply the final verification in [review policy](../knowledge/frontend-review.md#frontend-review-and-ownership).
- Confirm the approved diff matches the build and browser evidence. Follow
  the [publication policy](../knowledge/publication.md). Show the exact repository,
  branch and selected diff against the intended base, limited to this task's
  candidate, dated folder and approved associated changes.
- After explicit approval publish by the method in the
  [publication policy](../knowledge/publication.md), then synchronize local
  `main` when safe. Publication is separate from local editing and validation.
- Output before approval: saved local files and a diff summary. After
  publication: verified GitHub branch and commit link, plus a PR URL if
  the user approved opening a PR.

## Validation and history
- Distinguish skill-file checks from product verification. Follow the
  [check policy](../knowledge/check-results.md) for failures and blockers.
- Log executed steps and record incidents according to [memory policy](memory_policy.md).
