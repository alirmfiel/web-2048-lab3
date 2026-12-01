const clearRecordsButton = document.querySelector('#clear-records');

clearRecordsButton.addEventListener('click', function () {
    if (records.length === 0) {
        return;
    }

    const confirmed = window.confirm('Удалить все рекорды из этого браузера?');

    if (!confirmed) {
        return;
    }

    localStorage.removeItem('2048-records');
    records = [];
    renderRecords();
});