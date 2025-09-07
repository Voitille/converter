const mileToKm = 1.60934;
const kmToMile = 0.621371;
const poundToKg = 0.453592;
const kgToPound = 2.20462;
const gallonToLitre = 3.78541;
const litreToGallon = 0.264172;

function convertUnits() {
    const input = parseFloat(document.getElementById("inputValue").value);
    const select = document.querySelector("select");
    const conversion = select.value;
    let result = "";

    if (isNaN(input)) {
        result = "Please enter a valid number.";
    } else if (conversion === "Miles to Km") {
        result = (input * mileToKm).toFixed(3) + " Km";
    } else if (conversion === "Km to Miles") {
        result = (input * kmToMile).toFixed(3) + " Miles";
    } else if (conversion === "Pound to Kg") {
        result = (input * poundToKg).toFixed(3) + " Kg";
    } else if (conversion === "Kg to Pound") {
        result = (input * kgToPound).toFixed(3) + " Pound";
    } else if (conversion === "Gallon to Litre") {
        result = (input * gallonToLitre).toFixed(3) + " Litre";
    } else if (conversion === "Litre to Gallon") {
        result = (input * litreToGallon).toFixed(3) + " Gallon";
    } else {
        result = "No conversion available.";
    }

    document.getElementById("output").innerText = result;
}
