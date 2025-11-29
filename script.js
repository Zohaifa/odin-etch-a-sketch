function createGrid(){
    const container = document.querySelector("#container");
    for(let i = 0; i<16; i++){
        const row = createRow();
        container.appendChild(row);
    }
}

function createRow(){
    const row = document.createElement('div')
    row.classList.add('row');
    for(let i = 1; i<=16; i++){
        const box = document.createElement('div');
        box.classList.add('box');
        row.appendChild(box);
    }
    return row;
}


createGrid();
