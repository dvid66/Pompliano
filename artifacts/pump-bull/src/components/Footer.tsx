import React from "react";
import { ExternalLink } from "lucide-react";

const CA = "CH2amwcGDKTDcNy29nk5dhykPtB1Ls2nNqrMm4LHpump";

const LINKS = [
  { label: "X / TWITTER", href: "https://x.com/ThePompBull" },
  { label: "PUMP.FUN", href: "https://pump.fun/coin/CH2amwcGDKTDcNy29nk5dhykPtB1Ls2nNqrMm4LHpump" },
  { label: "JUPITER", href: "https://jup.ag/swap?sell=So11111111111111111111111111111111111111112&buy=CH2amwcGDKTDcNy29nk5dhykPtB1Ls2nNqrMm4LHpump" },
  { label: "DEXSCREENER", href: "https://dexscreener.com/solana/DR4nHueGFV6M9D3sEACyWwvt4ihhGKfQG3tyYKfXpump" },
];

export function Footer() {
  return (
    <footer
      className="w-full border-t-4 border-black flex flex-col items-center text-center px-6 md:px-16 py-16 gap-10"
      style={{ background: "#FFF8F3" }}
    >
      {/* Wordmark */}
      <div className="relative select-none">
        <div
          className="font-heading absolute inset-0 text-[#E8FF00]"
          style={{ fontSize: "clamp(3rem, 10vw, 7rem)", transform: "translate(4px,4px)", WebkitTextStroke: "3px #000", zIndex: 0, lineHeight: 1 }}
          aria-hidden="true"
        >
          $POMPLIANO
        </div>
        <div
          className="font-heading relative text-black"
          style={{ fontSize: "clamp(3rem, 10vw, 7rem)", zIndex: 1, lineHeight: 1 }}
        >
          $POMPLIANO
        </div>
      </div>

      {/* Contract */}
      <div
        className="border-4 border-black bg-white px-4 py-3 font-mono break-all text-center max-w-2xl w-full"
        style={{ boxShadow: "4px 4px 0 #000", fontSize: "clamp(9px, 1.8vw, 13px)" }}
      >
        CA: {CA}
      </div>

      {/* Links */}
      <div className="flex flex-wrap justify-center gap-4">
        {LINKS.map(({ label, href }, i) => (
          <a
            key={i}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 border-4 border-black px-5 py-2 font-heading text-xl transition-all hover:translate-x-[2px] hover:translate-y-[2px]"
            style={{ background: i % 2 === 0 ? "#E8FF00" : "#F7B6C8", boxShadow: "4px 4px 0 #000" }}
            data-testid={`link-footer-${i}`}
          >
            {label} <ExternalLink className="w-4 h-4 stroke-[2.5]" />
          </a>
        ))}
      </div>

      {/* Disclaimer */}
      <p
        className="font-sans font-medium text-black/50 max-w-3xl"
        style={{ fontSize: "clamp(11px, 1.5vw, 14px)", lineHeight: 1.7 }}
      >
        $POMPLIANO is a community meme coin inspired by Bitcoin education and DeFi culture. Not financial advice. Highly
        volatile. Entertainment purposes only. Do your own research. Past performance does not indicate future results.
      </p>

      <div className="font-heading text-xl text-black/60">THE PUMP BULL • 2026</div>
    </footer>
  );
}
