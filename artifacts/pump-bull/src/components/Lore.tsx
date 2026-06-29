import React from "react";
import heroLore from "@assets/file_00000000ab0471f4b9bd80404a21590f_1782774536972.png";
import ch1 from "@assets/file_0000000091b87243802356e114b7fb20_1782774536258.png";
import ch2 from "@assets/file_000000002e087243b9b3ade9eed8d6fd_1782774536474.png";
import ch3 from "@assets/file_0000000032107246affab6d2bfbf6bfe_1782774536713.png";
import ch4 from "@assets/file_00000000ccb071f4988e88b6babda3a8_1782774536808.png";

export function Lore() {
  return (
    <section className="w-full max-w-5xl mx-auto px-8 py-20 flex flex-col gap-12">
      <div className="flex flex-col gap-4">
        <div className="font-sans font-bold tracking-[0.2em] text-sm">THE LORE</div>
        <h2 className="font-heading text-6xl md:text-8xl">THE POMP SAGA</h2>
        <p className="font-sans text-xl md:text-2xl font-medium max-w-3xl">
          Every legend needs a Bitcoin bull run. Ours is written in horns. Conviction starts here — then we come for the charts.
        </p>
      </div>

      <img 
        src={heroLore} 
        alt="The Pomp Saga" 
        className="w-full aspect-[2/1] object-cover border-4 border-black shadow-comic"
      />

      <div className="flex flex-col gap-16 mt-10">
        <Chapter 
          num="01" 
          status="COMPLETE" 
          statusColor="#E8FF00" 
          title="THE AWAKENING"
          desc="Bitcoin changes everything. Conviction begins here. One podcast, one book, one block at a time."
          img={ch1}
        />
        <Chapter 
          num="02" 
          status="IN PROGRESS" 
          statusColor="#F7B6C8" 
          title="THE PUMP"
          desc="The market wakes up. Conviction spreads. The herd grows louder."
          img={ch2}
        />
        <Chapter 
          num="03" 
          status="COMING" 
          statusColor="#FFFFFF" 
          title="THE FLIP"
          desc="Old finance fades. Bitcoin wins attention. The Pump Bull keeps charging."
          img={ch3}
        />
        <Chapter 
          num="04" 
          status="DESTINY" 
          statusColor="#E8FF00" 
          title="TO THE MOON"
          desc="No brakes. No fear. Only higher conviction."
          img={ch4}
        />
      </div>
    </section>
  );
}

function Chapter({ num, status, statusColor, title, desc, img }: any) {
  return (
    <div className="flex flex-col md:flex-row gap-8 items-start">
      <div className="flex-1 flex flex-col gap-4 order-2 md:order-1">
        <div className="flex gap-3 items-center">
          <div className="bg-black text-[#E8FF00] font-heading px-3 py-1 border-4 border-black text-xl">
            CH.{num}
          </div>
          <div 
            className="font-heading px-3 py-1 border-4 border-black text-xl"
            style={{ backgroundColor: statusColor }}
          >
            {status}
          </div>
        </div>
        <h3 className="font-heading text-5xl md:text-6xl">{title}</h3>
        <p className="font-sans text-lg md:text-xl font-medium">{desc}</p>
      </div>
      <div className="w-full md:w-[40%] shrink-0 order-1 md:order-2">
        <img 
          src={img} 
          alt={`Chapter ${num}`} 
          className="w-full aspect-square object-cover border-4 border-black shadow-comic"
        />
      </div>
    </div>
  );
}
