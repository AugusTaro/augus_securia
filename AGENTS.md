# AGENTS.md — Securia (`augus_securia`)

本リポジトリは、一次情報をもとに大規模セキュリティインシデントと日々の重要事案を整理・記録する静的サイト **Securia** のソースコードおよびコンテンツを管理する。

---

## 1. サイト構成・設計方針

- **フレームワーク:** Astro（SSG `output: 'static'`）
- **スタイリング:** Tailwind CSS v4（`@tailwindcss/vite` + `@tailwindcss/typography`）。リポジトリルートの [`DESIGN.md`](./DESIGN.md)（Document-First / DADS ベースライン仕様）を厳守し、`@theme` トークンによる物理ロックアウト・左揃えドキュメント構造・1px極細罫線・影なし・角丸最大4px・OS標準書体ベースを維持する。デザイン比較用の過去版は `/v1/`・`/v2/`・`/v3/` 配下に分離保持する。
- **コンテンツ管理:** 完全 Git 管理（CMS 不使用）。`src/content.config.ts` の Zod スキーマで厳格に検証する。
  - **大規模インシデント企業ランキング（ストック型・組織軸）:**
    - 国内 Top 10: `src/content/incidents/domestic.json`
    - グローバル Top 5: `src/content/incidents/global.json`
    - 詳細ページ: `/incidents/[id]`
  - **デイリーセキュリティニュース（フロー型・記事軸）:**
    - 記事 Markdown: `src/content/news/YYYY-MM-DD-<slug>.md`
    - 一覧ページ: `/news/` / 詳細ページ: `/news/[slug]/` / RSS: `/rss.xml`
- **パス設計:** すべての内部リンクおよびアセット参照は `src/lib/paths.ts` の `withBase()` を経由し、GitHub Pages（サブパス `/augus_securia/`）と Cloudflare Pages（ルート `/`）の両方でそのまま動作するように保つ。

---

## 2. 記事・コンテンツ作成基準（トーン＆マナー）

本サイト上のすべての文章（インシデントJSON・デイリーニュースMarkdown）は、以下の編集方針を厳守する。

1. **煽り禁止・落ち着いた事実ベース:**
   - 「衝撃」「最悪」「大炎上」「今すぐ危険」などの感情的・扇情的な見出しや表現を使わない。
   - 淡々と事実・影響範囲・推奨対応を記す、CSIRT・技術ドキュメント水準の日本語を用いる。
2. **一次情報の重視:**
   - 必ず当事者企業の公式発表、JPCERT/CC、IPA、CISA、ベンダー公式セキュリティアドバイザリ等の**一次情報 URL** を `sourceUrl` に明記する。
   - 二次まとめサイトやSNS投稿のみを根拠に記事を作成しない。
3. **未公表事項の推測禁止:**
   - 侵入経路・原因・被害件数などが公式に公表されていない場合、推測や憶測で補完しない。
   - 「現時点で公表されていません」「現在、関係機関と連携して調査中です」など、未確定であることを明記する。
4. **統一された3セクション構成:**
   - デイリーニュース本文は必ず以下の3見出しで構成する（見出し名を変更・省略しない）:
     - `## 起きたこと`
     - `## 原因`
     - `## 対策`
   - 企業別インシデントJSONの各 `cases` 要素も `whatHappened` / `cause` / `countermeasure` を漏れなく記述する。

---

## 3. コンテンツスキーマ規約

### インシデント JSON（`src/content/incidents/domestic.json`, `global.json`）
各要素は以下のフィールドを持つ配列オブジェクトとする（`src/content.config.ts` で検証）:

- `id`: string（URLスラッグ・一意、英小文字とハイフン推奨）
- `rank`: positive integer（ランキング順位）
- `organization`: string（組織名）
- `sector`: string（業種）
- `catchcopy`: string（一覧表示用の簡潔な要約）
- `impactSummary`: string（詳細ヘッダー用のインパクト要約）
- `updatedAt`: string（`YYYY-MM-DD` 形式）
- `cases`: 1件以上の配列
  - `date`: string（`YYYY-MM-DD`）
  - `title`: string
  - `incidentType`: string
  - `whatHappened`: string
  - `cause`: string
  - `countermeasure`: string
  - `sourceUrl`: string（有効な URL）

### デイリーニュース Markdown（`src/content/news/YYYY-MM-DD-<slug>.md`）
フロントマターは以下のフィールドを持つ:

```yaml
---
title: "記事タイトル"
pubDate: 2026-12-16
organization: "関連企業・組織名（任意）"
category: "不正アクセス・情報漏洩" # 4種から選択
sourceUrl: "https://example.com/advisory"
---
```

`category` の許容値（厳密一致）:
- `不正アクセス・情報漏洩`
- `大規模障害・インフラ`
- `重大脆弱性・悪用確認`
- `脅威動向・その他`

---

## 4. 開発・検証コマンド

```bash
npm install
npm run dev      # ローカル開発サーバー
npm run build    # スキーマ検証を含む静的ビルド確認（PR作成前に必須）
npm run preview  # ビルド結果のローカル確認
```

- コンテンツ追加・変更後は必ず `npm run build` を実行し、Content Collections の Zod バリデーションとビルドがエラーなく通ることを確認すること。

---

## 5. デプロイ運用

- **動作確認・デザイン確認（GitHub Pages）:** `.github/workflows/deploy-pages.yml` により `main` ブランチへの push 時に `SITE_URL=https://augustaro.github.io`・`BASE_PATH=/augus_securia` で自動ビルド・デプロイされる。
- **本番運用（Cloudflare Pages）:** ビルドコマンド `npm run build`、出力ディレクトリ `dist`（`BASE_PATH` 未指定でルート `/` 配信）。本番ドメイン確定時は環境変数 `SITE_URL` を設定する。
