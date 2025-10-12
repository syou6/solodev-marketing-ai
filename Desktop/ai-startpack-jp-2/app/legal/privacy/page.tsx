import Link from "next/link";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const sections = [
  {
    title: "1. 収集する情報",
    body: "当サービスでは、以下の個人情報を収集いたします。\n\n・決済情報：Stripe決済時に収集されるメールアドレス、決済情報\n・お問い合わせ情報：お問い合わせフォームから送信される氏名、メールアドレス、お問い合わせ内容\n・利用ログ：サービス利用状況、アクセスログ、IPアドレス",
  },
  {
    title: "2. 利用目的",
    body: "収集した個人情報は、以下の目的で利用いたします。\n\n・商品の提供および決済処理\n・お問い合わせへの回答\n・サービスの改善・開発\n・重要なお知らせの配信\n・不正利用の防止",
  },
  {
    title: "3. 第三者提供・委託",
    body: "当サービスでは、以下の第三者サービスを利用しており、必要に応じて個人情報を提供いたします。\n\n・Stripe：決済処理のため\n・Resend：メール送信のため\n・Vercel：ホスティングサービスのため\n\nこれらの第三者サービスは、それぞれのプライバシーポリシーに従って個人情報を適切に管理いたします。",
  },
  {
    title: "4. 保管期間・安全管理",
    body: "個人情報の保管期間は、利用目的の達成に必要な期間とします。また、以下の安全管理措置を講じています。\n\n・SSL/TLS暗号化による通信の保護\n・アクセス権限の適切な管理\n・定期的なセキュリティ監査\n・従業員への個人情報保護研修",
  },
  {
    title: "5. 利用者の権利",
    body: "個人情報の開示、訂正、削除、利用停止をご希望の場合は、以下の連絡先までお問い合わせください。\n\n・連絡先：heartssh950@gmail.com\n・対応期間：お問い合わせから7営業日以内\n\n本人確認を行った上で、合理的な範囲で対応いたします。",
  },
  {
    title: "6. Cookie・外部サービス",
    body: "当サービスでは、以下のCookieおよび外部サービスを利用しています。\n\n・Next.js：セッション管理のため\n・Stripe：決済処理のため\n\nCookieの設定は、お使いのブラウザで変更可能です。ただし、Cookieを無効にした場合、一部機能が利用できなくなる場合があります。",
  },
  {
    title: "7. 改定",
    body: "本プライバシーポリシーは、法令の変更やサービス内容の変更に伴い、必要に応じて改定いたします。改定時は、当サイト上で告知いたします。\n\n・最終更新日：2025年1月12日",
  },
];

export default function PrivacyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="section-shell flex-1 py-16">
        <div className="text-xs text-muted-foreground">
          <Link href="/" className="hover:text-foreground">
            ホーム
          </Link>
          <span className="mx-2">/</span>
          <span className="text-foreground">プライバシーポリシー</span>
        </div>

        <article className="mt-8 space-y-8">
          <header className="space-y-3">
            <h1 className="text-3xl font-semibold text-foreground">プライバシーポリシー</h1>
            <p className="text-sm text-muted-foreground">
              AIスタートパックJP（以下「当サービス」）における個人情報の取り扱いについて定めています。
            </p>
          </header>

          {sections.map((section) => (
            <section key={section.title} className="space-y-2">
              <h2 className="text-base font-semibold text-foreground">{section.title}</h2>
              <p className="text-sm leading-6 text-muted-foreground whitespace-pre-line">{section.body}</p>
            </section>
          ))}

          <section className="space-y-2">
            <h2 className="text-base font-semibold text-foreground">問い合わせ窓口</h2>
            <p className="text-sm leading-6 text-muted-foreground whitespace-pre-line">
              個人情報に関するお問い合わせは、以下までご連絡ください。

・メールアドレス：heartssh950@gmail.com
・対応時間：平日9:00-18:00（土日祝日を除く）
            </p>
          </section>
        </article>
      </main>
      <Footer />
    </div>
  );
}
