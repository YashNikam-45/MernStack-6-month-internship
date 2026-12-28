let n = 3;

for (let i = 1; i <= n; i++) {
    let row = "";

    // Spaces
    for (let j = 1; j <= n - i; j++) {
        row += "  ";
    }

    // Numbers
    for (let k = 1; k <= i; k++) {
        row += i + "  ";
    }

    console.log(row);
}