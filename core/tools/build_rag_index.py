"""Rebuild the local RAG index: python3 core/tools/build_rag_index.py"""

from rag_index import build_index

if __name__ == "__main__":
    index = build_index()
    print(f"RAG INDEX: OK; sources={index['source_count']}; chunks={index['chunk_count']}")
