---
name: daily-security-pr
description: Google Drive の Daily_Security_Buffer を参照し、厳格な選別基準を満たす重要セキュリティ事案のみを抽出し、src/content/news/ に記事Markdownを生成して GitHub Pull Request を自動作成する。Remote Automation による定期実行や日次ニュース取り込み時に使用する。
---

# Daily Security News PR Automation Skill

Google Drive 上の `Daily_Security_Buffer` に蓄積された一次情報メモ／収集データを読み込み、本サイトの厳格な編集基準を満たす事案のみを Markdown 記事化し、GitHub 上に Pull Request を作成する手順書。

記事のトーン＆マナーおよびスキーマ規約については、必ずリポジトリルートの `AGENTS.md` もあわせて遵守すること。

---

## ステップ 1: `Daily_Security_Buffer` の読み込み

1. まず `gdrive` CLI の利用可否を確認する（読み取り専用コマンド `gdrive readonly` のみを使用し、Google Drive 上のファイルを変更・削除しないこと）。
2. `Daily_Security_Buffer` を検索・確認する:
   ```bash
   gdrive readonly search --name-contains "Daily_Security_Buffer"
   ```
3. 対象が **フォルダ** の場合は配下の最新ファイルを確認し、**Google ドキュメント / スプレッドシート / テキスト** の場合は内容をエクスポートまたはダウンロードして読み取る:
   ```bash
   # フォルダの場合: 配下一覧を取得
   gdrive readonly ls <FOLDER_ID> --max 20

   # Google ドキュメントの場合: Markdown またはプレーンテキストで出力
   gdrive readonly export <FILE_ID> /tmp/daily_security_buffer.md --format md

   # Google スプレッドシートの場合: TSV で出力
   gdrive readonly export <FILE_ID> /tmp/daily_security_buffer.tsv --format tsv

   # 通常のテキスト / Markdown / JSON ファイルの場合: そのままダウンロード
   gdrive readonly download <FILE_ID> --out /tmp/daily_security_buffer.txt
   ```
4. 取得した内容から、直近の未処理トピック（日時・概要・関連組織・一次情報 URL）を一覧化する。

---

## ステップ 2: 厳格な選別基準と重複チェック

抽出した候補それぞれについて、**掲載対象か否かを厳格に判定する**。

### 掲載する事案（以下のいずれかに該当するもののみ）
- **実害が確認された事案:** 企業・自治体・インフラ事業者等における不正アクセス、情報漏洩、ランサムウェア被害、大規模なサービス障害・システム停止。
- **実攻撃での悪用が確認された重大脆弱性:** ベンダー公式発表、JPCERT/CC、IPA、CISA KEV 等で「すでに実攻撃での悪用（Exploited in the wild）が確認されている」と明記された影響の大きい脆弱性。
- **社会的影響が極めて大きい脅威動向:** 広範な国内・グローバル組織へ直ちに影響が及ぶサプライチェーン攻撃や大規模キャンペーン。

### 除外する事案（必ずスキップする）
- 定例セキュリティアップデート告知（例: 通常の月例 Patch Tuesday や定例ソフトウェア更新）のうち、実攻撃での悪用が確認されていないもの。
- 概念実証（PoC）や理論上の指摘にとどまる CVE 単体レポート、未悪用の脆弱性告知。
- 一次情報 URL（企業公式発表・CSIRT・ベンダー公式アドバイザリ等）が確認できない噂・推測ベースの情報。

### 重複チェックとスキップ判定
- `src/content/news/` 配下の既存記事およびオープン中の PR（`gh pr list --state open`）を確認し、同一事案がすでに取り込まれていないか照合する。
- **掲載基準を満たす新規事案が 0 件の場合は、ファイル変更・ブランチ作成・PR 作成を行わず、理由（該当事案なし / すべて既出）を簡潔に報告して正常終了する。**

---

## ステップ 3: ニュース Markdown 記事の作成

選別を通過した事案ごとに、以下の命名規則でファイルを作成する。

- **ファイルパス:** `src/content/news/YYYY-MM-DD-<slug>.md`
  - `YYYY-MM-DD`: 実行日または一次情報の公開日（JST 基準で統一）
  - `<slug>`: 英小文字・数字・ハイフンのみで構成する簡潔な識別子（例: `2026-12-17-acme-ransomware-outage.md`）

### フロントマター仕様（`src/content.config.ts` 準拠）

```markdown
---
title: "煽りのない落ち着いた事実ベースのタイトル"
pubDate: 2026-12-17
organization: "関連企業・組織名（特定できる場合のみ記載、不明・複数全般なら省略可）"
category: "不正アクセス・情報漏洩"
sourceUrl: "https://example.com/official-announcement"
---
```

`category` は以下の 4 値から厳密に 1 つ選ぶ:
- `不正アクセス・情報漏洩`
- `大規模障害・インフラ`
- `重大脆弱性・悪用確認`
- `脅威動向・その他`

### 本文構成（必須3見出し）

```markdown
## 起きたこと

発生日時・対象組織・確認されている被害や影響範囲を、一次情報に基づき簡潔に記述する。

## 原因

公式に公表されている原因（脆弱性・設定不備・認証情報の侵害など）を記述する。
未公表の場合は推測せず、「現時点で原因の詳細は公表されていません（調査中）。」と明記する。

## 対策

当事者組織が実施した措置、または利用者・システム管理者が取るべき推奨対応（修正版適用、回避策、パスワード変更、ログ確認等）を一次情報に沿って記述する。
```

### ライティングチェックリスト
- [ ] 煽り表現（「衝撃」「最悪」「緊急警告」等の過剰表現）がないか
- [ ] `sourceUrl` が有効な一次情報 URL か
- [ ] 未公表の事実を推測で補っていないか
- [ ] 本文が `## 起きたこと` / `## 原因` / `## 対策` の3見出し構成になっているか

---

## ステップ 4: ビルド検証

記事作成後、必ず Astro の静的ビルドを実行して Zod スキーマ検証とページ生成にエラーがないことを確認する。

```bash
npm run build
```

エラーが出た場合はフロントマター（特に `category` の表記ゆれ・`sourceUrl` の形式・日付形式）を修正し、再度 `npm run build` が成功するまで確認する。

---

## ステップ 5: ブランチ作成・Push・Pull Request 作成

1. 最新の `main` ブランチから新規ブランチを作成する（同日に既にブランチがある場合は `-2` 等の連番を付与する）:
   ```bash
   git checkout -b news/YYYY-MM-DD
   ```
2. 変更をステージしてコミットする:
   ```bash
   git add src/content/news/
   git commit -m "news: add daily security digest for YYYY-MM-DD"
   ```
3. リモートへ push する:
   ```bash
   git push -u origin news/YYYY-MM-DD
   ```
4. `gh pr create` で Pull Request を作成する:
   ```bash
   gh pr create \
     --base main \
     --title "news: デイリーセキュリティニュース追加 (YYYY-MM-DD)" \
     --body "$(cat <<'EOF'
   ## 概要
   Google Drive の `Daily_Security_Buffer` から選別基準を満たす重要セキュリティ事案を抽出し、デイリーニュース記事を追加しました。

   ## 追加記事一覧
   - `src/content/news/YYYY-MM-DD-<slug>.md` — タイトル（カテゴリ / 一次情報URL）

   ## 確認事項
   - [x] 一次情報 URL を明記
   - [x] `## 起きたこと` / `## 原因` / `## 対策` の3見出し構成
   - [x] `npm run build` 通過確認済み
   EOF
   )"
   ```
5. 作成した PR の URL と、追加した記事・スキップした候補の概要を報告して完了する。
