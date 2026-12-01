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

function moveLeft() {
    let moved = false;

    for (let row = 0; row < boardSize; row++) {
        const rowStart = row * boardSize;
        const merged = [];

        for (let column = 0; column < boardSize; column++) {
            let value = tiles[rowStart + column];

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

        for (let column = 0; column < boardSize; column++) {
            const index = rowStart + column;

            if (tiles[index] !== merged[column]) {
                moved = true;
            }

            tiles[index] = merged[column];
        }
    }

    if (moved) {
        addRandomTile();
        score.textContent = points;
        renderBoard();
    }
}

document.addEventListener('keydown', function (event) {
    if (event.key === 'ArrowLeft') {
        event.preventDefault();
        moveLeft();
    }
});

restartButton.addEventListener('click', startGame);
startGame();