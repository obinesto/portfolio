export const gameData = {
  title: "While you’re here",
  name: "Lights out",
  intro: "A small puzzle before you go.",
  instructions:
    "Turn every light off. Each square flips itself and its neighbours above, below, left and right.",
  keyboard: "Use Tab or the arrow keys to move, then Enter or Space to flip a square.",
  lossImage: "/game/puzzle-over-doll.png",
  lossAudio: "/game/songs/round-and-round.mp3",
  // Beat timing for this recording. To be adjusted when replacing the loss track.
  lossDance: { beatMs: 571.5, offsetMs: 365, endMs: 63_000 },
  puzzles: [
    { board: 239, maxMoves: 7, seconds: 45, audio: "/game/songs/round-one.mp3" },
    { board: 325, maxMoves: 8, seconds: 45, audio: "/game/songs/jump-rope.mp3" },
    { board: 511, maxMoves: 9, seconds: 50, audio: "/game/songs/red-light-green-light.mp3" },
    { board: 470, maxMoves: 10, seconds: 60, audio: "/game/songs/pink-soldiers.mp3" },
    { board: 341, maxMoves: 13, seconds: 75, audio: "/game/songs/way-back-then.mp3" },
  ],
};
