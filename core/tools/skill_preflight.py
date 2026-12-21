"""Shared preflight for a skill: read its knowledge base and error log."""

from __future__ import annotations

import argparse
import sys
from pathlib import Path

RAG_THRESHOLD = 50          # non-empty lines
HEAD_LINES_IN_RAG_MODE = 20

FILES = [
    ("knowledge_base", Path("knowledge") / "knowledge_base.md"),
    ("error_log",      Path("memory") / "error_log.md"),
]


def count_non_empty_lines(text: str) -> int:
    return sum(1 for line in text.splitlines() if line.strip())


def render_file_block(label: str, path: Path, text: str) -> str:
    non_empty = count_non_empty_lines(text)
    if non_empty < RAG_THRESHOLD:
        mode = "FULL"
        note = (f"{non_empty} non-empty lines (< {RAG_THRESHOLD}) — mode "
                f"FULL: read the file in full, content is below.")
        body = text.rstrip() + "\n"
    else:
        mode = "RAG"
        note = (f"{non_empty} non-empty lines (>= {RAG_THRESHOLD}) — mode "
                f"RAG: retrieve only relevant fragments via vector search. "
                f"Below are the first {HEAD_LINES_IN_RAG_MODE} lines as a "
                f"table of contents. Reading the whole file in this mode is "
                f"an error.")
        head = "\n".join(text.splitlines()[:HEAD_LINES_IN_RAG_MODE])
        body = head.rstrip() + "\n\n... (rest via RAG)\n"

    return (f"===== {label} =====\n"
            f"path: {path}\nmode: {mode}\nnote: {note}\n"
            f"----- content -----\n{body}----- end {label} -----\n")


def main(default_skill_root: Path | None = None) -> int:
    parser = argparse.ArgumentParser(description="Preflight gate for a skill.")
    parser.add_argument("--skill-root", type=Path, default=None,
                        help="Skill root (default: parent of this script).")
    args = parser.parse_args()

    skill_root = args.skill_root or default_skill_root
    if skill_root is None:
        parser.error("--skill-root is required")
    skill_root = skill_root.resolve()

    missing, resolved = [], []
    for label, rel_path in FILES:
        full_path = skill_root / rel_path
        (resolved if full_path.is_file() else missing).append((label, full_path))

    if missing:
        print("PREFLIGHT: FAIL", file=sys.stderr)
        for label, full_path in missing:
            print(f"  - {label}: file not found at {full_path}",
                  file=sys.stderr)
        print("\nStep 0 not passed. Restore the missing files (or check "
              "--skill-root) and run preflight again. Do not proceed.",
              file=sys.stderr)
        return 1

    print("PREFLIGHT: OK")
    print(f"RAG threshold: {RAG_THRESHOLD} non-empty lines per file.\n")
    for label, full_path in resolved:
        text = full_path.read_text(encoding="utf-8")
        print(render_file_block(label, full_path.relative_to(skill_root), text))

    print("Step 0 passed. Respect rules from knowledge_base and analyses "
          "from error_log. Proceed to Step 1.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
