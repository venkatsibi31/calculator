function press(value) {
    document.getElementById("display").value += value;
}

function calculate() {
    let result = document.getElementById("display").value;
    try {
        document.getElementById("display").value = eval(result);
    } catch {
        document.getElementById("display").value = "Error";
    }
}

function clearDisplay() {
    document.getElementById("display").value = "";
}
