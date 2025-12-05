const textbox = document.getElementById("textbox");
const toFahrenheit = document.getElementById("toFahrenheit");
const toCelsius = document.getElementById("toCelsius");
const result = document.getElementById("result");
let ans;

function convert(){

 if(toFahrenheit.checked){
    ans = Number(textbox.value);
    ans = ans * 9 / 5 + 32;
    result.textContent = ans.toFixed(1);
 }
 else if(toCelsius.checked){
    ans = Number(textbox.value);
    ans = (ans - 32) * (5/9);
    result.textContent = ans.toFixed(1);
 }
 else{
    result.textContent = "Select a unit";
 }

}
