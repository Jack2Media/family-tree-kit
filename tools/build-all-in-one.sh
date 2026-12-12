#!/bin/sh
# Rebuilds ALL-IN-ONE.md from AGENTS.md, the guide and the templates. Run from the repo root after any edit.
set -e
out=ALL-IN-ONE.md
{
  echo "# Family tree kit (all in one file)"
  echo
  echo "This file joins AGENTS.md, every guide and the templates, for chat apps that take one file. Where a section names a file such as guide/research.md, that section is further down this file. Scripts are only in the full kit: https://github.com/Jack2Media/family-tree-kit"
  echo
  for f in AGENTS.md guide/first-session.md guide/research.md guide/family.md guide/page.md guide/photos.md guide/stories-and-voice.md guide/running-it.md guide/install.md templates/MY-TREE.md; do
    echo
    echo "---"
    echo
    echo "<!-- file: $f -->"
    echo
    cat "$f"
  done
  echo
  echo "---"
  echo
  echo "<!-- file: templates/tree.json -->"
  echo
  echo '```json'
  cat templates/tree.json
  echo '```'
} > "$out"
echo "wrote $out ($(wc -c < "$out") bytes)"
