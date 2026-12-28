# reads.3mi.ai

Astro site on Cloudflare Pages + D1 + R2.

## UI convention

No emoji in UI. Use lucide icons (`lucide-astro` components for static markup; inline lucide SVG for runtime-built strings — e.g. `src/lib/categoryIcon.ts` maps category slug → Lucide SVG). Emoji only allowed inside article title / article content.

Design tokens + interaction language follow the shared 3mi design system — see [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md) (canonical values: color, type scale, spacing, radius, shadow, easing `cubic-bezier(.32,.72,0,1)`, focus ring). Keep `src/styles/global.css` tokens in sync with it.

## Deploy

See [DEPLOY.md](./DEPLOY.md) — build then `wrangler pages deploy ./dist --project-name=news-3mi`. `wrangler login` required. `wrangler pages deploy` ships the working tree; `git stash -u` first if uncommitted WIP must not go live.


## 每日產文（Claude Code routine）

以前靠 OpenClaw 從本機推文，本機沒跑就整站停更（2026-07-29 到 2026-09-09 是這樣停的）。現在改由 [claude.ai/code/routines](https://claude.ai/code/routines) 的每日 routine 負責：抓 RSS → 挑一則 → 抓原文全文 → 照 `STYLE.md` 寫 → `POST /api/ingest` 送草稿（`status: draft`）→ 站長在 `/admin/review` 審核後發佈。

**草稿審核制**：routine 不直接發佈。`status` 一定要明確寫 `draft`，沒帶或拼錯，`/api/ingest` 會直接發佈。

- 寫作原則：`STYLE.md`（先選切角、篇幅跟著素材走分短評／中篇／長文、沒有固定段落、事實底線）
- 架構與金鑰：`ROUTINE.md`
- routine 的 prompt：`ROUTINE_PROMPT.md`（含正式金鑰，不進版控）

去重不靠資料庫，靠 `GET /api/ingest`（已發佈）與 `GET /api/pending-review`（待審草稿）兩個端點。

沒有 Worker、沒有 cron。曾經有過一個 `news-cron` Worker 做 DeepSeek 排名＋寫稿，拆掉的理由記在 `ROUTINE.md`。

註：claude.com、claude.dev、anthropic.com 都沒有 RSS（2026-09／10 實測），改讀 `sitemap.xml` 的 `lastmod` 再逐篇抓 og 中繼資料。Cloudflare Blog 每 7 天最多 2 篇（2026-10 統計曾佔一半）。

每週一 02:00 UTC 另有一個「reads.3mi.ai 每週檢討」routine（`trig_01Y7dTrPcBUAbEvvsQ2MievR`）：回顧上週文章的來源分布、寫法、事實，最多提 3 條改 `ROUTINE_PROMPT` / `STYLE.md` 的建議。只回報、不改東西；要不要採用由站長決定。檢討時以新版 `STYLE.md` 為準，不要建議改回舊模板（固定段落、替概念命名、字數下限）。
