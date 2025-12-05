const btn = document.getElementById("myBtn");
const label1 = document.getElementById("label1");
const label2 = document.getElementById("label2");
const label3 = document.getElementById("label3");

const min = 1;
const max = 6;

btn.onclick = function(){
    label1.innerText = Math.floor(Math.random() * max) + min;
    label2.innerText = Math.floor(Math.random() * max) + min;
    label3.innerText = Math.floor(Math.random() * max) + min;
}