const board = document.getElementById('board');
const statusText = document.getElementById('status');
const resetBtn = document.getElementById('resetBtn');

let currentPlayer = 'X';
let gameActive = true;
let gameState = Array(9).fill('');

const winningCombos = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
  [0, 4, 8], [2, 4, 6]             // diagonals
];

// Initialize board
function createBoard() {
  board.innerHTML = '';
  for (let i = 0; i < 9; i++) {
    const cell = document.createElement('div');
    cell.classList.add('cell');
    cell.dataset.index = i;
    cell.addEventListener('click', handleCellClick);
    board.appendChild(cell);
  }
}

// Handle cell click
function handleCellClick(e) {
  const index = e.target.dataset.index;

  if (!gameActive || gameState[index] !== '') return;

  gameState[index] = currentPlayer;
  e.target.textContent = currentPlayer;

  if (checkWin()) {
    statusText.textContent = `🎉 Player ${currentPlayer} Wins!`;
    gameActive = false;
  } else if (gameState.every(cell => cell !== '')) {
    statusText.textContent = "🤝 It's a Tie!";
    gameActive = false;
  } else {
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    statusText.textContent = `Player ${currentPlayer}'s Turn`;
  }
}

// Check for win
function checkWin() {
  return winningCombos.some(combo => {
    const [a, b, c] = combo;
    return gameState[a] === currentPlayer &&
           gameState[b] === currentPlayer &&
           gameState[c] === currentPlayer;
  });
}

// Reset game
function resetGame() {
  gameActive = true;
  currentPlayer = 'X';
  gameState = Array(9).fill('');
  statusText.textContent = `Player ${currentPlayer}'s Turn`;
  createBoard();
}

resetBtn.addEventListener('click', resetGame);

// Start
createBoard();
