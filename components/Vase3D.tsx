import { useId } from "react";

/**
 * Vaso de vidro em perspectiva (SVG): boca elíptica, gargalo, bojo arredondado, água com superfície
 * elíptica, reflexos e sombra no chão. Cores vêm dos tokens (--blue, --blue-deep, --ink) via CSS.
 * size "M" é mais baixo; "G" mais alto e largo. A altura em px define o tamanho na tela.
 */
export function Vase3D({ size, height, className = "" }: { size: "M" | "G"; height: number; className?: string }) {
  const id = useId().replace(/:/g, "");
  // geometria em unidades do viewBox (largura 100): boca, gargalo, bojo e base
  const g =
    size === "G"
      ? { h: 156, rT: 22, rN: 17, rB: 38, rb: 24, neck: 0.16, belly: 0.6 }
      : { h: 118, rT: 21, rN: 17, rB: 36, rb: 23, neck: 0.18, belly: 0.62 };
  const cx = 50;
  const rimY = 10;
  const baseY = g.h - 14;
  const ry = 6; // achatamento das elipses (perspectiva)
  const span = baseY - rimY;
  const neckY = rimY + span * g.neck;
  const bellyY = rimY + span * g.belly;
  // lado esquerdo de cima para baixo; o direito é o espelho
  const side = (s: 1 | -1) => {
    const x = (r: number) => cx + s * r;
    return [
      `C${x(g.rT)},${rimY + 6} ${x(g.rN)},${neckY - 6} ${x(g.rN)},${neckY}`,
      `C${x(g.rN)},${neckY + 14} ${x(g.rB)},${bellyY - 26} ${x(g.rB)},${bellyY}`,
      `C${x(g.rB)},${bellyY + 22} ${x(g.rb + 8)},${baseY - 3} ${x(g.rb)},${baseY}`,
    ];
  };
  const L = side(-1);
  const body = `M${cx - g.rT},${rimY} ${L.join(" ")} A${g.rb},${ry * 0.8} 0 0 0 ${cx + g.rb},${baseY} ` +
    `C${cx + g.rb + 8},${baseY - 3} ${cx + g.rB},${bellyY + 22} ${cx + g.rB},${bellyY} ` +
    `C${cx + g.rB},${bellyY - 26} ${cx + g.rN},${neckY + 14} ${cx + g.rN},${neckY} ` +
    `C${cx + g.rN},${neckY - 6} ${cx + g.rT},${rimY + 6} ${cx + g.rT},${rimY} Z`;
  const wy = bellyY - 12; // nível da água, logo acima do bojo
  const wr = g.rB - 2.5;
  const viewH = g.h;

  return (
    <svg
      viewBox={`0 0 100 ${viewH}`}
      height={height}
      width={(height * 100) / viewH}
      aria-hidden="true"
      className={`vase3d ${className}`}
    >
      <defs>
        <linearGradient id={`glass${id}`} x1="0" x2="1">
          <stop offset="0" className="vase-stop-edge" stopOpacity=".55" />
          <stop offset=".18" className="vase-stop-light" stopOpacity=".25" />
          <stop offset=".55" className="vase-stop-light" stopOpacity=".12" />
          <stop offset=".85" className="vase-stop-edge" stopOpacity=".35" />
          <stop offset="1" className="vase-stop-deep" stopOpacity=".6" />
        </linearGradient>
        <linearGradient id={`water${id}`} x1="0" x2="1">
          <stop offset="0" className="vase-stop-water" stopOpacity=".55" />
          <stop offset=".5" className="vase-stop-water" stopOpacity=".3" />
          <stop offset="1" className="vase-stop-deep" stopOpacity=".6" />
        </linearGradient>
        <clipPath id={`clip${id}`}>
          <path d={body} />
        </clipPath>
        <radialGradient id={`shadow${id}`}>
          <stop offset="0" className="vase-stop-shadow" stopOpacity=".28" />
          <stop offset="1" className="vase-stop-shadow" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* sombra no chão */}
      <ellipse cx={cx} cy={baseY + 3} rx={g.rB + 6} ry={ry} fill={`url(#shadow${id})`} />
      {/* interior visível pela boca */}
      <ellipse cx={cx} cy={rimY} rx={g.rT} ry={ry * 0.8} className="vase-inner" />
      {/* água, recortada pelo vidro */}
      <g clipPath={`url(#clip${id})`}>
        <rect x="0" y={wy} width="100" height={viewH} fill={`url(#water${id})`} />
        <ellipse cx={cx} cy={wy} rx={wr} ry={ry} className="vase-water-top" />
      </g>
      {/* corpo de vidro */}
      <path d={body} fill={`url(#glass${id})`} className="vase-outline" />
      {/* fundo grosso do vidro */}
      <path d={`M${cx - g.rb + 2},${baseY - 3} A${g.rb - 2},${ry * 0.6} 0 0 0 ${cx + g.rb - 2},${baseY - 3}`} className="vase-base" />
      {/* boca */}
      <ellipse cx={cx} cy={rimY} rx={g.rT} ry={ry * 0.8} className="vase-rim" />
      {/* reflexos: um no bojo, um fino no gargalo */}
      <path
        d={`M${cx - g.rB + 8},${bellyY - 16} C${cx - g.rB + 5},${bellyY - 4} ${cx - g.rB + 5},${bellyY + 8} ${cx - g.rB + 9},${bellyY + 18}`}
        className="vase-shine"
        strokeWidth="4"
      />
      <path d={`M${cx - g.rN + 4},${neckY - 3} L${cx - g.rN + 4},${neckY + 6}`} className="vase-shine" strokeWidth="2" opacity=".7" />
    </svg>
  );
}
