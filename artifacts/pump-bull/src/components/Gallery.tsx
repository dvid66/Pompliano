import React, { useState } from "react";
import img1 from "@assets/file_0000000091b87243802356e114b7fb20_1782774536258.png";
import img2 from "@assets/file_000000002e087243b9b3ade9eed8d6fd_1782774536474.png";
import img3 from "@assets/file_0000000032107246affab6d2bfbf6bfe_1782774536713.png";
import img4 from "@assets/file_00000000ccb071f4988e88b6babda3a8_1782774536808.png";
import img5 from "@assets/file_000000001ccc71f4906db7d26f6712e8_1782774536882.png";
import img6 from "@assets/file_00000000ab0471f4b9bd80404a21590f_1782774536972.png";
import img7 from "@assets/file_000000007b847243b4e3a484de2fd1dc_1782774537068.png";
import img8 from "@assets/file_00000000d03071f4ac07555a24a1e844_1782776839950.png";

const IMAGES = [
  { src: img8, caption: "PENTHOUSE VIEWS",       accent: "#E8FF00" },
  { src: img1, caption: "NIGHT MODE",            accent: "#F7B6C8" },
  { src: img2, caption: "FAST AND FURIOUS",      accent: "#E8FF00" },
  { src: img3, caption: "YACHT MONEY",           accent: "#F7B6C8" },
  { src: img4, caption: "LAMBO SEASON",          accent: "#E8FF00" },
  { src: img5, caption: "BULL MARKET IS BACK",   accent: "#F7B6C8" },
  { src: img6, caption: "EVEREST NEXT",          accent: "#E8FF00" },
  { src: img7, caption: "HOUSE PARTY",           accent: "#F7B6C8" },
];

function GalleryCard({ src, caption, accent }: { src: string; caption: string; accent: string }) {
  const [revealed, setRevealed] = useState(false);

  return (
    <div
      className="relative overflow-hidden border-4 border-black group cursor-pointer select-none"
      style={{ boxShadow: "8px 8px 0 #000" }}
      onMouseEnter={() => setRevealed(true)}
      onMouseLeave={() => setRevealed(false)}
      onTouchStart={() => setRevealed(v => !v)}
      data-testid={`card-gallery-${caption.replace(/\s/g, "-").toLowerCase()}`}
    >
      <img
        src={src}
        alt={caption}
        className="w-full aspect-square object-cover block transition-transform duration-300 group-hover:scale-105"
        draggable={false}
      />
      {/* Caption overlay — only visible on hover/tap */}
      <div
        className="absolute inset-0 flex items-end transition-opacity duration-200"
        style={{ opacity: revealed ? 1 : 0, pointerEvents: "none" }}
      >
        <div
          className="w-full py-3 px-3 text-center border-t-4 border-black"
          style={{ background: accent }}
        >
          <span
            className="font-heading text-black"
            style={{ fontSize: "clamp(0.9rem, 2.6vw, 1.4rem)" }}
          >
            {caption}
          </span>
        </div>
      </div>
    </div>
  );
}

export function Gallery() {
  return (
    <section className="w-full px-6 md:px-16 py-16 flex flex-col gap-10">
      <div className="flex flex-col gap-3 text-center">
        <h2 className="font-heading" style={{ fontSize: "clamp(2.8rem, 8vw, 6rem)" }}>
          THE POMP'S MANY SIDES
        </h2>
        <p className="font-sans font-medium text-black/60 max-w-xl mx-auto" style={{ fontSize: "clamp(14px, 1.8vw, 18px)" }}>
          Tap any photo to reveal the caption.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-2 gap-4 md:gap-6">
        {IMAGES.map((item, i) => (
          <GalleryCard key={i} {...item} />
        ))}
      </div>
    </section>
  );
}
