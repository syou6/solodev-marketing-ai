import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-100">
      <Header />
      <main className="flex flex-1 items-center justify-center px-6 py-16">
        <div className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-green-600">
            ✓
          </div>
          <h1 className="mt-6 text-3xl font-bold text-slate-900">決済が完了しました</h1>
          <p className="mt-4 text-slate-600">
            ご購入いただき、ありがとうございます。サービスをご利用いただけます。
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button asChild className="rounded-lg bg-brand px-6 py-3 text-base font-semibold text-white hover:bg-brand-dark">
              <Link href="/">ホームへ戻る</Link>
            </Button>
            <Button asChild variant="outline" className="rounded-lg border border-slate-200 px-6 py-3 text-base font-semibold text-slate-700 hover:border-brand hover:text-brand">
              <Link href="/contact">お問い合わせ</Link>
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
