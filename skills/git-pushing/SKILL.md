---
name: git-pushing
description: Final stage. Validate and show the saved local feature changes, then publish selected files to the approved GitHub branch. A local commit is used only when requested. Trigger when handoff.md exists and Step 12 is next.
metadata:
  version: 0.2.0
  tags: [pipeline, stage-12, git, github]
---

### Workflow

1. Run `python scripts/preflight.py` and require `PREFLIGHT: OK`.
2. Verify the task folder, affected React routes and sources, and evidence
   for the exact candidate being published.
   Confirm work mode, repository, target branch and base per [publication policy](../../knowledge/publication.md).
   For ordinary product work, require the local `main` checkout and target
   remote `main`. A separate branch requires a user-declared new hypothesis.
   Use read-only Git checks; no staging or local commit is required by default.
3. Inspect the local files against the intended GitHub base. Prepare an
   explicit list of paths to add, update or remove: this feature's dated
   folder, the actual React source changes, approved design-system updates, and
   any approved trace or error entries related to this feature. Exclude
   unrelated local edits and files not meant for the repository.
4. For LK React, use the [React verification](../../knowledge/frontend-review.md#react-verification)
   evidence for this exact candidate. Do not run the historical HTML/UX gate or
   `--react-migration` for normal releases. Show the diff summary and request
   explicit approval to publish to the named branch. Ask separately before
   opening a PR unless already approved.
5. After approval, use the GitHub plugin by default, or local Git when the
   user explicitly requested a local commit and push, to commit only selected
   files to the confirmed target according to [publication policy](../../knowledge/publication.md). Check the branch
   head before writing, preserve unrelated files and show a new diff for
   approval if the base, target or file list changed.
6. Verify the remote branch head, synchronize the local `main` ref when safe,
   and report the commit link. If a separate
   PR applies and has explicit approval, report its URL. Record the trace.

### Rules

- Do not make a local commit or push without an explicit user request. The
  GitHub plugin does not synchronize local Git history; safely fetch and
  fast-forward the local `main` checkout after plugin publication.
- If the plugin cannot access the repository, handle an asset or verify
  the result, report what was not published. Keep the local files.
- Follow [publication policy](../../knowledge/publication.md) for direct product publication, hypothesis branches
  and separate PR/merge approval. Check that automatic branch deletion is
  disabled before merging a hypothesis.
- Follow the generic rules in `../../core/rules.md`.

### Outputs

- Before approval: saved local files and a diff summary.
- After approval: a verified GitHub commit and branch, plus a PR URL if
  opening a PR was approved.
