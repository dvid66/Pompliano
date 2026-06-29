import React from "react";
import { Wallet, Send, Rocket, Zap } from "lucide-react";

const STEPS = [
  {
    step: "01",
    title: "GET SOLANA",
    desc: "You need a Solana wallet and some SOL. Phantom wallet works great. Takes five minutes — download it, set it up, you're done.",
    bg: "#E8FF00",
    Icon: Wallet,
  },
  {
    step: "02",
    title: "FUND YOUR WALLET",
    desc: "Buy SOL on any exchange — Coinbase, Kraken, Binance. Send it to your Phantom wallet address.",
    bg: "#F7B6C8",
    Icon: Send,
  },
  {
    step: "03",
    title: "HEAD TO PUMP.FUN",
    desc: "Go to pump.fun. Paste the contract address. Set slippage to 5-10%. This is fresh, so volatility is expected and that's the point.",
    bg: "#fff",
    Icon: Rocket,
  },
  {
    step: "04",
    title: "PUMP THE BULL",
    desc: "Click swap. Wait for confirmation. Welcome to the herd. You are now bullish on Pompliano. There is no going back.",
    bg: "#E8FF00",
    Icon: Zap,
  },
];

export function HowToBuy() {
  return (
    <section className="w-full px-6 md:px-16 py-16 flex flex-col gap-10">
      <h2 className="font-heading text-center" style={{ fontSize: "clamp(3rem, 8vw, 6rem)" }}>
        HOW TO BUY
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {STEPS.map(({ step, title, desc, bg, Icon }, i) => (
          <div
            key={i}
            className="border-4 border-black p-8 md:p-10 flex flex-col gap-5"
            style={{ background: bg, boxShadow: "8px 8px 0 #000" }}
            data-testid={`card-step-${i}`}
          >
            <div className="flex items-center gap-4">
              <div
                className="font-heading text-2xl px-4 py-1 border-4 border-black"
                style={{ background: "#000", color: "#E8FF00" }}
              >
                {step}
              </div>
              <Icon className="w-8 h-8 stroke-[2.5]" />
            </div>
            <h3 className="font-heading" style={{ fontSize: "clamp(2rem, 4vw, 3rem)", lineHeight: 1 }}>
              {title}
            </h3>
            <p className="font-sans font-medium text-black" style={{ fontSize: "clamp(15px, 1.8vw, 19px)", lineHeight: 1.65 }}>
              {desc}
            </p>
          </div>
        ))}
      </div>

      <a
        href="https://pump.fun/coin/CH2amwcGDKTDcNy29nk5dhykPtB1Ls2nNqrMm4LHpump"
        target="_blank"
        rel="noopener noreferrer"
        className="w-full flex items-center justify-center border-4 border-black font-heading text-3xl md:text-4xl transition-all hover:translate-x-1 hover:translate-y-1"
        style={{ background: "#E8FF00", boxShadow: "8px 8px 0 #000", minHeight: 88 }}
        data-testid="link-how-to-buy"
      >
        BUY $POMPLIANO NOW
      </a>
    </section>
  );
}
