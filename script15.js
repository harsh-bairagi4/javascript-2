const myBox = document.getElementById("myBox");
const myBtn = document.getElementById("myBtn");


myBtn.addEventListener("click", event => {
    myBox.style.backgroundColor = "tomato";
    myBox.target.textContent = "OUCH! 🤕"
});
myBtn.addEventListener("mouseover", event => {
    myBox.style.backgroundColor = "yellow";
    myBox.textContent = "Don't do it 😮"
});
myBtn.addEventListener("mouseout", event =>{
    myBox.style.backgroundColor = "lightgreen";
    myBox.textContent = "Click Me 😃"
});