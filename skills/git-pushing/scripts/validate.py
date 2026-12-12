"""Closing gate: structural check for this skill's produced artifacts.

This is a minimal generic check. Each skill can extend it as its
Outputs get more specific. Emits VALIDATE: OK (exit 0) or FAIL (exit 1).

Usage:
    python3 scripts/validate.py --check-skill
    python3 scripts/validate.py --feature <folder> --page <product-html>
"""

from __future__ import annotations

import argparse
import subprocess
import sys
from pathlib import Path

SKILL_ROOT = Path(__file__).resolve().parent.parent
REPO_ROOT = SKILL_ROOT.parent.parent


def check_self() -> list[str]:
    """Verify the skill folder itself is well-formed."""
    failures: list[str] = []
    required = [
        "SKILL.md",
        "scripts/preflight.py",
        "scripts/validate.py",
        "knowledge/README.md",
        "knowledge/knowledge_base.md",
        "memory/README.md",
        "memory/error_log.md",
        "assets/README.md",
        "additional/README.md",
    ]
    for rel in required:
        if not (SKILL_ROOT / rel).is_file():
            failures.append(f"missing file: {rel}")
    return failures


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--feature", help="Dated experiment folder.")
    parser.add_argument("--page", help="Exact HTML path relative to the project root.")
    parser.add_argument("--react-migration", action="store_true",
                        help="Check the React migration manifest, source snapshots, DS cache and build.")
    parser.add_argument("--check-skill", action="store_true",
                        help="Check skill files only, never the page.")
    parser.add_argument("--root", type=Path, default=REPO_ROOT)
    args = parser.parse_args()
    if args.check_skill:
        if args.feature is not None or args.page is not None or args.react_migration:
            parser.error("--check-skill cannot be combined with page or React validation")
        print("Scope: git-pushing skill files only; no page checked", flush=True)
    elif args.react_migration:
        if args.feature is not None or args.page is not None:
            parser.error("--react-migration uses its manifest; omit --feature and --page")
        print("Scope: React migration of all three active pages", flush=True)
    else:
        if not (args.feature and args.feature.strip() and args.page and args.page.strip()):
            parser.error("page validation requires both --feature and --page; use --check-skill for skill files only")
        print(f"Scope: git-pushing; feature={args.feature}; page={args.page}", flush=True)

    failures = check_self()
    if args.react_migration:
        root = args.root.resolve()
        checked = subprocess.run(
            [sys.executable, str(SKILL_ROOT / "scripts/validate_react.py"), "--root", str(root)],
            capture_output=True, text=True, check=False,
        )
        if checked.returncode or "REACT-MIGRATION: OK" not in checked.stdout.splitlines():
            failures.append("React migration gate blocked: " +
                            (checked.stderr.strip() or checked.stdout.strip() or "no verdict").replace("\n", " | "))
        else:
            print("REACT-MIGRATION: OK")
    elif not args.check_skill:
        root = args.root.resolve()
        gate = root / "skills/ux-editing/scripts/editor_gate.py"
        if not gate.is_file():
            failures.append("mandatory UX editor gate is missing")
        else:
            checked = subprocess.run(
                [sys.executable, str(gate), "--feature", args.feature,
                 "--page", args.page, "--root", str(root)],
                capture_output=True, text=True,
                check=False,
            )
            outcome = checked.stdout.strip().splitlines()
            if checked.returncode or not outcome or outcome[-1] not in (
                "EDITOR-GATE: PASS", "EDITOR-GATE: ACCEPTED",
            ):
                detail = checked.stderr.strip() or checked.stdout.strip() or "no verdict"
                failures.append("mandatory UX editor gate blocked: " + detail.replace("\n", " | "))
            else:
                print(outcome[-1])
    if failures:
        print("CHECK-SKILL: FAIL" if args.check_skill else "VALIDATE: FAIL", file=sys.stderr)
        for f in failures:
            print(f"  - {f}", file=sys.stderr)
        return 1

    print("CHECK-SKILL: OK" if args.check_skill else "VALIDATE: OK")
    return 0


if __name__ == "__main__":
    sys.exit(main())
