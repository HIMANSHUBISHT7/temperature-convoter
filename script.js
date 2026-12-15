document.getElementById('convert').onclick = tempConvert;
document.getElementById('clear').onclick = clearForm;

const celsiusBox = document.getElementById('celsius');
const fahrenheitBox = document.getElementById('fahrenheit');
const message = document.getElementById('message');

function tempConvert() {
    message.textContent = '';
    // Celsius wins if both boxes are filled; otherwise convert whichever box has a value
    const fromCelsius = celsiusBox.value.trim() !== '';
    const typed = (fromCelsius ? celsiusBox : fahrenheitBox).value.trim();
    const value = Number(typed);
    if (typed === '' || Number.isNaN(value)) {
        message.textContent = typed === '' ? 'Enter a temperature in one of the boxes.'
                                           : `"${typed}" is not a number.`;
        return;
    }
    if (fromCelsius) {
        fahrenheitBox.value = (value * 1.8 + 32).toFixed(1);
        celsiusBox.value = value.toFixed(1);
    } else {
        celsiusBox.value = ((value - 32) / 1.8).toFixed(1);
        fahrenheitBox.value = value.toFixed(1);
    }
}

function clearForm() {
    celsiusBox.value = '';
    fahrenheitBox.value = '';
    message.textContent = '';
}
