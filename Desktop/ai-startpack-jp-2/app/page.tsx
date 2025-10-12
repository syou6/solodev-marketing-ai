import Link from "next/link";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Pricing } from "@/components/Pricing";
import { siteConfig } from "@/lib/siteConfig";
import { Button, buttonVariants } from "@/components/ui/button";

const normalizeAnchor = (href: string) => (href.startsWith("#") ? `/${href}` : href);

function Hero() {
  const { hero, highlights } = siteConfig;

  return (
    <section
      id="overview"
      className="border-b border-border bg-slate-50 scroll-mt-24"
    >
      <div className="section-shell flex flex-col items-center gap-12 py-20 text-center">
        <div className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
            {hero.eyebrow}
          </p>
          <h1 className="text-4xl font-semibold text-foreground sm:text-5xl">
            {hero.heading}
          </h1>
          <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">{hero.subheading}</p>
        </div>
        <div className="flex flex-wrap justify-center gap-4">
          <Button asChild className="rounded-full">
            <Link href={normalizeAnchor(hero.primaryCta.href)}>{hero.primaryCta.label}</Link>
          </Button>
          <Link
            href={normalizeAnchor(hero.secondaryCta.href)}
            className={buttonVariants({ variant: "outline", size: "default" })}
          >
            {hero.secondaryCta.label}
          </Link>
        </div>
        {highlights?.length ? (
          <div className="flex flex-wrap justify-center gap-4">
            {highlights.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-border bg-background px-6 py-4 text-center shadow-sm"
              >
                <span className="text-2xl font-semibold text-foreground">{item.value}</span>
                <p className="mt-1 text-xs uppercase tracking-wide text-muted-foreground">{item.label}</p>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}

function FeatureGrid() {
  if (!siteConfig.features.length) return null;
  return (
    <section id="features" className="section-shell py-16 scroll-mt-24">
      <div className="grid gap-6 md:grid-cols-2">
        {siteConfig.features.map((feature, index) => (
          <div
            key={`${feature.title}-${index}`}
            className="rounded-xl border border-border bg-background p-6 shadow-sm"
          >
            <span className="text-2xl">{feature.icon}</span>
            <h3 className="mt-3 text-lg font-semibold text-foreground">{feature.title}</h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function UseCases() {
  if (!siteConfig.useCases?.length) return null;
  return (
    <section id="use-cases" className="section-shell space-y-8 py-16 scroll-mt-24">
      <div className="max-w-2xl space-y-3">
        <h2 className="text-3xl font-semibold text-foreground">活用シーン</h2>
        <p className="text-sm text-muted-foreground">
          実際の利用シナリオを紹介するセクションです。項目は自由に編集・削除できます。
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {siteConfig.useCases.map((useCase, index) => (
          <div
            key={`${useCase.title}-${index}`}
            className="rounded-xl border border-border bg-background p-6 shadow-sm"
          >
            <h3 className="text-base font-semibold text-foreground">{useCase.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{useCase.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Faq() {
  if (!siteConfig.faq?.length) return null;
  return (
    <section id="faq" className="section-shell space-y-6 py-16 scroll-mt-24">
      <h2 className="text-3xl font-semibold text-foreground">FAQ</h2>
      <div className="space-y-4">
        {siteConfig.faq.map((item) => (
          <details key={item.question} className="rounded-xl border border-border bg-background p-5 shadow-sm">
            <summary className="cursor-pointer text-sm font-semibold text-foreground">
              {item.question}
            </summary>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function CallToAction() {
  return (
    <section className="section-shell py-20">
      <div className="rounded-3xl border border-border bg-background px-10 py-12 text-center shadow-sm">
        <h2 className="text-2xl font-semibold text-foreground">AIサービスの立ち上げを、シンプルに。</h2>
        <p className="mt-3 max-w-2xl text-sm text-muted-foreground">
          テキストやカラーを差し替えるだけで、自分たちのプロダクトサイトとして即利用できます。ご不明点があればお気軽にお問い合わせください。
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-4">
          <Button asChild className="rounded-full">
            <Link href="#pricing">今すぐ始める</Link>
          </Button>
          <Link
            href="/contact"
            className={buttonVariants({ variant: "outline", size: "default" })}
          >
            お問い合わせ
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1 space-y-0">
        <Hero />
        <FeatureGrid />
        <UseCases />
        <section id="pricing" className="py-16 scroll-mt-24">
          <Pricing />
        </section>
        <Faq />
        <CallToAction />
      </main>
      <Footer />
    </div>
  );
}
