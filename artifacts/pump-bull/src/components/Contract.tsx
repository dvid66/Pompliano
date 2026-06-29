import React, { useState } from "react";

const CA = "CH2amwcGDKTDcNy29nk5dhykPtB1Ls2nNqrMm4LHpump";

export function Contract() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(CA);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="w-full px-6 md:px-16 pb-16">
      <div
        className="w-full max-w-3xl mx-auto border-4 border-black overflow-hidden"
        style={{ boxShadow: "8px 8px 0 #000" }}
      >
        <div
          className="py-4 px-8 border-b-4 border-black text-center"
          style={{ background: "#F7B6C8" }}
        >
          <h2 className="font-heading text-3xl md:text-4xl m-0 text-black tracking-widest">CONTRACT</h2>
        </div>

        <div className="bg-white px-6 py-6 flex flex-col gap-4">
          <div
            className="w-full border-4 border-black bg-white px-4 py-4 font-mono text-center break-all"
            style={{ fontSize: "clamp(10px, 2vw, 15px)" }}
            data-testid="text-contract-address"
          >
            {CA}
          </div>
          <button
            onClick={handleCopy}
            data-testid="button-copy-contract"
            className="w-full border-4 border-black py-5 font-heading text-3xl transition-all hover:translate-x-1 hover:translate-y-1"
            style={{
              background: copied ? "#22c55e" : "#E8FF00",
              boxShadow: copied ? "none" : "6px 6px 0 #000",
              color: "#000",
            }}
          >
            {copied ? "✓ COPIED!" : "COPY"}
          </button>
        </div>
      </div>
    </section>
  );
}
