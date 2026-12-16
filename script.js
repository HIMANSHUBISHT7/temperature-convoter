document.getElementById('form').addEventListener('submit', (event) => {
    event.preventDefault(); // stay on the page
    tempConvert();
});
document.getElementById('clear').onclick = clearForm;

const celsiusBox = document.getElementById('celsius');
const fahrenheitBox = document.getElementById('fahrenheit');
const message = document.getElementById('message');

// entering a box selects its number, so typing replaces it (after the click has placed the cursor)
for (const box of [celsiusBox, fahrenheitBox]) box.onfocus = () => setTimeout(() => box.select());

// typing in one box empties the other, so it is always clear which value to convert
celsiusBox.oninput = () => { fahrenheitBox.value = ''; message.textContent = ''; };
fahrenheitBox.oninput = () => { celsiusBox.value = ''; message.textContent = ''; };

function tempConvert() {
    message.textContent = '';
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
