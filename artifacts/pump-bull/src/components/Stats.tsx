import React from "react";

export function Stats() {
  return (
    <section className="w-full max-w-6xl mx-auto px-8 py-20 flex flex-col gap-8">
      <h2 className="font-heading text-5xl md:text-6xl flex items-center gap-4">
        ~ LIVE STATS <span className="w-3 h-3 bg-green-500 rounded-full inline-block border-2 border-black" />
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <StatCard label="PRICE" value="$0.000469" />
        <StatCard label="MARKET CAP" value="$468.7K" />
        <StatCard label="24H VOLUME" value="$1.44M" />
        <StatCard label="24H CHANGE" value="+691.0%" />
      </div>

      <div className="mt-8 border-4 border-black shadow-comic w-full h-[500px] overflow-hidden bg-white">
        <iframe 
          src="https://dexscreener.com/solana/DR4nHueGFV6M9D3sEACyWwvt4ihhGKfQG3tyYKfXpump?embed=1&loadChartSettings=0&chartLeftToolbar=0&chartTheme=light&theme=light&chartStyle=0&chartType=usd&interval=15"
          className="w-full h-full border-none"
          title="DexScreener Chart"
        />
      </div>
    </section>
  );
}

function StatCard({ label, value }: { label: string, value: string }) {
  return (
    <div className="bg-white border-4 border-black p-6 shadow-comic flex flex-col gap-2">
      <div className="font-sans text-sm font-bold tracking-widest text-black/60 uppercase">{label}</div>
      <div className="font-heading text-4xl md:text-5xl">{value}</div>
    </div>
  );
}
