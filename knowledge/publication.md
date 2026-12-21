# Version control and publication
- This policy applies to lernerninok-design/lk_react. Verify the repository with
  git remote get-url origin without changing it. Select the exact repository
  and publication branch explicitly before publishing.
- **Default: product work → local and remote main.** Build all ordinary
  product pages, layouts from a reference, fixes and refinements in the local
  `main` checkout and publish to `main` in `lernerninok-design/lk_react` after
  approval. Do not create a branch or PR for ordinary product work. A new page,
  dated folder or internal variant does not make a hypothesis. If a task starts
  in an older feature checkout, safely align the local checkout with `main`
  before editing; preserve unrelated changes.
- **Exception: explicit new hypothesis → feature/YYYY-MM-DD_<slug>.** Use a
  separate branch from main only when the user explicitly says the task is a
  new hypothesis. Create or select that isolated working
  branch when permitted and safe; use one branch for all its iterations.
  If local Git access is unavailable, report the limitation; do not fall
  back to main or make a local commit mandatory. Create or update the branch
  on GitHub only after publishing is explicitly approved. Its results enter
  main only through a separately approved PR and merge; rejected hypotheses
  stay separate.
- Record the work mode (product or hypothesis) and target branch in the
  task and handoff. Never derive the target from the checked-out branch.
  Save and validate working files without requiring staging or a local
  commit. If unrelated local edits make switching branches unsafe, do not
  switch or move them silently. Keep the approved diff isolated.
- Before React publication, follow [React verification](frontend-review.md#react-verification) and show the
  exact repository, branch and selected diff. With explicit approval,
  commit only those files to that target. Use the GitHub plugin by default;
  a user request to commit and push local changes authorizes local Git.
  Product work is a direct approved commit to main, without a PR.
  Reconfirm if the approved diff, target or base changes. Never force-push,
  auto-merge or delete historical branches. Keep commits for later review;
  never move or reuse published tags.
- After publication, synchronize the local `main` ref with the published
  remote commit when safe, and leave the product checkout on `main`.
