import React from "react";

export function Ticker({ direction = "left" }: { direction?: "left" | "right" }) {
  const text = "THE PUMP BULL IS HERE ★ $POMPLIANO ★ BITCOIN ★ PUMP IS POMPLIANO ★ THE PUMP BULL ★ ";
  
  return (
    <div className="w-full h-[60px] bg-primary border-y-4 border-black overflow-hidden flex items-center whitespace-nowrap">
      <div 
        className={`flex whitespace-nowrap font-heading text-4xl text-black ${direction === 'left' ? 'animate-marquee-left' : 'animate-marquee-right'}`}
        style={{ width: 'max-content' }}
      >
        <span>{text.repeat(10)}</span>
        <span>{text.repeat(10)}</span>
      </div>
    </div>
  );
}
