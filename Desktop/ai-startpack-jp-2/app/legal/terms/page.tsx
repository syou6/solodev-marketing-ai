import Link from "next/link";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const sections = [
  {
    title: "第1条（適用）",
    body: "この利用規約（以下、本規約）は、AIスタートパックJP（以下、本サービス）の利用条件を定めるものです。購入者は本規約に同意のうえ、本サービスを利用するものとします。",
  },
  {
    title: "第2条（商品の内容）",
    body: "本サービスは、Next.js + TypeScript + Tailwind CSS + Stripe + Resendを統合したWebアプリケーションテンプレート（ソースコード）を提供します。購入者は、ダウンロードしたソースコードを商用・非商用問わず自由に利用できます。",
  },
  {
    title: "第3条（禁止事項）",
    body: "以下の行為を禁止します。\n\n・本サービスのソースコードの再販・再配布\n・本サービスのリバースエンジニアリング\n・法令または公序良俗に反する行為\n・他の利用者または第三者の権利を侵害する行為\n・当社または第三者のサーバーに過度の負荷をかける行為",
  },
  {
    title: "第4条（利用料金と支払方法）",
    body: "本サービスの料金は5,980円（税込）の買い切り価格です。決済はStripe決済システムにより行われ、決済完了後即座にダウンロードが可能になります。\n\n・支払方法：クレジットカード、デビットカード\n・返金：商品の性質上、原則として返金は行いません\n・領収書：Stripeから自動送信されます",
  },
  {
    title: "第5条（免責事項）",
    body: "当社は、以下の場合について責任を負いません。\n\n・本サービスの利用により生じた損害\n・本サービスの停止・変更・中断により生じた損害\n・利用者の環境や設定による不具合\n・第三者サービス（Stripe、Resend等）の障害\n・故意または重過失がない限り、いかなる損害についても責任を負いません。",
  },
  {
    title: "第6条（知的財産権）",
    body: "本サービスに含まれるソースコード、ドキュメント、その他の知的財産権は、購入者に移転されます。ただし、本サービス自体の商標権、著作権等は当社に帰属します。",
  },
  {
    title: "第7条（サポート）",
    body: "購入後7日間は、メールによる技術サポートを提供します。\n\n・サポート内容：セットアップ支援、基本的な技術質問\n・サポート方法：heartssh950@gmail.com\n・対応時間：平日9:00-18:00（土日祝日を除く）",
  },
  {
    title: "第8条（準拠法・裁判管轄）",
    body: "本規約は日本法に準拠し、本サービスに関する紛争は、東京地方裁判所を第一審の専属的合意管轄とします。",
  },
];

export default function TermsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="section-shell flex-1 py-16">
        <div className="text-xs text-muted-foreground">
          <Link href="/" className="hover:text-foreground">
            ホーム
          </Link>
          <span className="mx-2">/</span>
          <span className="text-foreground">利用規約</span>
        </div>

        <article className="mt-8 space-y-8">
          <header className="space-y-3">
            <h1 className="text-3xl font-semibold text-foreground">利用規約</h1>
            <p className="text-sm text-muted-foreground">
              AIスタートパックJPの利用に関する規約です。ご購入前に必ずお読みください。
            </p>
          </header>

          {sections.map((section) => (
            <section key={section.title} className="space-y-2">
              <h2 className="text-base font-semibold text-foreground">{section.title}</h2>
              <p className="text-sm leading-6 text-muted-foreground whitespace-pre-line">{section.body}</p>
            </section>
          ))}

          <section className="space-y-2">
            <h2 className="text-base font-semibold text-foreground">特定商取引法に基づく表示</h2>
            <p className="text-sm leading-6 text-muted-foreground whitespace-pre-line">
              販売業者：AIスタートパックJP運営者
              所在地：東京都
              責任者：運営責任者
              連絡先：heartssh950@gmail.com
              商品名：AIスタートパックJP（ソースコード）
              価格：5,980円（税込）
              支払方法：クレジットカード、デビットカード
              支払時期：購入時
              商品の引き渡し時期：決済完了後即座
              返品・交換：商品の性質上、原則として返品・交換は不可
              最終更新日：2025年1月12日
            </p>
          </section>
        </article>
      </main>
      <Footer />
    </div>
  );
}
