/** Original isometric line drawings. */
const stroke = { fill: "#202020", stroke: "#8d8d85", strokeWidth: 1 } as const;
type Pt = [number, number];
const iso = (x: number, y: number, z = 0): Pt => [(x - y) * 0.866, (x + y) * 0.5 - z];
const pts = (l: Pt[]) => l.map((p) => p.map((n) => n.toFixed(1)).join(",")).join(" ");

function Box({ x, y, z = 0, w, d, h }: { x: number; y: number; z?: number; w: number; d: number; h: number }) {
  return (<g {...stroke}>
    <polygon points={pts([iso(x, y + d, z), iso(x + w, y + d, z), iso(x + w, y + d, z + h), iso(x, y + d, z + h)])} />
    <polygon points={pts([iso(x + w, y, z), iso(x + w, y + d, z), iso(x + w, y + d, z + h), iso(x + w, y, z + h)])} />
    <polygon points={pts([iso(x, y, z + h), iso(x + w, y, z + h), iso(x + w, y + d, z + h), iso(x, y + d, z + h)])} />
  </g>);
}
function Disc({ cy, r, h }: { cy: number; r: number; h: number }) {
  return (<g {...stroke}><path d={`M${-r} ${cy - h} V${cy} A${r} ${r / 2} 0 0 0 ${r} ${cy} V${cy - h}`} /><ellipse cx="0" cy={cy - h} rx={r} ry={r / 2} /></g>);
}
const Art = ({ label, children, box = "-110 -100 220 170" }: { label: string; children: React.ReactNode; box?: string }) =>
  <svg viewBox={box} className="mx-auto h-44 w-full" role="img" aria-label={label}>{children}</svg>;

export const CardsArt = () => (<Art label="A stack of language cards">
  <Box x={-55} y={-35} w={100} d={70} h={8} />
  {[0, 1, 2, 3, 4, 5].map((i) => <Box key={i} x={-48 + i * 15} y={-28} z={8} w={4} d={56} h={52 - Math.abs(i - 2) * 6} />)}
  <text x="-6" y="-18" fontSize="13" fill="#bebeb8" fontFamily="monospace" transform="skewY(-12)">Aa あ ñ</text>
</Art>);
export const VaultArt = () => (<Art label="A sealed vault">
  <Disc cy={45} r={82} h={10} /><Disc cy={35} r={62} h={24} /><Disc cy={11} r={56} h={24} /><Disc cy={-13} r={62} h={22} /><Disc cy={-35} r={14} h={8} />
  <path d="M-34 -1 v14 M0 23 v14 M34 -1 v14" stroke="#e9e9e4" strokeWidth="2" />
</Art>);
export const SealArt = () => (<Art label="A press stamping approval">
  <Box x={-50} y={-45} w={90} d={70} h={6} /><Box x={-46} y={-40} z={6} w={18} d={18} h={72} /><Box x={-46} y={-40} z={78} w={62} d={18} h={14} />
  <Box x={-4} y={-38} z={44} w={14} d={14} h={34} /><Box x={-12} y={-44} z={34} w={30} d={28} h={10} /><Box x={-10} y={-8} z={6} w={32} d={28} h={3} />
  {[[30, 45], [70, 15], [55, 65]].map(([x, y]) => <Box key={x} x={x} y={y} w={24} d={18} h={2} />)}
</Art>);

export function ActivateArt() {
  const belts = [
    { l: "Roleplays", x: -190, y: -26, w: 135, d: 52, tag: [-190, -96] }, { l: "Calls", x: 55, y: -26, w: 135, d: 52, tag: [120, 95] },
    { l: "Deals", x: -26, y: -190, w: 52, d: 135, tag: [125, -90] }, { l: "Email", x: -26, y: 55, w: 52, d: 135, tag: [-190, 92] },
  ];
  const tile = (x: number, y: number) => <Box key={`${x},${y}`} x={x - 11} y={y - 11} z={8} w={22} d={22} h={5} />;
  return (<svg viewBox="-260 -145 520 300" className="mx-auto w-full max-w-2xl" role="img" aria-label="Roleplays, calls, deals and email feeding into Scout">
    <Box {...belts[2]} h={8} />{[-165, -125, -85].map((v) => tile(0, v))}<Box {...belts[0]} h={8} />{[-165, -125, -85].map((v) => tile(v, 0))}
    <Box x={-78} y={-78} w={156} d={156} h={12} /><Box x={-55} y={-55} z={12} w={110} d={110} h={52} />
    <Box x={-36} y={-36} z={64} w={72} d={72} h={6} />
    <text transform="matrix(.866 .5 -.866 .5 0 -70)" textAnchor="middle" y="6" fontSize="19" letterSpacing="4" fill="#bebeb8" fontFamily="monospace">SCOUT</text>
    <Box {...belts[1]} h={8} />{[85, 125, 165].map((v) => tile(v, 0))}<Box {...belts[3]} h={8} />{[85, 125, 165].map((v) => tile(0, v))}
    {belts.map((b) => <g key={b.l}><rect x={b.tag[0]} y={b.tag[1]} width="74" height="20" fill="#202020" stroke="#8d8d85" /><text x={b.tag[0] + 37} y={b.tag[1] + 14} textAnchor="middle" fontSize="10" fill="#e9e9e4" fontFamily="monospace">{b.l}</text></g>)}
  </svg>);
}
