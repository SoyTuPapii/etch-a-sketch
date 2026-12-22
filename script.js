function gridSize(size){
    container.innerHTML = ''; //clear previous grid
    const cellPercentage = 100 / size; //ensure it wraps

    for(let i =0; i< size* size; i++){
        const div = document.createElement('div');
        div.classList.add('cell');
        div.style.width = `${cellPercentage}%`;
        div.style.height = `${cellPercentage}%`;

        div.addEventListener('mouseenter', () => {
            div.style.backgroundColor = getRandomColor();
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
    penToggle = !penToggle;
});

rainbowBtn.addEventListener("click", (event) => {
    rainbowToggle = !rainbowToggle;
});

eraserBtn.addEventListener("click", (event) => {
    eraseToggle = !eraseToggle;
});

clearBtn.addEventListener("click", (event) => {
    gridSize(currentGridSize);
});

document.querySelectorAll('.cell').forEach((cell) => { 
    cell.addEventListener('mouseenter', () => {
        cell.style.backgroundColor = getRandomColor();
    });
});

function getCurrentColor() {
    if(penToggle) return getPenColor();
    else if(rainbowToggle) return getRandomColor();
    else if(eraseToggle) return `#ffffff`;
}

function getRandomColor(){
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r},${g},${b})`;
}

function getPenColor() {

}



gridSize(16); //initial call