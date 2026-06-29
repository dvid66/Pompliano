import React from "react";
import heroImg from "@assets/file_0000000091b87243802356e114b7fb20_1782774536258.png";

export function Hero() {
  return (
    <section className="w-full flex flex-col items-center justify-center px-8 py-20 gap-10">
      <div className="bg-[#F7B6C8] border-4 border-black rounded-full px-6 py-2 shadow-comic font-heading text-xl md:text-2xl">
        SOLANA • PUMP.FUN
      </div>

      <img 
        src={heroImg} 
        alt="The Pump Bull" 
        className="w-[85vw] max-w-[400px] aspect-square object-cover border-4 border-black rounded-[28px] shadow-comic"
      />

      <div className="relative">
        <h1 className="font-heading text-[clamp(4rem,12vw,10rem)] leading-none text-black relative z-10 select-none">
          $POMPLIANO
        </h1>
        <div 
          className="absolute inset-0 font-heading text-[clamp(4rem,12vw,10rem)] leading-none text-[#E8FF00] z-0 select-none"
          style={{ transform: "translate(4px, 4px)", WebkitTextStroke: "4px black" }}
          aria-hidden="true"
        >
          $POMPLIANO
        </div>
      </div>

      <p className="max-w-[600px] text-center text-[16px] md:text-[20px] lg:text-[24px] font-medium text-black">
        Anthony Pompliano built one of crypto's strongest voices around Bitcoin, financial education and long-term conviction. The Pump Bull brings that mindset into meme culture. Built by the community. Powered by Bitcoin believers. Ready for the next cycle.
      </p>
    </section>
  );
}
