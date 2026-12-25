export type Board = { cols: number; rows: number };
const JUMPS = [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]] as const;

/** Squares a knight can reach in one move. Squares are numbered row by row. */
export function moves(from: number, { cols, rows }: Board): number[] {
  const x = from % cols, y = Math.floor(from / cols);
  return JUMPS.map(([dx, dy]) => [x + dx, y + dy] as const)
    .filter(([a, b]) => a >= 0 && b >= 0 && a < cols && b < rows)
    .map(([a, b]) => b * cols + a);
}

/** Shortest legal knight route, without the starting square. */
export function route(from: number, to: number, board: Board): number[] {
  const cameFrom = new Map<number, number>([[from, -1]]);
  const queue = [from];
  while (queue.length) {
    const at = queue.shift()!;
    if (at === to) break;
    for (const next of moves(at, board)) if (!cameFrom.has(next)) { cameFrom.set(next, at); queue.push(next); }
  }
  const path: number[] = [];
  for (let at = to; at !== from && at !== -1 && cameFrom.has(at); at = cameFrom.get(at)!) path.unshift(at);
  return path;
}
