import React from "react";

export function HowToBuy() {
  return (
    <section className="w-full max-w-6xl mx-auto px-8 py-20 flex flex-col gap-12">
      <h2 className="font-heading text-6xl md:text-7xl text-center">HOW TO BUY</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <StepCard 
          step="1" 
          title="GET A WALLET" 
          desc="Download Phantom or Solflare wallet. Set it up. Done." 
          color="#E8FF00" 
        />
        <StepCard 
          step="2" 
          title="GET SOL" 
          desc="Buy SOL on any major exchange. Coinbase, Binance, Kraken." 
          color="#F7B6C8" 
        />
        <StepCard 
          step="3" 
          title="CONNECT" 
          desc="Visit Pump.fun or Jupiter. Connect your wallet. Find $POMPLIANO." 
          color="#FFFFFF" 
        />
        <StepCard 
          step="4" 
          title="BUY $POMPLIANO" 
          desc="Swap SOL for $POMPLIANO. You're now part of the herd." 
          color="#E8FF00" 
        />
      </div>
    </section>
  );
}

function StepCard({ step, title, desc, color }: any) {
  return (
    <div 
      className="border-4 border-black p-8 shadow-comic flex flex-col gap-4"
      style={{ backgroundColor: color }}
    >
      <div className="font-heading text-2xl border-4 border-black w-fit px-3 py-1 bg-white">
        STEP {step}
      </div>
      <h3 className="font-heading text-4xl">{title}</h3>
      <p className="font-sans text-xl font-medium">{desc}</p>
    </div>
  );
}
