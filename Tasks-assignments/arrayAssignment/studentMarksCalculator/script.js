let inputTextEl = document.querySelector("#inputText")
let resultTextEl = document.querySelector("#resultText")

let marks = []

function addMarks(){
    marks.push(Number(inputTextEl.value))
    inputTextEl.value = ""
    console.log(marks)
}
function calculate(){
    let sum = 0
    len = marks.length
    marks.forEach((mark) => {
        sum += mark;
    });
    average = sum/len

    let highest = Math.max(...marks);
    let lowest = Math.min(...marks);

    resultTextEl.value =
        "Total Marks: " + sum +
        "\nAverage Marks: " + average +
        "\nHighest Marks: " + highest +
        "\nLowest Marks: " + lowest;
    console.log(sum)
}

function reset(){
    marks = [];
    resultTextEl.value = "";
}