
function convertTemperature() {
    const input = document.getElementById("temperature").value;
    const fromUnit = document.getElementById("fromUnit").value;
    const toUnit = document.getElementById("toUnit").value;
    const result = document.getElementById("result");

    if (input.trim() === "") {
        result.textContent = "Please enter a temperature!";
        return;
    }

    const temperature = Number(input);

    if (!Number.isFinite(temperature)) {
        result.textContent = "Please enter a valid number!";
        return;
    }

    if (fromUnit === "Kelvin" && temperature < 0) {
        result.textContent = "Kelvin cannot be below 0!";
        return;
    }

    let celsius;

    // Convert input to Celsius
    if (fromUnit === "Celsius") {
        celsius = temperature;
    } else if (fromUnit === "Fahrenheit") {
        celsius = (temperature - 32) * 5 / 9;
    } else {
        celsius = temperature - 273.15;
    }

    if (celsius < -273.15) {
        result.textContent = "Temperature cannot be below absolute zero!";
        return;
    }

    let converted;

    // Convert Celsius to selected unit
    if (toUnit === "Celsius") {
        converted = celsius;
    } else if (toUnit === "Fahrenheit") {
        converted = (celsius * 9 / 5) + 32;
    } else {
        converted = celsius + 273.15;
    }

    result.textContent =
        `${converted.toFixed(2)} ${getSymbol(toUnit)}`;
}

function getSymbol(unit) {
    if (unit === "Celsius") return "°C";
    if (unit === "Fahrenheit") return "°F";
    return "K";
}

function resetConverter() {
    document.getElementById("temperature").value = "";
    document.getElementById("fromUnit").value = "Celsius";
    document.getElementById("toUnit").value = "Fahrenheit";
    document.getElementById("result").textContent =
        "Your result will appear here";
}
