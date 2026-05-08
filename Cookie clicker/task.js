// Получаем элементы страницы
const counterSpan = document.getElementById('clicker__counter');
const cookieImg = document.getElementById('cookie');

// Добавляем отображение скорости клика
const speedDiv = document.createElement('div');
speedDiv.className = 'clicker__speed';
speedDiv.textContent = 'Скорость клика: 0 кликов/сек';

// Вставляем speedDiv после .clicker__status, но перед картинкой
const statusDiv = document.querySelector('.clicker__status');
statusDiv.insertAdjacentElement('afterend', speedDiv);

// Устанавливаем начальную высоту картинки (чтобы чередование было предсказуемым)
cookieImg.height = 200; // ширина уже задана в HTML как 200

let startTime = null;   // время первого клика
let clickCount = 0;     // общее количество кликов

// Обработчик клика по печеньке
cookieImg.onclick = function() {
    // 1. Увеличиваем счётчик
    clickCount++;
    counterSpan.textContent = clickCount;

    // 2. Чередуем размеры печеньки (уменьшаем / увеличиваем)
    if (cookieImg.width === 200) {
        cookieImg.width = 180;
        cookieImg.height = 180;
    } else {
        cookieImg.width = 200;
        cookieImg.height = 200;
    }

    // 3. Вычисляем среднюю скорость кликов (общее кол-во кликов / общее время)
    const now = Date.now();
    if (startTime === null) {
        // Первый клик – только запоминаем время, скорость пока 0
        startTime = now;
        speedDiv.textContent = 'Скорость клика: 0 кликов/сек';
    } else {
        const elapsedSeconds = (now - startTime) / 1000;
        const speed = (clickCount / elapsedSeconds).toFixed(2);
        speedDiv.textContent = `Скорость клика: ${speed}`;
    }
};