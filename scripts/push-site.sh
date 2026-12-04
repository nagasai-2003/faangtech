#!/bin/sh
# Push the committed web/ folder to github.com/nagasai-2003/faangtech (main) as one new commit on top of GitHub's latest.
# Stops if GitHub has changes you don't have yet, so nothing there is overwritten.
set -e
REPO=https://github.com/nagasai-2003/faangtech.git
cd "$(git -C "$(dirname "$0")" rev-parse --show-toplevel)"
PREFIX=Projects/faangtechlab-site/web
git fetch -q "$REPO" main
REMOTE=$(git rev-parse FETCH_HEAD)
LAST=$(git config --get faangtech.lastpushed || echo "$REMOTE")
if [ "$(git rev-parse "$REMOTE^{tree}")" != "$(git rev-parse "$LAST^{tree}")" ]; then
  echo "GitHub has changes made elsewhere (admin saves or teammates). Pull them first:"
  echo "  sh $PREFIX/scripts/pull-site.sh"
  exit 1
fi
TREE=$(git rev-parse "HEAD:$PREFIX")
if [ "$TREE" = "$(git rev-parse "$REMOTE^{tree}")" ]; then echo "Nothing new to push."; exit 0; fi
MSG=$(git log -1 --format=%B HEAD)
NEW=$(printf '%s\n' "$MSG" | git commit-tree "$TREE" -p "$REMOTE")
git push "$REPO" "${NEW}:refs/heads/main"
git config faangtech.lastpushed "$NEW"
echo "Pushed. Netlify updates the live site in about 2 minutes."
