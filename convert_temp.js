// Create a simple web page that allows the user to convert temperatures
// and an input field to enter the temperature value. When the user clicks OK,
// convert the temperature to the selected unit and display the result
// the option to chose the unit should be done with an if statement
// and the calculations should be done with functions for each conversion
// which are used in the if statement.
// there needs to be a convert function in the alert
// and if there is invalid input show an error message below the convert button
"use strict";

const getElement = selector => document.querySelector(selector);

const convertToCelsius = fahrenheit => ((fahrenheit - 32) * 5) / 9;
const convertToFahrenheit = celsius => (celsius * 9) / 5 + 32;





const labelUpdate = () => {
  if (getElement('#to_celsius').checked) {
    getElement('#degree_label_1').textContent = 'Enter F degrees:';
    getElement('#degree_label_2').textContent = 'Degrees Celsius';
  } else if (getElement('#to_fahrenheit').checked) {
    getElement('#degree_label_1').textContent = 'Enter C degrees:';
    getElement('#degree_label_2').textContent = 'Degrees Fahrenheit';
  };

  getElement('#message').textContent = '';
  getElement('#degrees_entered').value = '';
  getElement('#degrees_computed').value = '';
}

const convertTemp = () => {
  const degreeInput = getElement('#degrees_entered').value.trim();
  const errorMessage = getElement('#message');
  const output = getElement('#degrees_computed');

  if (degreeInput === '' || isNaN(degreeInput)) {
    errorMessage.textContent = 'Please enter a valid number';
    output.value = '';
    return;
  }

  errorMessage.textContent = '';
  const degrees = parseFloat(degreeInput);
  let convertedTemp;

  if (getElement('#to_celsius').checked) {
    convertedTemp = convertToCelsius(degrees).toFixed(2);
  } else {
    convertedTemp = convertToFahrenheit(degrees).toFixed(2);
  }

  output.value = convertedTemp;
};

window.addEventListener('DOMContentLoaded', () => {
  getElement('#convert').addEventListener('click', convertTemp);
  getElement('#to_celsius').addEventListener('change', labelUpdate);
  getElement('#to_fahrenheit').addEventListener('change', labelUpdate);
});

