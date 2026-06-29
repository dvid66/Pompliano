import React from "react";
import heroLore from "@assets/file_00000000ab0471f4b9bd80404a21590f_1782774536972.png";
import ch1 from "@assets/file_0000000091b87243802356e114b7fb20_1782774536258.png";
import ch2 from "@assets/file_000000002e087243b9b3ade9eed8d6fd_1782774536474.png";
import ch3 from "@assets/file_0000000032107246affab6d2bfbf6bfe_1782774536713.png";
import ch4 from "@assets/file_00000000ccb071f4988e88b6babda3a8_1782774536808.png";

const CHAPTERS = [
  {
    num: "01", status: "COMPLETE", statusBg: "#E8FF00",
    title: "THE AWAKENING",
    desc: "Bitcoin changes everything. Conviction begins here. One podcast, one book, one block at a time. The bull first understood money when it learned about Bitcoin — not the price, the philosophy.",
    img: ch1,
  },
  {
    num: "02", status: "IN PROGRESS", statusBg: "#F7B6C8",
    title: "THE PUMP",
    desc: "The market wakes up. Conviction spreads. The herd grows louder. Liquidity flows. Smart contracts hum. The bull starts moving capital outside the traditional system.",
    img: ch2,
  },
  {
    num: "03", status: "COMING", statusBg: "#fff",
    title: "THE FLIP",
    desc: "Old finance fades. Bitcoin wins attention. The Pump Bull keeps charging. Markets recognize the bull. Buy pressure builds. The beanie-wearing legend charges forward.",
    img: ch3,
  },
  {
    num: "04", status: "DESTINY", statusBg: "#E8FF00",
    title: "TO THE MOON",
    desc: "No brakes. No fear. Only higher conviction. The bull reaches the horizon. Markets cycle. New bulls emerge. The legend never dies — it multiplies. Pompliano forever.",
    img: ch4,
  },
];

export function Lore() {
  return (
    <section className="w-full px-6 md:px-16 py-16 flex flex-col gap-12">
      <div className="flex flex-col gap-3">
        <div className="font-sans font-bold tracking-[0.25em] text-xs md:text-sm text-black/60 uppercase">
          THE LORE
        </div>
        <h2 className="font-heading" style={{ fontSize: "clamp(3rem, 9vw, 7rem)", lineHeight: 0.9 }}>
          THE POMP SAGA
        </h2>
        <p className="font-sans font-medium text-black/70 max-w-3xl" style={{ fontSize: "clamp(15px, 2vw, 20px)" }}>
          Every legend needs a Bitcoin bull run. Ours is written in horns. Conviction starts here — then we come for the charts.
        </p>
      </div>

      <img
        src={heroLore}
        alt="The Pomp Saga"
        className="w-full object-cover border-4 border-black"
        style={{ aspectRatio: "16/7", boxShadow: "8px 8px 0 #000" }}
      />

      <div className="flex flex-col gap-20 mt-6">
        {CHAPTERS.map((ch, i) => (
          <div key={i} className={`flex flex-col ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} gap-8 md:gap-12 items-start`}>
            <div className="w-full md:w-[45%] shrink-0">
              <img
                src={ch.img}
                alt={`Chapter ${ch.num}`}
                className="w-full border-4 border-black object-cover"
                style={{ aspectRatio: "1", boxShadow: "8px 8px 0 #000" }}
              />
            </div>
            <div className="flex-1 flex flex-col gap-4 py-4">
              <div className="flex gap-3 flex-wrap items-center">
                <div className="font-heading text-xl md:text-2xl px-4 py-1 border-4 border-black" style={{ background: "#000", color: "#E8FF00" }}>
                  CH.{ch.num}
                </div>
                <div className="font-heading text-xl md:text-2xl px-4 py-1 border-4 border-black" style={{ background: ch.statusBg }}>
                  {ch.status}
                </div>
              </div>
              <h3 className="font-heading" style={{ fontSize: "clamp(2.2rem, 5vw, 4rem)", lineHeight: 1 }}>
                {ch.title}
              </h3>
              <p className="font-sans font-medium text-black" style={{ fontSize: "clamp(15px, 1.8vw, 19px)", lineHeight: 1.7 }}>
                {ch.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center py-8">
        <h3 className="font-heading" style={{ fontSize: "clamp(3rem, 8vw, 6rem)" }}>JOIN THE HERD</h3>
        <a
          href="https://pump.fun/coin/CH2amwcGDKTDcNy29nk5dhykPtB1Ls2nNqrMm4LHpump"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-4 border-4 border-black px-10 py-5 font-heading text-2xl md:text-3xl mt-6 transition-all hover:translate-x-1 hover:translate-y-1"
          style={{ background: "#E8FF00", boxShadow: "8px 8px 0 #000" }}
          data-testid="link-lore-buy"
        >
          BUY ON PUMP.FUN
        </a>
      </div>
    </section>
  );
}
