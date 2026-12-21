"""Compatibility entry point for the shared structural check."""

from pathlib import Path
import sys

if __name__ == "__main__":
    skill = Path(__file__).resolve().parents[1]
    sys.path.insert(0, str(skill.parents[1] / "core" / "tools"))
    from skill_structure import main

    raise SystemExit(main(skill))
