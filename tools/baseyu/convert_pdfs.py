#!/usr/bin/env python3
"""Convert official Baseyu PDFs and copy the Word List CSV into resources/baseyu/.

Uses pdfinfo and pdftotext (poppler-utils) with zero third-party dependencies.
`Baseyu phrases.pdf` is a 2-column layout and is extracted column-by-column per page.
"""

from __future__ import annotations

import re
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent.parent
DEFAULT_SRC = Path("/home/afonso/Downloads/Baseyu")
TARGET = ROOT / "resources" / "baseyu"

CSV_NAME = "Baseyu Word List with root words marked - Word List.csv"

# (source filename, relative destination under resources/baseyu/, display title, mode)
PDF_SPECS = [
    ("Baseyu Grammar.pdf", "grammar/baseyu-grammar.md", "Baseyu Grammar", "single"),
    ("Baseyu phrases.pdf", "grammar/baseyu-phrases.md", "Baseyu Common Phrases", "two-col"),
    ("Kitab de Dau Maha.pdf", "texts/kitab-de-dau-maha.md", "Kitab de Dau Maha (Tao Te Ching)", "single"),
    ("Ni fabula - Baseyu Only.pdf", "texts/ni-fabula.md", "Ni fabula (Baseyu Only)", "single"),
    ("Fikar.pdf", "texts/fikar.md", "Fikar", "single"),
    ("North Wind and The Sun in Baseyu.pdf", "texts/north-wind-and-the-sun.md", "The North Wind and the Sun", "single"),
    ("Schleicher's fable.pdf", "texts/schleichers-fable.md", "Schleicher's Fable", "single"),
    ("Lord's Prayer in Baseyu.pdf", "texts/lords-prayer.md", "Lord's Prayer in Baseyu", "single"),
    ("Abito.pdf", "texts/abito.md", "Abito", "single"),
    ("Europapa in Baseyu.pdf", "texts/europapa.md", "Europapa in Baseyu", "single"),
    ("Hudini.pdf", "texts/hudini.md", "Hudini (Houdini)", "single"),
    ("Kahan Bilu ju.pdf", "texts/kahan-bilu-ju.md", "Kahan Bilu ju", "single"),
    ("Mas Lau.pdf", "texts/mas-lau.md", "Mas Lau", "single"),
    ("Ona DIn.pdf", "texts/ona-din.md", "Ona Din (One Day)", "single"),
    ("Oruyi.pdf", "texts/oruyi.md", "Oruyi (Golden)", "single"),
    ("twinkle twinkle little star in Baseyu.pdf", "texts/twinkle-twinkle-little-star.md", "Twinkle Twinkle Little Star", "single"),
    ("Yala Moto.pdf", "texts/yala-moto.md", "Yala Moto", "single"),
]


def pdf_meta(path: Path) -> tuple[int, float, float]:
    """Return (pages, width_pts, height_pts) from pdfinfo."""
    out = subprocess.run(
        ["pdfinfo", str(path)],
        capture_output=True,
        text=True,
        check=True,
    ).stdout
    pages = 1
    width = 612.0
    height = 792.0
    for line in out.splitlines():
        if line.startswith("Pages:"):
            pages = int(line.split(":", 1)[1].strip())
        elif line.startswith("Page size:"):
            m = re.search(r"([\d.]+)\s*x\s*([\d.]+)", line)
            if m:
                width = float(m.group(1))
                height = float(m.group(2))
    return pages, width, height


def clean_text(raw: str) -> str:
    """Clean form feeds, trailing whitespace, bullets, and excess blank lines."""
    text = raw.replace("\r\n", "\n").replace("\r", "\n")
    text = text.replace("\f", "\n\n")
    lines: list[str] = []
    for line in text.split("\n"):
        cleaned = line.rstrip()
        # Normalize leading/bullet characters
        cleaned = re.sub(r"^(\s*)•\s*", r"\1- ", cleaned)
        cleaned = cleaned.replace("•", "-")
        lines.append(cleaned)
    joined = "\n".join(lines)
    # Strip leading blank lines from each chunk and collapse 3+ blank lines to 2
    joined = re.sub(r"\n{3,}", "\n\n", joined)
    return joined.strip()


def extract_single(path: Path) -> str:
    raw = subprocess.run(
        ["pdftotext", "-layout", str(path), "-"],
        capture_output=True,
        text=True,
        check=True,
    ).stdout
    # Dedent common leading spaces per line while preserving relative indentation
    lines = raw.replace("\f", "\n\n").splitlines()
    non_empty = [len(l) - len(l.lstrip(" ")) for l in lines if l.strip()]
    min_indent = min(non_empty) if non_empty else 0
    if min_indent > 0:
        lines = [l[min_indent:] if len(l) >= min_indent else "" for l in lines]
    return clean_text("\n".join(lines))


def extract_two_column(path: Path, pages: int, width: float, height: float) -> str:
    """Extract left column then right column per page so columns never interleave."""
    mid = int(round(width / 2.0))
    w_right = int(round(width - mid)) + 1
    h_int = int(round(height)) + 1
    chunks: list[str] = []
    for p in range(1, pages + 1):
        left_raw = subprocess.run(
            ["pdftotext", "-f", str(p), "-l", str(p), "-x", "0", "-y", "0",
             "-W", str(mid), "-H", str(h_int), "-layout", str(path), "-"],
            capture_output=True,
            text=True,
            check=True,
        ).stdout
        right_raw = subprocess.run(
            ["pdftotext", "-f", str(p), "-l", str(p), "-x", str(mid), "-y", "0",
             "-W", str(w_right), "-H", str(h_int), "-layout", str(path), "-"],
            capture_output=True,
            text=True,
            check=True,
        ).stdout
        page_parts: list[str] = []
        for col in (left_raw, right_raw):
            col_lines = col.replace("\f", "").splitlines()
            non_empty = [len(l) - len(l.lstrip(" ")) for l in col_lines if l.strip()]
            indent = min(non_empty) if non_empty else 0
            if indent > 0:
                col_lines = [l[indent:] if len(l) >= indent else "" for l in col_lines]
            cleaned = clean_text("\n".join(col_lines))
            if cleaned:
                page_parts.append(cleaned)
        if page_parts:
            chunks.append("\n\n".join(page_parts))
    return clean_text("\n\n".join(chunks))


def convert_all(src_dir: Path) -> None:
    if not src_dir.is_dir():
        raise SystemExit(f"Source directory not found: {src_dir}")

    TARGET.mkdir(parents=True, exist_ok=True)
    csv_src = src_dir / CSV_NAME
    csv_dst = TARGET / "word-list.csv"
    if not csv_src.is_file():
        raise SystemExit(f"CSV file not found: {csv_src}")
    shutil.copy2(csv_src, csv_dst)
    print(f"Copied {csv_src.name} -> {csv_dst.relative_to(ROOT)} ({csv_dst.stat().st_size:,} bytes)")

    for filename, rel_dst, title, mode in PDF_SPECS:
        pdf_path = src_dir / filename
        if not pdf_path.is_file():
            raise SystemExit(f"PDF file not found: {pdf_path}")
        pages, width, height = pdf_meta(pdf_path)
        body = (
            extract_two_column(pdf_path, pages, width, height)
            if mode == "two-col"
            else extract_single(pdf_path)
        )
        if not body:
            raise SystemExit(f"ERROR: extracted empty text from {filename}")
        dst_path = TARGET / rel_dst
        dst_path.parent.mkdir(parents=True, exist_ok=True)
        header = f"# {title}\n\n> Source: `{filename}` ({pages} {'page' if pages == 1 else 'pages'})\n\n"
        dst_path.write_text(header + body + "\n", encoding="utf-8")
        print(f"Converted {filename} -> {dst_path.relative_to(ROOT)} ({pages}p, {len(body):,} chars, mode={mode})")


def main() -> None:
    src = Path(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_SRC
    convert_all(src)


if __name__ == "__main__":
    main()
