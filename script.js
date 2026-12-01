const board = document.querySelector('#board');
const boardSize = 4;

for (let index = 0; index < boardSize * boardSize; index++) {
    const cell = document.createElement('div');
    cell.classList.add('cell');
    board.append(cell);
}