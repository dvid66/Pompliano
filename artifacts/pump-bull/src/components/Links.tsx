import React from "react";
import { ExternalLink } from "lucide-react";

export function Links() {
  const links = [
    { label: "BUY ON PUMP.FUN", url: "https://pump.fun/coin/CH2amwcGDKTDcNy29nk5dhykPtB1Ls2nNqrMm4LHpump", color: "#E8FF00" },
    { label: "X COMMUNITY", url: "https://x.com/ThePompBull", color: "#F7B6C8" },
    { label: "DEXSCREENER", url: "https://dexscreener.com/solana/DR4nHueGFV6M9D3sEACyWwvt4ihhGKfQG3tyYKfXpump", color: "#FFFFFF" },
    { label: "JUPITER", url: "https://jup.ag/swap?sell=So11111111111111111111111111111111111111112&buy=CH2amwcGDKTDcNy29nk5dhykPtB1Ls2nNqrMm4LHpump", color: "#FFFFFF" }
  ];

  return (
    <section className="w-full max-w-4xl mx-auto px-8 py-20 flex flex-col gap-6">
      {links.map((link, i) => (
        <a 
          key={i}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex items-center justify-between border-4 border-black shadow-comic p-6 hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all"
          style={{ backgroundColor: link.color }}
        >
          <span className="font-heading text-3xl md:text-4xl text-black">{link.label}</span>
          <ExternalLink className="w-8 h-8 md:w-10 md:h-10 text-black stroke-[3]" />
        </a>
      ))}
    </section>
  );
}
