"""Search the local knowledge and memory index with sparse TF-IDF vectors.

Usage: python3 core/tools/rag_search.py "query" [--k 5] [--scope knowledge|memory|all]
The index is rebuilt automatically when an indexed source changes.
"""

from __future__ import annotations

import argparse
import json
import math
from collections import Counter
from datetime import datetime, timezone
from pathlib import Path

from rag_index import INDEX_PATH, build_index, corpus_fingerprint, terms

ROOT = Path(__file__).resolve().parents[2]
TRACE = ROOT / "memory" / "trace.log"


def log(status: str, note: str) -> None:
    TRACE.parent.mkdir(parents=True, exist_ok=True)
    with TRACE.open("a", encoding="utf-8") as file:
        file.write(json.dumps({
            "ts": datetime.now(timezone.utc).isoformat(),
            "step": "rag_search",
            "action": note,
            "status": status,
        }, ensure_ascii=False) + "\n")


def search(query: str, scope: str = "all", k: int = 5) -> list[dict]:
    if not INDEX_PATH.exists():
        build_index()
    try:
        index = json.loads(INDEX_PATH.read_text(encoding="utf-8"))
    except (ValueError, OSError):
        index = build_index()
    if index.get("version") != 2 or index.get("fingerprint") != corpus_fingerprint():
        index = build_index()

    counts = Counter(terms(query))
    idf = index["idf"]
    query_vector = {
        term: count * idf[term]
        for term, count in counts.items() if term in idf
    }
    norm = math.sqrt(sum(weight * weight for weight in query_vector.values()))
    if not norm:
        return []
    query_vector = {term: weight / norm for term, weight in query_vector.items()}

    hits = []
    for chunk in index["chunks"]:
        if scope != "all" and chunk["collection"] != scope:
            continue
        score = sum(weight * chunk["vector"].get(term, 0) for term, weight in query_vector.items())
        if score > 0:
            hits.append({
                "collection": chunk["collection"],
                "doc": chunk["text"],
                "meta": {
                    "path": chunk["path"],
                    "line_start": chunk["line_start"],
                    "line_end": chunk["line_end"],
                    "score": round(score, 4),
                },
            })
    hits.sort(key=lambda hit: (-hit["meta"]["score"], hit["meta"]["path"], hit["meta"]["line_start"]))
    return hits[:k]


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("query")
    parser.add_argument("--k", type=int, default=5)
    parser.add_argument("--scope", choices=("knowledge", "memory", "all"), default="all")
    args = parser.parse_args()
    if args.k < 1:
        parser.error("--k must be positive")
    try:
        hits = search(args.query, args.scope, args.k)
    except (OSError, ValueError, KeyError) as exc:
        log("fail", f"query={args.query!r}; {exc}")
        raise
    log("ok", f"query={args.query!r}; scope={args.scope}; hits={len(hits)}")
    print(json.dumps(hits, ensure_ascii=False, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
