#!/bin/sh
# Publish dist/ as a new commit on the gh-pages branch. Your checkout and
# current branch are not touched. Run it through `npm run deploy`, which builds first.
set -eu
cd "$(git rev-parse --show-toplevel)"
for f in index.html 404.html CNAME; do
  [ -f "dist/$f" ] || { echo "dist/$f is missing; run: npm run deploy" >&2; exit 1; }
done

index=$(mktemp -d)
trap 'rm -rf "$index"' EXIT
export GIT_INDEX_FILE="$index/index"

git fetch --quiet origin gh-pages
parent=$(git rev-parse FETCH_HEAD)
git --work-tree=dist add --all --force .
tree=$(git write-tree)
if [ "$tree" = "$(git rev-parse "$parent^{tree}")" ]; then
  echo "Nothing new to publish."
  exit 0
fi
commit=$(git commit-tree "$tree" -p "$parent" -m "Deploy $(git rev-parse --short HEAD)")
git push --quiet origin "$commit:refs/heads/gh-pages"
echo "Published $(git rev-parse --short HEAD)."
