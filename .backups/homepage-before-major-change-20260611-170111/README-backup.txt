TTK homepage backup before major redesign
Created: 2026-06-11 17:03:26

Includes:
- src/ full snapshot
- public/ full snapshot
- HomePage.astro, Navigation.astro, Footer.astro quick copies
- homepage-nav-footer.diff for focused rollback
- full-working-tree.diff for all current uncommitted changes
- git-status-short.txt
- manifest.json

Rollback examples:
1. Restore homepage only:
   Copy-Item "E:\Documents\TTK\.backups\homepage-before-major-change-20260611-170111\HomePage.astro" "E:\Documents\TTK\src\components\HomePage.astro" -Force

2. Restore nav/footer too:
   Copy-Item "E:\Documents\TTK\.backups\homepage-before-major-change-20260611-170111\Navigation.astro" "E:\Documents\TTK\src\components\Navigation.astro" -Force
   Copy-Item "E:\Documents\TTK\.backups\homepage-before-major-change-20260611-170111\Footer.astro" "E:\Documents\TTK\src\components\Footer.astro" -Force

3. Restore full src/public snapshot manually from:
   E:\Documents\TTK\.backups\homepage-before-major-change-20260611-170111\src
   E:\Documents\TTK\.backups\homepage-before-major-change-20260611-170111\public
