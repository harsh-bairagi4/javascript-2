const newli = document.createElement("li");
newli.textContent = "mango";
newli.id = "mango";
newli.style.backgroundColor = "yellow";
newli.style.fontWeight = "bold";

// document.getElementById("fruits").append(newli);
// document.getElementById("fruits").prepend(newli);

// const orange = document.getElementById("orange")
// document.getElementById("fruits").insertBefore(newli, orange);

const listItems = document.querySelectorAll("#fruits li");
document.getElementById("fruits").insertBefore(newli, listItems[2]);

