function gridSize(size){
    const container = document.querySelector('#container');
    container.innerHTML = ''; //clear previous grid
    const divGrid = [];
    const cellPercentage = 100 / size; //ensure it wraps
    for(let row =0; row < size; row++){
        divGrid[row] = [];
        for(let col =0; col < size; col++){
            const div = document.createElement('div');
            div.classList.add('cell');
            div.style.width = `${cellPercentage}%`;
            div.style.height = `${cellPercentage}%`;
            divGrid[row][col] = div;
            container.appendChild(div);
        }
    }
    return divGrid;
}

document.querySelectorAll('.cell').forEach((cell) => { 
    cell.addEventListener('mouseenter', () => {
    element.style.backgroundColor = getRandomColor();
    });
});
gridSize(22);


