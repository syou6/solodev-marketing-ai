import { NextResponse } from "next/server";
import Stripe from "stripe";

const secretKey = process.env.STRIPE_SECRET_KEY;
const priceId = process.env.STRIPE_PRICE_ID;

if (!secretKey) {
  console.warn("STRIPE_SECRET_KEY is not set. Stripe checkout route will throw when invoked.");
}

if (!priceId) {
  console.warn("STRIPE_PRICE_ID is not set. Subscription checkout cannot be created.");
}

const stripe = secretKey
  ? new Stripe(secretKey, {
      apiVersion: "2024-06-20",
    })
  : null;

export async function POST(request: Request) {
  if (!stripe) {
    return NextResponse.json(
      { error: "Stripe secret key is not configured." },
      { status: 500 },
    );
  }

  if (!priceId) {
    return NextResponse.json(
      { error: "Stripe price id is not configured." },
      { status: 500 },
    );
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

  // メールアドレスはStripeの決済画面で入力してもらう

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      metadata: {
        product: "AIスタートパックJP (One-time)",
      },
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      success_url: `${siteUrl}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl}/cancel`,
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("Stripe checkout session error", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Stripe checkout failed" },
      { status: 500 },
    );
  }
}
