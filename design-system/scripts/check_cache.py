"""Compare cached DS metadata and token declarations without writing files or calling Figma."""
from __future__ import annotations

import argparse
import json
import re
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
COMPONENT_FIELDS = ("id", "key", "name", "type", "pageId", "parentId")
TOKEN_PATTERN = re.compile(r"(?:^|[;{])\s*(--[\w-]+)\s*:\s*([^;}]+)", re.M)
STYLE_PATTERN = re.compile(r"<style\b[^>]*>(.*?)</style\s*>", re.I | re.S)


def tokens(css: str) -> dict[str, set[str]]:
    css = re.sub(r"/\*.*?\*/", "", css, flags=re.S)
    result = defaultdict(set)
    for name, value in TOKEN_PATTERN.findall(css):
        result[name].add(value.strip())
    return dict(result)


def local_path(root: Path, name: str) -> Path:
    relative = Path(name)
    target = (root / relative).resolve()
    if relative.is_absolute() or ".." in relative.parts or not target.is_relative_to(root):
        raise ValueError(f"path must stay inside {root.name}: {name}")
    return target


def read_json(path: Path):
    return json.loads(path.read_text(encoding="utf-8"))


def difference(label: str, actual: dict, expected: dict) -> list[str]:
    failures = []
    for key in sorted(actual.keys() - expected.keys()):
        failures.append(f"{label}: not indexed: {key}")
    for key in sorted(expected.keys() - actual.keys()):
        failures.append(f"{label}: stale index entry: {key}")
    for key in sorted(actual.keys() & expected.keys()):
        if actual[key] != expected[key]:
            failures.append(f"{label}: different value or metadata: {key}")
    return failures


def by_id(rows: list[dict], context: str) -> dict:
    result = {}
    for row in rows:
        identifier = row["id"]
        if identifier in result:
            raise ValueError(f"{context}: duplicate ID {identifier}")
        result[identifier] = row
    return result


def check(root: Path, pages: list[str] | None) -> tuple[list[str], list[str]]:
    ds = root / "design-system"
    catalog = read_json(ds / "components.json")
    local = read_json(ds / "indexes/local.json")
    figma = read_json(ds / "indexes/figma.json")
    failures = []
    source_components = by_id(catalog["components"], "components.json")
    adapter_source = by_id(read_json(ds / "react-adapters.json"), "React adapters")
    failures += difference("React adapters", adapter_source, local.get("reactAdaptersById", {}))
    for adapter in adapter_source.values():
        for name in adapter["files"]:
            if not local_path(root, name).is_file():
                failures.append(f"{adapter['id']}: missing adapter file: {name}")
    actual_components = {}
    shared_tokens = tokens(local_path(ds, catalog["tokens"]).read_text(encoding="utf-8"))
    for identifier, entry in source_components.items():
        for name in [entry["markup"], entry["styles"], *entry.get("assets", [])]:
            if not local_path(ds, name).is_file():
                failures.append(f"{identifier}: missing file: {name}")
        for name in sorted(set(entry.get("tokenRefs", [])) - shared_tokens.keys()):
            failures.append(f"{identifier}: unknown CSS token: {name}")
        for dep in sorted(set(entry.get("dependencies", [])) - source_components.keys()):
            failures.append(f"{identifier}: missing component dependency: {dep}")
        actual_components[identifier] = {
            **{key: entry.get(key) for key in ("name", "markup", "styles", "figma", "selectors", "tokenRefs")},
            "dependencies": entry.get("dependencies", []),
            "states": list(entry["states"]),
        }
    indexed_components = {
        key: {field: entry.get(field, [] if field == "dependencies" else None) for field in
              ("name", "markup", "styles", "figma", "selectors", "tokenRefs", "dependencies", "states")}
        for key, entry in local["componentsById"].items()
    }
    failures += difference("local components", actual_components, indexed_components)
    failures += difference("page-only elements", by_id(catalog["pageOnlyElements"], "page-only elements"),
                           local["pageOnlyElements"])
    for name, values in sorted(shared_tokens.items()):
        if len(values) != 1:
            failures.append(f"tokens.css: conflicting declarations for {name}")
        for value in values:
            for ref in re.findall(r"var\(\s*(--[\w-]+)", value):
                if ref not in shared_tokens:
                    failures.append(f"tokens.css: {name} refers to missing token {ref}")
    failures += difference("local tokens", shared_tokens, {
        key: {entry["value"].strip()} for key, entry in local["tokensByName"].items()
    })

    sources = figma["sourceSnapshots"]
    export = local_path(ds, catalog["fullTokenExport"])
    if local_path(root, sources["tokens"]) != export:
        failures.append("Figma token index and components.json point to different exports")
    exported_tokens = by_id(read_json(export)["variables"], "Figma token export")
    indexed_tokens = {
        key: {field: value for field, value in entry.items() if field != "source"}
        for key, entry in figma["tokensById"].items()
    }
    failures += difference("saved Figma tokens", exported_tokens, indexed_tokens)
    rows = []
    for path in sources["components"]:
        for record in read_json(local_path(root, path)):
            if not isinstance(record, dict):
                if len(record) != len(COMPONENT_FIELDS):
                    raise ValueError(f"unsupported component export row in {path}")
                record = dict(zip(COMPONENT_FIELDS, record))
            rows.append({**record, "source": path})
    failures += difference("saved Figma components", by_id(rows, "Figma component exports"),
                           figma["componentsById"])
    for label, index, components, token_count in (
        ("local", local, indexed_components, len(local["tokensByName"])),
        ("saved Figma", figma, figma["componentsById"], len(indexed_tokens)),
    ):
        if index["componentCount"] != len(components) or index["tokenCount"] != token_count:
            failures.append(f"{label}: componentCount/tokenCount do not match the index")

    product = root / "features/main"
    selected = ([local_path(root, page) for page in pages] if pages
                else sorted(product.rglob("*.html")))
    page_results = []
    for page in selected:
        if not page.is_relative_to(product) or page.suffix.lower() != ".html":
            raise ValueError(f"page must be HTML under features/main/: {page.name}")
        rel = page.relative_to(root)
        inline = tokens("\n".join(STYLE_PATTERN.findall(page.read_text(encoding="utf-8"))))
        common = inline.keys() & shared_tokens.keys()
        for name in sorted(common):
            if inline[name] != shared_tokens[name]:
                failures.append(f"{rel}: {name}: inline {sorted(inline[name])} != cache {sorted(shared_tokens[name])}")
        page_results.append(f"{rel}: {len(common)} shared inline tokens compared")
    note = [
        f"Local: {len(source_components)} components, {len(shared_tokens)} CSS tokens.",
        f"Saved Figma: {len(rows)} components, {len(exported_tokens)} tokens; live library not queried.",
        f"Known unresolved links: {len(figma['unresolvedReferences'])}; see design-system/audit-requests.md.",
        *page_results,
    ]
    return failures, note


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--page", action="append", help="Check only this product HTML; repeatable.")
    parser.add_argument("--root", type=Path, default=ROOT, help="Project root for isolated fixtures.")
    args = parser.parse_args()
    try:
        failures, note = check(args.root.resolve(), args.page)
    except (OSError, ValueError, KeyError, TypeError, AttributeError) as exc:
        failures, note = [str(exc)], []
    print(f"DS-CACHE: {'FAIL' if failures else 'OK'} (offline structural check)")
    for line in note:
        print(line)
    for failure in failures:
        print(f"- {failure}")
    return int(bool(failures))


if __name__ == "__main__":
    raise SystemExit(main())
