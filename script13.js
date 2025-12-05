const h1 = document.createElement("h1");
h1.textContent = "I love my friends";
h1.id = "heading";
h1.style.color = "tomato";
h1.style.textAlign = "center";

// document.body.append(h1);
// document.body.prepend(h1);

document.getElementById("box2").append(h1);
// document.getElementById("box3").prepend(h1);

// const box2 = document.getElementById("box2");
// document.body.insertBefore(h1, box2);

// const boxes = document.querySelectorAll(".box");
// document.body.insertBefore(h1, boxes[1]);

document.getElementById("box2").removeChild(h1);