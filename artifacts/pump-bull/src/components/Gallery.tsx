import React from "react";
import img1 from "@assets/file_0000000091b87243802356e114b7fb20_1782774536258.png";
import img2 from "@assets/file_000000002e087243b9b3ade9eed8d6fd_1782774536474.png";
import img3 from "@assets/file_0000000032107246affab6d2bfbf6bfe_1782774536713.png";
import img4 from "@assets/file_00000000ccb071f4988e88b6babda3a8_1782774536808.png";
import img5 from "@assets/file_000000001ccc71f4906db7d26f6712e8_1782774536882.png";
import img6 from "@assets/file_00000000ab0471f4b9bd80404a21590f_1782774536972.png";
import img7 from "@assets/file_000000007b847243b4e3a484de2fd1dc_1782774537068.png";

const IMAGES = [
  { src: img1, caption: "NIGHT MODE ACTIVATED", accent: "#E8FF00" },
  { src: img2, caption: "FAST AND FURIOUS", accent: "#F7B6C8" },
  { src: img3, caption: "YACHT MONEY INCOMING", accent: "#E8FF00" },
  { src: img4, caption: "LAMBO SEASON", accent: "#F7B6C8" },
  { src: img5, caption: "BULL MARKET IS BACK", accent: "#E8FF00" },
  { src: img6, caption: "MOUNT EVEREST NEXT", accent: "#F7B6C8" },
  { src: img7, caption: "HOUSE PARTY PUMPING", accent: "#E8FF00" },
];

export function Gallery() {
  return (
    <section className="w-full px-6 md:px-16 py-16 flex flex-col gap-10">
      <div className="flex flex-col gap-3 text-center">
        <h2 className="font-heading" style={{ fontSize: "clamp(2.8rem, 8vw, 6rem)" }}>
          THE POMP'S MANY SIDES
        </h2>
        <p className="font-sans font-medium text-black/70 max-w-2xl mx-auto" style={{ fontSize: "clamp(15px, 2vw, 20px)" }}>
          One bull. Infinite conviction. From Bitcoin podcasts to market cycles, The Pump Bull wears every hat.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-2 gap-4 md:gap-6">
        {IMAGES.map((item, i) => (
          <div
            key={i}
            className="relative overflow-hidden border-4 border-black group cursor-pointer"
            style={{ boxShadow: "8px 8px 0 #000" }}
            data-testid={`card-gallery-${i}`}
          >
            <img
              src={item.src}
              alt={item.caption}
              className="w-full aspect-square object-cover block transition-transform duration-300 group-hover:scale-105"
            />
            <div
              className="absolute bottom-0 left-0 right-0 border-t-4 border-black py-2 px-3 text-center"
              style={{ background: item.accent }}
            >
              <span className="font-heading text-black" style={{ fontSize: "clamp(0.85rem, 2.5vw, 1.4rem)" }}>
                {item.caption}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
