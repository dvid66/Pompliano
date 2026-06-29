import React, { useState, useEffect, useRef, useCallback } from "react";
import { Play, Share2, Trophy, Clock, Zap } from "lucide-react";
import bullImg from "@assets/file_0000000091b87243802356e114b7fb20_1782774536258.png";

const GRID_SIZE = 9;
const GAME_DURATION = 30;
const LS_KEY = "pomp_leaderboard_v2";

interface LeaderEntry {
  score: number;
  date: string;
}

function loadLeaderboard(): LeaderEntry[] {
  try {
    return JSON.parse(localStorage.getItem(LS_KEY) ?? "[]");
  } catch {
    return [];
  }
}

function saveScore(score: number) {
  const board = loadLeaderboard();
  board.push({ score, date: new Date().toLocaleDateString() });
  board.sort((a, b) => b.score - a.score);
  localStorage.setItem(LS_KEY, JSON.stringify(board.slice(0, 10)));
}

const BEAR_SVG = (
  <svg viewBox="0 0 80 80" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
    <circle cx="40" cy="45" r="28" fill="#4a2c00" />
    <circle cx="20" cy="20" r="13" fill="#4a2c00" />
    <circle cx="60" cy="20" r="13" fill="#4a2c00" />
    <circle cx="20" cy="20" r="7" fill="#7a4a15" />
    <circle cx="60" cy="20" r="7" fill="#7a4a15" />
    <circle cx="40" cy="48" r="16" fill="#7a4a15" />
    <circle cx="30" cy="38" r="5" fill="#000" />
    <circle cx="50" cy="38" r="5" fill="#000" />
    <circle cx="31" cy="37" r="2" fill="#fff" />
    <circle cx="51" cy="37" r="2" fill="#fff" />
    <ellipse cx="40" cy="52" rx="8" ry="5" fill="#5a3a10" />
    <circle cx="40" cy="52" r="4" fill="#3a1a00" />
    <path d="M33 60 Q40 66 47 60" stroke="#3a1a00" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    <text x="40" y="28" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#ef4444" fontFamily="Anton,Impact,sans-serif">SELL</text>
  </svg>
);

const HIT_EFFECTS = ["💥", "+1", "REKT", "SMASH", "GG"];

interface CellState {
  active: boolean;
  hit: boolean;
  hitLabel: string;
  speed: number;
}

type GameState = "idle" | "playing" | "over";

export function Game() {
  const [gameState, setGameState] = useState<GameState>("idle");
  const [score, setScore] = useState(0);
  const [time, setTime] = useState(GAME_DURATION);
  const [cells, setCells] = useState<CellState[]>(() =>
    Array.from({ length: GRID_SIZE }, () => ({ active: false, hit: false, hitLabel: "", speed: 1000 }))
  );
  const [leaderboard, setLeaderboard] = useState<LeaderEntry[]>(loadLeaderboard);
  const [lastScore, setLastScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [showCombo, setShowCombo] = useState(false);

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const moleRefs = useRef<(ReturnType<typeof setTimeout> | null)[]>(Array(GRID_SIZE).fill(null));
  const scoreRef = useRef(0);
  const timeRef = useRef(GAME_DURATION);
  const comboRef = useRef(0);

  const clearAllMoles = useCallback(() => {
    moleRefs.current.forEach((t) => { if (t) clearTimeout(t); });
    moleRefs.current = Array(GRID_SIZE).fill(null);
  }, []);

  const endGame = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    clearAllMoles();
    const finalScore = scoreRef.current;
    setLastScore(finalScore);
    saveScore(finalScore);
    setLeaderboard(loadLeaderboard());
    setGameState("over");
  }, [clearAllMoles]);

  const activateMole = useCallback((idx: number) => {
    if (timeRef.current <= 0) return;
    const speed = timeRef.current > 20 ? 1200 : timeRef.current > 10 ? 850 : timeRef.current > 5 ? 600 : 400;
    setCells((prev) => {
      const next = [...prev];
      next[idx] = { ...next[idx], active: true, hit: false, speed };
      return next;
    });
    moleRefs.current[idx] = setTimeout(() => {
      setCells((prev) => {
        const next = [...prev];
        if (next[idx].active && !next[idx].hit) {
          next[idx] = { ...next[idx], active: false };
        }
        return next;
      });
      if (timeRef.current > 0) scheduleNextMole();
    }, speed);
  }, []);

  const scheduleNextMole = useCallback(() => {
    if (timeRef.current <= 0) return;
    const delay = timeRef.current > 20 ? 300 : timeRef.current > 10 ? 200 : timeRef.current > 5 ? 120 : 80;
    const count = timeRef.current > 20 ? 1 : timeRef.current > 10 ? 2 : 3;
    const available = Array.from({ length: GRID_SIZE }, (_, i) => i);
    const chosen: number[] = [];
    while (chosen.length < count && available.length) {
      const ri = Math.floor(Math.random() * available.length);
      chosen.push(available.splice(ri, 1)[0]);
    }
    chosen.forEach((idx) => {
      setTimeout(() => activateMole(idx), Math.random() * delay);
    });
  }, [activateMole]);

  const startGame = useCallback(() => {
    scoreRef.current = 0;
    timeRef.current = GAME_DURATION;
    comboRef.current = 0;
    setScore(0);
    setTime(GAME_DURATION);
    setCombo(0);
    setShowCombo(false);
    setCells(Array.from({ length: GRID_SIZE }, () => ({ active: false, hit: false, hitLabel: "", speed: 1000 })));
    clearAllMoles();
    setGameState("playing");

    timerRef.current = setInterval(() => {
      timeRef.current -= 1;
      setTime(timeRef.current);
      if (timeRef.current <= 0) endGame();
    }, 1000);

    scheduleNextMole();
  }, [clearAllMoles, endGame, scheduleNextMole]);

  const hitMole = useCallback((idx: number) => {
    setCells((prev) => {
      if (!prev[idx].active || prev[idx].hit) return prev;
      const next = [...prev];
      const label = HIT_EFFECTS[Math.floor(Math.random() * HIT_EFFECTS.length)];
      next[idx] = { ...next[idx], hit: true, hitLabel: label };
      return next;
    });
    scoreRef.current += 1;
    comboRef.current += 1;
    setScore(scoreRef.current);
    setCombo(comboRef.current);
    if (comboRef.current >= 3) setShowCombo(true);
    setTimeout(() => setShowCombo(false), 600);
    setTimeout(() => {
      setCells((prev) => {
        const next = [...prev];
        next[idx] = { ...next[idx], active: false, hit: false };
        return next;
      });
      if (timeRef.current > 0) scheduleNextMole();
    }, 300);
  }, [scheduleNextMole]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      clearAllMoles();
    };
  }, [clearAllMoles]);

  const shareScore = () => {
    const text = `I just scored ${lastScore} smashing bears with $POMPLIANO! Can you beat me? #POMPLIANO #CryptoMeme`;
    window.open(`https://x.com/intent/tweet?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  };

  const board = leaderboard.slice(0, 5);
  const highScore = board[0]?.score ?? 0;

  return (
    <section className="w-full border-y-4 border-black" style={{ background: "#0a0a0a" }}>
      <div className="w-full px-6 md:px-16 py-16 flex flex-col items-center gap-10">
        {/* Title */}
        <div className="text-center flex flex-col gap-2">
          <h2 className="font-heading" style={{ fontSize: "clamp(3rem, 9vw, 7rem)", color: "#E8FF00", lineHeight: 0.9 }}>
            SMASH THE BEARS
          </h2>
          <p className="font-sans font-medium" style={{ color: "#aaa", fontSize: "clamp(14px, 1.8vw, 18px)" }}>
            Bears keep appearing — click them before they run. 30 seconds. No mercy.
          </p>
        </div>

        {/* Stat row */}
        <div className="flex gap-4 w-full justify-center flex-wrap">
          <StatBox icon={<Zap className="w-5 h-5" />} label="SCORE" val={score} bg="#E8FF00" dark={false} />
          <StatBox icon={<Clock className="w-5 h-5" />} label="TIME" val={time} bg="#F7B6C8" dark={false} urgent={time <= 10} />
          <StatBox icon={<Trophy className="w-5 h-5" />} label="BEST" val={highScore} bg="#fff" dark={false} />
        </div>

        {/* Combo flash */}
        {showCombo && combo >= 3 && (
          <div
            className="font-heading text-5xl animate-bounce"
            style={{ color: "#E8FF00", textShadow: "0 0 20px #E8FF00", letterSpacing: 4 }}
          >
            {combo}x COMBO!
          </div>
        )}

        {/* Grid arena */}
        <div
          className="w-full max-w-[560px] border-4 border-[#E8FF00] p-4 md:p-6 grid grid-cols-3 gap-3 md:gap-4 relative"
          style={{ background: "#111", boxShadow: "0 0 40px #E8FF0033, 8px 8px 0 #E8FF00" }}
        >
          {cells.map((cell, i) => (
            <button
              key={i}
              onClick={() => gameState === "playing" && hitMole(i)}
              disabled={gameState !== "playing"}
              data-testid={`button-game-cell-${i}`}
              className="relative flex items-center justify-center overflow-hidden border-4 transition-all select-none"
              style={{
                aspectRatio: "1",
                borderColor: cell.active ? (cell.hit ? "#22c55e" : "#ef4444") : "#333",
                background: cell.active
                  ? cell.hit
                    ? "#052210"
                    : "#1a0000"
                  : "#1a1a1a",
                cursor: gameState === "playing" && cell.active ? "pointer" : "default",
                transform: cell.hit ? "scale(0.9)" : cell.active ? "scale(1.04)" : "scale(1)",
                boxShadow: cell.active && !cell.hit ? "0 0 20px #ef444466" : "none",
              }}
            >
              {cell.active && !cell.hit && (
                <div
                  className="w-full h-full p-2 animate-bounce"
                  style={{ animationDuration: `${Math.max(0.3, cell.speed / 1000)}s` }}
                >
                  {BEAR_SVG}
                </div>
              )}
              {cell.hit && (
                <span
                  className="font-heading text-green-400 text-2xl md:text-3xl animate-ping"
                  style={{ animationIterationCount: 1 }}
                >
                  {cell.hitLabel}
                </span>
              )}
              {!cell.active && !cell.hit && gameState === "playing" && (
                <div
                  className="w-8 h-8 rounded-full border-2 border-[#333]"
                  style={{ background: "#222" }}
                />
              )}
            </button>
          ))}

          {/* Idle overlay */}
          {gameState === "idle" && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-6" style={{ background: "rgba(0,0,0,0.85)" }}>
              <img src={bullImg} alt="The Pump Bull" className="w-24 h-24 object-cover border-4 border-[#E8FF00] rounded-full" style={{ boxShadow: "0 0 20px #E8FF00" }} />
              <button
                onClick={startGame}
                data-testid="button-game-start"
                className="flex items-center gap-3 border-4 border-black font-heading text-3xl px-10 py-5 transition-all hover:scale-105"
                style={{ background: "#E8FF00", boxShadow: "6px 6px 0 #E8FF00aa" }}
              >
                <Play className="w-8 h-8 stroke-[3]" fill="#000" /> START
              </button>
            </div>
          )}

          {/* Game over overlay */}
          {gameState === "over" && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-center px-4" style={{ background: "rgba(0,0,0,0.92)" }}>
              <div className="font-heading text-5xl md:text-6xl" style={{ color: "#E8FF00" }}>GAME OVER</div>
              <div className="font-heading text-3xl text-white">SCORE: <span style={{ color: "#E8FF00" }}>{lastScore}</span></div>
              {lastScore >= highScore && lastScore > 0 && (
                <div className="font-heading text-2xl" style={{ color: "#22c55e" }}>NEW HIGH SCORE!</div>
              )}
              <div className="flex flex-col sm:flex-row gap-3 mt-2">
                <button
                  onClick={startGame}
                  data-testid="button-game-restart"
                  className="border-4 border-black font-heading text-xl px-8 py-3 transition-all hover:scale-105"
                  style={{ background: "#E8FF00", boxShadow: "4px 4px 0 #E8FF00aa" }}
                >
                  PLAY AGAIN
                </button>
                <button
                  onClick={shareScore}
                  data-testid="button-game-share"
                  className="border-4 border-[#F7B6C8] font-heading text-xl px-8 py-3 flex items-center gap-2 transition-all hover:scale-105"
                  style={{ background: "#F7B6C8", color: "#000", boxShadow: "4px 4px 0 #F7B6C8aa" }}
                >
                  <Share2 className="w-5 h-5" /> SHARE ON X
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Leaderboard */}
        {board.length > 0 && (
          <div className="w-full max-w-[560px] border-4 border-[#E8FF00] overflow-hidden" style={{ boxShadow: "6px 6px 0 #E8FF00" }}>
            <div className="py-3 px-6 border-b-4 border-[#E8FF00] flex items-center gap-3" style={{ background: "#1a1a1a" }}>
              <Trophy className="w-5 h-5" style={{ color: "#E8FF00" }} />
              <span className="font-heading text-2xl" style={{ color: "#E8FF00" }}>TOP SCORES</span>
            </div>
            {board.map((entry, i) => (
              <div
                key={i}
                className="flex items-center justify-between px-6 py-3 border-b border-[#333] last:border-b-0"
                style={{ background: i === 0 ? "#1a1400" : "#111" }}
              >
                <div className="flex items-center gap-4">
                  <span
                    className="font-heading text-2xl w-8"
                    style={{ color: i === 0 ? "#E8FF00" : "#666" }}
                  >
                    #{i + 1}
                  </span>
                  <span className="font-sans text-sm" style={{ color: "#888" }}>{entry.date}</span>
                </div>
                <span className="font-heading text-3xl" style={{ color: i === 0 ? "#E8FF00" : "#fff" }}>
                  {entry.score}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function StatBox({
  icon, label, val, bg, dark, urgent,
}: {
  icon: React.ReactNode;
  label: string;
  val: number;
  bg: string;
  dark: boolean;
  urgent?: boolean;
}) {
  return (
    <div
      className="border-4 border-black px-6 py-3 flex flex-col items-center min-w-[110px] transition-all"
      style={{
        background: bg,
        boxShadow: urgent ? "0 0 20px #ef4444, 6px 6px 0 #ef4444" : "6px 6px 0 #000",
        transform: urgent ? "scale(1.05)" : "none",
      }}
    >
      <div className="flex items-center gap-1 font-sans text-xs font-bold tracking-widest text-black/70 uppercase">
        {icon} {label}
      </div>
      <div className="font-heading text-4xl md:text-5xl text-black">{val}</div>
    </div>
  );
}
