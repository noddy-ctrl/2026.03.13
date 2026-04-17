const guessSubmit = document.querySelector(".guessSubmit");
const guessField = document.querySelector(".guessField");
const result = document.querySelector(".result");
const count = document.querySelector(".count");

let answer = Math.floor(Math.random()*100)+1;
console.log("隨機數字是否會介於0~100：", answer);
let countNum =0;   //廣域變數
function checkGuess() {
    countNum++;
    count.textContent = "猜測次數："+countNum;
    //guessField.focus();       //游標焦點預設在輸入欄位裡
}
const userGuess = Number(guessField.value);  //取得欄位值，並轉為數字
if  (  answer === userGuess ) {
    result.textContent = "猜測結果：Congratulations!" ;
}
else if (answer  < userGuess ) {
    result.textContent = "猜測結果：數字太小!" ;
}
else if (answer  >  userGuess ) {
    result.textContent = "猜測結果：數字太大!";
}





