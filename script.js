const board = document.querySelector('#board');
const boardSize = 4;
const cellCount = boardSize * boardSize;
const tiles = [];

const score = document.querySelector('#score');
const restartButton = document.querySelector('#restart');

function startGame() {
    for (let index = 0; index < cellCount; index++) {
        tiles[index] = 0;
    }

    for (let count = 0; count < 2; count++) {
        let index = Math.floor(Math.random() * cellCount);

        while (tiles[index] !== 0) {
            index = Math.floor(Math.random() * cellCount);
        }

        tiles[index] = 2;

        if (Math.random() < 0.1) {
            tiles[index] = 4;
        }
    }

    score.textContent = '0';
    renderBoard();
}

function renderBoard() {
    board.textContent = '';

    for (let index = 0; index < cellCount; index++) {
        const cell = document.createElement('div');
        cell.classList.add('cell');

        if (tiles[index] !== 0) {
            cell.textContent = tiles[index];
        }

        board.append(cell);
    }
}

restartButton.addEventListener('click', startGame);
startGame();