"""Check active React pages against their saved HTML and local DS cache."""

from __future__ import annotations

import argparse
import json
import re
import subprocess
import sys
from html.parser import HTMLParser
from pathlib import Path


class PageParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.classes: set[str] = set()
        self.headings: list[str] = []
        self._heading: list[str] | None = None

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        for key, value in attrs:
            if key == "class" and value:
                self.classes.update(value.split())
        if tag in ("h1", "h2", "h3"):
            self._heading = []

    def handle_data(self, data: str) -> None:
        if self._heading is not None:
            self._heading.append(data)

    def handle_endtag(self, tag: str) -> None:
        if tag in ("h1", "h2", "h3") and self._heading is not None:
            self.headings.append(" ".join("".join(self._heading).split()))
            self._heading = None


def parse(html: str) -> PageParser:
    result = PageParser()
    result.feed(html)
    return result


def css_rules(css: str) -> dict[str, set[str]]:
    css = re.sub(r"/\*.*?\*/", "", css, flags=re.S)
    rules: dict[str, set[str]] = {}
    for selectors, body in re.findall(r"([^{}]+)\{([^{}]*)\}", css):
        normalized = re.sub(r"\s+", "", body)
        for selector in selectors.split(","):
            selector = selector.strip()
            if selector.startswith(".ds-"):
                rules.setdefault(selector, set()).add(normalized)
    return rules


def local(root: Path, relative: str) -> Path:
    path = (root / relative).resolve()
    if Path(relative).is_absolute() or not path.is_relative_to(root):
        raise ValueError(f"path outside repository: {relative}")
    return path


def run(command: list[str], root: Path) -> subprocess.CompletedProcess[str]:
    return subprocess.run(command, cwd=root, capture_output=True, text=True, check=False)


def check(root: Path, manifest_file: Path) -> list[str]:
    failures: list[str] = []
    branch = run(["git", "branch", "--show-current"], root)
    origin = run(["git", "remote", "get-url", "origin"], root)
    if branch.returncode or branch.stdout.strip() != "main":
        failures.append("React publication requires local main branch")
    if origin.returncode or not origin.stdout.strip().removesuffix(".git").endswith("github.com/lernerninok-design/lk_react"):
        failures.append("React publication requires origin lernerninok-design/lk_react")
    manifest = json.loads(manifest_file.read_text(encoding="utf-8"))
    catalog = json.loads((root / "design-system/components.json").read_text(encoding="utf-8"))
    if manifest.get("schemaVersion") != 1:
        failures.append("unsupported manifest version")
    pages = manifest.get("pages", [])
    active_pages = {str(p.relative_to(root)) for p in (root / "features/main").glob("*.html")}
    listed_pages = [p["page"] for p in pages]
    if len(listed_pages) != len(set(listed_pages)) or set(listed_pages) != active_pages:
        failures.append("manifest must cover every active HTML page exactly once")
    indexed = {component["id"]: component for component in catalog["components"]}
    mapped = manifest.get("components", {})
    if indexed.keys() != mapped.keys():
        failures.append(f"component mapping differs from DS index: missing={sorted(indexed.keys() - mapped.keys())}, extra={sorted(mapped.keys() - indexed.keys())}")
    for identifier, item in mapped.items():
        module = local(root, item["module"])
        if not module.is_file():
            failures.append(f"{identifier}: missing React module {item['module']}")
        elif not re.search(r"\b(?:function|const|class)\s+" + re.escape(item["symbol"]) + r"\b", module.read_text(encoding="utf-8")):
            failures.append(f"{identifier}: missing React symbol {item['symbol']}")
    rendered = run(["node", "skills/git-pushing/scripts/render_react.mjs", str(manifest_file)], root)
    if rendered.returncode:
        return failures + ["React SSR failed: " + (rendered.stderr.strip() or rendered.stdout.strip())]
    html_by_page = json.loads(rendered.stdout)
    rendered_classes: set[str] = set()
    for page in pages:
        label = page["page"]
        source = local(root, page["source"])
        entry = local(root, page["entry"])
        output = local(root, label)
        component = local(root, page["component"])
        style = local(root, page["style"])
        for path in (source, entry, output, component, style):
            if not path.is_file():
                failures.append(f"{label}: missing {path.relative_to(root)}")
        if any(not path.is_file() for path in (source, entry, output, component, style)):
            continue
        if f'src="/{page["entry"]}"' not in output.read_text(encoding="utf-8"):
            failures.append(f"{label}: React entry does not match manifest")
        original = parse(source.read_text(encoding="utf-8"))
        current = parse(html_by_page[label])
        rendered_classes.update(current.classes)
        missing_classes = {name for name in original.classes - current.classes if name.startswith("ds-")}
        if missing_classes:
            failures.append(f"{label}: missing DS classes {sorted(missing_classes)}")
        missing_headings = set(original.headings) - set(current.headings)
        if missing_headings:
            failures.append(f"{label}: missing headings {sorted(missing_headings)}")
        expected_headings = set(page.get("expectedHeadings", []))
        missing_expected = expected_headings - set(current.headings)
        if missing_expected:
            failures.append(f"{label}: missing expected React headings {sorted(missing_expected)}")
        page_rules = css_rules(style.read_text(encoding="utf-8"))
        ds_rules: dict[str, set[str]] = {}
        for css_file in (root / "design-system/components").glob("*.css"):
            for selector, bodies in css_rules(css_file.read_text(encoding="utf-8")).items():
                ds_rules.setdefault(selector, set()).update(bodies)
        for selector in sorted(page_rules.keys() & ds_rules.keys()):
            if page_rules[selector] != ds_rules[selector]:
                failures.append(f"{label}: DS CSS differs for {selector}")
    for identifier, component in indexed.items():
        selectors = component.get("selectors", [])
        if selectors and not any(selector.removeprefix(".") in rendered_classes for selector in selectors if selector.startswith(".ds-")):
            failures.append(f"{identifier}: no indexed DS selector rendered")
    for command, label in [([sys.executable, "design-system/scripts/check_cache.py"], "DS cache"), (["npm", "run", "build"], "Vite build")]:
        result = run(command, root)
        if result.returncode:
            failures.append(f"{label} failed: " + (result.stderr.strip() or result.stdout.strip())[-1200:])
    return failures


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--root", type=Path, default=Path(__file__).resolve().parents[3])
    parser.add_argument("--manifest", default="features/experiments/2026-12-12_react-migration/manifest.json")
    args = parser.parse_args()
    root = args.root.resolve()
    try:
        failures = check(root, local(root, args.manifest))
    except (OSError, ValueError, KeyError, TypeError) as error:
        failures = [str(error)]
    for failure in failures:
        print("  - " + failure, file=sys.stderr)
    print("REACT-MIGRATION: FAIL" if failures else "REACT-MIGRATION: OK")
    return bool(failures)


if __name__ == "__main__":
    sys.exit(main())
