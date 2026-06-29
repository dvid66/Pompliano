import React from "react";
import { Ticker } from "@/components/Ticker";
import { Hero } from "@/components/Hero";
import { Contract } from "@/components/Contract";
import { Stats } from "@/components/Stats";
import { Gallery } from "@/components/Gallery";
import { Lore } from "@/components/Lore";
import { Links } from "@/components/Links";
import { HowToBuy } from "@/components/HowToBuy";
import { MemeGenerator } from "@/components/MemeGenerator";
import { Game } from "@/components/Game";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <main className="min-h-screen w-full overflow-x-hidden flex flex-col items-center">
      <Ticker direction="left" />
      
      <div className="w-full max-w-[1200px] flex flex-col gap-16 md:gap-32 py-10 md:py-20">
        <Hero />
        <Contract />
        <Stats />
        <Gallery />
        <Lore />
        <Links />
      </div>

      <Ticker direction="right" />

      <div className="w-full max-w-[1200px] flex flex-col gap-16 md:gap-32 py-10 md:py-20">
        <HowToBuy />
        <MemeGenerator />
      </div>

      <Game />
      <Footer />
    </main>
  );
}
