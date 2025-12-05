let username = "Harsh";

console.log(username.charAt(0));
console.log(username.indexOf('s'));
console.log(username.lastIndexOf('h'));
console.log(username.length);

let lastname = "   Bairagi    ";
lastname = lastname.trim();
console.log(lastname);
console.log(lastname.toUpperCase());
console.log(lastname.toLocaleLowerCase());

let newName = "Shubham";
console.log(newName.repeat(5));
let result = newName.startsWith("s");
console.log(result);
result = newName.endsWith("m");
console.log(result);

let newName2 = " Ram";
let ans = newName2.startsWith(" ");
if(ans){
    console.log("Your name can't begin with ' ' ");
}
else{
    console.log(newName2);
}

ans = newName2.includes(" ");
console.log(ans);

let phoneNumber = "123-456-7890";
phoneNumber = phoneNumber.replaceAll("-", "");
console.log(phoneNumber);
phoneNumber = phoneNumber.padStart(15, "@");
console.log(phoneNumber);
phoneNumber = phoneNumber.padEnd(20, "$");
console.log(phoneNumber);