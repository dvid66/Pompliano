import React from "react";
import heroImg from "@assets/file_0000000091b87243802356e114b7fb20_1782774536258.png";

export function Hero() {
  return (
    <section className="w-full flex flex-col items-center text-center px-6 md:px-16 py-16 md:py-24 gap-8 md:gap-12">

      <div
        className="font-heading text-xl md:text-2xl px-8 py-3 border-4 border-black"
        style={{ background: "#F7B6C8", boxShadow: "6px 6px 0 #000", borderRadius: 999 }}
      >
        SOLANA • PUMP.FUN
      </div>

      <div className="relative flex items-center justify-center">
        <img
          src={heroImg}
          alt="The Pump Bull"
          data-testid="img-hero-bull"
          style={{
            width: "min(85vw, 460px)",
            aspectRatio: "1",
            objectFit: "cover",
            border: "4px solid #000",
            borderRadius: 28,
            boxShadow: "10px 10px 0 #000",
            display: "block",
          }}
        />
      </div>

      <div className="relative select-none">
        <div
          className="font-heading leading-none text-[#E8FF00] absolute inset-0"
          style={{
            fontSize: "clamp(4rem, 13vw, 10rem)",
            transform: "translate(5px, 5px)",
            WebkitTextStroke: "4px #000",
            zIndex: 0,
          }}
          aria-hidden="true"
        >
          $POMPLIANO
        </div>
        <h1
          className="font-heading leading-none text-black relative"
          style={{ fontSize: "clamp(4rem, 13vw, 10rem)", zIndex: 1 }}
        >
          $POMPLIANO
        </h1>
      </div>

      <p
        className="font-sans font-medium text-black max-w-2xl"
        style={{ fontSize: "clamp(16px, 2.2vw, 22px)", lineHeight: 1.6 }}
      >
        Anthony Pompliano built one of crypto's strongest voices around Bitcoin, financial education and long-term
        conviction. The Pump Bull brings that mindset into meme culture. Built by the community. Powered by Bitcoin
        believers. Ready for the next cycle.
      </p>

      <div
        className="w-full max-w-3xl border-4 border-black p-8 md:p-12 text-left"
        style={{ background: "#fff", boxShadow: "8px 8px 0 #000" }}
      >
        <div className="font-heading text-2xl md:text-3xl mb-2" style={{ color: "#ff1493" }}>
          WHY THE POMP BULL?
        </div>
        <p className="font-sans font-medium text-black" style={{ fontSize: "clamp(15px, 2vw, 20px)", lineHeight: 1.7 }}>
          Pump. That word is so Pompliano. From the pump cycles of crypto markets to the pumped-up confidence of a bull
          run — it all flows through this one name. Anthony Pompliano built a following on Bitcoin education, financial
          independence, and cutting through the noise of mainstream finance. This coin carries that energy.
          <br />
          <br />
          The Pomp Bull runs every market. Open-road highways of capital. The bull market is back, and it knows only one
          direction: up. And yes, this is commentary on all the noise in crypto. We are aware. We are amused. We are
          still buying.
        </p>
      </div>
    </section>
  );
}
