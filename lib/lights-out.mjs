export function flipLights(board, index) {
  const row = Math.floor(index / 3);
  const column = index % 3;
  let next = board;
  const neighbours = [[0, 0], [-1, 0], [1, 0], [0, -1], [0, 1]];
  for (const [dy, dx] of neighbours) {
    const y = row + dy;
    const x = column + dx;
    if (y >= 0 && y < 3 && x >= 0 && x < 3) next ^= 1 << (y * 3 + x);
  }
  return next;
}

// A 3x3 board has only 512 states. Breadth-first search finds a shortest solution.
export function solveLights(board) {
  const queue = [[board, []]];
  const visited = new Set([board]);
  for (let cursor = 0; cursor < queue.length; cursor++) {
    const [current, moves] = queue[cursor];
    if (current === 0) return moves;
    for (let index = 0; index < 9; index++) {
      const next = flipLights(current, index);
      if (!visited.has(next)) {
        visited.add(next);
        queue.push([next, [...moves, index]]);
      }
    }
  }
  return [];
}

export function createRound(puzzle, index = 0) {
  return {
    index,
    initialBoard: puzzle.board,
    board: puzzle.board,
    maxMoves: puzzle.maxMoves,
    seconds: puzzle.seconds,
    remaining: puzzle.seconds,
    moves: 0,
    hint: null,
    hintUsed: false,
    phase: "ready",
    deadline: null,
    reason: null,
  };
}

function loseRound(state, reason) {
  return {
    ...state,
    board: state.initialBoard,
    moves: 0,
    hint: null,
    hintUsed: false,
    deadline: null,
    remaining: 0,
    phase: "lost",
    reason,
  };
}

export function transitionRound(state, action) {
  if (action.type === "repeat" || action.type === "startOver") {
    return state.phase === "lost" ? createRound(action.puzzle, action.index) : state;
  }
  if (action.type === "next") {
    return state.phase === "won" ? createRound(action.puzzle, action.index) : state;
  }
  if (state.phase === "won" || state.phase === "lost") return state;
  if (state.deadline !== null && action.now >= state.deadline) {
    return loseRound(state, "time");
  }
  if (action.type === "tick") {
    if (state.deadline === null) return state;
    const remaining = Math.max(0, Math.ceil((state.deadline - action.now) / 1000));
    return remaining === state.remaining ? state : { ...state, remaining };
  }
  if (action.type === "hint") {
    return state.hintUsed
      ? state
      : { ...state, hint: solveLights(state.board)[0], hintUsed: true };
  }
  if (action.type !== "move") return state;
  const board = flipLights(state.board, action.index);
  const moves = state.moves + 1;
  if (board !== 0 && moves >= state.maxMoves) return loseRound(state, "moves");
  return {
    ...state,
    board,
    moves,
    hint: null,
    deadline: state.deadline ?? action.now + state.seconds * 1000,
    phase: board === 0 ? "won" : "playing",
  };
}
