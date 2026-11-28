const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
const drawBtn = document.getElementById('drawBtn');
const eraseBtn = document.getElementById('eraseBtn');
const undoBtn = document.getElementById('undoBtn');
const clearBtn = document.getElementById('clearBtn');
const stampBtn = document.getElementById('stampBtn');

const sizeInput = document.getElementById('sizeInput');
const colorInput = document.getElementById('colorInput');

canvas.width = 800;
canvas.height = 500;

ctx.lineCap = 'round';

let mode = 'draw';
let lastClicked = null;
const history = [];

function draw(from, to) {
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(to.x, to.y);
    ctx.stroke();
}

function saveState(){
    history.push(ctx.getImageData(0, 0, canvas.width, canvas.height));
}

function setMode(newMode){
    mode = newMode;
    drawBtn.classList.toggle('active', mode === 'draw');
    eraseBtn.classList.toggle('active', mode === 'erase');
    stampBtn.classList.toggle('active', mode === 'stamp');
}

function placeStamp(x, y){
    ctx.fillStyle = colorInput.value;
    ctx.font = sizeInput.value * 2 + 'px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('★', x, y);
}

function undo(){
    if(history.length === 0){
        return;
    }
    ctx.putImageData(history.pop(), 0, 0);
}

function clearCanvas(){
    saveState();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}

canvas.addEventListener('mousedown', event => {
    saveState();
    if(mode === 'stamp'){
        placeStamp(event.offsetX, event.offsetY);
        return;
    }

    lastClicked = { x: event.offsetX, y: event.offsetY };
    ctx.lineWidth = sizeInput.value;

    if(mode === 'erase'){
        ctx.strokeStyle = 'white';
    }else{
        ctx.strokeStyle = colorInput.value;
    }

    ctx.beginPath();
    draw(lastClicked, lastClicked);
});

canvas.addEventListener('mousemove', event =>{
    if(!lastClicked){
        return;
    }

    const curClicked = { x: event.offsetX, y: event.offsetY };
    draw(lastClicked, curClicked);
    lastClicked = curClicked;
});

canvas.addEventListener('mouseup', () => { 
    lastClicked = null;
});

canvas.addEventListener('mouseleave', () => {
    lastClicked = null;
});

drawBtn.addEventListener('click', () => setMode('draw'));
eraseBtn.addEventListener('click', () => setMode('erase'));
stampBtn.addEventListener('click', () => setMode('stamp'));
undoBtn.addEventListener('click', undo);
clearBtn.addEventListener('click', clearCanvas);