/** Projeção isométrica usada em todos os desenhos do site. */
const f = (n: number) => Math.round(n * 10) / 10;
export const iso = (x: number, y: number, z = 0): [number, number] => [f((x - y) * 0.866), f((x + y) * 0.5 - z)];

/** Placa de cantos arredondados com espessura: devolve a face de cima e a lateral visível. */
export function plate(x: number, y: number, w: number, h: number, r: number, t: number, z = 0) {
  const flat: [number, number][] = [];
  const corners: [number, number, number][] = [[x + w - r, y + r, -90], [x + w - r, y + h - r, 0], [x + r, y + h - r, 90], [x + r, y + r, 180]];
  for (const [cx, cy, a0] of corners) {
    for (let k = 0; k <= 8; k++) {
      const a = ((a0 + k * 11.25) * Math.PI) / 180;
      flat.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
    }
  }
  const top = flat.map(([a, b]) => iso(a, b, z + t));
  const low = flat.map(([a, b]) => iso(a, b, z));
  const n = top.length;
  let left = 0;
  let right = 0;
  top.forEach((p, i) => { if (p[0] < top[left][0]) left = i; if (p[0] > top[right][0]) right = i; });
  const walk = (from: number, to: number) => { const out = [from]; for (let i = from; i !== to;) { i = (i + 1) % n; out.push(i); } return out; };
  const a = walk(right, left);
  const b = walk(left, right);
  const mean = (c: number[]) => c.reduce((s, i) => s + top[i][1], 0) / c.length;
  const front = mean(a) > mean(b) ? a : b;
  const join = (ps: [number, number][]) => ps.map((p) => p.join(" ")).join("L");
  return { top: `M${join(top)}Z`, side: `M${join(front.map((i) => top[i]))}L${join([...front].reverse().map((i) => low[i]))}Z` };
}
