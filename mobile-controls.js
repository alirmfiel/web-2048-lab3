const directionButtons = document.querySelectorAll('#mobile-controls button');

for (let index = 0; index < directionButtons.length; index++) {
    const button = directionButtons[index];

    button.addEventListener('click', function () {
        const direction = button.getAttribute('data-direction');
        moveTiles(direction);
    });
}