import React, { useState, useEffect, useRef } from "react";

export function Game() {
  const [state, setState] = useState<"idle" | "playing" | "game-over">("idle");
  const [score, setScore] = useState(0);
  const [time, setTime] = useState(30);
  const [highScore, setHighScore] = useState(0);
  
  const [activeMoles, setActiveMoles] = useState<number[]>([]);
  const timerRef = useRef<any>(null);
  const moleTimerRef = useRef<any>(null);

  useEffect(() => {
    const saved = localStorage.getItem("pomp_highscore");
    if (saved) setHighScore(parseInt(saved, 10));
  }, []);

  const startGame = () => {
    setState("playing");
    setScore(0);
    setTime(30);
    setActiveMoles([]);
    
    timerRef.current = setInterval(() => {
      setTime(t => {
        if (t <= 1) {
          endGame();
          return 0;
        }
        return t - 1;
      });
    }, 1000);

    spawnMole();
  };

  const endGame = () => {
    clearInterval(timerRef.current);
    clearTimeout(moleTimerRef.current);
    setState("game-over");
    if (score > highScore) {
      setHighScore(score);
      localStorage.setItem("pomp_highscore", score.toString());
    }
  };

  const spawnMole = () => {
    if (state === "game-over") return;
    
    const count = Math.floor(Math.random() * 2) + 1; // 1 or 2
    const nextMoles: number[] = [];
    while(nextMoles.length < count) {
      const pos = Math.floor(Math.random() * 9);
      if (!nextMoles.includes(pos)) nextMoles.push(pos);
    }
    setActiveMoles(nextMoles);
    
    // gets faster as time goes down
    const currentT = Number(time);
    const baseDelay = currentT > 15 ? 1000 : currentT > 5 ? 700 : 500;
    
    moleTimerRef.current = setTimeout(() => {
      if (state !== "game-over") spawnMole();
    }, baseDelay);
  };

  const hitMole = (index: number) => {
    if (state !== "playing") return;
    if (activeMoles.includes(index)) {
      setScore(s => s + 1);
      setActiveMoles(prev => prev.filter(m => m !== index));
    }
  };

  return (
    <section className="w-full bg-black py-20 px-8 border-y-4 border-black">
      <div className="max-w-4xl mx-auto flex flex-col items-center gap-12">
        <h2 className="font-heading text-5xl md:text-7xl text-[#E8FF00]">CHARGE THE BEARS</h2>
        
        <div className="flex gap-4 w-full justify-center">
          <StatBox title="SCORE" val={score} color="#E8FF00" />
          <StatBox title="TIME" val={time} color="#F7B6C8" />
          <StatBox title="HIGH SCORE" val={highScore} color="#FFFFFF" />
        </div>

        <div className="grid grid-cols-3 gap-2 md:gap-4 w-full max-w-[500px] aspect-square p-4 bg-zinc-900 border-4 border-white shadow-comic">
          {[0,1,2,3,4,5,6,7,8].map(i => (
            <button
              key={i}
              onClick={() => hitMole(i)}
              className={`w-full h-full border-4 flex items-center justify-center transition-colors ${activeMoles.includes(i) ? 'bg-red-500 border-white cursor-pointer active:scale-95' : 'bg-black border-zinc-800 cursor-default'}`}
              disabled={state !== "playing"}
            >
              {activeMoles.includes(i) && (
                <span className="font-heading text-3xl md:text-5xl text-white pointer-events-none select-none">BEAR</span>
              )}
            </button>
          ))}
        </div>

        {state === "idle" && (
          <button onClick={startGame} className="bg-[#E8FF00] border-4 border-black px-12 py-6 font-heading text-4xl shadow-[8px_8px_0px_#fff] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all">
            ▶ START GAME
          </button>
        )}

        {state === "game-over" && (
          <div className="flex flex-col items-center gap-6 bg-white p-8 border-4 border-black shadow-[8px_8px_0px_#E8FF00]">
            <h3 className="font-heading text-5xl text-black">GAME OVER</h3>
            <p className="font-heading text-3xl">FINAL SCORE: {score}</p>
            <button onClick={startGame} className="bg-[#F7B6C8] border-4 border-black px-12 py-4 font-heading text-3xl shadow-comic hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all">
              PLAY AGAIN
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

function StatBox({ title, val, color }: any) {
  return (
    <div className="border-4 border-black px-4 py-2 flex flex-col items-center shadow-comic min-w-[100px]" style={{ backgroundColor: color }}>
      <div className="font-sans text-xs font-bold">{title}</div>
      <div className="font-heading text-3xl">{val}</div>
    </div>
  );
}
