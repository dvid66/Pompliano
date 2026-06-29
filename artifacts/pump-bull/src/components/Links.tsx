import React from "react";
import { ExternalLink, Rocket, BarChart2, ArrowLeftRight, Twitter } from "lucide-react";

const LINKS = [
  {
    label: "BUY ON PUMP.FUN",
    url: "https://pump.fun/coin/CH2amwcGDKTDcNy29nk5dhykPtB1Ls2nNqrMm4LHpump",
    bg: "#E8FF00",
    Icon: Rocket,
  },
  {
    label: "X COMMUNITY",
    url: "https://x.com/ThePompBull",
    bg: "#F7B6C8",
    Icon: Twitter,
  },
  {
    label: "VIEW CHART",
    url: "https://dexscreener.com/solana/DR4nHueGFV6M9D3sEACyWwvt4ihhGKfQG3tyYKfXpump",
    bg: "#fff",
    Icon: BarChart2,
  },
  {
    label: "SWAP ON JUPITER",
    url: "https://jup.ag/swap?sell=So11111111111111111111111111111111111111112&buy=CH2amwcGDKTDcNy29nk5dhykPtB1Ls2nNqrMm4LHpump",
    bg: "#fff",
    Icon: ArrowLeftRight,
  },
];

export function Links() {
  return (
    <section className="w-full px-6 md:px-16 py-16 flex flex-col gap-5">
      <h2 className="font-heading text-center" style={{ fontSize: "clamp(2.5rem, 7vw, 5rem)" }}>
        GET INVOLVED
      </h2>
      {LINKS.map(({ label, url, bg, Icon }, i) => (
        <a
          key={i}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          data-testid={`link-cta-${i}`}
          className="w-full flex items-center justify-between border-4 border-black transition-all hover:translate-x-[3px] hover:translate-y-[3px] group"
          style={{
            background: bg,
            boxShadow: "8px 8px 0 #000",
            minHeight: 80,
            padding: "0 28px",
          }}
        >
          <div className="flex items-center gap-4">
            <Icon className="w-7 h-7 md:w-9 md:h-9 stroke-[2.5]" />
            <span className="font-heading text-2xl md:text-4xl text-black">{label}</span>
          </div>
          <ExternalLink className="w-6 h-6 md:w-8 md:h-8 stroke-[2.5] opacity-70 group-hover:opacity-100" />
        </a>
      ))}
    </section>
  );
}
