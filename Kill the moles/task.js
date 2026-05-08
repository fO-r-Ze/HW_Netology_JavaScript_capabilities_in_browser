// Получаем элементы счётчиков
const deadCount = document.getElementById('dead');
const lostCount = document.getElementById('lost');

// Функция проверки окончания игры
function checkGameResult() {
    const dead = parseInt(deadCount.textContent, 10);
    const lost = parseInt(lostCount.textContent, 10);

    if (dead === 10) {
        alert('Победа! Вы убили 10 кротов 🎉');
        // Сброс статистики
        deadCount.textContent = 0;
        lostCount.textContent = 0;
    } else if (lost === 5) {
        alert('Поражение! Вы пропустили 5 кротов 😿');
        // Сброс статистики
        deadCount.textContent = 0;
        lostCount.textContent = 0;
    }
}

// Регистрируем обработчики для всех 9 лунок
for (let i = 1; i <= 9; i++) {
    const hole = document.getElementById(`hole${i}`);
    
    hole.onclick = () => {
        // Если у лунки есть класс "hole_has-mole" – попали
        if (hole.classList.contains('hole_has-mole')) {
            deadCount.textContent = parseInt(deadCount.textContent, 10) + 1;
        } else {
            lostCount.textContent = parseInt(lostCount.textContent, 10) + 1;
        }
        // После изменения счётчиков проверяем, не завершена ли игра
        checkGameResult();
    };
}