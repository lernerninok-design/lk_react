# Frontend review and ownership

The main agent owns stage transitions in [workflow](../core/workflow.md).
A finished build, state changes, responsive work or a request to publish
does not authorize starting an optional reviewer.

- **Frontend audit, only on request:** review the actual React route and
  sources. The auditor does not edit and provides a report. Record open
  major findings or explicit acceptance for the exact reviewed version.
- **UX editing, only on request:** edit the agreed copy directly and report
  completion without a separate user-facing report. Keep evidence internally.
  When both are requested, edit first and audit the final result unless the
  user specifies another order.
- Keep reviews tied to the reviewed commit or the exact local candidate
  (base and diff). Mark prior evidence as stale if an affected file changes.
  Do not rerun reviewers without a request or fabricate reports. If a
  requested review has major open findings, resolve them or obtain explicit
  acceptance for that version. Missing **unrequested** reviews are not a
  React handoff or publication prerequisite.

## React verification

1. Run `npm run build` for the candidate. Record the result separately
   from browser verification.
2. Run `npm run dev` (or a local preview of the production build with the
   required backend). Open the actual affected route over local HTTP, not a
   standalone HTML snapshot. Verify the changed scenario, affected states
   and a nearby existing flow. Record URL, relevant source paths, exact
   candidate version, viewport, results and screenshots as applicable.
3. Run `python3 design-system/scripts/check_cache.py` when the design-system
   cache changes. This checks the local cache, not the live Figma library.
4. Report build, browser and cache results separately; missing evidence
   is not a pass. Follow [check results](check-results.md) and
   [publication](publication.md). Product verification is not approval.

The skill preflight loads instructions and known errors. Structural
`--check-skill` checks skill files only. Standalone HTML snapshot/inventory
scripts and their audit/UX gates are historical, not required for React.
`git-pushing/scripts/validate.py --react-migration` and its renderer are
only for reproducing the original migration check, not an ordinary
release gate. Do not run either historical route by default.
