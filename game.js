(() => {
  const cells = document.querySelectorAll('.cell');
  const message = document.getElementById('message');
  const resetBtn = document.getElementById('reset-btn');
  const scoreXEl = document.getElementById('score-x');
  const scoreOEl = document.getElementById('score-o');
  const playerXEl = document.querySelector('.player-x');
  const playerOEl = document.querySelector('.player-o');

  const WINS = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];

  let board, turn, gameOver, scoreX, scoreO;

  scoreX = 0;
  scoreO = 0;

  function init() {
    board = Array(9).fill(null);
    turn = 'X';
    gameOver = false;
    message.textContent = "Player X's turn";
    message.className = 'message';
    playerXEl.classList.add('active');
    playerOEl.classList.remove('active');
    cells.forEach(cell => {
      cell.textContent = '';
      cell.className = 'cell';
    });
  }

  function checkWin(mark) {
    for (const [a, b, c] of WINS) {
      if (board[a] === mark && board[b] === mark && board[c] === mark) {
        return [a, b, c];
      }
    }
    return null;
  }

  function handleClick(e) {
    if (gameOver) return;
    const idx = parseInt(e.target.dataset.index);
    if (board[idx] !== null) return;

    board[idx] = turn;
    e.target.textContent = turn;
    e.target.classList.add(turn.toLowerCase(), 'taken');

    const winCombo = checkWin(turn);
    if (winCombo) {
      gameOver = true;
      message.textContent = `Player ${turn} wins!`;
      message.className = 'message win';
      winCombo.forEach(i => cells[i].classList.add('win-cell'));
      if (turn === 'X') {
        scoreX++;
        scoreXEl.textContent = scoreX;
      } else {
        scoreO++;
        scoreOEl.textContent = scoreO;
      }
      return;
    }

    if (board.every(c => c !== null)) {
      gameOver = true;
      message.textContent = "It's a draw!";
      message.className = 'message draw';
      return;
    }

    turn = turn === 'X' ? 'O' : 'X';
    message.textContent = `Player ${turn}'s turn`;
    playerXEl.classList.toggle('active');
    playerOEl.classList.toggle('active');
  }

  cells.forEach(cell => cell.addEventListener('click', handleClick));
  resetBtn.addEventListener('click', init);

  init();
})();
