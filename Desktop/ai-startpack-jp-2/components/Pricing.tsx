"use client";

import Link from "next/link";
import { useState } from "react";

import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { siteConfig } from "@/lib/siteConfig";
import { cn } from "@/lib/utils";

const priceDisplay = "¥5,980";

export function Pricing() {
  const [loading, setLoading] = useState(false);

  const handlePurchase = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({}),
      });

      const payload = (await response.json()) as { url?: string; error?: string };

      if (!response.ok || !payload.url) {
        throw new Error(payload.error ?? "決済ページを開けませんでした");
      }

      window.location.href = payload.url;
    } catch (error) {
      alert(error instanceof Error ? error.message : "決済リクエストに失敗しました");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="section-shell">
      <div className="grid gap-6 lg:grid-cols-[1.2fr,0.8fr]">
        <Card className="bg-background">
          <CardHeader>
            <div className="space-y-2">
              <CardTitle className="text-2xl">料金プラン</CardTitle>
              <CardDescription>{siteConfig.pricing.description}</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="rounded-2xl border border-border bg-slate-50 p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">Standard</p>
              <div className="mt-4 flex flex-wrap items-baseline gap-2">
                <span className="text-4xl font-semibold text-foreground">{priceDisplay}</span>
                <span className="text-sm text-muted-foreground">（買い切り）</span>
              </div>
              <p className="mt-3 text-sm text-muted-foreground">
                一度の購入で永続的にご利用いただけます。追加料金は一切かかりません。
              </p>
            </div>
            <ul className="grid gap-2 text-sm text-muted-foreground sm:grid-cols-2">
              {siteConfig.pricing.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-2">
                  <span className="mt-1 inline-flex h-2 w-2 rounded-full bg-foreground" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card className="bg-background">
          <CardHeader>
            <CardTitle className="text-xl">購入を開始</CardTitle>
            <CardDescription>
              ボタンをクリックしてStripe決済画面に進んでください。
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button
              className="w-full"
              onClick={handlePurchase}
              disabled={loading}
            >
              {loading ? "リダイレクト中..." : "購入する（¥5,980）"}
            </Button>
            <Link
              href="/contact"
              className={cn(buttonVariants({ variant: "outline", size: "default" }), "w-full justify-center")}
            >
              お問い合わせ
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
