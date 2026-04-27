let string = document.getElementById('opr');
let StringText = string.value;
function reverseString(){
    let text = string.value;
    let reverse = text.split("").reverse().join("");
    document.getElementById('result').innerText = reverse
}
function upperCase(){
    let text = string.value;
    let uppercase = text.toUpperCase();
    document.getElementById('result').innerText = uppercase;
}
function lowerCase(){
    let text = string.value;
    let lowercase = text.toLowerCase();
    document.getElementById('result').innerText = lowercase;
}
function lengthString(){
    let text = string.value;
    let length = text.length;
    let result = `The Length of ${text} is ${length}`;
    document.getElementById('result').innerText = result;
}