const display = document.querySelector(".display");
const buttons = document.querySelectorAll("button");

let current = "";
let previous = "";
let operator = "";

for (const btn of buttons) {
  btn.addEventListener("click", (e) => {
    const value = e.target.innerText;
    const type = e.target.dataset.type;

    if (type === "number") {
      if (value === "." && current.includes(".")) return;

      current += value;
      display.value = current;
    }

    else if (type === "operator") {
      if (current === "") return;

      previous = current;
      operator = value;
      current = "";
    }

    else if (type === "equal") {
      const prev = parseFloat(previous);
      const curr = parseFloat(current);

      if (isNaN(prev) || isNaN(curr)) return;

      let result;

      if (operator === "+") result = prev + curr;
      else if (operator === "-") result = prev - curr;
      else if (operator === "x") result = prev * curr;
      else if (operator === "/") result = prev / curr;

      current = result.toString();
      previous = "";
      operator = "";

      display.value = current;
    }

    else if (type === "action") {
      if (value === "RESET") {
        current = "";
        previous = "";
        operator = "";
        display.value = "";
      }

      else if (value === "DEL") {
        current = current.slice(0, -1);
        display.value = current;
      }
    }
  });
}