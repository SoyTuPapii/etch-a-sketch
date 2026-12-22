let isMouseDown = false;
document.addEventListener(`mousedown`, () => (isMouseDown = true)); //tracks when the mouse is clicked
document.addEventListener(`mouseup`, () => (isMouseDown = false));
function gridSize(size){
    container.innerHTML = ''; //clear previous grid
    const cellPercentage = 100 / size; //ensure it wraps

    for(let i =0; i< size* size; i++){
        const div = document.createElement('div');
        div.classList.add('cell');
        div.style.width = `${cellPercentage}%`;
        div.style.height = `${cellPercentage}%`;

        div.addEventListener('mousedown', () => {
            div.style.backgroundColor = getCurrentColor();
        });

        div.addEventListener('mouseenter', () => {
            if (isMouseDown)
                div.style.backgroundColor = getCurrentColor();
        });
        container.appendChild(div);
    }
}

const container = document.querySelector('#container');
const colorPicker = document.querySelector(`#color-picker`);
let currentColor = '#000000'; //default
let colorCode = document.querySelector(`#color-code`);

colorPicker.addEventListener(`input`, (event) => {
    currentColor = event.target.value;
    colorCode.innerHTML = currentColor;
});

//initialize buttons
const gridBtn = document.querySelector(`#grid-button`);
const penBtn = document.querySelector(`#pen`);
const rainbowBtn = document.querySelector(`#rainbow`);
const eraserBtn = document.querySelector(`#eraser`);
const clearBtn = document.querySelector(`#clear`);

const gridSlider = document.querySelector("#sizeSlider");
let currentGridSize = gridSlider.value;
let penToggle = true; //default
let rainbowToggle = false;
let eraseToggle = false;

gridSlider.addEventListener('input', (event) => {
    currentGridSize = event.target.value;
    gridSize(currentGridSize);

    //update grid squares
    const gridDim = document.getElementsByClassName(`grid-dimension`);
    for(const i of gridDim)
        i.innerHTML = currentGridSize;
})

gridBtn.addEventListener("click", (event) => {
    container.classList.toggle(`no-border`);
});

penBtn.addEventListener("click", (event) => {
    penToggle = true;
    rainbowToggle = false;
    eraseToggle = false;
    resetButtons();
    penBtn.innerHTML = '✔ Pen';
});

rainbowBtn.addEventListener("click", (event) => {
    rainbowToggle = true;
    penToggle = false;
    eraseToggle = false;
    resetButtons();
    rainbowBtn.innerHTML = '✔ Rainbow';
});

eraserBtn.addEventListener("click", (event) => {
    eraseToggle = true;
    penToggle = false;
    rainbowToggle = false;
    resetButtons();
    eraserBtn.innerHTML = '✔ Eraser';
});

clearBtn.addEventListener("click", (event) => {
    gridSize(currentGridSize);
    resetButtons();
});

function resetButtons(){
    penBtn.innerHTML = "Pen";
    rainbowBtn.innerHTML = "Rainbow";
    eraserBtn.innerHTML = "Eraser";
}

function getCurrentColor() {
    if(penToggle) return currentColor;
    else if(rainbowToggle) return getRandomColor();
    else if(eraseToggle) return `#ffffff`;
}

function getRandomColor(){
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r},${g},${b})`;
}

gridSize(16); //initial call