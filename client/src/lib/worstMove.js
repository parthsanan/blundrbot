import { Chess } from "chess.js";

const PIECE_VALUES = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
const POOL_SIZE = 5;

// Material score from White's point of view, with a penalty for being in check
const evaluatePosition = (chess) => {
  const whiteToMove = chess.turn() === "w";

  if (chess.isCheckmate()) return whiteToMove ? -9999 : 9999;
  if (chess.isDraw()) return 0;

  let score = 0;
  for (const piece of chess.board().flat()) {
    if (piece) {
      score += (piece.color === "w" ? 1 : -1) * PIECE_VALUES[piece.type];
    }
  }

  if (chess.isCheck()) score += whiteToMove ? -5 : 5;
  return score;
};

// Many moves tie on score, so their order decides which ones make the pool.
// This is the order python-chess used on the old server: pieces before pawns,
// far squares first. It keeps the bot's style of play the same.
const moveOrder = (move, inCheck) => {
  let group;
  if (move.piece === "k" && inCheck) group = 0;
  else if (move.isKingsideCastle() || move.isQueensideCastle()) group = 2;
  else if (move.piece !== "p") group = 1;
  else if (move.isEnPassant()) group = 6;
  else if (move.isCapture()) group = 3;
  else if (move.isBigPawn()) group = 5;
  else group = 4;

  const squareIndex = (square) =>
    (Number(square[1]) - 1) * 8 + square.charCodeAt(0) - 97;

  return [
    group,
    -squareIndex(move.from),
    -squareIndex(move.to),
    "qrbn".indexOf(move.promotion ?? "q"),
  ];
};

const compareOrder = (a, b) => {
  const i = a.findIndex((value, index) => value !== b[index]);
  return i === -1 ? 0 : a[i] - b[i];
};

// The lowest-scoring moves for the side to move, worst first
export const getWorstMoves = (fen) => {
  const chess = new Chess(fen);
  const inCheck = chess.isCheck();
  const direction = chess.turn() === "w" ? 1 : -1;

  return chess
    .moves({ verbose: true })
    .map((move) => ({
      move: move.lan,
      score: evaluatePosition(new Chess(move.after)),
      order: moveOrder(move, inCheck),
    }))
    .sort(
      (a, b) =>
        direction * (a.score - b.score) || compareOrder(a.order, b.order)
    )
    .slice(0, POOL_SIZE)
    .map(({ move }) => move);
};

// Pick a random bad move, avoiding recent ones where possible.
// Returns e.g. "e2e4", or null if there are no legal moves.
export const getWorstMove = (fen, recentMoves = []) => {
  const worst = getWorstMoves(fen);
  const fresh = worst.filter((move) => !recentMoves.includes(move));
  const pool = fresh.length ? fresh : worst;
  return pool[Math.floor(Math.random() * pool.length)] ?? null;
};
