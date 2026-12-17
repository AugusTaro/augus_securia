---
name: "Document-First Anti-AI-Slop Design System (DADS Baseline)"
version: "0.2.0"
status: "draft-base"
philosophy: "Document-First / Digital Agency Design System (DADS) Baseline / Subtractive Design"
target: "Blogs, Technical Archives, Media, Documentation Sites (Astro / SSG / SSR)"
tokens:
  color:
    canvas:
      $value: "#ffffff"
      $type: "color"
      $description: "ページ全体の背景色（純白 #ffffff ベース）"
    surface:
      $value: "#ffffff"
      $type: "color"
      $description: "表や区切りブロックの背景面"
    surface-subtle:
      $value: "#f7f7f7"
      $type: "color"
      $description: "テーブルヘッダー、引用、コードブロック等の微細な無彩色面差"
    ink-primary:
      $value: "#1a1a1c"
      $type: "color"
      $description: "本文・見出しのメインインク色（DADS基準：純黒を避けつつ高コントラスト確保）"
    ink-secondary:
      $value: "#4d4d52"
      $type: "color"
      $description: "補足説明・キャプション・メタデータ"
    ink-muted:
      $value: "#6e6e75"
      $type: "color"
      $description: "日付・注釈・非活性テキスト（WCAG AA 4.5:1以上を必ず維持）"
    hairline:
      $value: "#e2e2e2"
      $type: "color"
      $description: "1pxの極細罫線・区切り線（カードや影の代替）"
    hairline-strong:
      $value: "#9e9ea3"
      $type: "color"
      $description: "テーブルヘッダー下線・フォーカス枠の補助線"
    accent:
      $value: "#0031d8"
      $type: "color"
      $description: "唯一のアクセントカラー（通常時は抑え、ホバー・フォーカス・重要アクションに限定使用）"
    accent-hover:
      $value: "#00239c"
      $type: "color"
      $description: "アクセントのホバー・アクティブ状態"
  typography:
    font-sans:
      $value: "\"Hiragino Kaku Gothic ProN\", \"Hiragino Sans\", \"BIZ UDPGothic\", \"Yu Gothic\", Meiryo, sans-serif"
      $type: "fontFamily"
      $description: "OS標準の和文ゴシック体（Webフォント非依存・老舗技術アーカイブの実務的質感）"
    font-mono:
      $value: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, \"Liberation Mono\", monospace"
      $type: "fontFamily"
      $description: "OS標準の等幅フォント（日付・数値・ID・CVE・コード表記用）"
    size-body:
      $value: "16px"
      $type: "dimension"
      $description: "本文の最小基準サイズ（DADS基準：16px以上）"
    line-height-body:
      $value: "1.7"
      $type: "number"
      $description: "日本語読み物本文の行高（DADS推奨 1.65〜1.75）"
    line-height-dense:
      $value: "1.3"
      $type: "number"
      $description: "一覧台帳・テーブル・高密度リストの行高"
    line-height-ui:
      $value: "1.0"
      $type: "number"
      $description: "ボタン・バッジ・単一行UI要素の行高"
    measure-body:
      $value: "42rem"
      $type: "dimension"
      $description: "1行あたり全角40文字前後（半角80文字目安）に収める本文最大幅"
  radius:
    none:
      $value: "0px"
      $type: "dimension"
      $description: "基本（テーブル・台帳リスト・区切り・画像枠）"
    sm:
      $value: "2px"
      $type: "dimension"
      $description: "インラインコード・タグ・入力欄の控えめな角丸"
    md:
      $value: "4px"
      $type: "dimension"
      $description: "ボタン等の最大許容角丸（これ以上は原則禁止）"
  shadow:
    none:
      $value: "none"
      $type: "shadow"
      $description: "原則としてドロップシャドウは使用しない"
  spacing:
    unit:
      $value: "4px"
      $type: "dimension"
      $description: "DADS準拠の4px/8pxグリッド基準"
    section-gap:
      $value: "64px"
      $type: "dimension"
      $description: "大セクション間の余白"
    block-gap:
      $value: "24px"
      $type: "dimension"
      $description: "段落・表・図版間の余白"
---

# DESIGN.md — ドキュメント中心主義・脱AI臭デザイン仕様（ベース）

## 1. 基本思想（Core Philosophy）

### 1.1 Webサイトは「ドキュメント」である（≠ SaaS / Webアプリ）
- ブログ、技術記事、アーカイブ、メディア、公式ドキュメントの本質は「読むための文書（Document）」であり、操作パネル（Webアプリ）ではない。
- AIが反射的に出力するSaaS向けUI部品（浮遊カード、影、タブ切替、ピルバッジ、グラデーション）を文書へ当てはめると、外在的認知負荷と「誰も意思決定していない量産品感（AI slop）」が生じる。
- 目指す快適さの正体は「ドキュメントとしての誠実さ（Document Integrity）」である。URLを開いた瞬間に余計な演出なく完成された文書が静かに立ち上がり、ページの地肌に直接テキスト・表・画像が流れる構造を最優先とする。

### 1.2 デジタル庁デザインシステム（DADS）をベースライン（床）にする
- 独自の装飾センスに頼らず、**DADSの可読性・コントラスト比・日本語組版・余白の数値基準を「最低ライン（床）」として徹底適用**する。
- DADS由来の「やや硬い・行政的・無味乾燥」な印象は、AI臭（胡散臭い量産テンプレート感）の対極にある「誠実さ・信頼感」として機能する。

### 1.3 制作プロセス：無味乾燥スタート＋引き算の美学
1. **Phase 1（無味乾燥な骨格）**：ファースト出力では装飾ゼロ・左揃え・1px罫線・素直な見出し／リスト／HTMLテーブルのみで組み上げる。この段階でダミーデータではなく**実データを3〜5件投入**する（実データの文字数のバラつきや固有名詞だけでテンプレ感の半分は消える）。
2. **Phase 2（局所的な足し算）**：無味乾燥な状態が完成してから、必要な要素だけを1〜2点だけ足す。
   - 見た目の味変：アクセントカラー1色の差し替え、またはブランド固有のシグネチャー要素を**1つだけ**配置（例：テキスト波形区切り、左端の進捗目盛りなど）。
   - 機能の足し算：読者の理解や実務を直接助ける局所的インタラクションのみ（プログレッシブ・エンハンスメント。例：料金試算スライダー、Copy as Markdown、表ソート）。基本の読書体験はJavaScriptなしでも成立させる。

---

## 2. 配色・質感ルール（Color & Surface）

### 2.1 配色制約
- **モノクロ基調（白／オフホワイト地＋濃いインク色）＋意図して選んだアクセント1色のみ**。
- アクセントカラーの使用面積は画面全体の **5%以内** を目安とし、リンク・主要アクション・重要な見出し印など機能的意味のある箇所に限定する。
- すべての色指定はセマンティックCSS変数経由で行い、コンポーネント内での生HEX値・色名直書きを禁止する。
- 本文・補足テキストはすべてWCAG AA（コントラスト比 4.5:1 以上）を満たす。

### 2.2 境界線・角丸・影
- 情報の区切りは「カード＋影」ではなく、**余白**と**1pxの極細罫線（`var(--color-hairline)`）**で行う。
- `box-shadow` は原則 **`none`**。
- 角丸（`border-radius`）は **`0px`（直角）を基本**とし、ボタンや入力欄でも最大 **`4px`** まで。`rounded-lg` 以上の大きな角丸や、装飾目的のピル型（`rounded-full`）は禁止。
- 背景グラデーション、文字グラデーション、グラスモーフィズム（`backdrop-blur` の装飾利用）、発光（Glow）エフェクトは全面禁止。

---

## 3. タイポグラフィ・日本語組版基準（DADS準拠）

### 3.1 書体選定（脱モダン・実務書体方針）
- `IBM Plex Sans JP` や `Inter` のような「モダンで幾何学的、線が均一なテック系Webフォント」自体が SaaS / AI 生成テンプレートの記号になりやすいため、原則として**あえてモダンでない実務的・古典的・見慣れた書体**を選ぶ。
- 書体は **和文1書体（または見出し明朝＋本文ゴシック）＋等幅1書体** に厳格制限する。
- アーカイブ・ドキュメント用途の推奨パターン（試す順番の目安）:
  1. **完全OS標準フォント（現行デフォルト・Webフォント読み込みゼロ）**: 読者の端末に馴染みのあるシステムフォントに委ね、老舗技術アーカイブ・Wikipedia 的な安心感と高速表示を両立する。
     - `--font-sans: "Hiragino Kaku Gothic ProN", "Hiragino Sans", "BIZ UDPGothic", "Yu Gothic", Meiryo, sans-serif;`
     - `--font-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace;`
  2. **見出しだけ明朝体 ＋ 本文は素朴なゴシック（新聞・白書・研究アーカイブ感）**: さらに重厚な紙面・台帳感を出したい場合の次手。OS標準明朝（`"Hiragino Mincho ProN", "Yu Mincho", "YuMincho", Georgia, serif`）または `Shippori Mincho` / `Zen Old Mincho` を見出しに限定適用する。
  3. **BIZ UDPGothic / 游ゴシック主軸（行政白書・印刷マニュアル感）**: 装飾性ゼロのUD書体で DADS ベースラインの誠実な資料感を強調する。

### 3.2 日本語組版の数値基準
| 項目 | 基準値・CSS指定 | 意図・注意点 |
|---|---|---|
| 本文サイズ | `16px`（`1rem`）以上 | 可読性の下限。キャプション・注釈でも `12px` 以上を維持 |
| 行高（本文） | `line-height: 1.65〜1.75`（標準 `1.7`） | 日本語の高密度な文字組みでの視線迷子を防ぐ（`1.4` 以下は詰まった量産感の原因） |
| 行高（一覧・表） | `line-height: 1.25〜1.35` | 台帳・一覧のスキャン性を高める |
| 行高（単一行UI） | `line-height: 1.0` | ボタン・ラベルの縦ズレを防ぐ |
| 1行文字数 | 全角 **40文字前後**（`max-width: 42rem` 目安） | 大画面でのコンテンツ分散と視線移動の疲労を防ぐ |
| 字間 | `letter-spacing: 0〜0.02em` | 過度な詰め・広げを避ける |
| 改行・約物 | 見出しに `text-wrap: balance` / `word-break: auto-phrase` | `font-feature-settings: "palt"` は見出し限定（小さい本文への一律適用は可読性を損ねるため避ける） |
| 数値・日付・ID | `font-variant-numeric: tabular-nums` または等幅フォント | 日付（`2026-12-16`）・順位・件数・CVE番号・スコアの縦軸を揃え、台帳としての信頼感を出す |

### 3.3 見出し・リンク表現
- 見出しはサイズと余白で階層を作り、**1語だけ色を変える・グラデーションをかける・イタリック化する・見出し上に小さなピル型アイブロウ（`New` / `Featured`）を置く** 表現は禁止。
- 本文中のリンクは、明確な下線（`text-decoration: underline` ＋ `text-underline-offset` 調整）を基本とし、インク色＋下線またはアクセント色＋下線で「押せる文書リンク」であることを静かに示す。

---

## 4. レイアウトと情報構造（Layout & IA）

### 4.1 視線軸とアライメント
- **左揃え基調**を徹底する（F字型視線スキャンに沿ったアンカー確保）。
- ヒーロー・見出し・本文・CTAをすべて中央揃えにするテンプレート構造は禁止。

### 4.2 カード地獄・アプリ風構造の回避
- **均等幅の3列アイコンカード（`grid-cols-3`）**、**カードの入れ子（カードの中にカード）**、固定テンプレ順序（Hero → 3 Cards → 3 Steps → Testimonials → FAQ → CTA）を禁止する。
- 一覧・ランキング・比較データはカードに閉じ込めず、以下のドキュメント構造で表現する：
  - **共有1px罫線の台帳リスト（Ledger List）**
  - **セマンティックHTMLテーブル（`<table>`）**
  - **日付左寄せの時系列リスト**
  - **スラッシュ区切り等の高密度インデックス**
- カテゴリ分けのためにアプリ風のタブ切替で情報を隠蔽する設計は避け、**素直なセクション分割**または**URLパス分け（パンくずリスト・RSS含む標準ハイパーテキスト作法）**を優先する。

### 4.3 情報重要度に応じた視覚リズム
- ページ内の全セクションを同じ箱・同じ密度で反復しない。
- 「最新1件のみリード文・図版付きで少し大きく見せ、それ以降は高密度な台帳一覧にする」「本文ブロックとHTML比較表を交互に配置する」など、情報の重要度と性質に応じて密度にコントラストをつける。

---

## 5. アイコン・画像・モーション・実在性（Craft & Proof）

### 5.1 アイコンと図版
- UIアイコン代わりの**絵文字（✨🚀🔒🔥 等）は全面禁止**。
- アイコンが必要な場合のみ、線幅を統一したSVGアイコンセット（Phosphor Icons または Lucide）を必要最小限に限定使用する。
- 画像は**実物写真・実スクリーンショット・一次データの図表**のみ。実体のない浮遊ダッシュボード画像、偽のブラウザ枠（信号機ドット）、スマホモックアップ枠、無意味なステータスドット（緑の点滅点等）は禁止。画像に枠をつける場合は1px細線まで。

### 5.2 モーションとインタラクション
- **基本は静的（無演出）**。ホバーでカードが浮き上がる（`translate-y`）、スクロール連動の過剰なフェードイン、バウンス／弾性イージング、入退場の `ease-in`、`transition: all` は禁止。
- UIの応答フィードバックが必要な場合のみ **`ease-out`** かつ低負荷プロパティ（`opacity` / `color` / `background-color`）に限定し、`prefers-reduced-motion: reduce` を必須実装する。

### 5.3 コンテンツの実在性（Swap Test 耐性）
- 「競合や別サイトのロゴに差し替えても成立する（Swap Test失格）」抽象コピー（「シームレス」「次世代」「業務を効率化」等）を禁止する。
- 架空の社名（`サンプル株式会社` / `Example Corp`）・架空の導入ロゴ・根拠のない実績数値（`99.9%` 等）・送信しない偽フォーム・意味のないニュースレター登録欄を生成しない。
- 一次情報・出典URL・実測数値・調査日・制約事項や限界を率直に記述する。

---

## 6. エージェント向け禁止（DO NOT）vs. 推奨（DO）マトリクス

※「禁止のみ」ではAIが別の確率的既定値へ逃げるため、必ず代替案（DO）と対で適用する。

| 領域 | 禁止（DO NOT） | 推奨代替案（DO） |
|---|---|---|
| 配色 | Tailwind既定の `indigo`/`violet`/`purple`、グラデーション、グラスモーフィズム、生HEX直書き | 白/オフホワイト地＋濃灰インク＋アクセント1色（5%以内）。すべてセマンティックCSS変数経由 |
| 枠・影・角丸 | `box-shadow`、`4px`超の角丸（`rounded-lg`以上）、ピル型バッジ、発光 | `shadow: none`、`1px` 極細罫線（`var(--color-hairline)`）、角丸 `0px`（最大 `4px`） |
| レイアウト | 全要素中央揃え、3列均等アイコンカード、カード入れ子、アプリ風タブ隠蔽 | 左揃え基調、共有1px罫線の台帳リスト、HTMLテーブル、セクション分割／URLパス分け |
| 日本語組版 | Inter 700＋狭字間、3書体以上、見出し1語着色・イタリック、行高1.4以下 | 和文1＋等幅1、本文16px以上、行高1.65〜1.75、1行全角40文字目安、数値/日付に `tabular-nums` |
| アイコン・画像 | 絵文字アイコン、見出し上ピルラベル、偽ブラウザ枠、架空ダッシュボード画像 | Phosphor / Lucide の統一線幅SVG（最小限）、実写真・実スクショ・一次データ図表 |
| モーション | `ease-in`、バウンス、`transition: all`、ホバー跳ね上がり、スクロール多用 | 基本無演出。必要時のみ `ease-out`＋対象プロパティ限定＋`prefers-reduced-motion` 必須 |
| コピー・データ | 抽象コピー、ダミー社名、均質な文長の偽データ、偽フォーム | 実データ3〜5件先行投入、一次情報・出典・制約事項の明記、標準的なリンク・RSS・パンくず |

---

## 7. 機械的強制と検証パイプライン（Mechanical Enforcement）

散文ルールだけではエージェントの既定値回帰を防げないため、以下の多層ゲートで機械的にブロックする。

### 7.1 第1層：Tailwind CSS v4 `@theme` による物理ロックアウト
デフォルトのカラーパレット・影・大きな角丸を `initial` で消去し、AIが反射的にクラスを書いても存在しない状態を作る。

```css
@import "tailwindcss";

@theme {
  /* 既定デフォルトへの逃避を物理的に封じる */
  --color-*: initial;
  --shadow-*: initial;
  --radius-*: initial;

  /* 許可トークンのみ定義 */
  --color-canvas: #ffffff;
  --color-surface: #ffffff;
  --color-surface-subtle: #f7f7f7;
  --color-ink-primary: #1a1a1c;
  --color-ink-secondary: #4d4d52;
  --color-ink-muted: #6e6e75;
  --color-hairline: #e2e2e2;
  --color-hairline-strong: #9e9ea3;
  --color-accent: #0031d8;
  --color-accent-hover: #00239c;

  --radius-none: 0px;
  --radius-sm: 2px;
  --radius-md: 4px;

  --font-sans: "Hiragino Kaku Gothic ProN", "Hiragino Sans", "BIZ UDPGothic", "Yu Gothic", Meiryo, sans-serif;
  --font-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace;
}
```
