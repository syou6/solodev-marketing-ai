import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { siteConfig } from "@/lib/siteConfig";
import { Button } from "@/components/ui/button";

export default function SuccessPage() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-100">
      <Header />
      <main className="flex flex-1 items-center justify-center px-6 py-16">
        <div className="w-full max-w-xl rounded-2xl border border-emerald-200 bg-white p-10 text-center shadow-sm">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
            ✓
          </div>
          <h1 className="mt-6 text-3xl font-bold text-slate-900">購入完了！</h1>
          <p className="mt-4 text-slate-600">
            AIスタートパックJPの購入が完了しました。下のボタンからZIPファイルをダウンロードしてください。
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Button asChild className="bg-emerald-600 hover:bg-emerald-700">
              <a href="/api/download/ai-startpack-jp.zip" download>
                📥 ZIPファイルをダウンロード
              </a>
            </Button>
            <Button asChild variant="outline">
              <Link href="/">ホームへ戻る</Link>
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
