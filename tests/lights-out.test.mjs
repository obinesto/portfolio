import test from "node:test";
import assert from "node:assert/strict";
import { createRound, flipLights, solveLights, transitionRound } from "../lib/lights-out.mjs";

test("a square flips only itself and its orthogonal neighbours", () => {
  assert.equal(flipLights(0, 0), 11);
  assert.equal(flipLights(0, 4), 186);
  assert.equal(flipLights(0, 2), 38);
  assert.equal(flipLights(flipLights(239, 8), 8), 239);
});

const puzzle = { board: 239, maxMoves: 7, seconds: 45 };

test("one hint per attempt and no advancement before clearing a puzzle", () => {
  const initial = createRound(puzzle);
  assert.equal(transitionRound(initial, { type: "next", puzzle, index: 1 }), initial);
  const hint = transitionRound(initial, { type: "hint", now: 1000 });
  assert.equal(hint.hint, 0);
  assert.equal(hint.hintUsed, true);
  assert.equal(hint.deadline, null);
  const moved = transitionRound(hint, { type: "move", index: 0, now: 2000 });
  assert.equal(moved.hint, null);
  assert.equal(transitionRound(moved, { type: "hint", now: 2100 }), moved);
});

test("the clock starts on the first move and later moves do not extend it", () => {
  let state = createRound(puzzle);
  assert.equal(transitionRound(state, { type: "tick", now: 999999 }), state);
  state = transitionRound(state, { type: "move", index: 0, now: 1000 });
  assert.equal(state.deadline, 46000);
  state = transitionRound(state, { type: "move", index: 5, now: 3000 });
  assert.equal(state.deadline, 46000);
  state = transitionRound(state, { type: "tick", now: 45001 });
  assert.equal(state.remaining, 1);
  state = transitionRound(state, { type: "move", index: 7, now: 46000 });
  assert.equal(state.phase, "lost");
  assert.equal(state.reason, "time");
});

test("exhausted moves clear the attempt and block further moves", () => {
  let state = createRound(puzzle);
  for (let move = 0; move < puzzle.maxMoves; move++) {
    state = transitionRound(state, { type: "move", index: 0, now: move * 100 });
  }
  assert.equal(state.phase, "lost");
  assert.equal(state.reason, "moves");
  assert.equal(state.board, puzzle.board);
  assert.equal(state.moves, 0);
  assert.equal(state.deadline, null);
  assert.equal(state.hint, null);
  assert.equal(transitionRound(state, { type: "move", index: 7, now: 5000 }), state);
});

test("a delayed timer still expires and repeat/start-over reset the right puzzle", () => {
  const second = { board: 325, maxMoves: 8, seconds: 45 };
  const active = transitionRound(createRound(second, 1), { type: "move", index: 0, now: 1000 });
  const lost = transitionRound(active, { type: "tick", now: 90000 });
  assert.equal(lost.phase, "lost");
  assert.equal(lost.reason, "time");
  assert.deepEqual(transitionRound(lost, { type: "repeat", puzzle: second, index: 1 }), createRound(second, 1));
  assert.deepEqual(transitionRound(lost, { type: "startOver", puzzle, index: 0 }), createRound(puzzle));
});

test("a win on the last allowed move succeeds and the clock cannot undo it", () => {
  const finalMove = { board: 186, maxMoves: 1, seconds: 5 };
  const won = transitionRound(createRound(finalMove), { type: "move", index: 4, now: 1000 });
  assert.equal(won.phase, "won");
  assert.equal(won.moves, 1);
  assert.equal(transitionRound(won, { type: "tick", now: 100000 }), won);
  assert.deepEqual(transitionRound(won, { type: "next", puzzle, index: 1 }), createRound(puzzle, 1));
});

test("hints solve each challenge and known shortest solutions stay minimal", () => {
  for (const [board, minimum] of [[239, 3], [325, 4], [511, 5], [470, 6], [341, 9]]) {
    const solution = solveLights(board);
    assert.equal(solution.length, minimum);
    assert.equal(solution.reduce(flipLights, board), 0);
    assert.equal(solveLights(flipLights(board, solution[0])).length, minimum - 1);
  }
  assert.deepEqual(solveLights(0), []);
});
