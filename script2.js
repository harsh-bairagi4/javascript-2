let username;

document.getElementById("btn").onclick = function(){
    username = document.getElementById("box").value;
    document.getElementById("myH1").textContent = `Hello ${username}`;
}