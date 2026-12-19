# Portfolio — 小山内 僚

日本語を既定とした、受託開発・Web制作の相談向けサイト。Astro 7 による静的サイト生成（SSG）で、Vercel にデプロイする。

- **デザイン正本**: [デジタル庁デザインシステム](https://design.digital.go.jp/)（トークンは `src/styles/tokens.css`）
- **テーマ**: ライト固定
- **多言語**: Astro 組み込み i18n。ルート `/` は `/ja/` へ送る。ヘッダーの JA / EN で `/ja/` と `/en/` を切り替える
- **コンタクト**: フォームなし。公式LINE とメールへ誘導（CSP の `form-action 'none'` を維持）

## 開発

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # dist/ に静的出力
npm run preview  # ビルド結果をローカル確認
npx astro check  # 型チェック
npm run qa       # ビルド後に全ルートのリンク・CTA・公式LINE / mailto・OGP を機械検証
```

Node.js 24 系が必要。

## アーキテクチャ（クリーンアーキテクチャの静的サイト翻訳）

依存の向きは「コンテンツ → ドメイン → 表示 → ルーティング」の一方向。

| 層 | パス | 役割 |
|---|---|---|
| ドメイン層 | `src/lib/` | 翻訳辞書・サイト定数・できること・実績・進め方・経歴 |
| 表示層 | `src/components/` `src/layouts/` | UI コンポーネント。デザイントークン（CSS 変数）のみ参照 |
| ルーティング層 | `src/pages/` | `[lang]/index.astro` が ja / en を静的生成 |

## コンテンツの更新方法

- **文言修正**: `src/lib/i18n/ui.ts` の辞書を編集（ja / en 両方）
- **できること・実績・進め方**: `src/lib/offerings.ts`
- **経歴・技術領域**: `src/lib/profile.ts`
- **デザイン調整**: `src/styles/tokens.css` の CSS 変数を編集

## セキュリティ

- `vercel.json` で CSP（`script-src 'self'` / `style-src 'self'` / `form-action 'none'`）・HSTS・`X-Content-Type-Options` 等のヘッダーを設定
- インラインスクリプト・インラインスタイル禁止（`astro.config.mjs` で外部ファイル出力を強制）
- 外部リソースの読み込みゼロ（フォントは `@fontsource/noto-sans-jp` でセルフホスト）
- ページ本体は SSG（静的生成）
- Dependabot（`.github/dependabot.yml`）で依存の脆弱性を自動検知

## デプロイ（Vercel）

リポジトリ: https://github.com/[REDACTED]/osanai-portfolio

1. [vercel.com/new](https://vercel.com/new) でこのリポジトリを Import（Framework は Astro が自動検出される。設定変更不要）
2. デプロイ完了後、発行された URL（`https://xxx.vercel.app`）を `astro.config.mjs` の `site` に設定して再 push（hreflang・canonical の正確化）
3. （任意）独自ドメインは Vercel → Settings → Domains から追加

本番反映は、プレビュー確認後に「本番に出して」と明示されたときだけ行う。
