import React, { useState, useEffect, useRef } from "react";

import img1 from "@assets/file_0000000091b87243802356e114b7fb20_1782774536258.png";
import img2 from "@assets/file_000000002e087243b9b3ade9eed8d6fd_1782774536474.png";
import img3 from "@assets/file_0000000032107246affab6d2bfbf6bfe_1782774536713.png";
import img4 from "@assets/file_00000000ccb071f4988e88b6babda3a8_1782774536808.png";
import img5 from "@assets/file_000000001ccc71f4906db7d26f6712e8_1782774536882.png";
import img6 from "@assets/file_00000000ab0471f4b9bd80404a21590f_1782774536972.png";
import img7 from "@assets/file_000000007b847243b4e3a484de2fd1dc_1782774537068.png";

const IMAGES = [img1, img2, img3, img4, img5, img6, img7];

const FUNNY_TOP = ["WHEN YOU BUY THE DIP", "POV: YOU SOLD TOO EARLY", "BULL MARKET VIBES", "MY WIFE LEFT ME", "THEY TOLD ME TO DIVERSIFY", "PUMP IT"];
const FUNNY_BOT = ["BUT IT KEEPS DIPPING", "BUT IM STILL POOR", "WE ARE GOING TO THE MOON", "AT LEAST I HAVE POMP", "I BOUGHT MORE SOL", "SEND IT HIGHER"];

export function MemeGenerator() {
  const [topText, setTopText] = useState("WHEN YOU BUY");
  const [botText, setBotText] = useState("THE POMP BULL");
  const [selectedImgIdx, setSelectedImgIdx] = useState(0);
  
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    drawMeme();
  }, [topText, botText, selectedImgIdx]);

  const drawMeme = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = IMAGES[selectedImgIdx];
    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      
      ctx.drawImage(img, 0, 0);

      ctx.textAlign = "center";
      ctx.fillStyle = "white";
      ctx.strokeStyle = "black";
      ctx.lineWidth = Math.floor(canvas.width / 100);
      
      const fontSize = Math.floor(canvas.width / 8);
      ctx.font = `${fontSize}px Impact, Anton, sans-serif`;
      ctx.textBaseline = "top";
      
      // Top Text
      ctx.strokeText(topText.toUpperCase(), canvas.width / 2, 20);
      ctx.fillText(topText.toUpperCase(), canvas.width / 2, 20);

      // Bottom text
      ctx.textBaseline = "bottom";
      ctx.strokeText(botText.toUpperCase(), canvas.width / 2, canvas.height - 20);
      ctx.fillText(botText.toUpperCase(), canvas.width / 2, canvas.height - 20);
    };
  };

  const randomize = () => {
    setTopText(FUNNY_TOP[Math.floor(Math.random() * FUNNY_TOP.length)]);
    setBotText(FUNNY_BOT[Math.floor(Math.random() * FUNNY_BOT.length)]);
    setSelectedImgIdx(Math.floor(Math.random() * IMAGES.length));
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
    <section className="w-full max-w-5xl mx-auto px-8 py-20 flex flex-col gap-10">
      <div className="flex flex-col gap-2 items-center text-center">
        <div className="font-sans font-bold tracking-[0.2em] text-sm">MAKE IT YOURS</div>
        <h2 className="font-heading text-5xl md:text-7xl">MEME GENERATOR</h2>
        <p className="font-sans text-lg font-medium max-w-2xl">
          Slap a caption on the bull, pick your moment, and download your own $POMPLIANO meme. Then post it everywhere.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <label className="font-heading text-2xl">T TOP TEXT</label>
            <input 
              type="text" 
              value={topText}
              onChange={(e) => setTopText(e.target.value)}
              className="border-4 border-black p-4 font-heading text-xl uppercase bg-white focus:outline-none"
            />
          </div>
          
          <div className="flex flex-col gap-2">
            <label className="font-heading text-2xl">T BOTTOM TEXT</label>
            <input 
              type="text" 
              value={botText}
              onChange={(e) => setBotText(e.target.value)}
              className="border-4 border-black p-4 font-heading text-xl uppercase bg-white focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-2 mt-4">
            <label className="font-heading text-2xl">CHOOSE THE BULL</label>
            <div className="flex gap-4 overflow-x-auto pb-4 pt-1 snap-x">
              {IMAGES.map((img, i) => (
                <img 
                  key={i}
                  src={img}
                  onClick={() => setSelectedImgIdx(i)}
                  alt="Thumbnail"
                  className={`w-24 h-24 object-cover border-4 cursor-pointer shrink-0 snap-center transition-all ${selectedImgIdx === i ? 'border-[#E8FF00] shadow-comic' : 'border-black hover:border-gray-500'}`}
                />
              ))}
            </div>
          </div>

          <div className="flex gap-4 mt-4">
            <button 
              onClick={randomize}
              className="flex-1 bg-[#F7B6C8] border-4 border-black py-4 font-heading text-2xl shadow-comic hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all"
            >
              RANDOMIZE
            </button>
            <button 
              onClick={download}
              className="flex-1 bg-[#E8FF00] border-4 border-black py-4 font-heading text-2xl shadow-comic hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all"
            >
              DOWNLOAD
            </button>
          </div>
        </div>

        <div className="w-full flex justify-center items-center">
          <canvas 
            ref={canvasRef} 
            className="w-full max-w-[500px] h-auto border-4 border-black shadow-comic bg-white object-contain aspect-square"
          />
        </div>
      </div>
    </section>
  );
}
