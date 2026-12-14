"""Build a local sparse-vector index for project knowledge and incident history."""

from __future__ import annotations

import hashlib
import json
import math
import re
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
INDEX_PATH = ROOT / ".rag" / "index.json"
WORD_RE = re.compile(r"[a-zа-яё0-9]+", re.IGNORECASE)


def sources() -> list[tuple[str, Path]]:
    found = []
    for collection, paths in (
        ("knowledge", [ROOT / "AGENTS.md", *ROOT.glob("core/*.md"),
                       *ROOT.glob("knowledge/**/*.md"), *ROOT.glob("skills/*/knowledge/**/*.md")]),
        ("memory", [*ROOT.glob("memory/**/*.md"), *ROOT.glob("skills/*/memory/**/*.md"), ROOT / "memory" / "trace.log"]),
    ):
        found.extend((collection, path) for path in paths if path.is_file())
    return sorted(set(found), key=lambda item: (item[0], str(item[1])))


def source_text(path: Path) -> str:
    return path.read_text(encoding="utf-8")


def indexed_text(path: Path) -> str:
    text = source_text(path)
    if path.name == "trace.log":
        return "\n".join(line for line in text.splitlines() if '"step": "rag_search"' not in line)
    return text


def corpus_fingerprint() -> str:
    digest = hashlib.sha256()
    for collection, path in sources():
        digest.update(collection.encode())
        digest.update(str(path.relative_to(ROOT)).encode())
        digest.update(indexed_text(path).encode())
    return digest.hexdigest()


def terms(text: str) -> list[str]:
    result = []
    for word in WORD_RE.findall(text.lower()):
        result.extend(["w:" + word] * 4)
        if len(word) >= 5:
            result.extend("g:" + word[i:i + 3] for i in range(len(word) - 2))
    return result


def chunks_for(collection: str, path: Path, text: str) -> list[dict]:
    lines = text.splitlines()
    output = []
    if path.name == "trace.log":
        for number, line in enumerate(lines, 1):
            if not line.strip() or '"step": "rag_search"' in line:
                continue
            try:
                entry = json.loads(line)
                rendered = " | ".join(str(entry.get(key, "")) for key in ("step", "skill", "action", "status", "note"))
            except json.JSONDecodeError:
                rendered = line
            output.append({"collection": collection, "path": str(path.relative_to(ROOT)),
                           "line_start": number, "line_end": number, "text": rendered})
        return output

    start = 1
    buffer: list[str] = []

    def flush(end: int) -> None:
        nonlocal buffer, start
        content = "\n".join(buffer).strip()
        if content:
            output.append({"collection": collection, "path": str(path.relative_to(ROOT)),
                           "line_start": start, "line_end": end, "text": content})
        buffer = []

    for number, line in enumerate(lines, 1):
        has_body = any(part.strip() and not part.lstrip().startswith("#") for part in buffer)
        if buffer and ((line.startswith("#") and has_body) or len(buffer) >= 16):
            flush(number - 1)
        if not buffer:
            start = number
        buffer.append(line)
    if buffer:
        flush(len(lines))
    return output


def build_index() -> dict:
    chunks = []
    for collection, path in sources():
        chunks.extend(chunks_for(collection, path, source_text(path)))
    document_frequencies: Counter[str] = Counter()
    counts_by_chunk = []
    for chunk in chunks:
        counts = Counter(terms(chunk["text"]))
        counts_by_chunk.append(counts)
        document_frequencies.update(counts.keys())
    total = len(chunks)
    idf = {term: math.log((total + 1) / (frequency + 1)) + 1
           for term, frequency in document_frequencies.items()}
    for chunk, counts in zip(chunks, counts_by_chunk):
        vector = {term: count * idf[term] for term, count in counts.items()}
        norm = math.sqrt(sum(weight * weight for weight in vector.values()))
        chunk["vector"] = {term: round(weight / norm, 8) for term, weight in vector.items()} if norm else {}
    index = {"version": 2, "fingerprint": corpus_fingerprint(), "source_count": len(sources()),
             "chunk_count": total, "idf": idf, "chunks": chunks}
    INDEX_PATH.parent.mkdir(parents=True, exist_ok=True)
    temporary = INDEX_PATH.with_suffix(".tmp")
    temporary.write_text(json.dumps(index, ensure_ascii=False), encoding="utf-8")
    temporary.replace(INDEX_PATH)
    return index
