'use strict';

const UNITS = Object.freeze({
  celsius: { minimum: -273.15, symbol: '°C' },
  fahrenheit: { minimum: -459.67, symbol: '°F' },
  kelvin: { minimum: 0, symbol: 'K' }
});

// Pure calculation: validate first, convert without rounding intermediate values.
function convertTemperature(rawValue, sourceUnit) {
  const text = String(rawValue).trim();
  const unit = UNITS[sourceUnit];
  if (!Object.hasOwn(UNITS, sourceUnit)) throw new Error('Choose Celsius, Fahrenheit, or Kelvin.');
  if (text === '') throw new Error('Enter a temperature to convert.');
  if (!/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(text)) {
    throw new Error('Enter a valid number, such as 25, -10, or 36.5.');
  }
  const value = Number(text);
  if (!Number.isFinite(value)) throw new Error('Enter a finite temperature value.');
  if (value < unit.minimum) throw new Error('Temperature cannot be below absolute zero (' + unit.minimum + ' ' + unit.symbol + ').');

  let celsius;
  if (sourceUnit === 'fahrenheit') celsius = (value - 32) / 1.8;
  else if (sourceUnit === 'kelvin') celsius = value - 273.15;
  else celsius = value;

  const results = {
    celsius,
    fahrenheit: celsius * 1.8 + 32,
    // This equivalent expression avoids a tiny negative result at -459.67°F.
    kelvin: sourceUnit === 'fahrenheit' ? (value + 459.67) / 1.8 : celsius + 273.15
  };
  results[sourceUnit] = value;
  if (!Object.values(results).every(Number.isFinite)) throw new Error('This value is too large to convert. Try a smaller number.');
  return results;
}

function formatTemperature(value) {
  // Avoid displaying -0.00 for tiny values that round to zero.
  const rounded = Math.abs(value) < 0.005 ? 0 : value;
  return rounded.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
    useGrouping: false
  });
}

const form = document.querySelector('#converter-form');
const temperatureInput = document.querySelector('#temperature');
const unitSelect = document.querySelector('#source-unit');
const errorMessage = document.querySelector('#error-message');
const resultSummary = document.querySelector('#result-summary');
const resultFields = Object.fromEntries(Object.keys(UNITS).map(unit => [unit, document.querySelector('#' + unit + '-result')]));

function clearError() {
  errorMessage.textContent = '';
  errorMessage.hidden = true;
  temperatureInput.removeAttribute('aria-invalid');
}

function clearResults(message = 'Your converted temperatures will appear here.') {
  Object.values(resultFields).forEach(field => { field.textContent = '—'; });
  resultSummary.textContent = message;
}

function readTemperature() {
  if (temperatureInput.validity.badInput) throw new Error('Enter a valid number, such as 25, -10, or 36.5.');
  return convertTemperature(temperatureInput.value, unitSelect.value);
}

function showError(message) {
  errorMessage.textContent = message;
  errorMessage.hidden = false;
  temperatureInput.setAttribute('aria-invalid', 'true');
}

function showConversion() {
  clearError();
  try {
    const results = readTemperature();
    Object.entries(results).forEach(([unit, value]) => { resultFields[unit].textContent = formatTemperature(value); });
    resultSummary.textContent = 'Converted ' + Object.entries(results).map(([unit, value]) => formatTemperature(value) + ' ' + UNITS[unit].symbol).join(' = ');
  } catch (error) {
    clearResults('Correct the input to see your converted temperatures.');
    showError(error.message);
    temperatureInput.focus();
  }
}

form.addEventListener('submit', event => {
  event.preventDefault();
  showConversion();
});

// Recheck the limit as the user types or switches scales, without moving focus.
function validateEdit() {
  clearResults();
  clearError();
  if (temperatureInput.value === '' && !temperatureInput.validity.badInput) return;
  try {
    readTemperature();
  } catch (error) {
    showError(error.message);
  }
}

temperatureInput.addEventListener('input', validateEdit);
unitSelect.addEventListener('change', validateEdit);

form.addEventListener('reset', event => {
  event.preventDefault();
  temperatureInput.value = '';
  unitSelect.value = 'celsius';
  clearError();
  clearResults();
  temperatureInput.focus();
});

document.querySelectorAll('[data-example]').forEach(button => {
  button.addEventListener('click', () => {
    temperatureInput.value = button.dataset.example;
    unitSelect.value = 'celsius';
    showConversion();
  });
});
