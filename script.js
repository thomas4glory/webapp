const board = Array(9).fill("");
let currentPlayer = "X";
let gameActive = true;

const winningLines = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

const statusEl = document.getElementById("status");
const restartButton = document.getElementById("restart");
const cells = document.querySelectorAll(".cell");

const setStatus = (message) => {
  statusEl.textContent = message;
};

const checkWinner = () => {
  for (const [a, b, c] of winningLines) {
    if (board[a] && board[a] === board[b] && board[b] === board[c]) {
      return board[a];
    }
  }

  if (!board.includes("")) {
    return "draw";
  }

  return null;
};

const handleMove = (event) => {
  const cell = event.currentTarget;
  const index = Number(cell.dataset.cell);

  if (!gameActive || board[index]) {
    return;
  }

  board[index] = currentPlayer;
  cell.textContent = currentPlayer;
  cell.disabled = true;

  const result = checkWinner();

  if (result === "draw") {
    gameActive = false;
    setStatus("Unentschieden! Klicke auf Neu starten.");
    return;
  }

  if (result) {
    gameActive = false;
    setStatus(`Spieler ${result} gewinnt!`);
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  setStatus(`Spieler ${currentPlayer} ist am Zug.`);
};

const restart = () => {
  board.fill("");
  currentPlayer = "X";
  gameActive = true;
  setStatus("Spieler X ist am Zug.");

  for (const cell of cells) {
    cell.textContent = "";
    cell.disabled = false;
  }
};

for (const cell of cells) {
  cell.addEventListener("click", handleMove);
}

restartButton.addEventListener("click", restart);
