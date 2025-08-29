const expression = document.getElementById('expression');
const result = document.getElementById('result');
const buttons = document.querySelectorAll('button');

let currentExpression = "";

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.textContent;

    if (value === "C") {
      currentExpression = "";
      expression.textContent = "";
      result.textContent = "";
    } 
    else if (value === "DEL") {
      currentExpression = currentExpression.slice(0, -1);
      expression.textContent = currentExpression;
    } 
    else if (value === "=") {
      try {
        if (currentExpression.trim() !== "") {
          result.textContent = eval(currentExpression);
        }
      } catch {
        result.textContent = "Error";
      }
    } 
    else {
      currentExpression += value;
      expression.textContent = currentExpression;
    }
  });
});
