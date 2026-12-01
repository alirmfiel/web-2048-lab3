const board = document.querySelector('#board');
const score = document.querySelector('#score');
const restartButton = document.querySelector('#restart');

const boardSize = 4;
const cellCount = boardSize * boardSize;
const tiles = [];
let points = 0;

function addRandomTile() {
    let index = Math.floor(Math.random() * cellCount);

    while (tiles[index] !== 0) {
        index = Math.floor(Math.random() * cellCount);
    }

    tiles[index] = 2;

    if (Math.random() < 0.1) {
        tiles[index] = 4;
    }
}

function startGame() {
    gameOverMessage.hidden = true;

    for (let index = 0; index < cellCount; index++) {
        tiles[index] = 0;
    }

    addRandomTile();
    addRandomTile();

    points = 0;
    score.textContent = points;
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

function hasAvailableMoves() {
    for (let row = 0; row < boardSize; row++) {
        for (let column = 0; column < boardSize; column++) {
            const index = row * boardSize + column;
            const value = tiles[index];

            if (value === 0) {
                return true;
            }

            if (column < boardSize - 1 && value === tiles[index + 1]) {
                return true;
            }

            if (row < boardSize - 1 && value === tiles[index + boardSize]) {
                return true;
            }
        }
    }

    return false;
}

function moveTiles(direction) {
    let moved = false;

    for (let line = 0; line < boardSize; line++) {
        let start = line * boardSize;
        let step = 1;

        if (direction === 'ArrowRight') {
            start = start + boardSize - 1;
            step = -1;
        }

        if (direction === 'ArrowUp') {
            start = line;
            step = boardSize;
        }

        if (direction === 'ArrowDown') {
            start = (boardSize - 1) * boardSize + line;
            step = -boardSize;
        }

        const merged = [];

        for (let position = 0; position < boardSize; position++) {
            const index = start + position * step;
            let value = tiles[index];

            if (value === 0) {
                continue;
            }

            while (merged.length > 0 && merged[merged.length - 1] === value) {
                merged.pop();
                value = value * 2;
                points = points + value;
            }

            merged.push(value);
        }

        while (merged.length < boardSize) {
            merged.push(0);
        }

        for (let position = 0; position < boardSize; position++) {
            const index = start + position * step;

            if (tiles[index] !== merged[position]) {
                moved = true;
            }

            tiles[index] = merged[position];
        }
    }

    if (moved) {
        addRandomTile();
        score.textContent = points;
        renderBoard();

        if (!hasAvailableMoves()) {
            gameOverMessage.hidden = false;
        }
    }
}

document.addEventListener('keydown', function (event) {
    const key = event.key;

    if (key === 'ArrowLeft' || key === 'ArrowRight' ||
        key === 'ArrowUp' || key === 'ArrowDown') {
        event.preventDefault();
        moveTiles(key);
    }
});

restartButton.addEventListener('click', startGame);
const gameOverMessage = document.querySelector('#game-over');
startGame();