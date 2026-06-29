import React from "react";

export function Footer() {
  return (
    <footer className="w-full bg-[#FFF8F3] border-t-4 border-black py-16 px-8 flex flex-col items-center gap-8 text-center">
      <div className="font-heading text-5xl md:text-6xl">$POMPLIANO</div>
      <div className="font-mono text-sm md:text-base border-4 border-black bg-white px-4 py-2 break-all max-w-2xl">
        Contract: CH2amwcGDKTDcNy29nk5dhykPtB1Ls2nNqrMm4LHpump
      </div>
      
      <div className="flex flex-wrap justify-center gap-6 font-heading text-2xl underline decoration-2 underline-offset-4">
        <a href="https://x.com/ThePompBull" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">X COMMUNITY</a>
        <a href="https://pump.fun/coin/CH2amwcGDKTDcNy29nk5dhykPtB1Ls2nNqrMm4LHpump" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">PUMP.FUN</a>
        <a href="https://jup.ag/swap?sell=So11111111111111111111111111111111111111112&buy=CH2amwcGDKTDcNy29nk5dhykPtB1Ls2nNqrMm4LHpump" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">JUPITER</a>
        <a href="https://dexscreener.com/solana/DR4nHueGFV6M9D3sEACyWwvt4ihhGKfQG3tyYKfXpump" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">DEXSCREENER</a>
      </div>

      <p className="max-w-3xl font-sans text-xs md:text-sm text-black/60 font-medium">
        $POMPLIANO is a community meme coin with no intrinsic value or expectation of financial return. For entertainment purposes only. Always DYOR.
      </p>

      <div className="font-heading text-xl mt-8">
        THE PUMP BULL • 2026
      </div>
    </footer>
  );
}
