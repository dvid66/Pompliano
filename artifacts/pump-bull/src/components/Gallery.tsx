import React from "react";
import img1 from "@assets/file_0000000091b87243802356e114b7fb20_1782774536258.png";
import img2 from "@assets/file_000000002e087243b9b3ade9eed8d6fd_1782774536474.png";
import img3 from "@assets/file_0000000032107246affab6d2bfbf6bfe_1782774536713.png";
import img4 from "@assets/file_00000000ccb071f4988e88b6babda3a8_1782774536808.png";
import img5 from "@assets/file_000000001ccc71f4906db7d26f6712e8_1782774536882.png";
import img6 from "@assets/file_00000000ab0471f4b9bd80404a21590f_1782774536972.png";
import img7 from "@assets/file_000000007b847243b4e3a484de2fd1dc_1782774537068.png";

const images = [img1, img2, img3, img4, img5, img6, img7];

export function Gallery() {
  return (
    <section className="w-full max-w-6xl mx-auto px-8 py-20 flex flex-col items-center gap-12">
      <div className="text-center flex flex-col gap-4">
        <h2 className="font-heading text-5xl md:text-7xl">THE POMP'S MANY SIDES</h2>
        <p className="font-sans text-lg md:text-xl max-w-2xl font-medium">
          One bull. Infinite conviction. From Bitcoin podcasts to market cycles, The Pump Bull wears every hat.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 w-full">
        {images.map((img, i) => (
          <img 
            key={i}
            src={img}
            alt={`Bull ${i + 1}`}
            className="w-full aspect-square object-cover border-4 border-black shadow-comic bg-white rounded-none"
          />
        ))}
      </div>
    </section>
  );
}
