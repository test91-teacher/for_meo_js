console.log("Проект успешно загружен!");

document.getElementById('myBtn').addEventListener('click', () => {
    alert("Кнопка работает!");
});

// Добавим смену цвета
const title = document.getElementById('title');
title.addEventListener('click', () => {
    title.style.color = title.style.color === 'red' ? 'black' : 'red';
});