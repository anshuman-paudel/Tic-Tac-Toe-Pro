const boardEl = document.getElementById("board");
const statusEl = document.getElementById("status");
const modeEl = document.getElementById("mode");
const symbolEl = document.getElementById("symbol");
const newGameBtn = document.getElementById("newGame");

let board, currentPlayer, human, ai, gameOver;

const wins = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

function startGame() {
  board = Array(9).fill(null);
  boardEl.innerHTML = "";
  gameOver = false;

  human = symbolEl.value;
  ai = human === "X" ? "O" : "X";
  currentPlayer = "X";

  statusEl.textContent = `${currentPlayer}'s turn`;

  board.forEach((_, i) => {
    const cell = document.createElement("div");
    cell.className = "cell";
    cell.onclick = () => makeMove(i);
    boardEl.appendChild(cell);
  });

  if (modeEl.value === "ai" && human === "O") {
    aiMove();
  }
}

function makeMove(i) {
  if (board[i] || gameOver) return;

  board[i] = currentPlayer;
  boardEl.children[i].textContent = currentPlayer;

  if (checkWinner(currentPlayer)) {
    statusEl.textContent = `${currentPlayer} wins`;
    gameOver = true;
    return;
  }

  if (!board.includes(null)) {
    statusEl.textContent = "Draw";
    gameOver = true;
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusEl.textContent = `${currentPlayer}'s turn`;

  if (modeEl.value === "ai" && currentPlayer === ai) {
    aiMove();
  }
}

function aiMove() {
  const empty = board
    .map((v, i) => v === null ? i : null)
    .filter(v => v !== null);

  const move = empty[Math.floor(Math.random() * empty.length)];
  setTimeout(() => makeMove(move), 300);
}

function checkWinner(player) {
  return wins.some(([a,b,c]) =>
    board[a] === player &&
    board[b] === player &&
    board[c] === player
  );
}

newGameBtn.onclick = startGame;
startGame();
// Tic Tac Toe Game
// Author: Anshuman Paudel
// Year: 2025