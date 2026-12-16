# Securia (`augus_securia`)

一次情報（企業公式発表・JPCERT/CC・IPA・CISA 等）をベースにした、煽りのない落ち着いたトーンのセキュリティ情報アーカイブサイトです。

## 2つの柱

1. **大規模インシデント企業ランキング（ストック型・組織軸）**
   - 国内 Top 10（`src/content/incidents/domestic.json`）とグローバル Top 5（`src/content/incidents/global.json`）をタブ切り替えで閲覧可能。
   - 各組織ページ（`/incidents/[id]`）では、事案ごとに「起きたこと」「原因」「対策」の3ブロックと一次情報リンクを明記。
2. **デイリーセキュリティニュース（フロー型・記事軸）**
   - `src/content/news/YYYY-MM-DD-<slug>.md` で管理。
   - 実害が発生した事案・実攻撃での悪用が確認された影響の大きい事案のみを厳選し、統一フォーマット（`## 起きたこと` / `## 原因` / `## 対策`）で配信。
   - RSS フィード（`/rss.xml`）に対応。

## 技術スタック

- **Astro**（SSG `output: 'static'` / Content Collections）
- **Tailwind CSS v4**（`@tailwindcss/vite` + `@tailwindcss/typography`）
- **ホスティング:**
  - 動作確認・デザイン確認: GitHub Pages（`.github/workflows/deploy-pages.yml`）
  - 本番運用予定: Cloudflare Pages（ビルドコマンド `npm run build`、出力ディレクトリ `dist`）

## ローカル開発

```bash
npm install
npm run dev
```

静的ビルド確認:

```bash
npm run build
npm run preview
```

## 実データの差し替え

Deep Research 等で生成した JSON を以下のファイルへそのまま差し替え、`npm run build` で Zod スキーマ検証が通ることを確認してください。

- `src/content/incidents/domestic.json`（国内 Top 10）
- `src/content/incidents/global.json`（グローバル Top 5）

## デイリーニュース自動 PR 運用

Google Antigravity（`agy`）の Remote Automation 向けスキルを `.agents/skills/daily-security-pr/SKILL.md` に配置しています。プロジェクト設定で本リポジトリと Google Drive の `Daily_Security_Buffer` を接続して運用してください。
