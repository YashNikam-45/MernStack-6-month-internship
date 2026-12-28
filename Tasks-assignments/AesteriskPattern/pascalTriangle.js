let n = 5;

for (let i = 0; i < n; i++) {
    let row = "";
    let num = 1;

    // Spaces
    for (let j = 0; j < n - i; j++) {
        row += " ";
    }

    // Numbers
    for (let k = 0; k <= i; k++) {
        row += num + " ";
        num = num * (i - k) / (k + 1);
    }

    console.log(row);
}