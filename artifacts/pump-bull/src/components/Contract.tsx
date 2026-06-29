import React, { useState } from "react";

export function Contract() {
  const [copied, setCopied] = useState(false);
  const CA = "CH2amwcGDKTDcNy29nk5dhykPtB1Ls2nNqrMm4LHpump";

  const handleCopy = () => {
    navigator.clipboard.writeText(CA);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="w-full max-w-4xl mx-auto px-8 py-10">
      <div className="flex flex-col border-4 border-black shadow-comic">
        <div className="bg-[#F7B6C8] border-b-4 border-black py-3 text-center">
          <h2 className="font-heading text-3xl md:text-4xl m-0 text-black">CONTRACT</h2>
        </div>
        <div className="bg-white p-6 md:p-8 flex flex-col md:flex-row items-center gap-4">
          <div className="flex-1 w-full bg-white border-4 border-black p-4 font-mono text-sm md:text-lg text-center break-all">
            {CA}
          </div>
          <button 
            onClick={handleCopy}
            className="w-full md:w-auto shrink-0 bg-[#E8FF00] border-4 border-black px-8 py-4 shadow-comic hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all font-heading text-2xl"
          >
            {copied ? "✓ COPIED!" : "COPY"}
          </button>
        </div>
      </div>
    </section>
  );
}
