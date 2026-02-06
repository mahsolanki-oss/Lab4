function createSquare() {
  return function(num) {
    return num * num;
  };
}

const square = createSquare();

function calculate() {
  let value = document.getElementById("num").value;
  document.getElementById("result").innerHTML =
    "Square = " + square(value);
}
