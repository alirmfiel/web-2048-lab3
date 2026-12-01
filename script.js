const board = document.querySelector('#board');
const score = document.querySelector('#score');
const restartButton = document.querySelector('#restart');
const undoButton = document.querySelector('#undo');
const gameOverMessage = document.querySelector('#game-over');
const gameOverText = document.querySelector('#game-over-text');
const recordForm = document.querySelector('#record-form');
const playerNameInput = document.querySelector('#player-name');
const recordsBody = document.querySelector('#records');

const boardSize = 4;
const cellCount = boardSize * boardSize;
const tiles = [];

const tileColors = {
    2: ['#dcece3', '#172d28'],
    4: ['#b9dfcd', '#172d28'],
    8: ['#8bc9af', '#172d28'],
    16: ['#5eaf91', '#172d28'],
    32: ['#397e67', '#fff'],
    64: ['#285f50', '#fff'],
    128: ['#f5e1a3', '#172d28'],
    256: ['#efc76b', '#172d28'],
    512: ['#e5a84e', '#172d28'],
    1024: ['#c77935', '#172d28'],
    2048: ['#824523', '#fff'],
    4096: ['#59488a', '#fff'],
    8192: ['#3d4d85', '#fff'],
    16384: ['#743f66', '#fff'],
    32768: ['#334155', '#fff'],
    65536: ['#382c3e', '#fff']
};

let points = 0;
let previousTiles = null;
let previousPoints = 0;
let recordSaved = false;

let records = [];
const savedRecords = localStorage.getItem('2048-records');

if (savedRecords !== null) {
    records = JSON.parse(savedRecords);
}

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

function renderBoard() {
    board.textContent = '';

    for (let index = 0; index < cellCount; index++) {
        const cell = document.createElement('div');
        const value = tiles[index];
        cell.classList.add('cell');

        if (value !== 0) {
            cell.textContent = value;
            const colors = tileColors[value];

            if (colors) {
                cell.style.backgroundColor = colors[0];
                cell.style.color = colors[1];
            } else {
                cell.style.backgroundColor = '#172d28';
                cell.style.color = '#fff';
            }
        }

        board.append(cell);
    }
}

function updateRecordForm() {
    recordForm.hidden = recordSaved;

    if (recordSaved) {
        gameOverText.textContent = 'Ваш рекорд сохранён';
    } else {
        gameOverText.textContent = 'Игра окончена';
    }
}

function renderRecords() {
    recordsBody.textContent = '';

    for (let index = 0; index < records.length; index++) {
        const record = records[index];
        const row = recordsBody.insertRow();

        row.insertCell().textContent = record.name;
        row.insertCell().textContent = record.points;
        row.insertCell().textContent = record.date;
    }
}

function saveRecord(event) {
    event.preventDefault();

    if (gameOverMessage.hidden || recordSaved) {
        return;
    }

    const playerName = playerNameInput.value.trim();

    if (playerName === '') {
        playerNameInput.value = '';
        playerNameInput.reportValidity();
        return;
    }

    records.push({
        name: playerName,
        points: points,
        date: new Date().toLocaleDateString('ru-RU')
    });

    records.sort(function (first, second) {
        return second.points - first.points;
    });

    records = records.slice(0, 10);
    localStorage.setItem('2048-records', JSON.stringify(records));

    recordSaved = true;
    updateRecordForm();
    renderRecords();
    saveGame();
}

function saveGame() {
    const game = {
        tiles: tiles,
        points: points,
        previousTiles: previousTiles,
        previousPoints: previousPoints,
        recordSaved: recordSaved
    };

    localStorage.setItem('2048-game', JSON.stringify(game));
}

function loadGame() {
    const savedGame = localStorage.getItem('2048-game');

    if (savedGame === null) {
        startGame();
        return;
    }

    const game = JSON.parse(savedGame);

    for (let index = 0; index < cellCount; index++) {
        tiles[index] = game.tiles[index];
    }

    points = game.points;
    previousTiles = game.previousTiles;
    previousPoints = game.previousPoints;
    recordSaved = game.recordSaved === true;

    score.textContent = points;
    renderBoard();

    gameOverMessage.hidden = hasAvailableMoves();
    undoButton.disabled = previousTiles === null || !gameOverMessage.hidden;
    updateRecordForm();
}

function startGame() {
    gameOverMessage.hidden = true;
    undoButton.disabled = true;

    points = 0;
    previousTiles = null;
    previousPoints = 0;
    recordSaved = false;

    recordForm.reset();
    updateRecordForm();

    for (let index = 0; index < cellCount; index++) {
        tiles[index] = 0;
    }

    addRandomTile();
    addRandomTile();

    score.textContent = points;
    renderBoard();
    saveGame();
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
    if (!gameOverMessage.hidden) {
        return;
    }

    const tilesBeforeMove = tiles.slice();
    const pointsBeforeMove = points;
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
        previousTiles = tilesBeforeMove;
        previousPoints = pointsBeforeMove;

        addRandomTile();
        score.textContent = points;
        renderBoard();

        gameOverMessage.hidden = hasAvailableMoves();
        undoButton.disabled = !gameOverMessage.hidden;
        saveGame();
    }
}

function undoMove() {
    if (previousTiles === null || !gameOverMessage.hidden) {
        return;
    }

    for (let index = 0; index < cellCount; index++) {
        tiles[index] = previousTiles[index];
    }

    points = previousPoints;
    previousTiles = null;
    undoButton.disabled = true;

    score.textContent = points;
    renderBoard();
    saveGame();
}

document.addEventListener('keydown', function (event) {
    if (!gameOverMessage.hidden) {
        return;
    }

    const key = event.key;

    if (key === 'ArrowLeft' || key === 'ArrowRight' ||
        key === 'ArrowUp' || key === 'ArrowDown') {
        event.preventDefault();
        moveTiles(key);
    }
});

restartButton.addEventListener('click', startGame);
undoButton.addEventListener('click', undoMove);
recordForm.addEventListener('submit', saveRecord);

renderRecords();
loadGame();