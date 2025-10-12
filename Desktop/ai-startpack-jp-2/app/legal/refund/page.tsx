import Link from "next/link";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const items = [
  {
    title: "返金の可否",
    body: "AIスタートパックJPは、デジタル商品（ソースコード）の性質上、原則として返金は行いません。\n\nただし、以下の場合に限り、購入後7日以内であれば返金を検討いたします：\n・決済処理の重複\n・商品の重大な欠陥\n・当社の明らかな過失",
  },
  {
    title: "返金申請方法",
    body: "返金をご希望の場合は、以下の情報とともにheartssh950@gmail.comまでご連絡ください：\n\n・注文ID（Stripeから送信される領収書に記載）\n・購入時のメールアドレス\n・返金理由\n・購入日時\n\n申請期限：購入後7日以内",
  },
  {
    title: "返金処理期間",
    body: "返金申請が承認された場合、以下の期間で処理いたします：\n\n・審査期間：申請から3営業日以内\n・返金処理：承認から7営業日以内\n・反映期間：カード会社により異なります（通常1-2週間）",
  },
  {
    title: "返金対象外",
    body: "以下の場合は返金対象外となります：\n\n・購入後7日を経過した場合\n・ソースコードをダウンロード済みの場合\n・利用者の環境や設定による不具合\n・利用者の都合によるキャンセル\n・技術サポートの内容に満足できない場合",
  },
];

export default function RefundPolicyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="section-shell flex-1 py-16">
        <div className="text-xs text-muted-foreground">
          <Link href="/" className="hover:text-foreground">
            ホーム
          </Link>
          <span className="mx-2">/</span>
          <span className="text-foreground">返金ポリシー</span>
        </div>

        <article className="mt-8 space-y-6">
          <header className="space-y-3">
            <h1 className="text-3xl font-semibold text-foreground">返金ポリシー</h1>
            <p className="text-sm text-muted-foreground">
              AIスタートパックJPの返金に関するポリシーです。ご購入前に必ずお読みください。
            </p>
          </header>

          {items.map((item) => (
            <section key={item.title} className="space-y-2">
              <h2 className="text-base font-semibold text-foreground">{item.title}</h2>
              <p className="text-sm leading-6 text-muted-foreground whitespace-pre-line">{item.body}</p>
            </section>
          ))}
        </article>
      </main>
      <Footer />
    </div>
  );
}
