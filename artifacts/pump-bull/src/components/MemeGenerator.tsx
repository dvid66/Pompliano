import React, { useState, useEffect, useRef } from "react";
import { Download, Shuffle } from "lucide-react";

import img1 from "@assets/file_0000000091b87243802356e114b7fb20_1782774536258.png";
import img2 from "@assets/file_000000002e087243b9b3ade9eed8d6fd_1782774536474.png";
import img3 from "@assets/file_0000000032107246affab6d2bfbf6bfe_1782774536713.png";
import img4 from "@assets/file_00000000ccb071f4988e88b6babda3a8_1782774536808.png";
import img5 from "@assets/file_000000001ccc71f4906db7d26f6712e8_1782774536882.png";
import img6 from "@assets/file_00000000ab0471f4b9bd80404a21590f_1782774536972.png";
import img7 from "@assets/file_000000007b847243b4e3a484de2fd1dc_1782774537068.png";

const IMAGES = [img1, img2, img3, img4, img5, img6, img7];
const THUMB_LABELS = ["CLUB", "BEACH", "YACHT", "LAMBO", "PARTY", "EVEREST", "HOUSE"];

const TOP_CAPTIONS = [
  "WHEN YOU BUY THE DIP",
  "POV: YOU SOLD TOO EARLY",
  "BITCOIN FIXES THIS",
  "MY FINANCIAL ADVISOR",
  "THEY SAID DIVERSIFY",
  "NO BRAKES. NO FEAR.",
  "PUMPING SINCE 2009",
];
const BOT_CAPTIONS = [
  "BUT IT KEEPS DIPPING",
  "STILL BUYING MORE",
  "POMPLIANO AGREES",
  "IS $POMPLIANO",
  "I BOUGHT MORE SOL",
  "ONLY UP FROM HERE",
  "CONVICTION ONLY",
];

const TEXT_COLORS: { label: string; fill: string; stroke: string }[] = [
  { label: "WHITE", fill: "#fff", stroke: "#000" },
  { label: "YELLOW", fill: "#E8FF00", stroke: "#000" },
  { label: "PINK", fill: "#ff1493", stroke: "#000" },
  { label: "BLACK", fill: "#000", stroke: "#fff" },
];

export function MemeGenerator() {
  const [topText, setTopText] = useState("WHEN YOU BUY THE DIP");
  const [botText, setBotText] = useState("BUT IT KEEPS DIPPING");
  const [selectedImg, setSelectedImg] = useState(0);
  const [colorIdx, setColorIdx] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    drawMeme();
  }, [topText, botText, selectedImg, colorIdx]);

  const drawMeme = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = IMAGES[selectedImg];
    img.onload = () => {
      const size = 900;
      canvas.width = size;
      canvas.height = size;
      ctx.drawImage(img, 0, 0, size, size);

      const color = TEXT_COLORS[colorIdx];
      const fontSize = Math.floor(size / 7);
      ctx.font = `900 ${fontSize}px Impact, Anton, sans-serif`;
      ctx.textAlign = "center";
      ctx.lineWidth = Math.max(8, Math.floor(size / 60));
      ctx.strokeStyle = color.stroke;
      ctx.fillStyle = color.fill;

      // Top
      ctx.textBaseline = "top";
      ctx.strokeText(topText.toUpperCase(), size / 2, 24);
      ctx.fillText(topText.toUpperCase(), size / 2, 24);

      // Bottom
      ctx.textBaseline = "bottom";
      ctx.strokeText(botText.toUpperCase(), size / 2, size - 24);
      ctx.fillText(botText.toUpperCase(), size / 2, size - 24);
    };
  };

  const randomize = () => {
    setTopText(TOP_CAPTIONS[Math.floor(Math.random() * TOP_CAPTIONS.length)]);
    setBotText(BOT_CAPTIONS[Math.floor(Math.random() * BOT_CAPTIONS.length)]);
    setSelectedImg(Math.floor(Math.random() * IMAGES.length));
    setColorIdx(Math.floor(Math.random() * TEXT_COLORS.length));
  };

  const download = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement("a");
    link.download = "pompliano-meme.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  return (
    <section className="w-full px-6 md:px-16 py-16 flex flex-col gap-10">
      <div className="text-center flex flex-col gap-3">
        <div className="font-sans font-bold tracking-[0.25em] text-xs md:text-sm text-black/60 uppercase">
          MAKE IT YOURS
        </div>
        <h2 className="font-heading" style={{ fontSize: "clamp(2.8rem, 8vw, 6rem)" }}>
          MEME GENERATOR
        </h2>
        <p className="font-sans font-medium text-black/70 max-w-2xl mx-auto" style={{ fontSize: "clamp(14px, 1.8vw, 18px)" }}>
          Add a caption, pick your bull, choose your text color, and download your own $POMPLIANO meme. Post it everywhere and pump the narrative.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
        {/* Controls */}
        <div className="flex flex-col gap-6">
          {/* Top Text */}
          <div className="flex flex-col gap-2">
            <label className="font-heading text-xl md:text-2xl tracking-wider">TOP TEXT</label>
            <input
              type="text"
              value={topText}
              onChange={(e) => setTopText(e.target.value)}
              placeholder="Top caption..."
              className="w-full border-4 border-black bg-white px-4 py-4 font-heading text-xl uppercase focus:outline-none"
              style={{ boxShadow: "4px 4px 0 #000" }}
              data-testid="input-meme-top"
            />
          </div>

          {/* Bottom Text */}
          <div className="flex flex-col gap-2">
            <label className="font-heading text-xl md:text-2xl tracking-wider">BOTTOM TEXT</label>
            <input
              type="text"
              value={botText}
              onChange={(e) => setBotText(e.target.value)}
              placeholder="Bottom caption..."
              className="w-full border-4 border-black bg-white px-4 py-4 font-heading text-xl uppercase focus:outline-none"
              style={{ boxShadow: "4px 4px 0 #000" }}
              data-testid="input-meme-bottom"
            />
          </div>

          {/* Text Color */}
          <div className="flex flex-col gap-2">
            <label className="font-heading text-xl md:text-2xl tracking-wider">TEXT COLOR</label>
            <div className="flex gap-3 flex-wrap">
              {TEXT_COLORS.map((c, i) => (
                <button
                  key={i}
                  onClick={() => setColorIdx(i)}
                  className="border-4 border-black px-5 py-2 font-heading text-lg transition-all"
                  style={{
                    background: c.fill === "#000" ? "#333" : c.fill,
                    color: c.fill === "#000" ? "#fff" : "#000",
                    boxShadow: colorIdx === i ? "4px 4px 0 #000" : "none",
                    transform: colorIdx === i ? "translate(-2px, -2px)" : "none",
                    outline: colorIdx === i ? "2px solid #000" : "none",
                  }}
                  data-testid={`button-color-${i}`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          {/* Choose Bull */}
          <div className="flex flex-col gap-2">
            <label className="font-heading text-xl md:text-2xl tracking-wider">CHOOSE THE BULL</label>
            <div className="grid grid-cols-4 gap-3">
              {IMAGES.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImg(i)}
                  className="relative border-4 transition-all"
                  style={{
                    border: selectedImg === i ? "4px solid #E8FF00" : "4px solid #000",
                    boxShadow: selectedImg === i ? "4px 4px 0 #000" : "2px 2px 0 #000",
                    transform: selectedImg === i ? "translate(-2px,-2px)" : "none",
                  }}
                  data-testid={`button-bull-${i}`}
                >
                  <img src={img} alt={THUMB_LABELS[i]} className="w-full aspect-square object-cover block" />
                  {selectedImg === i && (
                    <div className="absolute inset-0 border-4 border-[#E8FF00] pointer-events-none" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-4 mt-2">
            <button
              onClick={randomize}
              className="flex-1 border-4 border-black py-5 font-heading text-2xl flex items-center justify-center gap-3 transition-all hover:translate-x-1 hover:translate-y-1"
              style={{ background: "#F7B6C8", boxShadow: "6px 6px 0 #000" }}
              data-testid="button-meme-randomize"
            >
              <Shuffle className="w-6 h-6 stroke-[2.5]" /> RANDOMIZE
            </button>
            <button
              onClick={download}
              className="flex-1 border-4 border-black py-5 font-heading text-2xl flex items-center justify-center gap-3 transition-all hover:translate-x-1 hover:translate-y-1"
              style={{ background: "#E8FF00", boxShadow: "6px 6px 0 #000" }}
              data-testid="button-meme-download"
            >
              <Download className="w-6 h-6 stroke-[2.5]" /> DOWNLOAD
            </button>
          </div>
        </div>

        {/* Canvas Preview */}
        <div className="flex flex-col gap-3">
          <label className="font-heading text-xl md:text-2xl tracking-wider">PREVIEW</label>
          <div className="border-4 border-black" style={{ boxShadow: "8px 8px 0 #000" }}>
            <canvas
              ref={canvasRef}
              className="w-full h-auto block bg-gray-100"
              style={{ imageRendering: "crisp-edges", display: "block" }}
              data-testid="canvas-meme-preview"
            />
          </div>
          <p className="font-sans text-xs text-black/50 text-center">
            Canvas renders the actual downloadable image — what you see is what you get.
          </p>
        </div>
      </div>
    </section>
  );
}
