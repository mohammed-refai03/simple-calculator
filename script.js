let input = document.querySelector("input");
let operators = ["+", "-", "*","/","%"];

function add(n) {
  if (input.value==="" && operators.includes(n)) {
    return
  }
  if (operators.includes(input.value.slice(-1)) && operators.includes(n)) {
    return;
  } 
  if (n === "." && 
    ( input.value.split(/[\+\-\*\/%]/).pop().includes(".") || operators.includes(input.value.slice(-1)))) {
    return;
  }
  input.value += n;
}

function clr() {
  input.value = "";
}
function del() {
  input.value = input.value.slice(0, input.value.length - 1);
}

function calculate() {
  input.value = eval(input.value);
}
