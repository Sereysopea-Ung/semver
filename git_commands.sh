#!/bin/bash
set -e
echo "Initialize repo and commit v1.0.0"
git init
git add .
git commit -m "chore: initial commit v1.0.0"
git branch -M main
echo "Create develop branch"
git checkout -b develop
echo "Create feature branch and apply keyboard support (v1.1.0)"
git checkout -b feature/keyboard-support
cp patches/feature-keyboard/script.js script.js
git add script.js
git commit -m "feat: add keyboard support"
git checkout develop
git merge feature/keyboard-support
echo "Bump version to 1.1.0 and create release"
echo "1.1.0" > VERSION.md
git add VERSION.md
git commit -m "chore: bump version to 1.1.0"
git checkout -b release/1.1.0
git checkout main
git merge release/1.1.0
git tag v1.1.0
git checkout develop
git merge main
echo "Hotfix: decimal fix (v1.1.1)"
git checkout main
git checkout -b hotfix/decimal
cp patches/hotfix-decimal/script.js script.js
git add script.js
git commit -m "fix: decimal"
git checkout main
git merge hotfix/decimal
git tag v1.1.1
git checkout develop
git merge main
echo "Done"
