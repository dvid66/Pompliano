import React, { useState, useEffect } from "react";

const PAIR_ADDRESS = "CyTMmm817GD2fZFwPN31gJc8fHFUDpdzEPLwQyQ97jxN";

interface LiveStats {
  price: string;
  marketCap: string;
  volume24h: string;
  change24h: string;
}

function fmt(n: number | undefined, isCurrency = true, isPercent = false): string {
  if (n === undefined || n === null || isNaN(n)) return "—";
  if (isPercent) return (n >= 0 ? "+" : "") + n.toFixed(2) + "%";
  if (isCurrency) {
    if (n >= 1_000_000_000) return "$" + (n / 1_000_000_000).toFixed(2) + "B";
    if (n >= 1_000_000) return "$" + (n / 1_000_000).toFixed(2) + "M";
    if (n >= 1_000) return "$" + (n / 1_000).toFixed(1) + "K";
    return "$" + n.toFixed(6);
  }
  return n.toFixed(2);
}

export function Stats() {
  const [stats, setStats] = useState<LiveStats>({
    price: "Loading…",
    marketCap: "Loading…",
    volume24h: "Loading…",
    change24h: "Loading…",
  });
  const [live, setLive] = useState(false);

  useEffect(() => {
    async function fetchStats() {
      try {
        const res = await fetch(
          `https://api.dexscreener.com/latest/dex/pairs/solana/${PAIR_ADDRESS}`
        );
        const data = await res.json();
        const pair = data?.pairs?.[0] ?? data?.pair;
        if (pair) {
          setStats({
            price: fmt(parseFloat(pair.priceUsd)),
            marketCap: pair.marketCap ? fmt(pair.marketCap) : fmt(pair.fdv),
            volume24h: fmt(pair.volume?.h24),
            change24h: fmt(pair.priceChange?.h24, false, true),
          });
          setLive(true);
        }
      } catch {
        setStats({
          price: "—",
          marketCap: "—",
          volume24h: "—",
          change24h: "—",
        });
      }
    }
    fetchStats();
    const id = setInterval(fetchStats, 30_000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="w-full px-6 md:px-16 py-16 flex flex-col gap-8">
      <div className="flex items-center gap-4">
        <h2 className="font-heading text-5xl md:text-7xl">LIVE STATS</h2>
        <span
          title={live ? "Live data" : "Connecting…"}
          style={{
            display: "inline-block",
            width: 16,
            height: 16,
            borderRadius: "50%",
            background: live ? "#22c55e" : "#aaa",
            border: "2px solid #000",
            boxShadow: live ? "0 0 8px #22c55e" : "none",
            flexShrink: 0,
          }}
        />
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        <StatCard label="PRICE" value={stats.price} bg="#fff" icon="↗" />
        <StatCard label="MARKET CAP" value={stats.marketCap} bg="#F7B6C8" icon="$" />
        <StatCard label="24H VOLUME" value={stats.volume24h} bg="#E8FF00" icon="≋" />
        <StatCard
          label="24H CHANGE"
          value={stats.change24h}
          bg="#fff"
          icon="↑"
          highlight={stats.change24h.startsWith("+") ? "#22c55e" : stats.change24h.startsWith("-") ? "#ef4444" : undefined}
        />
      </div>

      {/* DexScreener embed — exact code provided by user */}
      <div
        className="w-full border-4 border-black overflow-hidden"
        style={{ boxShadow: "8px 8px 0 #000" }}
      >
        <div style={{ position: "relative", width: "100%", paddingBottom: "65%" }}>
          <iframe
            src={`https://dexscreener.com/solana/${PAIR_ADDRESS}?embed=1&loadChartSettings=0&trades=0&tabs=0&info=0&chartLeftToolbar=0&chartTheme=dark&theme=dark&chartStyle=0&chartType=usd&interval=15`}
            style={{ position: "absolute", width: "100%", height: "100%", top: 0, left: 0, border: 0 }}
            title="DexScreener Chart"
            allow="clipboard-write"
          />
        </div>
      </div>
    </section>
  );
}

function StatCard({
  label,
  value,
  bg,
  icon,
  highlight,
}: {
  label: string;
  value: string;
  bg: string;
  icon: string;
  highlight?: string;
}) {
  return (
    <div
      className="border-4 border-black p-5 md:p-6 flex flex-col gap-2"
      style={{ background: bg, boxShadow: "6px 6px 0 #000" }}
    >
      <div className="font-sans text-xs font-bold tracking-widest text-black/60 uppercase flex items-center gap-1">
        <span>{icon}</span> {label}
      </div>
      <div
        className="font-heading leading-none"
        style={{
          fontSize: "clamp(1.4rem, 3.5vw, 2.8rem)",
          color: highlight ?? "#000",
        }}
      >
        {value}
      </div>
    </div>
  );
}
