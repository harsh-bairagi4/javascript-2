const decreaseBtn = document.getElementById("decrease");
const resetBtn = document.getElementById("reset");
const increaseBtn = document.getElementById("increase");
const mycount = document.getElementById("counter");

let count = 0;

decreaseBtn.onclick = function(){
    count--;
    mycount.textContent = count;
}
resetBtn.onclick = function(){
    count = 0;
    mycount.textContent = count;
}
increaseBtn.onclick = function(){
    count++;
    mycount.textContent = count;
}