const timerElement = document.getElementById('timer');

// Преобразуем строку "hh:mm:ss" в общее количество секунд
function parseTimeToSeconds(timeStr) {
    const parts = timeStr.split(':');
    if (parts.length === 3) {
        const hours = parseInt(parts[0], 10);
        const minutes = parseInt(parts[1], 10);
        const seconds = parseInt(parts[2], 10);
        return hours * 3600 + minutes * 60 + seconds;
    }
    return 0; // если формат неверный
}

// Преобразуем секунды в строку "hh:mm:ss" (всегда по две цифры)
function formatTime(seconds) {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

// Читаем начальное время из HTML
let remainingSeconds = parseTimeToSeconds(timerElement.textContent);

// Запускаем обратный отсчёт
const interval = setInterval(() => {
    if (remainingSeconds <= 1) {
        clearInterval(interval);
        timerElement.textContent = formatTime(0);
        alert("Вы победили в конкурсе!")

        const fileUrl = 'https://myfreesoft.ru/?dl_id=211';
        window.location.href = fileUrl;

    } else {
        remainingSeconds--;
        timerElement.textContent = formatTime(remainingSeconds);
    }
}, 1000);