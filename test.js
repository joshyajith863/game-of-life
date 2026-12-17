"use strict";
const test = require("node:test");
const assert = require("node:assert");
const L = require("./life.js");

const toArr = g => g.map(r => [...r]);

test("blinker oscillates with period 2", () => {
  const g = L.place(L.createGrid(5, 5), L.PATTERNS.blinker, 2, 1);
  const g1 = L.step(g), g2 = L.step(g1);
  assert.deepStrictEqual(toArr(g1).map(r => r[2]), [0, 1, 1, 1, 0]);
  assert.deepStrictEqual(toArr(g2), toArr(g));
});

test("block is a still life", () => {
  const g = L.place(L.createGrid(4, 4), [[1, 1], [1, 1]], 1, 1);
  assert.deepStrictEqual(toArr(L.step(g)), toArr(g));
});

test("glider moves one cell diagonally every 4 steps", () => {
  let g = L.place(L.createGrid(10, 10), L.PATTERNS.glider, 0, 0);
  for (let i = 0; i < 4; i++) g = L.step(g);
  const expected = L.place(L.createGrid(10, 10), L.PATTERNS.glider, 1, 1);
  assert.deepStrictEqual(toArr(g), toArr(expected));
});

test("wrapping vs fixed edges", () => {
  const g = L.createGrid(5, 5);
  g[0][0] = g[0][4] = g[4][0] = 1;
  assert.strictEqual(L.countNeighbors(g, 4, 4, true), 3);
  assert.strictEqual(L.countNeighbors(g, 4, 4, false), 0);
});

test("population counts live cells", () => {
  assert.strictEqual(L.population(L.place(L.createGrid(20, 20), L.PATTERNS.pulsar, 0, 0)), 48);
});
