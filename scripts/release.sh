#!/usr/bin/env bash
# Usage: npm run release -- 0.2.0
#
# The apps install this repo as a git dependency pinned to a tag. Netlify does not build git
# dependencies, so the built dist/ has to be in the tagged commit. This script checks the tree,
# builds, commits dist/ with the version bump and tags it. Pushing is left to you.
set -euo pipefail
cd "$(dirname "$0")/.."

version="${1:-}"
if [[ ! "$version" =~ ^[0-9]+\.[0-9]+\.[0-9]+$ ]]; then
  echo "usage: npm run release -- <major.minor.patch>" >&2
  exit 1
fi

# dist/ is ignored here: any local build leaves it changed, and it is rebuilt below anyway.
if [ -n "$(git status --porcelain -- . ':!dist')" ]; then
  echo "Working tree is not clean; commit or stash first." >&2
  exit 1
fi

if git rev-parse -q --verify "refs/tags/v$version" >/dev/null; then
  echo "Tag v$version already exists." >&2
  exit 1
fi

npm test
npm run lint
npm run type-check

npm version "$version" --no-git-tag-version --allow-same-version >/dev/null
npm run build

git add package.json package-lock.json dist
git commit -m "Release v$version"
git tag "v$version"

echo
echo "Tagged v$version. Publish it with:"
echo "  git push origin HEAD --tags"
echo "Then bump the apps: \"league-ui\": \"git+https://github.com/gustavoflag/league-ui.git#v$version\""
