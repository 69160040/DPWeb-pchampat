$(function () {
  function isNonNegativeInt(val) {
    return /^\d+$/.test(val.trim());
  }

  $("#calc-form").on("submit", function (event) {
    event.preventDefault();

    const rawLeft = $("#left-operand").val().trim();
    const rawRight = $("#right-operand").val().trim();
    const op = $("#operator").val();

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

  setInterval(function () {
    alert("Please, use me.");
  }, 30000);
});
