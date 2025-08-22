console.log("Hi, Mom!");
let gridDim = 16;

const input = document.querySelector("input#gridInput");
const btnGridInput = document.querySelector("#btnGridInput");
const grid = document.querySelector(".grid");
const color = document.querySelector(".cell");

function drawGrid(dim) {
    if (dim>0 && dim<=100) {
    
        for (let i=1; i<=dim; i++) {
            const row = document.createElement("div");
            row.classList.add("row");
            grid.appendChild(row);
            for (let j=1; j<=dim; j++) {
                let cell = document.createElement("div");
                cell.classList.add("cell");
                row.appendChild(cell);
            }
        }
    } else {
        alert("Please enter a number from 1 to 100");
    }
}

function update() {
    gridDim = Number(input.value);
    input.value = "";
    grid.innerHTML = "";
    drawGrid(gridDim);
}

btnGridInput.addEventListener("click", () => {
    update();
});

input.addEventListener("keyup", (e) => {
    if (e.key === "Enter") {
        update();
        input.focus();
    }
});

drawGrid(gridDim);

grid.addEventListener("mouseover", (e) => {
    let opacity = Number(e.target.style.opacity);
    if (opacity < 1) {
        opacity += 0.2;
        e.target.style.opacity = opacity;
    }
    grid.style.opacity = 1;
});
