# AGENTS.md — portfolio-site

日英対応ポートフォリオサイト（Astro 7 / SSG / Vercel）。コーディングエージェント向けの規約。

## 必須ルール

- **デザイントークン**: 色・余白・角丸・タイポは `src/styles/tokens.css` の CSS 変数のみ使用する。ハードコード禁止。トークンの正本は [VoltAgent/awesome-design-md の linear.app/DESIGN.md](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/linear.app/DESIGN.md)
- **アクセント色は希少に**: lavender（`--color-primary`）はブランドマーク・主要 CTA・フォーカスリング・リンク強調のみ。背景やカード塗りに使わない
- **CSP 厳守**: インラインスクリプト（`is:inline` の新規追加）・インライン `style` 属性を書かない。描画前に必要なスクリプトは `public/` に外部ファイルとして置く
- **i18n**: UI 文言は `src/lib/i18n/ui.ts` の辞書経由のみ。ja / en 両方を必ず更新する
- **層の依存方向**: content → lib → components/layouts → pages の一方向を維持する
- **依存追加は最小限**: UI フレームワーク（React 等)を追加しない。静的サイトを維持する
- **プレビュー確認後にだけ本番へ出す**: `main` への merge / push、`vercel --prod`、本番URLへの直接反映は禁止。ユーザーがプレビュー（確認用URL）で見たあと、「本番に出して」と明示したときだけ本番へ入れる。プレビューが Vercel SSO（ログイン壁）で開けない場合も、勝手に本番へ出さない。ログインが必要な旨を案内し、本番反映は待つ
- **本番反映が終わったらプレビューを消す**: 本番デプロイ成功の直後に、その作業のプレビューURL（Vercel Preview）とマージ済みのプレビュー用ブランチを削除する。以降の案内・残すリンクは本番URLだけにする。スレッド内に残ったプレビューURLも使わない

## 本番反映・破壊操作の安全ガード
- エージェントはユーザーの明示許可なく `git push`、PR 作成、本番デプロイ（`vercel --prod`）を実行しない。`main` への merge / push と本番反映は、上の「プレビュー確認後にだけ本番へ出す」に従う。
- 秘密情報（API キー・トークン・`.env`・個人情報）をコード・コミット・ログへ残さない。

## 変更後の確認

```bash
npx astro check && npm run build
```

ビルド後、`dist/**/*.html` に `<script>` インライン出力がないことを確認する（CSP 違反防止）。
