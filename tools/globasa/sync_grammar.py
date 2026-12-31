#!/usr/bin/env python3
"""Sync resources/globasa/grammar/ from live Markdown endpoints on xwexi.globasa.net.

The official Globasa learning site serves clean Markdown when `.md` is appended
to the grammar index or any chapter URL:
  https://xwexi.globasa.net/eng/gramati.md
  https://xwexi.globasa.net/eng/gramati/<slug>.md

Usage:
  python3 tools/globasa/sync_grammar.py            # Fetch and write updated chapters
  python3 tools/globasa/sync_grammar.py --check    # Exit 1 if any chapter differs or is missing
  python3 tools/globasa/sync_grammar.py --diff     # Like --check, plus print unified diffs
  python3 tools/globasa/sync_grammar.py --no-index-check
"""

from __future__ import annotations

import argparse
import difflib
import pathlib
import re
import sys
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent.parent
DST = ROOT / "resources" / "globasa" / "grammar"

INDEX_URL = "https://xwexi.globasa.net/eng/gramati.md"
BASE_URL = "https://xwexi.globasa.net/eng/gramati/"
USER_AGENT = "globayu-sync-grammar/1.0"
TIMEOUT_SECONDS = 20

CHAPTERS = [
    ("abece-ji-lafuzu", "01-alphabet-and-pronunciation"),
    ("inharelexi", "02-content-words"),
    ("gramatilexi", "03-function-words"),
    ("pornamelexi", "04-pronouns"),
    ("tabellexi", "05-correlatives"),
    ("numer-ji-mesi", "06-numbers-and-months"),
    ("falelexili-morfo", "07-verb-forms"),
    ("jumlemonli-estrutur", "08-word-order-phrase-structure"),
    ("jumleli-estrutur", "09-word-order-sentence-structure"),
    ("lexikostrui", "10-word-formation"),
    ("ofkatado-morfomon", "11-truncated-morphemes"),
    ("kurtogixey", "12-abbreviations"),
    ("lexiklase", "13-word-classes"),
]
OUT = dict(CHAPTERS)
IGNORED_INDEX_SLUGS = {"kurto-gramati", "ruby-example"}

LINK_RE = re.compile(r"\[((?:[^\[\]]|\[[^\]]*\])*)\]\(([^)\s]+)\)")
INDEX_SLUG_RE = re.compile(r"https://xwexi\.globasa\.net/eng/gramati/([a-z-]+)(?:\.md)?\b")
CHAPTER_URL_RE = re.compile(r"https://xwexi\.globasa\.net/eng/gramati/([a-z-]+)/?(#.*)?$")
AUDIO_EXT_RE = re.compile(r"\.(mp3|ogg|wav)$", re.IGNORECASE)
STRIP_HOSTS = ("wikipedia.org", "wikimedia.org", "menalari.globasa.net")


def fetch_text(url: str) -> str:
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(req, timeout=TIMEOUT_SECONDS) as resp:
        return resp.read().decode("utf-8")


def extract_fm_line(fm: str, key: str, slug: str) -> str:
    for line in fm.splitlines():
        if line.startswith(f"{key}:"):
            return line
    raise AssertionError(f"Missing front-matter '{key}:' in {slug}")


def extract_date(date_line: str) -> str:
    value = date_line.split(":", 1)[1].strip().strip("'\"")
    return value


def rewrite_link(match: re.Match[str]) -> str:
    text, url = match.group(1), match.group(2)
    if AUDIO_EXT_RE.search(url) or any(host in url for host in STRIP_HOSTS):
        return text
    chapter_match = CHAPTER_URL_RE.match(url)
    if chapter_match and chapter_match.group(1) in OUT:
        return f"[{text}](./{OUT[chapter_match.group(1)]}.md)"
    return match.group(0)


def transform_chapter(n: int, slug: str, raw: str) -> tuple[str, str]:
    parts = raw.split("---", 2)
    assert len(parts) == 3, f"Unexpected front matter format in {slug}"
    _, fm, body = parts

    title_line = extract_fm_line(fm, "title", slug)
    date_line = extract_fm_line(fm, "date", slug)

    body, k = re.subn(r"\n[ \t]*\[🔗 Globasa\].*\Z", "\n", body, flags=re.S)
    assert k == 1, f"Expected single Grav footer in {slug}, found {k}"

    body, k = re.subn(r"^\[\]\(#\)# .*\n", "", body, flags=re.M)
    assert k == 1, f"Expected single duplicate anchor heading in {slug}, found {k}"

    body = LINK_RE.sub(rewrite_link, body)
    body = "\n".join(line.rstrip() for line in body.splitlines())
    body = re.sub(r"\n{3,}", "\n\n", body).strip() + "\n"

    head = (
        f"---\n"
        f"{title_line}\n"
        f"chapter: {n}\n"
        f"{date_line}\n"
        f"source: 'Complete Globasa Grammar (live Markdown from xwexi.globasa.net)'\n"
        f"upstream: '{BASE_URL}{slug}.md'\n"
        f"---\n\n"
    )
    output = head + body

    h1_count = sum(1 for line in body.splitlines() if line.startswith("# "))
    assert h1_count == 1, f"Expected 1 H1 heading in {slug}, found {h1_count}"
    for forbidden in ("Built with Grav", "## Navigation", "🔗"):
        assert forbidden not in output, f"Forbidden string {forbidden!r} left in {slug}"
    assert not re.search(r"\.(mp3|ogg|wav)\b", output, re.IGNORECASE), (
        f"Audio URL left in {slug}"
    )

    return output, extract_date(date_line)


def check_index() -> None:
    raw = fetch_text(INDEX_URL)
    main_body = raw.split("[🔗 Globasa]", 1)[0]
    found_slugs: set[str] = set()
    for match in INDEX_SLUG_RE.finditer(main_body):
        slug = match.group(1)
        if slug in IGNORED_INDEX_SLUGS:
            continue
        # Skip PDF links that happen to start with the chapter base URL.
        tail = main_body[match.end() : match.end() + 4]
        if tail.lower().startswith(".pdf"):
            continue
        found_slugs.add(slug)

    configured = set(OUT.keys())
    added = sorted(found_slugs - configured)
    removed = sorted(configured - found_slugs)
    if added:
        print(f"WARNING: New chapter slug(s) found on {INDEX_URL}: {', '.join(added)}", file=sys.stderr)
    if removed:
        print(f"WARNING: Configured chapter slug(s) missing from {INDEX_URL}: {', '.join(removed)}", file=sys.stderr)


def verify_local_links() -> None:
    missing: list[tuple[str, str]] = []
    for path in sorted(DST.glob("*.md")):
        text = path.read_text(encoding="utf-8")
        for match in re.finditer(r"\]\(\./([^)#]+)\)", text):
            target = match.group(1)
            if not (DST / target).exists():
                missing.append((path.name, target))
    if missing:
        raise AssertionError(f"Broken local cross-chapter link(s): {missing}")


def local_date(text: str) -> str | None:
    parts = text.split("---", 2)
    if len(parts) < 3:
        return None
    for line in parts[1].splitlines():
        if line.startswith("date:"):
            return extract_date(line)
    return None


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Sync resources/globasa/grammar/ from live xwexi.globasa.net Markdown."
    )
    parser.add_argument(
        "--check",
        action="store_true",
        help="Check for differences without writing files (exit 1 if any differ).",
    )
    parser.add_argument(
        "--diff",
        action="store_true",
        help="Like --check, and also print unified diffs for changed chapters.",
    )
    parser.add_argument(
        "--no-index-check",
        action="store_true",
        help="Skip fetching gramati.md to detect added or removed chapter slugs.",
    )
    args = parser.parse_args()
    check_only = args.check or args.diff

    if not args.no_index_check:
        check_index()

    if not check_only:
        DST.mkdir(parents=True, exist_ok=True)

    changed = 0
    unchanged = 0
    for n, (slug, stem) in enumerate(CHAPTERS, 1):
        target = DST / f"{stem}.md"
        raw = fetch_text(f"{BASE_URL}{slug}.md")
        new_text, new_date = transform_chapter(n, slug, raw)

        old_text = target.read_text(encoding="utf-8") if target.exists() else None
        if old_text == new_text:
            unchanged += 1
            print(f"  ok      {stem}.md ({new_date})")
            continue

        changed += 1
        if old_text is None:
            status = "missing" if check_only else "added"
            print(f"  {status:7s} {stem}.md ({new_date})")
        else:
            old_date = local_date(old_text) or "none"
            diff_lines = list(
                difflib.unified_diff(
                    old_text.splitlines(keepends=True),
                    new_text.splitlines(keepends=True),
                    fromfile=f"local/{stem}.md",
                    tofile=f"live/{stem}.md",
                )
            )
            delta = sum(1 for l in diff_lines if l.startswith(("+", "-")) and not l.startswith(("+++", "---")))
            date_note = new_date if old_date == new_date else f"{old_date} -> {new_date}"
            label = "changed" if check_only else "updated"
            print(f"  {label:7s} {stem}.md ({date_note}, {delta} diff lines)")
            if args.diff:
                sys.stdout.writelines(diff_lines)

        if not check_only:
            target.write_text(new_text, encoding="utf-8")

    if not check_only:
        verify_local_links()

    action = "differ" if check_only else "updated"
    print(f"Summary: {changed} {action}, {unchanged} unchanged.")
    return 1 if (check_only and changed > 0) else 0


if __name__ == "__main__":
    sys.exit(main())
