import React from 'react';
import { VisualStimulus } from '../types/exam';
import { MathText } from './MathText';

interface StimulusVisualProps {
  stimulus: VisualStimulus;
}

const BalokDiagram: React.FC<{
  lengthLabel: string;
  widthLabel: string;
  heightLabel: string;
  volumeLabel?: string;
}> = ({ lengthLabel, widthLabel, heightLabel, volumeLabel }) => {
  // Isometric-style crisp rectangular prism
  // Front bottom-left: (85, 195), Front bottom-right: (255, 195)
  // Front top-left: (85, 95), Front top-right: (255, 95)
  // Depth offset: (+70, -45)
  const FBL = [85, 195];
  const FBR = [255, 195];
  const FTL = [85, 95];
  const FTR = [255, 95];
  const BBL = [155, 150];
  const BBR = [325, 150];
  const BTL = [155, 50];
  const BTR = [325, 50];

  return (
    <svg
      viewBox="0 0 420 255"
      className="w-full max-w-md mx-auto h-auto select-none"
      role="img"
      aria-label="Diagram geometri balok dengan ukuran panjang, lebar, dan tinggi"
    >
      <defs>
        <linearGradient id="balokFront" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f0fdfa" />
          <stop offset="100%" stopColor="#ccfbf1" stopOpacity="0.55" />
        </linearGradient>
        <linearGradient id="balokTop" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#e6fffa" />
          <stop offset="100%" stopColor="#99f6e4" stopOpacity="0.5" />
        </linearGradient>
        <linearGradient id="balokSide" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ccfbf1" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#5eead4" stopOpacity="0.35" />
        </linearGradient>
      </defs>

      {/* Faces */}
      <polygon
        points={`${FTL.join(',')} ${FTR.join(',')} ${BTR.join(',')} ${BTL.join(',')}`}
        fill="url(#balokTop)"
      />
      <polygon
        points={`${FTR.join(',')} ${BTR.join(',')} ${BBR.join(',')} ${FBR.join(',')}`}
        fill="url(#balokSide)"
      />
      <polygon
        points={`${FTL.join(',')} ${FTR.join(',')} ${FBR.join(',')} ${FBL.join(',')}`}
        fill="url(#balokFront)"
      />

      {/* Hidden edges */}
      <g stroke="#64748b" strokeWidth="1.5" strokeDasharray="5 4" opacity="0.7">
        <line x1={FBL[0]} y1={FBL[1]} x2={BBL[0]} y2={BBL[1]} />
        <line x1={BBL[0]} y1={BBL[1]} x2={BBR[0]} y2={BBR[1]} />
        <line x1={BBL[0]} y1={BBL[1]} x2={BTL[0]} y2={BTL[1]} />
      </g>

      {/* Visible edges */}
      <g stroke="#0f766e" strokeWidth="2" strokeLinejoin="round">
        <polygon
          points={`${FTL.join(',')} ${FTR.join(',')} ${FBR.join(',')} ${FBL.join(',')}`}
          fill="none"
        />
        <polyline points={`${FTL.join(',')} ${BTL.join(',')} ${BTR.join(',')} ${FTR.join(',')}`} fill="none" />
        <polyline points={`${BTR.join(',')} ${BBR.join(',')} ${FBR.join(',')}`} fill="none" />
      </g>

      {/* Dimension lines: Length (bottom front) */}
      <g stroke="#334155" strokeWidth="1.2">
        <line x1={85} y1={213} x2={255} y2={213} />
        <line x1={85} y1={207} x2={85} y2={219} />
        <line x1={255} y1={207} x2={255} y2={219} />
      </g>
      <text x="170" y="232" textAnchor="middle" className="fill-slate-800 text-[13px] font-semibold">
        p = {lengthLabel}
      </text>

      {/* Width (bottom right slanted) */}
      <g stroke="#334155" strokeWidth="1.2">
        <line x1={266} y1={204} x2={336} y2={159} />
        <line x1={262} y1={199} x2={270} y2={209} />
        <line x1={332} y1={154} x2={340} y2={164} />
      </g>
      <text x="318" y="198" textAnchor="start" className="fill-slate-800 text-[13px] font-semibold">
        l = {widthLabel}
      </text>

      {/* Height (right vertical) */}
      <g stroke="#334155" strokeWidth="1.2">
        <line x1={345} y1={50} x2={345} y2={150} />
        <line x1={339} y1={50} x2={351} y2={50} />
        <line x1={339} y1={150} x2={351} y2={150} />
      </g>
      <text x="354" y="104" textAnchor="start" className="fill-slate-800 text-[13px] font-semibold">
        t = {heightLabel}
      </text>

      {volumeLabel && (
        <text x="210" y="25" textAnchor="middle" className="fill-teal-800 text-[13px] font-semibold">
          {volumeLabel}
        </text>
      )}
    </svg>
  );
};

const MatrixDiagram: React.FC<{
  matrices: Array<{ name: string; rows: string[][] }>;
  relationLabel?: string;
}> = ({ matrices, relationLabel }) => {
  return (
    <div className="flex flex-col items-center gap-4 py-2">
      <div className="flex flex-wrap items-center justify-center gap-6">
        {matrices.map((m) => {
          const cols = m.rows[0]?.length ?? 1;
          return (
            <div key={m.name} className="flex items-center gap-2">
              <span className="font-semibold text-slate-800 text-base sm:text-lg font-mono">
                {m.name} =
              </span>
              <div className="relative flex items-stretch px-2.5 py-1.5">
                {/* Left bracket */}
                <div className="w-2 border-l-2 border-t-2 border-b-2 border-teal-700 rounded-l-sm" />
                <div
                  className="grid gap-x-4 gap-y-1.5 px-2.5 py-0.5 text-center font-mono tabular-nums text-sm sm:text-base font-medium text-slate-900"
                  style={{ gridTemplateColumns: `repeat(${cols}, minmax(1.75rem, auto))` }}
                >
                  {m.rows.flatMap((row, rIdx) =>
                    row.map((val, cIdx) => (
                      <span key={`${rIdx}-${cIdx}`} className="leading-snug">
                        {val}
                      </span>
                    ))
                  )}
                </div>
                {/* Right bracket */}
                <div className="w-2 border-r-2 border-t-2 border-b-2 border-teal-700 rounded-r-sm" />
              </div>
            </div>
          );
        })}
      </div>
      {relationLabel && (
        <div className="text-sm font-medium text-teal-800 bg-teal-50/70 border border-teal-200 px-3 py-1 rounded-md font-mono">
          {relationLabel}
        </div>
      )}
    </div>
  );
};

const TrigGraphDiagram: React.FC<{
  fnType: 'sin' | 'cos';
  amplitude: number;
  frequency: number;
  phaseDeg: number;
  verticalShift: number;
  xMinDeg: number;
  xMaxDeg: number;
  xStepDeg: number;
  highlightPoints?: Array<{ xDeg: number; y: number; label: string }>;
}> = ({
  fnType,
  amplitude,
  frequency,
  phaseDeg,
  verticalShift,
  xMinDeg,
  xMaxDeg,
  xStepDeg,
  highlightPoints = [],
}) => {
  const width = 560;
  const height = 270;
  const padL = 46;
  const padR = 24;
  const padT = 26;
  const padB = 38;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const yMinVal = Math.floor(verticalShift - Math.abs(amplitude) - 1);
  const yMaxVal = Math.ceil(verticalShift + Math.abs(amplitude) + 1);

  const toX = (deg: number) =>
    padL + ((deg - xMinDeg) / (xMaxDeg - xMinDeg)) * plotW;
  const toY = (val: number) =>
    padT + ((yMaxVal - val) / (yMaxVal - yMinVal)) * plotH;

  const evalFn = (deg: number) => {
    const rad = ((frequency * deg + phaseDeg) * Math.PI) / 180;
    return verticalShift + amplitude * (fnType === 'sin' ? Math.sin(rad) : Math.cos(rad));
  };

  const samples = 240;
  const pathPoints: string[] = [];
  for (let i = 0; i <= samples; i++) {
    const deg = xMinDeg + (i / samples) * (xMaxDeg - xMinDeg);
    const yVal = evalFn(deg);
    pathPoints.push(`${i === 0 ? 'M' : 'L'}${toX(deg).toFixed(2)},${toY(yVal).toFixed(2)}`);
  }
  const curvePath = pathPoints.join(' ');

  const xTicks: number[] = [];
  for (let d = xMinDeg; d <= xMaxDeg; d += xStepDeg) {
    xTicks.push(d);
  }

  const yTicks: number[] = [];
  for (let y = yMinVal; y <= yMaxVal; y += 1) {
    yTicks.push(y);
  }

  const zeroY = toY(0);
  const midlineY = toY(verticalShift);

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="w-full max-w-2xl mx-auto h-auto select-none"
      role="img"
      aria-label="Grafik fungsi trigonometri pada bidang koordinat"
    >
      {/* Grid */}
      <g stroke="#e2e8f0" strokeWidth="1">
        {xTicks.map((d) => (
          <line key={`gx-${d}`} x1={toX(d)} y1={padT} x2={toX(d)} y2={height - padB} />
        ))}
        {yTicks.map((y) => (
          <line key={`gy-${y}`} x1={padL} y1={toY(y)} x2={width - padR} y2={toY(y)} />
        ))}
      </g>

      {/* Midline y = D */}
      {verticalShift !== 0 && (
        <line
          x1={padL}
          y1={midlineY}
          x2={width - padR}
          y2={midlineY}
          stroke="#94a3b8"
          strokeWidth="1.2"
          strokeDasharray="5 4"
        />
      )}

      {/* Axes */}
      <g stroke="#334155" strokeWidth="1.5">
        <line x1={padL} y1={padT} x2={padL} y2={height - padB} />
        <line
          x1={padL}
          y1={zeroY >= padT && zeroY <= height - padB ? zeroY : height - padB}
          x2={width - padR}
          y2={zeroY >= padT && zeroY <= height - padB ? zeroY : height - padB}
        />
      </g>

      {/* X Tick Labels */}
      {xTicks.map((d) => (
        <text
          key={`tx-${d}`}
          x={toX(d)}
          y={height - padB + 16}
          textAnchor="middle"
          className="fill-slate-600 text-[10.5px] font-mono tabular-nums"
        >
          {d}°
        </text>
      ))}

      {/* Y Tick Labels */}
      {yTicks.map((y) => (
        <text
          key={`ty-${y}`}
          x={padL - 8}
          y={toY(y) + 4}
          textAnchor="end"
          className="fill-slate-600 text-[11px] font-mono tabular-nums"
        >
          {y}
        </text>
      ))}

      {/* Trigonometric curve */}
      <path d={curvePath} fill="none" stroke="#0d9488" strokeWidth="2.5" strokeLinecap="round" />

      {/* Highlight points */}
      {highlightPoints.map((pt, idx) => {
        const cx = toX(pt.xDeg);
        const cy = toY(pt.y);
        const isAtMidline = Math.abs(pt.y - verticalShift) < 0.05;
        const slope = evalFn(pt.xDeg + 2) - evalFn(pt.xDeg - 2);
        const placeAbove = pt.y >= verticalShift;

        let labelX = cx;
        let labelY = placeAbove ? cy - 10 : cy + 16;
        let anchor: 'start' | 'middle' | 'end' =
          pt.xDeg <= xMinDeg + 15 ? 'start' : pt.xDeg >= xMaxDeg - 15 ? 'end' : 'middle';

        if (isAtMidline) {
          labelY = cy - 10;
          if (slope > 0 && pt.xDeg > xMinDeg + 15) {
            labelX = cx - 7;
            anchor = 'end';
          } else if (slope < 0 && pt.xDeg < xMaxDeg - 15) {
            labelX = cx + 7;
            anchor = 'start';
          }
        }

        return (
          <g key={idx}>
            <circle cx={cx} cy={cy} r="4.5" fill="#0f766e" stroke="#ffffff" strokeWidth="1.5" />
            <text
              x={labelX}
              y={labelY}
              textAnchor={anchor}
              style={{ paintOrder: 'stroke', stroke: '#ffffff', strokeWidth: '3.5px', strokeLinejoin: 'round' }}
              className="fill-slate-800 text-[10.5px] font-semibold font-mono"
            >
              {pt.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

function buildInteriorSectorPath(
  vertex: { x: number; y: number },
  adj1: { x: number; y: number },
  adj2: { x: number; y: number },
  radius: number
): { sectorPath: string; arcPath: string } {
  const a1 = Math.atan2(adj1.y - vertex.y, adj1.x - vertex.x);
  const a2 = Math.atan2(adj2.y - vertex.y, adj2.x - vertex.x);
  let diff = a2 - a1;
  while (diff <= -Math.PI) diff += 2 * Math.PI;
  while (diff > Math.PI) diff -= 2 * Math.PI;
  const sweepFlag = diff >= 0 ? 1 : 0;

  const x1 = vertex.x + radius * Math.cos(a1);
  const y1 = vertex.y + radius * Math.sin(a1);
  const x2 = vertex.x + radius * Math.cos(a2);
  const y2 = vertex.y + radius * Math.sin(a2);

  return {
    sectorPath: `M ${vertex.x.toFixed(2)},${vertex.y.toFixed(2)} L ${x1.toFixed(2)},${y1.toFixed(2)} A ${radius},${radius} 0 0,${sweepFlag} ${x2.toFixed(2)},${y2.toFixed(2)} Z`,
    arcPath: `M ${x1.toFixed(2)},${y1.toFixed(2)} A ${radius},${radius} 0 0,${sweepFlag} ${x2.toFixed(2)},${y2.toFixed(2)}`,
  };
}

const ParallelogramDiagram: React.FC<{
  ab: number;
  ad: number;
  bd: number;
  labels?: {
    A?: string;
    B?: string;
    C?: string;
    D?: string;
    ab?: string;
    ad?: string;
    bd?: string;
  };
  highlightAngle?: 'A' | 'D';
}> = ({ ab, ad, bd, labels, highlightAngle }) => {
  // Compute exact vertex coordinates from Law of Cosines
  const cosA = Math.max(-0.98, Math.min(0.98, (ab * ab + ad * ad - bd * bd) / (2 * ab * ad)));
  const sinA = Math.sqrt(1 - cosA * cosA);

  const rawA = { x: 0, y: 0 };
  const rawB = { x: ab, y: 0 };
  const rawD = { x: ad * cosA, y: -ad * sinA };
  const rawC = { x: rawB.x + rawD.x, y: rawB.y + rawD.y };

  const allX = [rawA.x, rawB.x, rawC.x, rawD.x];
  const allY = [rawA.y, rawB.y, rawC.y, rawD.y];
  const minX = Math.min(...allX);
  const maxX = Math.max(...allX);
  const minY = Math.min(...allY);
  const maxY = Math.max(...allY);

  const vbW = 400;
  const vbH = 230;
  const pad = 42;
  const scale = Math.min((vbW - 2 * pad) / (maxX - minX), (vbH - 2 * pad) / (maxY - minY));

  const mapPt = (p: { x: number; y: number }) => ({
    x: pad + ((vbW - 2 * pad - (maxX - minX) * scale) / 2) + (p.x - minX) * scale,
    y: pad + ((vbH - 2 * pad - (maxY - minY) * scale) / 2) + (p.y - minY) * scale,
  });

  const A = mapPt(rawA);
  const B = mapPt(rawB);
  const C = mapPt(rawC);
  const D = mapPt(rawD);

  const angleSector =
    highlightAngle === 'D'
      ? buildInteriorSectorPath(D, A, C, 22)
      : buildInteriorSectorPath(A, B, D, 22);

  return (
    <svg
      viewBox={`0 0 ${vbW} ${vbH}`}
      className="w-full max-w-md mx-auto h-auto select-none"
      role="img"
      aria-label="Diagram jajar genjang proporsional dengan sisi dan diagonal"
    >
      <polygon
        points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y} ${D.x},${D.y}`}
        fill="#f0fdfa"
        stroke="#0f766e"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Diagonal BD */}
      <line
        x1={B.x}
        y1={B.y}
        x2={D.x}
        y2={D.y}
        stroke="#0284c7"
        strokeWidth="1.8"
        strokeDasharray="6 4"
      />

      {/* Interior highlighted angle sector */}
      <path d={angleSector.sectorPath} fill="#0d9488" fillOpacity="0.18" />
      <path d={angleSector.arcPath} fill="none" stroke="#0d9488" strokeWidth="1.8" />

      {/* Vertices */}
      {[A, B, C, D].map((pt, i) => (
        <circle key={i} cx={pt.x} cy={pt.y} r="3.5" fill="#0f766e" />
      ))}

      {/* Vertex Labels */}
      <text x={A.x - 14} y={A.y + 16} className="fill-slate-900 text-[13px] font-bold">
        {labels?.A ?? 'A'}
      </text>
      <text x={B.x + 8} y={B.y + 16} className="fill-slate-900 text-[13px] font-bold">
        {labels?.B ?? 'B'}
      </text>
      <text x={C.x + 8} y={C.y - 8} className="fill-slate-900 text-[13px] font-bold">
        {labels?.C ?? 'C'}
      </text>
      <text x={D.x - 14} y={D.y - 8} className="fill-slate-900 text-[13px] font-bold">
        {labels?.D ?? 'D'}
      </text>

      {/* Side Labels */}
      <text
        x={(A.x + B.x) / 2}
        y={A.y + 20}
        textAnchor="middle"
        className="fill-slate-800 text-[12.5px] font-semibold"
      >
        {labels?.ab ?? `${ab} cm`}
      </text>
      <text
        x={(A.x + D.x) / 2 - 12}
        y={(A.y + D.y) / 2}
        textAnchor="end"
        className="fill-slate-800 text-[12.5px] font-semibold"
      >
        {labels?.ad ?? `${ad} cm`}
      </text>
      <text
        x={(B.x + D.x) / 2 + 8}
        y={(B.y + D.y) / 2 - 6}
        textAnchor="start"
        className="fill-sky-700 text-[12.5px] font-semibold"
      >
        {labels?.bd ?? `${bd} cm`}
      </text>
    </svg>
  );
};

const TriangleDiagram: React.FC<{
  a: number;
  b: number;
  c: number;
  labels?: {
    A?: string;
    B?: string;
    C?: string;
    a?: string;
    b?: string;
    c?: string;
  };
  showAngleAt?: 'A' | 'B' | 'C';
  angleValueLabel?: string;
}> = ({ a, b, c, labels, showAngleAt, angleValueLabel }) => {
  // Place A at origin, B along +x of length c, C above via Law of Cosines
  const cosA = Math.max(-0.98, Math.min(0.98, (b * b + c * c - a * a) / (2 * b * c)));
  const sinA = Math.sqrt(1 - cosA * cosA);

  const rawA = { x: 0, y: 0 };
  const rawB = { x: c, y: 0 };
  const rawC = { x: b * cosA, y: -b * sinA };

  const minX = Math.min(rawA.x, rawB.x, rawC.x);
  const maxX = Math.max(rawA.x, rawB.x, rawC.x);
  const minY = Math.min(rawA.y, rawB.y, rawC.y);
  const maxY = Math.max(rawA.y, rawB.y, rawC.y);

  const vbW = 380;
  const vbH = 220;
  const pad = 44;
  const scale = Math.min((vbW - 2 * pad) / (maxX - minX), (vbH - 2 * pad) / (maxY - minY));

  const mapPt = (p: { x: number; y: number }) => ({
    x: pad + ((vbW - 2 * pad - (maxX - minX) * scale) / 2) + (p.x - minX) * scale,
    y: pad + ((vbH - 2 * pad - (maxY - minY) * scale) / 2) + (p.y - minY) * scale,
  });

  const A = mapPt(rawA);
  const B = mapPt(rawB);
  const C = mapPt(rawC);

  const angleVertex = showAngleAt === 'B' ? B : showAngleAt === 'C' ? C : A;
  const angleAdj1 = showAngleAt === 'B' ? A : showAngleAt === 'C' ? A : B;
  const angleAdj2 = showAngleAt === 'B' ? C : showAngleAt === 'C' ? B : C;
  const triangleSector = showAngleAt
    ? buildInteriorSectorPath(angleVertex, angleAdj1, angleAdj2, 22)
    : null;

  return (
    <svg
      viewBox={`0 0 ${vbW} ${vbH}`}
      className="w-full max-w-md mx-auto h-auto select-none"
      role="img"
      aria-label="Diagram segitiga proporsional"
    >
      <polygon
        points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}`}
        fill="#f0fdfa"
        stroke="#0f766e"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />

      {showAngleAt && triangleSector && (
        <g>
          <path d={triangleSector.sectorPath} fill="#0d9488" fillOpacity="0.18" />
          <path d={triangleSector.arcPath} fill="none" stroke="#0d9488" strokeWidth="1.8" />
          {angleValueLabel && (
            <text
              x={angleVertex.x}
              y={angleVertex.y + (showAngleAt === 'C' ? 36 : -24)}
              textAnchor="middle"
              className="fill-teal-800 text-[11.5px] font-semibold"
            >
              {angleValueLabel}
            </text>
          )}
        </g>
      )}

      {[A, B, C].map((pt, i) => (
        <circle key={i} cx={pt.x} cy={pt.y} r="3.5" fill="#0f766e" />
      ))}

      <text x={A.x - 14} y={A.y + 15} className="fill-slate-900 text-[13px] font-bold">
        {labels?.A ?? 'A'}
      </text>
      <text x={B.x + 8} y={B.y + 15} className="fill-slate-900 text-[13px] font-bold">
        {labels?.B ?? 'B'}
      </text>
      <text x={C.x} y={C.y - 11} textAnchor="middle" className="fill-slate-900 text-[13px] font-bold">
        {labels?.C ?? 'C'}
      </text>

      {/* Side c = AB (bottom) */}
      <text
        x={(A.x + B.x) / 2}
        y={A.y + 20}
        textAnchor="middle"
        className="fill-slate-800 text-[12.5px] font-semibold"
      >
        c = {labels?.c ?? c}
      </text>
      {/* Side b = AC (left) */}
      <text
        x={(A.x + C.x) / 2 - 12}
        y={(A.y + C.y) / 2 - 2}
        textAnchor="end"
        className="fill-slate-800 text-[12.5px] font-semibold"
      >
        b = {labels?.b ?? b}
      </text>
      {/* Side a = BC (right) */}
      <text
        x={(B.x + C.x) / 2 + 12}
        y={(B.y + C.y) / 2 - 2}
        textAnchor="start"
        className="fill-slate-800 text-[12.5px] font-semibold"
      >
        a = {labels?.a ?? a}
      </text>
    </svg>
  );
};

const BearingDiagram: React.FC<{
  mode: 'from_origin' | 'sequential';
  legs: Array<{
    label: string;
    bearingDeg: number;
    distance: number;
    distanceLabel: string;
    detail?: string;
    color?: string;
  }>;
  showSeparation?: boolean;
  separationLabel?: string;
}> = ({ mode, legs, showSeparation, separationLabel }) => {
  // Compute coordinates with +y = South in SVG, so North = -y, East = +x
  const points: Array<{ x: number; y: number }> = [{ x: 0, y: 0 }];
  const segments: Array<{
    from: { x: number; y: number };
    to: { x: number; y: number };
    leg: (typeof legs)[number];
  }> = [];

  for (const leg of legs) {
    const rad = (leg.bearingDeg * Math.PI) / 180;
    const dx = leg.distance * Math.sin(rad);
    const dy = -leg.distance * Math.cos(rad);
    const base = mode === 'from_origin' ? { x: 0, y: 0 } : points[points.length - 1];
    const next = { x: base.x + dx, y: base.y + dy };
    points.push(next);
    segments.push({ from: base, to: next, leg });
  }

  // Include space above origin for North arrow
  const allX = points.map((p) => p.x);
  const allY = [...points.map((p) => p.y), -Math.max(...legs.map((l) => l.distance)) * 0.45];
  const minX = Math.min(...allX);
  const maxX = Math.max(...allX);
  const minY = Math.min(...allY);
  const maxY = Math.max(...allY);

  const vbW = 480;
  const vbH = 275;
  const padX = 96;
  const padY = 42;
  const spanX = Math.max(10, maxX - minX);
  const spanY = Math.max(10, maxY - minY);
  const scale = Math.min((vbW - 2 * padX) / spanX, (vbH - 2 * padY) / spanY);

  const mapPt = (p: { x: number; y: number }) => ({
    x: padX + ((vbW - 2 * padX - spanX * scale) / 2) + (p.x - minX) * scale,
    y: padY + ((vbH - 2 * padY - spanY * scale) / 2) + (p.y - minY) * scale,
  });

  const origin = mapPt({ x: 0, y: 0 });
  const mappedSegs = segments.map((s) => ({
    from: mapPt(s.from),
    to: mapPt(s.to),
    leg: s.leg,
  }));

  // Compute centroid of all mapped points to push edge labels outward away from interior
  const mappedVertices = [origin, ...mappedSegs.map((s) => s.to)];
  const centroid = mappedVertices.reduce(
    (acc, pt) => ({ x: acc.x + pt.x / mappedVertices.length, y: acc.y + pt.y / mappedVertices.length }),
    { x: 0, y: 0 }
  );

  const outwardOffset = (p1: { x: number; y: number }, p2: { x: number; y: number }, dist: number) => {
    const midX = (p1.x + p2.x) / 2;
    const midY = (p1.y + p2.y) / 2;
    const dx = p2.x - p1.x;
    const dy = p2.y - p1.y;
    const len = Math.hypot(dx, dy) || 1;
    // Two unit normals
    let nx = -dy / len;
    let ny = dx / len;
    // Choose normal pointing away from triangle centroid
    const dot = nx * (midX - centroid.x) + ny * (midY - centroid.y);
    if (dot < 0) {
      nx = -nx;
      ny = -ny;
    }
    return {
      x: midX + nx * dist,
      y: midY + ny * dist,
      anchor: (nx < -0.25 ? 'end' : nx > 0.25 ? 'start' : 'middle') as 'start' | 'middle' | 'end',
    };
  };

  const sepStart = mode === 'from_origin' ? mappedSegs[0]?.to : origin;
  const sepEnd = mappedSegs[mappedSegs.length - 1]?.to;
  const sepLabelPos = sepStart && sepEnd ? outwardOffset(sepStart, sepEnd, 14) : null;

  const hasSouthWestLeg = legs.some((l) => l.bearingDeg > 180 && l.bearingDeg < 360);
  const originLabelX = hasSouthWestLeg ? origin.x + 10 : origin.x - 10;
  const originLabelY = hasSouthWestLeg ? origin.y - 2 : origin.y + 15;
  const originAnchor = hasSouthWestLeg ? 'start' : 'end';

  const textHaloStyle: React.CSSProperties = {
    paintOrder: 'stroke',
    stroke: '#ffffff',
    strokeWidth: '4px',
    strokeLinejoin: 'round',
  };

  return (
    <svg
      viewBox={`0 0 ${vbW} ${vbH}`}
      className="w-full max-w-xl mx-auto h-auto select-none"
      role="img"
      aria-label="Diagram arah kompas bearing dan vektor perpindahan kapal"
    >
      <defs>
        <marker
          id="arrowTeal"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#0d9488" />
        </marker>
        <marker
          id="arrowSky"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#0284c7" />
        </marker>
      </defs>

      {/* North Reference Axis at Origin */}
      <line
        x1={origin.x}
        y1={origin.y + 18}
        x2={origin.x}
        y2={origin.y - 54}
        stroke="#64748b"
        strokeWidth="1.4"
        strokeDasharray="4 3"
      />
      <text
        x={origin.x}
        y={origin.y - 60}
        textAnchor="middle"
        style={textHaloStyle}
        className="fill-slate-700 text-[11px] font-bold"
      >
        U (000°)
      </text>

      {/* Secondary North Axis at turn point if sequential */}
      {mode === 'sequential' && mappedSegs.length > 1 && (
        <g>
          <line
            x1={mappedSegs[1].from.x}
            y1={mappedSegs[1].from.y + 12}
            x2={mappedSegs[1].from.x}
            y2={mappedSegs[1].from.y - 42}
            stroke="#64748b"
            strokeWidth="1.2"
            strokeDasharray="4 3"
          />
          <text
            x={mappedSegs[1].from.x}
            y={mappedSegs[1].from.y - 46}
            textAnchor="middle"
            style={textHaloStyle}
            className="fill-slate-600 text-[10px] font-semibold"
          >
            U
          </text>
        </g>
      )}

      {/* Separation / Resultant dashed line */}
      {showSeparation && sepStart && sepEnd && (
        <g>
          <line
            x1={sepStart.x}
            y1={sepStart.y}
            x2={sepEnd.x}
            y2={sepEnd.y}
            stroke="#dc2626"
            strokeWidth="1.8"
            strokeDasharray="5 4"
          />
          {separationLabel && sepLabelPos && (
            <text
              x={sepLabelPos.x}
              y={sepLabelPos.y + 4}
              textAnchor={sepLabelPos.anchor}
              style={textHaloStyle}
              className="fill-red-700 text-[11.5px] font-semibold"
            >
              {separationLabel}
            </text>
          )}
        </g>
      )}

      {/* Leg vectors */}
      {mappedSegs.map((s, idx) => {
        const isSecond = idx === 1;
        const color = s.leg.color ?? (isSecond ? '#0284c7' : '#0d9488');
        const infoPos = outwardOffset(s.from, s.to, 15);
        const isTurnNode = mode === 'sequential' && idx === 0 && mappedSegs.length > 1;
        return (
          <g key={idx}>
            <line
              x1={s.from.x}
              y1={s.from.y}
              x2={s.to.x}
              y2={s.to.y}
              stroke={color}
              strokeWidth="2.4"
              markerEnd={isSecond ? 'url(#arrowSky)' : 'url(#arrowTeal)'}
            />
            <circle cx={s.to.x} cy={s.to.y} r="4" fill={color} />
            <text
              x={isTurnNode ? s.to.x - 10 : s.to.x + (s.to.x >= origin.x ? 8 : -8)}
              y={isTurnNode ? s.to.y - 10 : s.to.y + 4}
              textAnchor={isTurnNode ? 'end' : s.to.x >= origin.x ? 'start' : 'end'}
              style={textHaloStyle}
              className="fill-slate-900 text-[11.5px] font-bold"
            >
              {s.leg.label}
            </text>
            <text
              x={infoPos.x}
              y={infoPos.y + 4}
              textAnchor={infoPos.anchor}
              style={textHaloStyle}
              className="fill-slate-700 text-[11px] font-semibold"
            >
              {s.leg.distanceLabel} {s.leg.detail ? `· ${s.leg.detail}` : ''}
            </text>
          </g>
        );
      })}

      {/* Origin point */}
      <circle cx={origin.x} cy={origin.y} r="4.5" fill="#0f172a" />
      <text
        x={originLabelX}
        y={originLabelY}
        textAnchor={originAnchor}
        style={textHaloStyle}
        className="fill-slate-900 text-[11.5px] font-bold"
      >
        {mode === 'from_origin' ? 'Pelabuhan O' : 'Dermaga P'}
      </text>
    </svg>
  );
};

export const StimulusVisual: React.FC<StimulusVisualProps> = ({ stimulus }) => {
  return (
    <figure className="my-4 rounded-xl border border-slate-200 bg-white p-3 sm:p-4">
      <div className="w-full overflow-x-auto">
        {stimulus.kind === 'balok' && (
          <BalokDiagram
            lengthLabel={stimulus.lengthLabel}
            widthLabel={stimulus.widthLabel}
            heightLabel={stimulus.heightLabel}
            volumeLabel={stimulus.volumeLabel}
          />
        )}
        {stimulus.kind === 'matrix' && (
          <MatrixDiagram
            matrices={stimulus.matrices}
            relationLabel={stimulus.relationLabel}
          />
        )}
        {stimulus.kind === 'trig_graph' && (
          <TrigGraphDiagram
            fnType={stimulus.fnType}
            amplitude={stimulus.amplitude}
            frequency={stimulus.frequency}
            phaseDeg={stimulus.phaseDeg}
            verticalShift={stimulus.verticalShift}
            xMinDeg={stimulus.xMinDeg}
            xMaxDeg={stimulus.xMaxDeg}
            xStepDeg={stimulus.xStepDeg}
            highlightPoints={stimulus.highlightPoints}
          />
        )}
        {stimulus.kind === 'parallelogram' && (
          <ParallelogramDiagram
            ab={stimulus.ab}
            ad={stimulus.ad}
            bd={stimulus.bd}
            labels={stimulus.labels}
            highlightAngle={stimulus.highlightAngle}
          />
        )}
        {stimulus.kind === 'triangle' && (
          <TriangleDiagram
            a={stimulus.a}
            b={stimulus.b}
            c={stimulus.c}
            labels={stimulus.labels}
            showAngleAt={stimulus.showAngleAt}
            angleValueLabel={stimulus.angleValueLabel}
          />
        )}
        {stimulus.kind === 'bearing' && (
          <BearingDiagram
            mode={stimulus.mode}
            legs={stimulus.legs}
            showSeparation={stimulus.showSeparation}
            separationLabel={stimulus.separationLabel}
          />
        )}
        {stimulus.kind === 'table' && (
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                {stimulus.headers.map((h, i) => (
                  <th key={i} className="px-3 py-2 text-left font-semibold text-slate-700">
                    <MathText text={h} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {stimulus.rows.map((row, rIdx) => (
                <tr key={rIdx} className="border-b border-slate-100">
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className="px-3 py-2 text-slate-800">
                      <MathText text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      {stimulus.caption && (
        <figcaption className="mt-2 text-center text-xs text-slate-500">
          {stimulus.caption}
        </figcaption>
      )}
    </figure>
  );
};
