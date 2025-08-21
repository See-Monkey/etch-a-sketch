console.log("Hi, Mom!");
let gridDim = 16;

const input = document.querySelector("input#gridInput");
const btnGridInput = document.querySelector("#btnGridInput");
const grid = document.querySelector(".grid");




function drawGrid(dim) {
    for (i=1; i<=dim; i++) {
        const row = document.createElement("div");
        row.classList.add("row");
        grid.appendChild(row);
        for (j=1; j<=dim; j++) {
            const cell = document.createElement("div");
            cell.classList.add("cell");
            row.appendChild(cell);
        }
    }
}

drawGrid(gridDim);