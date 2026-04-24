const guessSubmit = document.querySelector(".guessSubmit");
const guessField = document.querySelector(".guessField");
const result = document.querySelector(".result");
const count = document.querySelector(".count");
const history = document.querySelector(".history");
const resetBtn = document.querySelector(".resetBtn");

let answer = Math.floor(Math.random() * 100) + 1;
let countNum = 0;
let guesses = []; // 存歷程

console.log("答案：", answer);

// 事件
guessSubmit.addEventListener("click", checkGuess);
resetBtn.addEventListener("click", resetGame);

function checkGuess() {
    const userGuess = Number(guessField.value);

    if (!userGuess) return; // 防呆

    countNum++;
    count.textContent = "猜測次數：" + countNum;

    // 加入歷程
    guesses.push(userGuess);
    history.textContent = "猜測歷程：" + guesses.join(", ");

    if (answer === userGuess) {
        result.textContent = "猜測結果：Congratulations!";
        result.style.backgroundColor = "green";
        setGameOver();
    } 
    else if (userGuess > answer) {
        result.textContent = "猜測結果：數字太大!";
        result.style.backgroundColor = "orange";
    } 
    else {
        result.textContent = "猜測結果：數字太小!";
        result.style.backgroundColor = "orange";
    }

    guessField.value = "";
    guessField.focus();
}

function setGameOver() {
    guessField.disabled = true;
    guessSubmit.disabled = true;
    alert("遊戲結束");
}

// 🔁 重置
function resetGame() {
    answer = Math.floor(Math.random() * 100) + 1;
    countNum = 0;
    guesses = [];

    count.textContent = "猜測次數：0";
    result.textContent = "";
    result.style.backgroundColor = "";
    history.textContent = "猜測歷程：";

    guessField.disabled = false;
    guessSubmit.disabled = false;

    guessField.value = "";
    guessField.focus();

    console.log("新答案：", answer);
}
function resetGame() {
    // 1️⃣ 新答案
    answer = Math.floor(Math.random() * 100) + 1;

    // 2️⃣ 重置資料
    countNum = 0;
    guesses = [];

    // 3️⃣ 清畫面
    count.textContent = "猜測次數：0";
    result.textContent = "";
    result.style.backgroundColor = "";
    history.textContent = "猜測歷程：";

    // 4️⃣ 恢復輸入
    guessField.disabled = false;
    guessSubmit.disabled = false;

    // 5️⃣ 清空輸入框
    guessField.value = "";
    guessField.focus();

    console.log("新答案：", answer);
}
function setGameOver() {
    guessField.disabled = true;
    guessSubmit.disabled = true;
    alert("遊戲結束");
}
    




