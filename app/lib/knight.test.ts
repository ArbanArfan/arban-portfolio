import { expect, test } from "vitest";
import { moves, route } from "./knight";

for (const board of [{ cols: 6, rows: 4 }, { cols: 4, rows: 6 }]) {
  test(`every square is reachable by legal moves on ${board.cols} by ${board.rows}`, () => {
    for (let a = 0; a < 24; a++) for (let b = 0; b < 24; b++) {
      const path = route(a, b, board);
      if (a === b) { expect(path).toEqual([]); continue; }
      expect(path.at(-1)).toBe(b);
      path.reduce((from, to) => { expect(moves(from, board)).toContain(to); return to; }, a);
    }
  });
}
