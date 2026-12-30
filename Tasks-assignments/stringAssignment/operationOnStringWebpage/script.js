const inputTxtEl = document.querySelector("#inputTxt");
const shownResultEl = document.querySelector("#shownResult");

// Get input
function getInput() {
    return inputTxtEl.value;
}

// 1. Count Vowels
function checkVowels() {
    let string = getInput();
    let count = 0;
    let vowels = "aeiouAEIOU";

    for (let i = 0; i < string.length; i++) {
        if (vowels.includes(string[i])) {
            count++;
        }
    }

    shownResultEl.innerHTML = count;
}

// 2. Count Consonants
function checkconsonents() {
    let string = getInput();
    let count = 0;

    for (let i = 0; i < string.length; i++) {
        let char = string[i];

        if (/[a-z]/i.test(char) && !"aeiouAEIOU".includes(char)) {
            count++;
        }
    }

    shownResultEl.innerHTML = count;
}

// 3. Count Spaces
function countSpaces() {
    let string = getInput();
    let count = 0;

    for (let i = 0; i < string.length; i++) {
        if (string[i] === " ") {
            count++;
        }
    }

    shownResultEl.innerHTML = count;
}

// 4. Count New Lines
function countNewlines() {
    let string = getInput();
    let count = (string.match(/\n/g) || []).length;

    shownResultEl.innerHTML = count;
}

// 5. Convert to Lowercase
function smallCase() {
    let string = getInput();
    shownResultEl.innerHTML = string.toLowerCase();
}

// 6. Capitalize First Letter
function capitalize() {
    let string = getInput();

    let result = string.charAt(0).toUpperCase() + string.slice(1);

    shownResultEl.innerHTML = result;
}

// 7. Title Case
function titleCase() {
    let string = getInput();

    let result = string.toLowerCase().replace(/\b\w/g, char => char.toUpperCase());

    shownResultEl.innerHTML = result;
}

// 8. Check Palindrome
function checkPallindrome() {
    let string = getInput().toLowerCase().replace(/[^a-z0-9]/g, "");

    let reverse = string.split("").reverse().join("");

    if (string === reverse) {
        shownResultEl.innerHTML = "Palindrome";
    } else {
        shownResultEl.innerHTML = "Not Palindrome";
    }
}

// 9. Extract First Word
function ExtractFword() {
    let string = getInput().trim();

    let result = string.split(/\s+/)[0] || "";

    shownResultEl.innerHTML = result;
}

// 10. Replace Spaces
function replaceSpaces() {
    let string = getInput();

    let result = string.replaceAll(" ", "-");

    shownResultEl.innerHTML = result;
}

// 11. Reverse String
function reverse() {
    let string = getInput();

    let result = string.split("").reverse().join("");

    shownResultEl.innerHTML = result;
}

// 12. Sort Words
function sortWords() {
    let string = getInput().trim();

    let result = string.split(/\s+/).filter(Boolean).sort().join(" ");

    shownResultEl.innerHTML = result;
}