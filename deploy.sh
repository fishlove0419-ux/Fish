#!/usr/bin/env bash
# 엘땅고 주간 마케팅 성과 GitHub Pages 배포 스크립트
# 사용: cd eltango-marketing && ./deploy.sh
set -euo pipefail

OWNER="fishlove0419-ux"
REPO="Fish"
SLUG="${OWNER}/${REPO}"
BRANCH="main"
LIVE_URL="https://${OWNER}.github.io/${REPO}/"

cd "$(dirname "$0")"

echo "== 1) GitHub 인증 확인 =="
gh auth status || { echo "GitHub 로그인이 필요합니다."; exit 1; }

echo "== 2) 저장소 확인 =="
if ! gh repo view "${SLUG}" >/dev/null 2>&1; then
  echo "저장소 ${SLUG} 가 없습니다. 새로 생성합니다…"
  if ! gh repo create "${SLUG}" --public --description "엘땅고 강남본점 전채널 주간 마케팅 성과 리포트"; then
    echo
    echo "저장소 생성이 막혔습니다. 위 오류(예: Resource not accessible by integration (createRepository))를 확인하세요."
    echo "→ github.com/new 에서 공개 저장소 ${REPO} 를 만든 뒤 Pickle GitHub 앱 연결에 추가하고 다시 실행하세요."
    exit 1
  fi
fi

echo "== 3) 커밋 & 푸시 =="
if [ ! -d .git ]; then
  git init -b "${BRANCH}"
  git config user.name "${OWNER}"
  git config user.email "${OWNER}@users.noreply.github.com"
fi
git add -A
if ! git diff --cached --quiet; then
  git commit -m "엘땅고 주간 마케팅 성과 2026-12-20 주차 공개"
fi
git branch -M "${BRANCH}"
if git remote get-url origin >/dev/null 2>&1; then
  git remote set-url origin "https://github.com/${SLUG}.git"
else
  git remote add origin "https://github.com/${SLUG}.git"
fi
git push -u origin "${BRANCH}"

echo "== 4) GitHub Pages 배포 (gh-pages 브랜치) =="
# Pickle GitHub 연결에는 Pages 설정 API 권한이 없어(Resource not accessible by integration),
# 대신 공개 저장소에 gh-pages 브랜치를 푸시하면 GitHub이 그 브랜치 루트로 Pages를 자동 게시합니다.
git branch -f gh-pages "${BRANCH}"
git push -f origin "${BRANCH}:gh-pages"
if gh api "repos/${SLUG}/pages" >/dev/null 2>&1; then
  echo "Pages가 gh-pages 브랜치 루트로 게시 중입니다."
else
  echo "Pages가 아직 꺼져 있습니다."
  echo "→ GitHub 웹 ${SLUG} 저장소 > Settings > Pages > Deploy from a branch > gh-pages / (root) > Save 를 한 번 눌러 주세요."
fi

echo "== 5) 라이브 확인 =="
echo "URL: ${LIVE_URL}?w=2026-12-20"
echo "반영까지 1~3분 걸릴 수 있습니다. 위 주소를 열어 확인하세요."
