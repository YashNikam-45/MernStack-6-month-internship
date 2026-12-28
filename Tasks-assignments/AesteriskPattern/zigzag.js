let n = 9;
let row = "";

for (let i = 1; i <= 3; i++) {
    row = "";

    for (let j = 1; j <= n; j++) {

        if (
            (i + j) % 4 === 0 ||
            (i === 2 && j % 4 === 0)
        ) {
            row += "* ";
        } else {
            row += "  ";
        }
    }

    console.log(row);
}