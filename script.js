function gridSize(size){
    const container = document.querySelector('#container');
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

gridSize(16);

document.querySelectorAll('.cell').forEach((cell) => { 
    cell.addEventListener('mouseenter', () => {
        cell.style.backgroundColor = getRandomColor();
    });
});

function getRandomColor(){
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r},${g},${b})`;
}


