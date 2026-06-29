import React from "react";

const TEXT = "PUMP IS POMPLIANO ★ THE POMP BULL ★ BITCOIN EDUCATION ★ DEFI MAXIMALIST ★ BUY $POMPLIANO ★ BULL MARKET IS BACK ★ CONVICTION ONLY ★ ";

export function Ticker({ direction = "left" }: { direction?: "left" | "right" }) {
  const repeated = TEXT.repeat(8);
  return (
    <div className="w-full overflow-hidden border-y-4 border-black" style={{ height: 64, background: "#E8FF00" }}>
      <div
        className={direction === "left" ? "animate-marquee-left" : "animate-marquee-right"}
        style={{ display: "flex", whiteSpace: "nowrap", willChange: "transform", height: 64, alignItems: "center" }}
      >
        <span className="font-heading text-black text-2xl md:text-3xl px-4" style={{ lineHeight: "64px", letterSpacing: "0.04em" }}>
          {repeated}
        </span>
        <span className="font-heading text-black text-2xl md:text-3xl px-4" style={{ lineHeight: "64px", letterSpacing: "0.04em" }} aria-hidden="true">
          {repeated}
        </span>
      </div>
    </div>
  );
}
