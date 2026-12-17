// Pure game logic, shared by the page and the tests.
(function (exports) {
  "use strict";

  function createGrid(rows, cols, fill = 0) {
    return Array.from({ length: rows }, () => new Uint8Array(cols).fill(fill));
  }

  function randomGrid(rows, cols, density = 0.25, rand = Math.random) {
    const g = createGrid(rows, cols);
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) g[r][c] = rand() < density ? 1 : 0;
    return g;
  }

  function countNeighbors(grid, r, c, wrap) {
    const rows = grid.length, cols = grid[0].length;
    let n = 0;
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        if (dr === 0 && dc === 0) continue;
        let rr = r + dr, cc = c + dc;
        if (wrap) { rr = (rr + rows) % rows; cc = (cc + cols) % cols; }
        else if (rr < 0 || rr >= rows || cc < 0 || cc >= cols) continue;
        n += grid[rr][cc];
      }
    }
    return n;
  }

  // Standard rules: a live cell survives with 2 or 3 neighbors; a dead cell with exactly 3 comes alive.
  function step(grid, wrap = true) {
    const rows = grid.length, cols = grid[0].length;
    const next = createGrid(rows, cols);
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const n = countNeighbors(grid, r, c, wrap);
        next[r][c] = n === 3 || (n === 2 && grid[r][c]) ? 1 : 0;
      }
    }
    return next;
  }

  function population(grid) {
    let n = 0;
    for (const row of grid) for (const v of row) n += v;
    return n;
  }

  const PATTERNS = {
    glider: [[0, 1, 0], [0, 0, 1], [1, 1, 1]],
    blinker: [[1, 1, 1]],
    pulsar: [
      "..###...###..", ".............", "#....#.#....#", "#....#.#....#", "#....#.#....#",
      "..###...###..", ".............", "..###...###..", "#....#.#....#", "#....#.#....#",
      "#....#.#....#", ".............", "..###...###..",
    ].map(s => [...s].map(ch => (ch === "#" ? 1 : 0))),
    gliderGun: [
      "........................#...........",
      "......................#.#...........",
      "............##......##............##",
      "...........#...#....##............##",
      "##........#.....#...##..............",
      "##........#...#.##....#.#...........",
      "..........#.....#.......#...........",
      "...........#...#....................",
      "............##......................",
    ].map(s => [...s].map(ch => (ch === "#" ? 1 : 0))),
  };

  function place(grid, pattern, top, left) {
    pattern.forEach((row, r) => row.forEach((v, c) => {
      const rr = top + r, cc = left + c;
      if (rr >= 0 && rr < grid.length && cc >= 0 && cc < grid[0].length) grid[rr][cc] = v;
    }));
    return grid;
  }

  Object.assign(exports, { createGrid, randomGrid, countNeighbors, step, population, place, PATTERNS });
})(typeof module !== "undefined" ? module.exports : (window.Life = {}));
