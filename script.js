const board = document.querySelector('#board');
const boardSize = 4;
const cellCount = boardSize * boardSize;
const tiles = [];

for (let index = 0; index < cellCount; index++) {
    tiles.push(0);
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

for (let index = 0; index < cellCount; index++) {
    const cell = document.createElement('div');
    cell.classList.add('cell');

    if (tiles[index] !== 0) {
        cell.textContent = tiles[index];
    }

    board.append(cell);
}