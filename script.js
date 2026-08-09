const container = document.querySelector("#container");
const changeButton = document.querySelector('#size-change-btn')

function removeChildNodes(parent){
    while(parent.firstChild){
        parent.remove(parent.firstChild);  
    }
}

function createGrid(n){    
    container.innerHTML = '';
    for(let i = 0; i<n; i++){
        const row = createRow(n);
        container.appendChild(row);
    }
}

function createRow(n){
    const row = document.createElement('div')
    row.classList.add('row');
    for(let i = 1; i<=n; i++){
        const box = document.createElement('div');
        box.classList.add('box');
        row.appendChild(box);
        box.style.width = `${100/n}%`;
        box.style.height = `${100/n}vh`;
        //adding hover effect
        box.addEventListener('mouseover', (e) => {
            let x = Math.random()*255;
            let y = Math.random()*255;
            let z = Math.random()*255;
            box.style.backgroundColor = `rgb(${x}, ${y}, ${z})`;
        })
    }
    return row;
}

createGrid(16);

changeButton.addEventListener('click', (e) => {
    let gridSize = prompt('Size of the Grid: ');
    if(gridSize <= 100)
        createGrid(gridSize);
    else
        alert('Grid Size must be smaller than 100');
    
})
