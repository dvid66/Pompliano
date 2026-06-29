import React, { useState, useEffect, useRef, useCallback } from "react";
import { Play, Share2, Trophy, Clock, Zap, RotateCcw } from "lucide-react";
import bullImg from "@assets/file_0000000091b87243802356e114b7fb20_1782774536258.png";

/* ─── Types ──────────────────────────────────────────────── */
type BearType = "normal" | "fast" | "tank" | "golden" | "mini" | "rage";
type Behavior = "wander" | "charge" | "zigzag" | "orbit";
type PowerUpType = "freeze" | "bomb" | "multi";
type Phase = "idle" | "playing" | "over";

interface Bear {
  id: number;
  x: number; y: number;
  vx: number; vy: number;
  radius: number;
  hp: number; maxHp: number;
  type: BearType;
  behavior: Behavior;
  baseColor: string;
  glowColor: string;
  speed: number;
  angle: number;
  angularVel: number;
  hitTimer: number;      // frames of hit-flash remaining
  deathTimer: number;    // frames of death animation (counts down from 18)
  points: number;
  wobble: number;        // phase of wobble
  wobbleAmp: number;
  zigzagPhase: number;
  orbitAngle: number;
  orbitRadius: number;
  orbitDir: number;
  shieldHits: number;    // tank armor hits remaining
  powerUpChance: number; // 0-1 probability to drop power-up
}

interface Particle {
  x: number; y: number;
  vx: number; vy: number;
  r: number;
  color: string;
  alpha: number;
  alphaDecay: number;
  gravity: number;
  spin: number;
  shape: "circle" | "star" | "spark";
}

interface FloatText {
  x: number; y: number;
  text: string;
  color: string;
  alpha: number;
  vy: number;
  size: number;
  weight: string;
  life: number;
}

interface PowerUp {
  id: number;
  x: number; y: number;
  type: PowerUpType;
  r: number;
  angle: number;
  alpha: number;
  pulse: number;
  alive: boolean;
  vx: number; vy: number;
}

interface BgParticle {
  x: number; y: number;
  vx: number; vy: number;
  r: number; alpha: number;
  color: string;
}

interface GS {
  bears: Bear[];
  particles: Particle[];
  floatTexts: FloatText[];
  powerUps: PowerUp[];
  bgParticles: BgParticle[];
  nextId: number;
  nextPowerId: number;
  spawnTimer: number;
  spawnInterval: number;
  frozen: number;          // frames remaining
  multiplier: number;
  comboCount: number;
  lastHitMs: number;
  shakeX: number;
  shakeY: number;
  shakeAmt: number;
  score: number;
  time: number;
  t: number;               // frame counter
  active: boolean;
  scoreChanged: boolean;
  bombActive: number;      // frames of bomb flash
  multiTimer: number;      // frames of multiplier active
}

const CANVAS_W = 800;
const CANVAS_H = 560;
const LS_KEY = "pomp_lb_v3";

/* ─── Helpers ────────────────────────────────────────────── */
function rnd(min: number, max: number) { return min + Math.random() * (max - min); }
function dist(ax: number, ay: number, bx: number, by: number) {
  return Math.sqrt((ax - bx) ** 2 + (ay - by) ** 2);
}

/* ─── Bear factory ───────────────────────────────────────── */
function makeBear(id: number, difficulty: number): Bear {
  const edge = Math.floor(Math.random() * 4);
  let x = 0, y = 0;
  const pad = 60;
  if (edge === 0) { x = rnd(pad, CANVAS_W - pad); y = -60; }
  else if (edge === 1) { x = CANVAS_W + 60; y = rnd(pad, CANVAS_H - pad); }
  else if (edge === 2) { x = rnd(pad, CANVAS_W - pad); y = CANVAS_H + 60; }
  else { x = -60; y = rnd(pad, CANVAS_H - pad); }

  // difficulty 0-30 (seconds elapsed)
  const r = Math.random();
  let type: BearType;
  if (difficulty < 5)      type = r < 0.75 ? "normal" : r < 0.9 ? "fast" : "golden";
  else if (difficulty < 12) type = r < 0.45 ? "normal" : r < 0.65 ? "fast" : r < 0.78 ? "tank" : r < 0.9 ? "golden" : "mini";
  else if (difficulty < 22) type = r < 0.3 ? "normal" : r < 0.5 ? "fast" : r < 0.68 ? "tank" : r < 0.8 ? "golden" : r < 0.93 ? "mini" : "rage";
  else                      type = r < 0.2 ? "normal" : r < 0.38 ? "fast" : r < 0.56 ? "tank" : r < 0.68 ? "golden" : r < 0.84 ? "mini" : "rage";

  const behaviors: Behavior[] = ["wander", "charge", "zigzag", "orbit"];
  const behavior = behaviors[Math.floor(Math.random() * behaviors.length)];

  const cfg: Record<BearType, { r: number; hp: number; spd: number; pts: number; base: string; glow: string; powerChance: number }> = {
    normal: { r: 34, hp: 1, spd: 2.2, pts: 1, base: "#5a3010", glow: "#8B4513", powerChance: 0.08 },
    fast:   { r: 24, hp: 1, spd: 4.5, pts: 2, base: "#8b1010", glow: "#ef4444", powerChance: 0.06 },
    tank:   { r: 52, hp: 4, spd: 1.3, pts: 4, base: "#1a1a3a", glow: "#4444aa", powerChance: 0.3 },
    golden: { r: 30, hp: 1, spd: 3.5, pts: 8, base: "#8B6914", glow: "#E8FF00", powerChance: 0.5 },
    mini:   { r: 18, hp: 1, spd: 3.8, pts: 1, base: "#3a3a3a", glow: "#888", powerChance: 0.02 },
    rage:   { r: 40, hp: 2, spd: 5.2, pts: 5, base: "#6b0000", glow: "#ff0000", powerChance: 0.2 },
  };
  const c = cfg[type];
  const speedMod = 1 + difficulty * 0.03;
  const ang = rnd(0, Math.PI * 2);
  return {
    id, x, y,
    vx: Math.cos(ang) * c.spd * speedMod,
    vy: Math.sin(ang) * c.spd * speedMod,
    radius: c.r,
    hp: c.hp, maxHp: c.hp,
    type, behavior,
    baseColor: c.base, glowColor: c.glow,
    speed: c.spd * speedMod,
    angle: 0, angularVel: rnd(-0.03, 0.03),
    hitTimer: 0, deathTimer: 0,
    points: c.pts,
    wobble: rnd(0, Math.PI * 2), wobbleAmp: rnd(0.04, 0.10),
    zigzagPhase: rnd(0, Math.PI * 2),
    orbitAngle: rnd(0, Math.PI * 2),
    orbitRadius: rnd(80, 180),
    orbitDir: Math.random() < 0.5 ? 1 : -1,
    shieldHits: type === "tank" ? 2 : 0,
    powerUpChance: c.powerChance,
  };
}

/* ─── Drawing ─────────────────────────────────────────────── */
function drawBg(ctx: CanvasRenderingContext2D, gs: GS) {
  // Sky
  ctx.fillStyle = "#080808";
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

  // Animated grid
  const gridAlpha = 0.06 + Math.sin(gs.t * 0.02) * 0.02;
  ctx.strokeStyle = `rgba(232,255,0,${gridAlpha})`;
  ctx.lineWidth = 1;
  const gridSize = 60;
  for (let gx = 0; gx <= CANVAS_W; gx += gridSize) {
    ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, CANVAS_H); ctx.stroke();
  }
  for (let gy = 0; gy <= CANVAS_H; gy += gridSize) {
    ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(CANVAS_W, gy); ctx.stroke();
  }

  // Scanlines
  for (let sy = 0; sy < CANVAS_H; sy += 4) {
    ctx.fillStyle = "rgba(0,0,0,0.18)";
    ctx.fillRect(0, sy, CANVAS_W, 2);
  }

  // Background particles
  gs.bgParticles.forEach(p => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = p.color.replace(")", `,${p.alpha})`).replace("rgb", "rgba");
    ctx.fill();
  });

  // Freeze effect
  if (gs.frozen > 0) {
    const fi = Math.min(1, gs.frozen / 60);
    ctx.fillStyle = `rgba(100,180,255,${fi * 0.12})`;
    ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
    // ice crystal effect at edges
    ctx.strokeStyle = `rgba(180,230,255,${fi * 0.4})`;
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, CANVAS_W - 4, CANVAS_H - 4);
  }

  // Bomb flash
  if (gs.bombActive > 0) {
    const bi = gs.bombActive / 12;
    ctx.fillStyle = `rgba(255,80,0,${bi * 0.4})`;
    ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
  }

  // Multiplier aura on border
  if (gs.multiTimer > 0) {
    const pulse = 0.4 + Math.sin(gs.t * 0.1) * 0.3;
    ctx.strokeStyle = `rgba(232,255,0,${pulse})`;
    ctx.lineWidth = 6;
    ctx.strokeRect(3, 3, CANVAS_W - 6, CANVAS_H - 6);
  }
}

function drawBearBody(ctx: CanvasRenderingContext2D, bear: Bear, gs: GS) {
  const { x, y, radius: r, type, hp, maxHp, hitTimer, baseColor, glowColor, angle } = bear;
  const isHit = hitTimer > 0;
  const wobble = Math.sin(bear.wobble) * bear.wobbleAmp;

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.scale(1 + wobble, 1 - wobble * 0.5);

  // Glow
  ctx.shadowColor = isHit ? "#ff4444" : glowColor;
  ctx.shadowBlur = isHit ? 30 : type === "golden" ? 20 + Math.sin(gs.t * 0.1) * 8 : 12;

  // Body
  const bodyColor = isHit ? "#ff5500" : baseColor;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fillStyle = bodyColor;
  ctx.fill();

  // Tank shield rings
  if (type === "tank" && bear.shieldHits > 0) {
    ctx.strokeStyle = `rgba(100,100,255,0.7)`;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(0, 0, r + 6 + Math.sin(gs.t * 0.08) * 2, 0, Math.PI * 2);
    ctx.stroke();
  }

  ctx.shadowBlur = 0;

  // Ears
  [[-r * 0.62, -r * 0.72], [r * 0.62, -r * 0.72]].forEach(([ex, ey]) => {
    ctx.beginPath();
    ctx.arc(ex, ey, r * 0.32, 0, Math.PI * 2);
    ctx.fillStyle = bodyColor;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(ex, ey, r * 0.16, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255,140,140,0.55)";
    ctx.fill();
  });

  // Snout
  const snoutColor = type === "golden" ? "rgba(180,130,10,0.7)" : "rgba(140,80,30,0.75)";
  ctx.beginPath();
  ctx.ellipse(0, r * 0.22, r * 0.3, r * 0.22, 0, 0, Math.PI * 2);
  ctx.fillStyle = snoutColor;
  ctx.fill();

  // Nose
  ctx.beginPath();
  ctx.arc(0, r * 0.11, r * 0.08, 0, Math.PI * 2);
  ctx.fillStyle = "#111";
  ctx.fill();

  // Eyes
  const eyeColor = isHit ? "#ffff00" : type === "golden" ? "#000" : "#111";
  [[-r * 0.3, -r * 0.18], [r * 0.3, -r * 0.18]].forEach(([ex, ey]) => {
    ctx.beginPath();
    ctx.arc(ex, ey, r * 0.12, 0, Math.PI * 2);
    ctx.fillStyle = eyeColor;
    ctx.fill();
    // shine
    ctx.beginPath();
    ctx.arc(ex - r * 0.04, ey - r * 0.04, r * 0.045, 0, Math.PI * 2);
    ctx.fillStyle = "#fff";
    ctx.fill();
  });

  // Angry brows
  ctx.strokeStyle = "#111";
  ctx.lineWidth = r * 0.1;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-r * 0.48, -r * 0.36); ctx.lineTo(-r * 0.16, -r * 0.27);
  ctx.moveTo(r * 0.16, -r * 0.27); ctx.lineTo(r * 0.48, -r * 0.36);
  ctx.stroke();

  // Type label
  const labels: Record<BearType, string> = {
    normal: "SELL", fast: "DUMP", tank: "SHORT", golden: "FUD",
    mini: "FUD", rage: "CRASH",
  };
  const labelColor = type === "golden" ? "#000" : "#ef4444";
  ctx.fillStyle = labelColor;
  ctx.font = `900 ${Math.floor(r * 0.34)}px Anton, Impact, sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(labels[type], 0, r * 0.58);

  // HP bar (tank only)
  if (maxHp > 1 && bear.deathTimer === 0) {
    const bw = r * 2.2;
    const bh = 7;
    const by = r + 12;
    ctx.fillStyle = "#222";
    ctx.fillRect(-bw / 2, by, bw, bh);
    ctx.fillStyle = hp <= 1 ? "#ef4444" : hp <= 2 ? "#f97316" : "#22c55e";
    ctx.fillRect(-bw / 2, by, bw * (hp / maxHp), bh);
    ctx.strokeStyle = "#000";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(-bw / 2, by, bw, bh);
  }

  // Mini bear: multiple small indicators
  if (type === "mini") {
    ctx.strokeStyle = "#E8FF00";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(0, 0, r + 4, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Rage bear: flaming outline
  if (type === "rage") {
    const flameAlpha = 0.6 + Math.sin(gs.t * 0.15) * 0.3;
    ctx.strokeStyle = `rgba(255,100,0,${flameAlpha})`;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, r + 5 + Math.sin(gs.t * 0.12) * 3, 0, Math.PI * 2);
    ctx.stroke();
  }

  ctx.restore();
}

function drawBear(ctx: CanvasRenderingContext2D, bear: Bear, gs: GS) {
  if (bear.deathTimer > 0) {
    const progress = bear.deathTimer / 18;
    ctx.save();
    ctx.globalAlpha = progress;
    ctx.translate(bear.x, bear.y);
    ctx.scale(1 + (1 - progress) * 0.8, 1 + (1 - progress) * 0.8);
    ctx.translate(-bear.x, -bear.y);
    drawBearBody(ctx, bear, gs);
    ctx.restore();
    return;
  }
  drawBearBody(ctx, bear, gs);
}

function drawParticle(ctx: CanvasRenderingContext2D, p: Particle) {
  ctx.globalAlpha = p.alpha;
  ctx.fillStyle = p.color;
  if (p.shape === "circle") {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
  } else if (p.shape === "spark") {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.spin);
    ctx.beginPath();
    ctx.moveTo(-p.r, 0); ctx.lineTo(p.r, 0);
    ctx.moveTo(0, -p.r); ctx.lineTo(0, p.r);
    ctx.strokeStyle = p.color;
    ctx.lineWidth = p.r * 0.5;
    ctx.stroke();
    ctx.restore();
  } else {
    // star
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.spin);
    ctx.beginPath();
    for (let si = 0; si < 5; si++) {
      const a = (si * Math.PI * 2) / 5 - Math.PI / 2;
      const ra = a + Math.PI / 5;
      if (si === 0) ctx.moveTo(Math.cos(a) * p.r, Math.sin(a) * p.r);
      else ctx.lineTo(Math.cos(a) * p.r, Math.sin(a) * p.r);
      ctx.lineTo(Math.cos(ra) * p.r * 0.4, Math.sin(ra) * p.r * 0.4);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  ctx.globalAlpha = 1;
}

function drawPowerUp(ctx: CanvasRenderingContext2D, pu: PowerUp, t: number) {
  ctx.save();
  ctx.translate(pu.x, pu.y);
  ctx.rotate(pu.angle);
  ctx.globalAlpha = pu.alpha;
  const pulse = 0.85 + Math.sin(pu.pulse) * 0.15;
  ctx.scale(pulse, pulse);

  const colors: Record<PowerUpType, { bg: string; border: string; label: string }> = {
    freeze: { bg: "#1a90ff", border: "#aaddff", label: "FREEZE" },
    bomb:   { bg: "#ff3300", border: "#ffaa00", label: "BOMB" },
    multi:  { bg: "#E8FF00", border: "#ffff88", label: "x2" },
  };
  const col = colors[pu.type];
  const r = pu.r;

  ctx.shadowColor = col.border;
  ctx.shadowBlur = 16;

  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fillStyle = col.bg;
  ctx.fill();
  ctx.strokeStyle = col.border;
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.shadowBlur = 0;
  ctx.fillStyle = "#000";
  ctx.font = `900 ${Math.floor(r * 0.5)}px Anton, Impact, sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(col.label, 0, 0);

  ctx.restore();
}

/* ─── Explosion factory ─────────────────────────────────── */
function explode(gs: GS, x: number, y: number, color: string, r: number, pts: number) {
  const count = Math.floor(r * 1.2) + 10;
  for (let pi = 0; pi < count; pi++) {
    const angle = rnd(0, Math.PI * 2);
    const speed = rnd(2, 10);
    const shapes: Particle["shape"][] = ["circle", "spark", "star"];
    gs.particles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      r: rnd(3, r * 0.35),
      color,
      alpha: 1,
      alphaDecay: rnd(0.025, 0.055),
      gravity: rnd(0.08, 0.25),
      spin: rnd(0, Math.PI * 2),
      shape: shapes[Math.floor(Math.random() * shapes.length)],
    });
  }
  // Extra shards
  for (let si = 0; si < 6; si++) {
    const angle = rnd(0, Math.PI * 2);
    gs.particles.push({
      x, y,
      vx: Math.cos(angle) * rnd(8, 18),
      vy: Math.sin(angle) * rnd(8, 18) - 4,
      r: rnd(2, 5),
      color: pts >= 5 ? "#E8FF00" : "#fff",
      alpha: 1, alphaDecay: 0.04, gravity: 0.3,
      spin: 0, shape: "spark",
    });
  }
}

/* ─── Update helpers ────────────────────────────────────── */
function spawnPowerUp(gs: GS, x: number, y: number) {
  const types: PowerUpType[] = ["freeze", "bomb", "multi"];
  const type = types[Math.floor(Math.random() * types.length)];
  gs.powerUps.push({
    id: gs.nextPowerId++,
    x, y,
    type, r: 22,
    angle: 0, alpha: 1, pulse: 0,
    alive: true,
    vx: rnd(-1.5, 1.5), vy: rnd(-2, -0.5),
  });
}

function updateBears(gs: GS) {
  const cx = CANVAS_W / 2;
  const cy = CANVAS_H / 2;
  for (const bear of gs.bears) {
    if (bear.deathTimer > 0) { bear.deathTimer--; continue; }
    if (gs.frozen > 0 && bear.type !== "golden") continue;

    bear.wobble += 0.08;
    bear.angle += bear.angularVel;
    if (bear.hitTimer > 0) bear.hitTimer--;

    switch (bear.behavior) {
      case "wander":
        if (Math.random() < 0.015) {
          const a = rnd(0, Math.PI * 2);
          bear.vx = Math.cos(a) * bear.speed;
          bear.vy = Math.sin(a) * bear.speed;
        }
        break;
      case "charge": {
        const dx = cx - bear.x, dy = cy - bear.y;
        const d = Math.sqrt(dx * dx + dy * dy) || 1;
        bear.vx += (dx / d * bear.speed - bear.vx) * 0.04;
        bear.vy += (dy / d * bear.speed - bear.vy) * 0.04;
        break;
      }
      case "zigzag":
        bear.zigzagPhase += 0.08;
        bear.vy = Math.sin(bear.zigzagPhase) * bear.speed * 2;
        if (bear.vx === 0) bear.vx = bear.speed;
        break;
      case "orbit": {
        bear.orbitAngle += 0.018 * bear.orbitDir * (bear.speed / 2.2);
        bear.x = cx + Math.cos(bear.orbitAngle) * bear.orbitRadius;
        bear.y = cy + Math.sin(bear.orbitAngle) * bear.orbitRadius;
        bear.vx = 0; bear.vy = 0;
        break;
      }
    }

    if (bear.behavior !== "orbit") {
      bear.x += bear.vx;
      bear.y += bear.vy;
      const mr = bear.radius;
      if (bear.x - mr < 0) { bear.x = mr; bear.vx = Math.abs(bear.vx); }
      if (bear.x + mr > CANVAS_W) { bear.x = CANVAS_W - mr; bear.vx = -Math.abs(bear.vx); }
      if (bear.y - mr < 0) { bear.y = mr; bear.vy = Math.abs(bear.vy); }
      if (bear.y + mr > CANVAS_H) { bear.y = CANVAS_H - mr; bear.vy = -Math.abs(bear.vy); }
    }
  }
  // Remove fully dead bears
  gs.bears = gs.bears.filter(b => !(b.deathTimer === 0 && b.hp <= 0));
}

function updateParticles(gs: GS) {
  gs.particles = gs.particles.filter(p => p.alpha > 0.01);
  for (const p of gs.particles) {
    p.x += p.vx; p.y += p.vy;
    p.vx *= 0.96; p.vy *= 0.96;
    p.vy += p.gravity;
    p.alpha -= p.alphaDecay;
    p.spin += 0.05;
  }
}

function updateFloatTexts(gs: GS) {
  gs.floatTexts = gs.floatTexts.filter(f => f.alpha > 0.01);
  for (const f of gs.floatTexts) {
    f.y += f.vy; f.alpha -= 0.02; f.life++;
  }
}

function updatePowerUps(gs: GS) {
  gs.powerUps = gs.powerUps.filter(p => p.alive && p.alpha > 0.01);
  for (const pu of gs.powerUps) {
    pu.x += pu.vx; pu.y += pu.vy;
    pu.vy += 0.06;
    pu.angle += 0.04;
    pu.pulse += 0.1;
    if (pu.y - pu.r > CANVAS_H) { pu.alive = false; }
  }
}

function updateBgParticles(gs: GS) {
  for (const p of gs.bgParticles) {
    p.y -= p.vy;
    p.x += p.vx;
    if (p.y < -10) { p.y = CANVAS_H + 10; p.x = rnd(0, CANVAS_W); }
    if (p.x < -10) p.x = CANVAS_W + 10;
    if (p.x > CANVAS_W + 10) p.x = -10;
  }
}

function updateShake(gs: GS) {
  if (gs.shakeAmt > 0) {
    gs.shakeX = rnd(-gs.shakeAmt, gs.shakeAmt);
    gs.shakeY = rnd(-gs.shakeAmt, gs.shakeAmt);
    gs.shakeAmt *= 0.82;
    if (gs.shakeAmt < 0.5) { gs.shakeAmt = 0; gs.shakeX = 0; gs.shakeY = 0; }
  }
}

function initBgParticles(): BgParticle[] {
  return Array.from({ length: 40 }, () => ({
    x: rnd(0, CANVAS_W), y: rnd(0, CANVAS_H),
    vx: rnd(-0.2, 0.2), vy: rnd(0.2, 0.7),
    r: rnd(1, 3), alpha: rnd(0.1, 0.35),
    color: Math.random() < 0.5 ? "rgb(232,255,0)" : "rgb(247,182,200)",
  }));
}

/* ─── Leaderboard ────────────────────────────────────────── */
interface LBEntry { score: number; date: string }
function loadLB(): LBEntry[] {
  try { return JSON.parse(localStorage.getItem(LS_KEY) ?? "[]"); }
  catch { return []; }
}
function saveLB(score: number) {
  const lb = loadLB();
  lb.push({ score, date: new Date().toLocaleDateString() });
  lb.sort((a, b) => b.score - a.score);
  localStorage.setItem(LS_KEY, JSON.stringify(lb.slice(0, 10)));
}

/* ─── Component ──────────────────────────────────────────── */
export function Game() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gsRef = useRef<GS | null>(null);
  const rafRef = useRef<number | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const syncRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const bullImgRef = useRef<HTMLImageElement | null>(null);

  const [phase, setPhase] = useState<Phase>("idle");
  const [score, setScore] = useState(0);
  const [time, setTime] = useState(30);
  const [lastScore, setLastScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [multiplier, setMultiplier] = useState(1);
  const [leaderboard, setLeaderboard] = useState<LBEntry[]>([]);
  const [frozen, setFrozen] = useState(false);

  // Preload bull image
  useEffect(() => {
    const img = new Image();
    img.src = bullImg;
    bullImgRef.current = img;
    setLeaderboard(loadLB());
  }, []);

  const stopAll = useCallback(() => {
    if (rafRef.current) { cancelAnimationFrame(rafRef.current); rafRef.current = null; }
    if (timerRef.current) { clearInterval(timerRef.current); timerRef.current = null; }
    if (syncRef.current) { clearInterval(syncRef.current); syncRef.current = null; }
    if (gsRef.current) gsRef.current.active = false;
  }, []);

  const startGame = useCallback(() => {
    stopAll();
    const gs: GS = {
      bears: [], particles: [], floatTexts: [], powerUps: [],
      bgParticles: initBgParticles(),
      nextId: 1, nextPowerId: 1,
      spawnTimer: 30, spawnInterval: 90,
      frozen: 0, multiplier: 1, comboCount: 0, lastHitMs: 0,
      shakeX: 0, shakeY: 0, shakeAmt: 0,
      score: 0, time: 30, t: 0,
      active: true,
      scoreChanged: false,
      bombActive: 0, multiTimer: 0,
    };
    gsRef.current = gs;
    setPhase("playing");
    setScore(0); setTime(30); setCombo(0); setMultiplier(1); setFrozen(false);

    // Game timer
    timerRef.current = setInterval(() => {
      const g = gsRef.current;
      if (!g || !g.active) return;
      g.time--;
      setTime(g.time);
      // Speed up spawning
      g.spawnInterval = Math.max(28, 90 - (30 - g.time) * 2.5);
      if (g.time <= 0) endGame();
    }, 1000);

    // Sync UI state
    syncRef.current = setInterval(() => {
      const g = gsRef.current;
      if (!g) return;
      setScore(g.score);
      setCombo(g.comboCount);
      setMultiplier(g.multiplier);
      setFrozen(g.frozen > 0);
    }, 80);

    // RAF loop
    let lastTs = 0;
    function loop(ts: number) {
      const g = gsRef.current;
      const canvas = canvasRef.current;
      if (!g || !g.active || !canvas) return;
      const ctx = canvas.getContext("2d")!;

      g.t++;
      if (g.frozen > 0) g.frozen--;
      if (g.bombActive > 0) g.bombActive--;
      if (g.multiTimer > 0) { g.multiTimer--; if (g.multiTimer === 0) g.multiplier = 1; }

      // Combo timeout (1.5 seconds)
      if (g.comboCount > 0 && Date.now() - g.lastHitMs > 1500) {
        g.comboCount = 0;
      }

      // Spawn bears
      if (g.time > 0) {
        g.spawnTimer--;
        if (g.spawnTimer <= 0) {
          const difficulty = 30 - g.time;
          const count = difficulty < 8 ? 1 : difficulty < 18 ? 2 : 3;
          for (let ci = 0; ci < count; ci++) {
            g.bears.push(makeBear(g.nextId++, difficulty));
          }
          g.spawnTimer = g.spawnInterval;
        }
      }

      // Update
      updateBears(g);
      updateParticles(g);
      updateFloatTexts(g);
      updatePowerUps(g);
      updateBgParticles(g);
      updateShake(g);

      // Draw
      ctx.save();
      ctx.translate(g.shakeX, g.shakeY);

      drawBg(ctx, g);

      // Power-ups
      g.powerUps.forEach(pu => drawPowerUp(ctx, pu, g.t));

      // Bears (draw dying last so they appear on top)
      const alive = g.bears.filter(b => b.deathTimer === 0 && b.hp > 0);
      const dying = g.bears.filter(b => b.deathTimer > 0 || b.hp <= 0);
      alive.forEach(b => drawBear(ctx, b, g));
      dying.forEach(b => drawBear(ctx, b, g));

      // Particles
      g.particles.forEach(p => drawParticle(ctx, p));

      // Float texts
      g.floatTexts.forEach(f => {
        ctx.globalAlpha = f.alpha;
        ctx.fillStyle = f.color;
        ctx.font = `${f.weight} ${f.size}px Anton, Impact, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        // Text shadow
        ctx.shadowColor = "#000";
        ctx.shadowBlur = 6;
        ctx.fillText(f.text, f.x, f.y);
        ctx.shadowBlur = 0;
        ctx.globalAlpha = 1;
      });

      ctx.restore();

      rafRef.current = requestAnimationFrame(loop);
    }
    rafRef.current = requestAnimationFrame(loop);
  }, [stopAll]);

  const endGame = useCallback(() => {
    const gs = gsRef.current;
    const finalScore = gs?.score ?? 0;
    stopAll();
    setPhase("over");
    setLastScore(finalScore);
    saveLB(finalScore);
    setLeaderboard(loadLB());
  }, [stopAll]);

  const hitTest = useCallback((cx: number, cy: number) => {
    const gs = gsRef.current;
    if (!gs || !gs.active || gs.time <= 0) return;
    const now = Date.now();
    let hit = false;

    // Check power-ups first
    for (const pu of gs.powerUps) {
      if (!pu.alive) continue;
      if (dist(cx, cy, pu.x, pu.y) < pu.r + 8) {
        pu.alive = false;
        if (pu.type === "freeze") {
          gs.frozen = 180; // 3 seconds
          gs.floatTexts.push({ x: cx, y: cy - 40, text: "FROZEN!", color: "#88ddff", alpha: 1, vy: -1.2, size: 36, weight: "900", life: 0 });
        } else if (pu.type === "bomb") {
          // Kill all bears
          gs.bombActive = 12;
          const killed = [...gs.bears.filter(b => b.hp > 0 && b.deathTimer === 0)];
          killed.forEach(b => {
            explode(gs, b.x, b.y, b.glowColor, b.radius, b.points);
            b.hp = 0; b.deathTimer = 18;
            gs.score += b.points * gs.multiplier;
          });
          gs.shakeAmt = 18;
          gs.floatTexts.push({ x: CANVAS_W / 2, y: CANVAS_H / 2, text: "BOOM!", color: "#ff5500", alpha: 1, vy: -1.5, size: 80, weight: "900", life: 0 });
        } else if (pu.type === "multi") {
          gs.multiplier = 2;
          gs.multiTimer = 300; // 5 seconds
          gs.floatTexts.push({ x: cx, y: cy - 40, text: "x2 SCORE!", color: "#E8FF00", alpha: 1, vy: -1.2, size: 40, weight: "900", life: 0 });
        }
        return;
      }
    }

    // Bears - find closest
    let closest: Bear | null = null;
    let closestD = Infinity;
    for (const bear of gs.bears) {
      if (bear.hp <= 0 || bear.deathTimer > 0) continue;
      const d = dist(cx, cy, bear.x, bear.y);
      if (d < bear.radius + 16 && d < closestD) {
        closest = bear;
        closestD = d;
      }
    }

    if (closest) {
      const bear = closest;
      bear.hp--;
      bear.hitTimer = 8;
      hit = true;

      if (bear.hp <= 0) {
        // Kill bear
        bear.deathTimer = 18;
        explode(gs, bear.x, bear.y, bear.glowColor, bear.radius, bear.points);
        gs.shakeAmt = Math.min(14, gs.shakeAmt + bear.radius * 0.25);

        // Combo
        if (now - gs.lastHitMs < 1500) {
          gs.comboCount++;
        } else {
          gs.comboCount = 1;
        }
        gs.lastHitMs = now;

        const basePoints = bear.points * gs.multiplier;
        const comboBonus = gs.comboCount >= 3 ? gs.comboCount : 1;
        const earned = basePoints * comboBonus;
        gs.score += earned;

        // Float text
        const labels: Record<number, string> = { 1: "+1", 2: "+2", 4: "+4", 5: "+5", 8: "+8" };
        const label = gs.comboCount >= 3
          ? `${gs.comboCount}x COMBO! +${earned}`
          : `${labels[bear.points] ?? `+${bear.points}`}`;
        const colors: Record<BearType, string> = {
          normal: "#fff", fast: "#f97316", tank: "#60a5fa", golden: "#E8FF00", mini: "#aaa", rage: "#ef4444",
        };
        gs.floatTexts.push({
          x: bear.x, y: bear.y - bear.radius - 10,
          text: label, color: gs.comboCount >= 3 ? "#E8FF00" : colors[bear.type],
          alpha: 1, vy: gs.comboCount >= 3 ? -2.5 : -1.8,
          size: gs.comboCount >= 3 ? 42 : 28,
          weight: "900", life: 0,
        });

        // Drop power-up
        if (Math.random() < bear.powerUpChance) {
          spawnPowerUp(gs, bear.x, bear.y);
        }
      } else {
        // Hit but not killed
        gs.floatTexts.push({ x: bear.x, y: bear.y - bear.radius, text: "HIT", color: "#f97316", alpha: 1, vy: -1.2, size: 22, weight: "900", life: 0 });
        gs.shakeAmt = Math.min(6, gs.shakeAmt + 2);
      }
    }
    return hit;
  }, []);

  const handleMouseDown = useCallback((e: React.MouseEvent<HTMLCanvasElement>) => {
    if (phase !== "playing") return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    hitTest(
      (e.clientX - rect.left) * (CANVAS_W / rect.width),
      (e.clientY - rect.top) * (CANVAS_H / rect.height),
    );
  }, [phase, hitTest]);

  const handleTouchStart = useCallback((e: React.TouchEvent<HTMLCanvasElement>) => {
    if (phase !== "playing") return;
    e.preventDefault();
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    Array.from(e.changedTouches).forEach(touch => {
      hitTest(
        (touch.clientX - rect.left) * (CANVAS_W / rect.width),
        (touch.clientY - rect.top) * (CANVAS_H / rect.height),
      );
    });
  }, [phase, hitTest]);

  useEffect(() => () => stopAll(), [stopAll]);

  const lb = leaderboard.slice(0, 5);
  const highScore = lb[0]?.score ?? 0;
  const isNewHigh = lastScore > 0 && lastScore >= highScore && phase === "over";

  return (
    <section className="w-full border-y-4 border-black" style={{ background: "#050505" }}>
      <div className="w-full px-4 md:px-10 py-12 flex flex-col items-center gap-8">

        {/* Title */}
        <div className="text-center">
          <div className="font-sans text-sm font-bold tracking-widest" style={{ color: "#E8FF00", opacity: 0.7 }}>
            ARCADE GAME
          </div>
          <h2 className="font-heading leading-none" style={{ fontSize: "clamp(3rem,9vw,6rem)", color: "#E8FF00" }}>
            SMASH THE BEARS
          </h2>
          <p className="font-sans font-medium mt-1" style={{ color: "#666", fontSize: 14 }}>
            Click bears before they escape. Power-ups drop from kills. 30 seconds.
          </p>
        </div>

        {/* Stat row */}
        <div className="flex gap-3 flex-wrap justify-center">
          <GameStatBox icon={<Zap className="w-4 h-4" />} label="SCORE" value={score} bg="#E8FF00" urgent={false} />
          <GameStatBox icon={<Clock className="w-4 h-4" />} label="TIME" value={time} bg="#F7B6C8" urgent={time <= 10 && phase === "playing"} />
          <GameStatBox icon={<Trophy className="w-4 h-4" />} label="BEST" value={highScore} bg="#fff" urgent={false} />
          {phase === "playing" && combo >= 2 && (
            <div
              className="border-4 border-black px-4 py-2 flex flex-col items-center font-heading"
              style={{
                background: "#000",
                boxShadow: "4px 4px 0 #E8FF00",
                color: "#E8FF00",
                animation: "none",
              }}
            >
              <div className="text-xs font-sans font-bold tracking-widest text-white/50">COMBO</div>
              <div style={{ fontSize: "1.8rem" }}>{combo}x</div>
            </div>
          )}
          {multiplier > 1 && phase === "playing" && (
            <div
              className="border-4 border-black px-4 py-2 flex flex-col items-center font-heading"
              style={{ background: "#E8FF00", boxShadow: "4px 4px 0 #000" }}
            >
              <div className="text-xs font-sans font-bold tracking-widest text-black/50">MULTIPLIER</div>
              <div className="text-black" style={{ fontSize: "1.8rem" }}>x{multiplier}</div>
            </div>
          )}
        </div>

        {/* Power-up legend */}
        <div className="flex gap-4 flex-wrap justify-center">
          {[
            { color: "#1a90ff", label: "FREEZE" },
            { color: "#ff3300", label: "BOMB" },
            { color: "#E8FF00", label: "x2 SCORE" },
          ].map(({ color, label }) => (
            <div key={label} className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full border-2 border-black" style={{ background: color }} />
              <span className="font-sans text-xs font-bold" style={{ color: "#666" }}>{label}</span>
            </div>
          ))}
          {frozen && <span className="font-heading text-sm" style={{ color: "#88ddff" }}>BEARS FROZEN!</span>}
        </div>

        {/* Canvas */}
        <div
          className="w-full max-w-[820px] border-4 relative overflow-hidden"
          style={{
            borderColor: "#E8FF00",
            boxShadow: "0 0 40px rgba(232,255,0,0.25), 8px 8px 0 #E8FF00",
            cursor: phase === "playing" ? "crosshair" : "default",
          }}
        >
          <canvas
            ref={canvasRef}
            width={CANVAS_W}
            height={CANVAS_H}
            style={{ display: "block", width: "100%", height: "auto" }}
            onMouseDown={handleMouseDown}
            onTouchStart={handleTouchStart}
          />

          {/* Idle overlay */}
          {phase === "idle" && (
            <div
              className="absolute inset-0 flex flex-col items-center justify-center gap-6"
              style={{ background: "rgba(0,0,0,0.88)" }}
            >
              <img
                src={bullImg} alt="Bull"
                className="w-20 h-20 object-cover border-4 border-[#E8FF00] rounded-full"
                style={{ boxShadow: "0 0 24px #E8FF00" }}
              />
              <div className="font-heading text-center" style={{ color: "#E8FF00", fontSize: "2.5rem", lineHeight: 1.1 }}>
                READY TO<br/>SMASH?
              </div>
              <div className="font-sans text-center max-w-xs" style={{ color: "#666", fontSize: 13 }}>
                Click/tap bears to kill them. Combos multiply your score. Grab power-ups.
              </div>
              <button
                onClick={startGame}
                data-testid="button-game-start"
                className="flex items-center gap-3 border-4 border-black font-heading text-3xl px-12 py-5 transition-all hover:scale-105"
                style={{ background: "#E8FF00", boxShadow: "6px 6px 0 #fff" }}
              >
                <Play className="w-7 h-7 stroke-[3]" fill="#000" /> START
              </button>
            </div>
          )}

          {/* Game over overlay */}
          {phase === "over" && (
            <div
              className="absolute inset-0 flex flex-col items-center justify-center gap-5 px-6 text-center"
              style={{ background: "rgba(0,0,0,0.93)" }}
            >
              <div className="font-heading" style={{ fontSize: "clamp(2.5rem,8vw,5rem)", color: "#E8FF00" }}>
                GAME OVER
              </div>
              <div className="font-heading text-white" style={{ fontSize: "clamp(1.8rem,5vw,3rem)" }}>
                SCORE: <span style={{ color: "#E8FF00" }}>{lastScore}</span>
              </div>
              {isNewHigh && (
                <div className="font-heading text-2xl" style={{ color: "#22c55e" }}>
                  NEW HIGH SCORE!
                </div>
              )}
              <div className="flex flex-col sm:flex-row gap-3 mt-2">
                <button
                  onClick={startGame}
                  data-testid="button-game-restart"
                  className="flex items-center gap-2 border-4 border-black font-heading text-2xl px-8 py-4 transition-all hover:scale-105"
                  style={{ background: "#E8FF00", boxShadow: "4px 4px 0 #fff" }}
                >
                  <RotateCcw className="w-5 h-5 stroke-[3]" /> PLAY AGAIN
                </button>
                <button
                  onClick={() => {
                    const txt = `I smashed ${lastScore} bears with $POMPLIANO! Beat that. pompliano.top #POMPLIANO #CryptoGame`;
                    window.open(`https://x.com/intent/tweet?text=${encodeURIComponent(txt)}`, "_blank", "noopener,noreferrer");
                  }}
                  data-testid="button-game-share"
                  className="flex items-center gap-2 border-4 border-black font-heading text-2xl px-8 py-4 transition-all hover:scale-105"
                  style={{ background: "#F7B6C8", color: "#000", boxShadow: "4px 4px 0 #000" }}
                >
                  <Share2 className="w-5 h-5" /> SHARE
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Leaderboard */}
        {lb.length > 0 && (
          <div
            className="w-full max-w-[480px] border-4 overflow-hidden"
            style={{ borderColor: "#E8FF00", boxShadow: "6px 6px 0 #E8FF00" }}
          >
            <div className="flex items-center gap-3 px-6 py-3 border-b-4" style={{ borderColor: "#E8FF00", background: "#111" }}>
              <Trophy className="w-5 h-5" style={{ color: "#E8FF00" }} />
              <span className="font-heading text-2xl" style={{ color: "#E8FF00" }}>TOP SCORES</span>
            </div>
            {lb.map((entry, i) => (
              <div
                key={i}
                className="flex items-center justify-between px-6 py-3 border-b last:border-b-0"
                style={{ borderColor: "#222", background: i === 0 ? "#1a1400" : "#0d0d0d" }}
              >
                <div className="flex items-center gap-4">
                  <span className="font-heading text-2xl" style={{ color: i === 0 ? "#E8FF00" : "#555", minWidth: 28 }}>
                    #{i + 1}
                  </span>
                  <span className="font-sans text-sm" style={{ color: "#555" }}>{entry.date}</span>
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

function GameStatBox({ icon, label, value, bg, urgent }: { icon: React.ReactNode; label: string; value: number; bg: string; urgent: boolean }) {
  return (
    <div
      className="border-4 border-black px-5 py-2 flex flex-col items-center min-w-[100px] transition-all"
      style={{
        background: bg,
        boxShadow: urgent ? "0 0 16px #ef4444, 5px 5px 0 #ef4444" : "5px 5px 0 #000",
        transform: urgent ? "scale(1.06)" : "none",
      }}
    >
      <div className="flex items-center gap-1 font-sans text-xs font-bold tracking-widest text-black/60 uppercase">
        {icon} {label}
      </div>
      <div className="font-heading text-4xl text-black">{value}</div>
    </div>
  );
}
