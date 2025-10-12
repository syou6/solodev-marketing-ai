# AI スタートパック JP - セットアップガイド

Next.js + Stripe を統合した、シンプルなランディングページ + 決済システムのスターターテンプレートです。買い切り商品の販売サイトの雛形として利用できます。

## 🎨 カスタマイズのヒント

- ブランド名・キャッチコピー・機能説明・FAQ・お問い合わせ文面などのテキストは `lib/siteConfig.ts` のプレースホルダーを変更するだけで一括更新できます。
  お問い合わせフォームは `/contact` に用意しており、送信先メールは `siteConfig.contactEmail` で設定できます。
- ビジュアルコンポーネント（button, card など）は `components/ui` 以下に生成済みの shadcn/ui を利用しています。必要に応じて追加コンポーネントを `npx shadcn add ...` で生成してください。
- `app/legal/terms`, `app/legal/privacy`, `app/legal/refund` にひな型ページを同梱しています。Stripe 審査や公開時には自社の情報に置き換えてください。

- LP のヒーローや価格説明は `siteConfig.hero` / `siteConfig.pricing` のテキストを調整してください。
- 連絡先やサポートアドレスも `siteConfig.contactEmail` に集約しています。
- カラーやフォントを変えたい場合は `tailwind.config.ts` の brand カラー、`styles/globals.css` のコメントを参考に上書きできます。

## ✅ 同梱機能

- Next.js App Router（TypeScript/Tailwind 構成）
- Stripe 買い切り決済 Checkout
- Resend 経由の購入完了メール送信
- 販売 LP 下地（ヒーロー/機能/価格セクション）
- お問い合わせフォーム
- 日本語 EULA・セットアップドキュメント

## 🛠 必要環境

- Node.js 18 以上
- npm または pnpm/yarn
- Stripe アカウント（買い切り商品の価格設定）
- Resend アカウント（購入者メール送信）

## 🚀 クイックスタート

```bash
npm install
cp .env.example .env.local
# .env.local を編集（下記参照）
npm run dev
```

http://localhost:3000 にアクセスすると LP を確認できます。

## 🔐 環境変数

`.env.example` を参考に `.env.local` を準備します。

| 変数名                                 | 用途                                                        |
| -------------------------------------- | ----------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`                 | Stripe リダイレクト用の URL。例: `http://localhost:3000`    |
| `NEXT_PUBLIC_PRICE_LABEL`              | LP に表示する料金ラベル（例: `¥5,980`）                     |
| `STRIPE_SECRET_KEY`                    | Stripe サーバーサイド API キー                              |
| `STRIPE_PRICE_ID`                      | Stripe で発行した買い切り商品の Price ID (`price_xxx`)      |
| `RESEND_API_KEY` / `RESEND_FROM_EMAIL` | お問い合わせフォーム送信用設定                              |
| `NEXT_PUBLIC_CONTACT_EMAIL`            | お問い合わせ先メールアドレス（例: `heartssh950@gmail.com`） |

## 💳 Stripe 連携（買い切り）

1. Stripe ダッシュボードで「プロダクト」→「価格」を作成し、`price_xxx` を取得します（例: 5,980 円の買い切り）。
2. `.env.local` の `STRIPE_PRICE_ID` に貼り付け（例: `STRIPE_PRICE_ID=price_5980`）。

## 📬 Resend 連携

1. Resend コンソールで API キーを発行し、`RESEND_API_KEY` と `RESEND_FROM_EMAIL` を設定。
2. 登録する送信アドレス（カスタムドメイン）を認証しておくと本番運用がスムーズです。

## 📦 ディレクトリ構成

```
ai-startpack-jp/
├── app/
│   ├── api/
│   │   └── stripe/
│   │       └── checkout/route.ts
│   ├── cancel/page.tsx
│   ├── dashboard/page.tsx
│   ├── success/page.tsx
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── Footer.tsx
│   ├── Header.tsx
│   └── Pricing.tsx
├── lib/
│   ├── resendClient.ts
│   └── siteConfig.ts
├── public/
│   ├── logo.svg
│   └── og-image.png
├── styles/
│   └── globals.css
├── LICENSE_JP.md
├── README_JP.md
├── next.config.js
├── package.json
├── postcss.config.js
├── tailwind.config.ts
└── tsconfig.json
```

## 🧾 決済フロー概要（買い切り）

1. `Pricing` コンポーネントでメールアドレスを入力し、`POST /api/stripe/checkout` が呼ばれます。
2. サーバー側で Stripe 買い切り Checkout Session を生成し、Stripe の決済画面へリダイレクト。
3. 決済成功後、`/success` ページにリダイレクトされます。
4. 決済キャンセル時は `/cancel` ページにリダイレクトされます。

## 🧪 テスト & 品質

- `npm run lint` で ESLint を実行できます。
- 本テンプレートにはユニットテストは含みません。必要に応じて Playwright や Vitest を追加してください。

## 📤 デプロイ

- Vercel へデプロイする場合、環境変数を Vercel プロジェクトにコピーします。
- Stripe / Resend の本番キー管理に注意してください。

---

💬 サポートやカスタマイズ相談は販売ページで受け付けています。
