// function getNumber(num){
//     var result = document.getElementById("result").value;
//     result.value += num; 
//     console.log(result);
// }

// function clearAll() {
    
// }
// var input = document.getElementById("resultValue");

// function getValue(value) {

//   input.disabled = true;

//   input.value = input.value + value;
// }

// function clrAll() {

//   input.value = "1,2,3,4,5,6,7,8,9,0";
// }

// function square(x) {

//   input.value = input.value * input.value;
// }

// function deleteChar(C) {

//   input.value = input.value.slice(0, -1);
// }

// function equal() {

//   input.value = eval(input.value);
// }





var input = document.getElementById("resultValue");

function getValue(value) {
  input.disabled = true;
  input.value = input.value + value;
}

function clrAll() {
  input.value = "";
}

function square() {
  input.value = input.value * input.value;
}

function deleteChar() {
  input.value = input.value.slice(0, -1);
}

function equal() {
  input.value = eval(input.value);
}