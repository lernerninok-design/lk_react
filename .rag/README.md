# .rag/

Local sparse-vector index of `AGENTS.md`, `core/*.md`, `knowledge/`, `memory/`,
and matching skill journals. The index includes Trace Log entries except RAG queries. It uses
word and character n-gram TF-IDF vectors and needs no external package or
network access. **Do not read the generated index directly** — query it through
`core/tools/rag_search.py`. Every query is logged to `memory/trace.log`.

Bootstrap:
```
python3 core/tools/build_rag_index.py
python3 core/tools/rag_search.py "иконки дизайн-системы" --scope memory
```

Search rebuilds the index automatically after a source changes. The generated
`index.json` is ignored by Git and can be recreated at any time. This is
lexical vector retrieval; it does not produce semantic embeddings or answers.
