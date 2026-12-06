/**
 * Motor da guirlanda do hero (portado de prototipo/index.html, função Wreath).
 * Partículas em três anéis que respiram, giram devagar, reagem ao ponteiro e trocam de cor/forma
 * em cascata quando a época muda. Desenha num <canvas>; o fundo do host acompanha a época.
 */
import type { WreathShape } from "@/content/site";

type Particle = {
  a: number;
  ring: number;
  r0: number;
  sz: number;
  ph: number;
  sp: number;
  col: string;
  ncol: string;
  shape: WreathShape;
  nshape: WreathShape;
  mix: number;
  depth: number;
  rot: number;
  delay: number;
};

export type WreathOptions = { n?: number; reduce?: boolean; bow?: () => string; startPaused?: boolean };

export class Wreath {
  scale = 1;
  private ctx: CanvasRenderingContext2D;
  private W = 0;
  private H = 0;
  private dpr = Math.min(window.devicePixelRatio || 1, 2);
  private N: number;
  private P: Particle[] = [];
  private t0 = performance.now();
  private px = 0;
  private py = 0;
  private sx = 0;
  private sy = 0;
  private hover = false;
  private swapAt = 0;
  private bg = "#CBDCEC";
  private raf = 0;
  private alive = true;
  private paused = false;
  private reduce: boolean;

  constructor(
    private cv: HTMLCanvasElement,
    private host: HTMLElement,
    private opts: WreathOptions = {},
  ) {
    this.ctx = cv.getContext("2d")!;
    this.N = opts.n || 132;
    this.reduce = !!opts.reduce;
    const rnd = (a: number, b: number) => a + Math.random() * (b - a);
    for (let i = 0; i < this.N; i++) {
      const ring = i % 3;
      const a = (i / this.N) * Math.PI * 2 * 3 + ring * 0.7;
      this.P.push({
        a,
        ring,
        r0: rnd(0.3, 0.37) + ring * 0.035,
        sz: rnd(0.7, 1.35),
        ph: rnd(0, 6.28),
        sp: rnd(0.4, 1),
        col: "#fff",
        ncol: "#fff",
        shape: "dot",
        nshape: "dot",
        mix: 1,
        depth: rnd(0.5, 1.4),
        rot: rnd(0, 6.28),
        delay: 0,
      });
    }
    this.resize();
    window.addEventListener("resize", this.resize);
    host.addEventListener("pointermove", this.onMove);
    host.addEventListener("pointerleave", this.onLeave);
    // startPaused: desenha um quadro estático e espera resume()
    this.paused = !!opts.startPaused;
    this.raf = requestAnimationFrame(this.paused ? this.still : this.frame);
  }

  /** um quadro, sem agendar o próximo */
  private still = (now: number) => {
    const p = this.paused;
    this.paused = false;
    const r = this.reduce;
    this.reduce = true;
    this.frame(now);
    this.reduce = r;
    this.paused = p;
  };

  set(cols: readonly string[], shapes: readonly WreathShape[], newBg: string, first = false) {
    const N = this.N;
    this.P.forEach((p, i) => {
      p.col = first ? cols[i % cols.length] : p.ncol;
      p.shape = first ? shapes[i % shapes.length] : p.nshape;
      p.ncol = cols[(i + p.ring) % cols.length];
      p.nshape = shapes[(i * 5 + p.ring) % shapes.length];
      p.mix = first || this.reduce ? 1 : 0;
      p.delay = (i / N) * 520;
    });
    this.swapAt = performance.now();
    this.bg = newBg;
    this.host.style.background = newBg;
    if (this.reduce) this.redraw();
  }

  redraw() {
    this.raf = requestAnimationFrame(this.paused ? this.still : this.frame);
  }

  /** para o loop (fora da tela ou aba oculta) */
  pause() {
    if (this.paused) return;
    this.paused = true;
    cancelAnimationFrame(this.raf);
  }

  resume() {
    if (!this.paused) return;
    this.paused = false;
    cancelAnimationFrame(this.raf);
    this.raf = requestAnimationFrame(this.frame);
  }

  destroy() {
    this.alive = false;
    cancelAnimationFrame(this.raf);
    window.removeEventListener("resize", this.resize);
    this.host.removeEventListener("pointermove", this.onMove);
    this.host.removeEventListener("pointerleave", this.onLeave);
  }

  private resize = () => {
    const r = this.cv.getBoundingClientRect();
    this.W = r.width;
    this.H = r.height;
    this.cv.width = this.W * this.dpr;
    this.cv.height = this.H * this.dpr;
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    // redimensionar limpa o canvas: sem loop rodando, redesenha um quadro
    if (this.reduce || this.paused) this.redraw();
  };

  private onMove = (e: PointerEvent) => {
    const r = this.host.getBoundingClientRect();
    this.px = ((e.clientX - r.left) / r.width - 0.5) * 2;
    this.py = ((e.clientY - r.top) / r.height - 0.5) * 2;
    this.hover = true;
    this.host.classList.add("touched");
  };

  private onLeave = () => {
    this.px = 0;
    this.py = 0;
    this.hover = false;
  };

  private static lerpC(a: string, b: string, k: number) {
    const A = parseInt(a.slice(1), 16);
    const B = parseInt(b.slice(1), 16);
    const r = ((A >> 16) + ((B >> 16) - (A >> 16)) * k) | 0;
    const g = (((A >> 8) & 255) + (((B >> 8) & 255) - ((A >> 8) & 255)) * k) | 0;
    const bb = ((A & 255) + ((B & 255) - (A & 255)) * k) | 0;
    return `rgb(${r},${g},${bb})`;
  }

  private static eo(x: number) {
    return 1 - Math.pow(1 - x, 4);
  }

  private draw(x: number, y: number, s: number, shape: WreathShape, col: string, rot: number) {
    const ctx = this.ctx;
    ctx.fillStyle = col;
    ctx.strokeStyle = col;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    if (shape === "dot") {
      ctx.beginPath();
      ctx.arc(0, 0, s, 0, 6.283);
      ctx.fill();
    } else if (shape === "ring") {
      ctx.lineWidth = s * 0.5;
      ctx.beginPath();
      ctx.arc(0, 0, s * 0.9, 0, 6.283);
      ctx.stroke();
    } else if (shape === "needle") {
      ctx.lineWidth = s * 0.5;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(-s * 1.6, 0);
      ctx.lineTo(s * 1.6, 0);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, -s * 1.1);
      ctx.lineTo(0, s * 1.1);
      ctx.stroke();
    } else if (shape === "flake") {
      ctx.lineWidth = s * 0.3;
      ctx.lineCap = "round";
      for (let k = 0; k < 3; k++) {
        ctx.rotate(Math.PI / 3);
        ctx.beginPath();
        ctx.moveTo(-s * 1.4, 0);
        ctx.lineTo(s * 1.4, 0);
        ctx.stroke();
      }
    } else if (shape === "egg") {
      ctx.beginPath();
      ctx.ellipse(0, 0, s * 0.85, s * 1.15, 0, 0, 6.283);
      ctx.fill();
    } else if (shape === "flag") {
      ctx.beginPath();
      ctx.moveTo(-s, -s * 1.1);
      ctx.lineTo(s, -s * 1.1);
      ctx.lineTo(0, s * 1.2);
      ctx.closePath();
      ctx.fill();
    } else if (shape === "petal") {
      ctx.beginPath();
      for (let j = 0; j < 5; j++) {
        ctx.rotate(1.2566);
        ctx.ellipse(0, -s * 0.75, s * 0.45, s * 0.8, 0, 0, 6.283);
      }
      ctx.fill();
    } else if (shape === "cone") {
      ctx.beginPath();
      ctx.ellipse(0, 0, s * 0.8, s * 1.2, 0, 0, 6.283);
      ctx.fill();
      ctx.strokeStyle = "rgba(0,0,0,.18)";
      ctx.lineWidth = s * 0.18;
      ctx.beginPath();
      ctx.moveTo(-s * 0.5, -s * 0.4);
      ctx.lineTo(s * 0.5, -s * 0.4);
      ctx.moveTo(-s * 0.6, s * 0.2);
      ctx.lineTo(s * 0.6, s * 0.2);
      ctx.stroke();
    } else if (shape === "bow") {
      ctx.lineWidth = s * 0.7;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(-s * 1.5, -s * 0.8);
      ctx.lineTo(0, 0);
      ctx.lineTo(-s * 1.5, s * 0.8);
      ctx.moveTo(s * 1.5, -s * 0.8);
      ctx.lineTo(0, 0);
      ctx.lineTo(s * 1.5, s * 0.8);
      ctx.stroke();
    }
    ctx.restore();
  }

  private frame = (now: number) => {
    if (!this.alive || this.paused) return;
    const { ctx, W, H, N, P } = this;
    const t = (now - this.t0) / 1000;
    const cx = W / 2;
    const cy = H * 0.5;
    const R = Math.min(W, H) * this.scale;
    this.sx += (this.px - this.sx) * 0.07;
    this.sy += (this.py - this.sy) * 0.07;
    const { sx, sy } = this;
    ctx.clearRect(0, 0, W, H);
    const idle = this.hover ? 0 : 1;
    for (let i = 0; i < N; i++) {
      const p = P[i];
      const k = Math.min(1, Math.max(0, (now - this.swapAt - p.delay) / 900));
      if (p.mix < 1) p.mix = Wreath.eo(k);
      const breathe = 1 + Math.sin(t * p.sp + p.ph) * 0.02 * idle;
      const a = p.a + t * 0.03 * (p.ring === 1 ? -1 : 1);
      const rr = R * p.r0 * breathe;
      const tilt = 1 - 0.22 * Math.abs(sy) * p.depth;
      const x = cx + Math.cos(a) * rr * (1 + 0.08 * sx * p.depth) + sx * 18 * p.depth;
      const y = cy + Math.sin(a) * rr * tilt + sy * 14 * p.depth;
      const s = R * 0.012 * p.sz * (0.85 + 0.15 * p.depth);
      const col = p.mix >= 1 ? p.ncol : Wreath.lerpC(p.col, p.ncol, p.mix);
      const shape = p.mix < 0.5 ? p.shape : p.nshape;
      const pop = p.mix < 1 ? (p.mix < 0.5 ? 1 - p.mix * 2 : (p.mix - 0.5) * 2) : 1;
      this.draw(x, y, s * (0.6 + 0.4 * pop), shape, col, p.rot + a * 0.3);
    }
    if (this.opts.bow) {
      const bs = R * 0.07;
      this.draw(cx + sx * 8, cy - R * 0.33 + sy * 6, bs, "bow", this.opts.bow(), 0);
    }
    // marca "n" no centro, com o ponto na cor do fundo
    const m = R * 0.075;
    ctx.save();
    ctx.translate(cx + sx * 6, cy + sy * 5);
    ctx.fillStyle = "rgba(255,255,255,0.85)";
    ctx.beginPath();
    ctx.arc(0, 0, m * 1.55, 0, 6.283);
    ctx.fill();
    ctx.strokeStyle = "#2B2626";
    ctx.lineWidth = m * 0.28;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-m * 0.5, m * 0.62);
    ctx.lineTo(-m * 0.5, -m * 0.05);
    ctx.arc(0, -m * 0.05, m * 0.5, Math.PI, 0);
    ctx.lineTo(m * 0.5, m * 0.62);
    ctx.stroke();
    ctx.fillStyle = this.bg;
    ctx.beginPath();
    ctx.arc(m * 0.78, -m * 0.72, m * 0.22, 0, 6.283);
    ctx.fill();
    ctx.restore();
    if (!this.reduce) this.raf = requestAnimationFrame(this.frame);
  };
}
