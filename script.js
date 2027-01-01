
function appendValue(value) {
    document.getElementById("display").value += value;
}

function clearDisplay() {
    document.getElementById("display").value = "";
}

function calculate() {
    let expression = document.getElementById("display").value;

    try {
        if (!/^[0-9+\-*/. ]+$/.test(expression)) {
            throw new Error("Invalid expression");
        }

        let result = Function(
            '"use strict"; return (' + expression + ')'
        )();

        document.getElementById("display").value = result;
    }
    catch {
        document.getElementById("display").value = "Error";
    }
}
