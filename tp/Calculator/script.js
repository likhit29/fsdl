function calculate(operator) {
    let n1 = Number(document.getElementById("num1").value);
    let n2 = Number(document.getElementById("num2").value);
    let answer;

    if (operator == "+") {
        answer = n1 + n2;
    } else if (operator == "-") {
        answer = n1 - n2;
    } else if (operator == "*") {
        answer = n1 * n2;
    } else if (operator == "/") {
        if (n2 == 0) {
            answer = "Cannot divide by zero";
        } else {
            answer = n1 / n2;
        }
    }

    document.getElementById("result").innerText = answer;
}