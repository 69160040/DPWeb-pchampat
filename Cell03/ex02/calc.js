const form = document.getElementById("calc-form");
const leftInput = document.getElementById("left-operand");
const operatorSelect = document.getElementById("operator");
const rightInput = document.getElementById("right-operand");

function isNonNegativeInt(value) {
  return /^\d+$/.test(value.trim());
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const rawLeft = leftInput.value.trim();
  const rawRight = rightInput.value.trim();
  const op = operatorSelect.value;

  if (!isNonNegativeInt(rawLeft) || !isNonNegativeInt(rawRight)) {
    alert("Error : (");
    return;
  }

  const left = Number(rawLeft);
  const right = Number(rawRight);

  if ((op === "/" || op === "%") && right === 0) {
    alert("It's over 9000!");
    return;
  }

  let result;
  switch (op) {
    case "+":
      result = left + right;
      break;
    case "-":
      result = left - right;
      break;
    case "*":
      result = left * right;
      break;
    case "/":
      result = left / right;
      break;
    case "%":
      result = left % right;
      break;
    default:
      alert("Error : (");
      return;
  }

  console.log(result);
  alert(result);
});

setInterval(() => {
  alert("Please, use me.");
}, 30000);
