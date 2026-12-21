"""Compatibility entry point for the shared preflight."""

from pathlib import Path
import sys

if __name__ == "__main__":
    skill = Path(__file__).resolve().parents[1]
    sys.path.insert(0, str(skill.parents[1] / "core" / "tools"))
    from skill_preflight import main

    raise SystemExit(main(skill))
