"""Shared skill-file check, not validation of a feature or a screen."""

from __future__ import annotations

import argparse
from pathlib import Path
import sys

REQUIRED_FILES = (
    "SKILL.md", "scripts/preflight.py", "scripts/validate.py",
    "knowledge/README.md", "knowledge/knowledge_base.md",
    "memory/README.md", "memory/error_log.md", "assets/README.md",
    "additional/README.md",
)


def main(default_skill_root: Path | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--skill-root", type=Path, default=default_skill_root)
    legacy = parser.add_mutually_exclusive_group()
    legacy.add_argument("--check-skill", action="store_true")
    legacy.add_argument("--feature", help="Legacy argument; no feature is checked.")
    args = parser.parse_args()
    if args.skill_root is None:
        parser.error("--skill-root is required")
    skill = args.skill_root.resolve()
    print(f"Scope: {skill.name} skill files only; no feature or page checked", flush=True)
    missing = [path for path in REQUIRED_FILES if not (skill / path).is_file()]
    if missing:
        print("CHECK-SKILL: FAIL", file=sys.stderr)
        for path in missing:
            print(f"  - missing file: {path}", file=sys.stderr)
        return 1
    print("CHECK-SKILL: OK")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
