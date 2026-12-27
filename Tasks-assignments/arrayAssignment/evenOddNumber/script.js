
let numbers = [];

let numberInputEl = document.getElementById("numberInput");
let errorMessageEl = document.getElementById("errorMessage");

let originalArrayEl = document.getElementById("originalArray");
let evenNumbersEl = document.getElementById("evenNumbers");
let oddNumbersEl = document.getElementById("oddNumbers");

function addNumber() {
    let inputValue = numberInputEl.value.trim();
    let number = Number(inputValue);

    if (inputValue === "" || !Number.isInteger(number)) {
        errorMessageEl.textContent = "Please enter a valid whole number.";
        return;
    }

    errorMessageEl.textContent = "";

    numbers.push(number);

    numberInputEl.value = "";

    displayNumbers(numbers, originalArrayEl);

    evenNumbersEl.innerHTML = "";
    oddNumbersEl.innerHTML = "";
}

function displayNumbers(array, element) {
    element.innerHTML = "";

    array.forEach((number) => {
        let spanEl = document.createElement("span");

        spanEl.textContent = number;
        spanEl.className = "badge bg-light text-dark rounded-pill me-2";

        element.appendChild(spanEl);
    });
}

function oddNumber() {
    let oddArray = numbers.filter((number) => number % 2 !== 0);

    displayNumbers(oddArray, oddNumbersEl);
}

function evenNumber() {
    let evenArray = numbers.filter((number) => number % 2 === 0);

    displayNumbers(evenArray, evenNumbersEl);
}

function clearArray() {
    numbers = [];

    numberInputEl.value = "";
    errorMessageEl.textContent = "";

    originalArrayEl.innerHTML = "";
    evenNumbersEl.innerHTML = "";
    oddNumbersEl.innerHTML = "";
}
