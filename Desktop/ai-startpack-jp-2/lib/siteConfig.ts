export const siteConfig = {
  name: "AIスタートパックJP",
  brandMark: "AI",
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "heartssh950@gmail.com",
  navigation: [
    { label: "概要", href: "#overview" },
    { label: "機能", href: "#features" },
    { label: "料金", href: "#pricing" },
    { label: "お問い合わせ", href: "/contact" },
  ],
  hero: {
    eyebrow: "AI SaaSを、最速でローンチ",
    heading: "コードを書くより、ビジネスを始めよう",
    subheading:
      "認証・課金・メール配信がすべて揃ったNext.js + Stripe + Resendのオールインワンテンプレート。環境変数を設定して、npm run devを打つだけ。あなたのAIサービスが今日から動き出す。",
    primaryCta: { label: "今すぐ購入する", href: "#pricing" },
    secondaryCta: { label: "デモを見る", href: "/dashboard" },
    badges: ["買い切り ¥5,980", "10分で起動"],
  },
  highlights: [
    { label: "開発時間削減", value: "74時間" },
    { label: "セットアップ時間", value: "10分" },
    { label: "対応技術", value: "5種類" },
  ],
  features: [
    {
      icon: "⚡",
      title: "10分で起動",
      description: "環境変数を設定してnpm run devするだけ。認証・課金・メール配信が最初から動きます。",
    },
    {
      icon: "💳",
      title: "Stripe決済完備",
      description: "Checkout、Webhook、購入履歴管理まで完全実装。買い切り・サブスク両対応。",
    },
    {
      icon: "📧",
      title: "Resend自動配信",
      description: "購入完了メール、お問い合わせフォーム。カスタムドメイン対応で本格運用可能。",
    },
    {
      icon: "🎨",
      title: "shadcn/uiデザイン",
      description: "モダンなUIコンポーネント。Tailwind CSS + TypeScriptでカスタマイズ自由自在。",
    },
  ],
  useCases: [
    {
      title: "個人開発者",
      description: "AI SaaSのMVPを最速でリリース。認証・課金の実装時間を74時間削減して、機能開発に集中できます。",
    },
    {
      title: "フリーランス",
      description: "受託案件のベーステンプレートとして活用。クライアント納品までの期間を大幅短縮。",
    },
    {
      title: "スタートアップ",
      description: "プロダクト開発の初期段階で、技術的な基盤を素早く構築。ユーザー獲得に集中できる環境を整備。",
    },
  ],
  pricing: {
    description:
      "買い切り価格でのご提供です。一度の購入で永続的にご利用いただけます。",
    bullets: [
      "✅ ソースコード完全提供（商用利用OK）",
      "✅ 永久アップデート対応",
      "✅ 日本語セットアップガイド付き",
      "✅ 購入後7日間サポート",
    ],
  },
  contact: {
    title: "お問い合わせ",
    description:
      "サービスに関するご質問・お見積り・導入相談など、お気軽にお問い合わせください。入力内容は Resend 経由でサイト管理者宛に送信されます。",
    successHeadline: "送信が完了しました",
    successMessage: "担当者より2営業日以内にご連絡いたします。",
    submitLabel: "送信する",
  },
  faq: [
    {
      question: "商用利用は可能ですか？",
      answer: "はい。自社SaaS・受託案件どちらでも利用可能です。再販・再配布は禁止ですが、クライアント納品はOKです。",
    },
    {
      question: "初期設定は難しいですか？",
      answer: "環境変数を設定してnpm run devするだけ。10分で起動します。購入後7日間のメールサポート付きです。",
    },
    {
      question: "アップデートはありますか？",
      answer: "永久アップデート対応。新機能追加やセキュリティ更新を無料で提供します。",
    },
    {
      question: "技術スタックは何ですか？",
      answer: "Next.js 14 + TypeScript + Tailwind CSS + Stripe + Resend + shadcn/ui。モダンな技術スタックで構築されています。",
    },
  ],
};

export type SiteConfig = typeof siteConfig;
