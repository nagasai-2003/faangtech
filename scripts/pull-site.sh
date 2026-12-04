#!/bin/sh
# Bring GitHub's latest web/ (admin saves, teammates' pushes) into this folder as a commit.
# Stops if you have uncommitted changes in the folder, so nothing local is lost.
set -e
REPO=https://github.com/nagasai-2003/faangtech.git
cd "$(git -C "$(dirname "$0")" rev-parse --show-toplevel)"
PREFIX=Projects/faangtechlab-site/web
if [ -n "$(git status --porcelain --untracked-files=no -- "$PREFIX")" ]; then
  echo "You have uncommitted changes in $PREFIX. Commit them first."; exit 1
fi
git fetch -q "$REPO" main
REMOTE=$(git rev-parse FETCH_HEAD)
if [ "$(git rev-parse "HEAD:$PREFIX")" = "$(git rev-parse "$REMOTE^{tree}")" ]; then
  git config faangtech.lastpushed "$REMOTE"; echo "Already up to date."; exit 0
fi
LAST=$(git config --get faangtech.lastpushed || true)
if [ -n "$LAST" ] && [ "$(git rev-parse "HEAD:$PREFIX")" != "$(git rev-parse "$LAST^{tree}")" ]; then
  echo "You have local commits that aren't on GitHub yet, and GitHub also changed. Ask for help merging; nothing was changed."; exit 1
fi
IDX=$(mktemp); trap 'rm -f "$IDX"' EXIT
GIT_INDEX_FILE=$IDX git read-tree HEAD
GIT_INDEX_FILE=$IDX git rm -r -q --cached "$PREFIX"
GIT_INDEX_FILE=$IDX git read-tree --prefix="$PREFIX/" "$REMOTE"
TREE=$(GIT_INDEX_FILE=$IDX git write-tree)
NEW=$(printf 'Pull latest website from GitHub (%s)\n' "$(git rev-parse --short "$REMOTE")" | git commit-tree "$TREE" -p HEAD -p "$REMOTE")
git merge -q --ff-only "$NEW"
git config faangtech.lastpushed "$REMOTE"
echo "Pulled GitHub's latest into $PREFIX."
