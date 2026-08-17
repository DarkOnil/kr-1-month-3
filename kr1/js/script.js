// Задача 1.
const regExp = /^[0-9]+$/;

const containsOnlyDigits = (str) => {
    return regExp.test(str);
};

console.log(containsOnlyDigits("12345")); // true
console.log(containsOnlyDigits("12a45")); // false


// Задача 2.
const showMessage = () => {
    setInterval(() => {
        console.log("Прошла секунда");
    }, 1000);
};

showMessage();


// Задача 3. 
const count = () => {
    let i = 1;

    const interval = setInterval(() => {
        console.log(i);
        i++;

        if (i > 10) {
            clearInterval(interval);
        }
    }, 1000);
};

count();


// Задача 4. 
const block = document.querySelector(".block");

block.addEventListener("click", () => {
    block.classList.toggle("active");
});


// Задача 5. 
const xhr = new XMLHttpRequest();

xhr.open("GET", "./data/key.json");

xhr.onload = () => {
    if (xhr.status >= 200 && xhr.status < 300) {
        const data = JSON.parse(xhr.responseText);
        console.log("Полученные данные:");
        console.log(data);
    } else {
        console.log("Ошибка:", xhr.status);
    }
};

xhr.onerror = () => {
    console.log("Ошибка сети");
};

xhr.send();
