const grid = document.getElementById("grid");
const colorPicker = document.getElementById("color");
const sizeSelect = document.getElementById("size");
const message = document.getElementById("message");

const EMPTY = "#ffffff";

let size = 16;
let pixels = [];
let history = [];
let tool = "pen";
let drawing = false;

// ---------- setting up the grid ----------

function makeNewGrid() {
  pixels = new Array(size * size).fill(EMPTY);
  history = [];
  drawGrid();
}

function drawGrid() {
  grid.innerHTML = "";
  grid.style.gridTemplateColumns = "repeat(" + size + ", 1fr)";
  grid.style.gridTemplateRows = "repeat(" + size + ", 1fr)";

  for (let i = 0; i < pixels.length; i++) {
    const box = document.createElement("div");
    box.className = "box";
    box.dataset.index = i;
    box.style.background = pixels[i];
    grid.appendChild(box);
  }
}

function setPixel(i, color) {
  pixels[i] = color;
  grid.children[i].style.background = color;
}

function showMessage(text) {
  message.textContent = text;
  setTimeout(() => {
    message.textContent = "";
  }, 2000);
}

// ---------- drawing ----------

function paint(i) {
  if (tool === "eraser") {
    setPixel(i, EMPTY);
  } else {
    setPixel(i, colorPicker.value);
  }
}

function floodFill(start) {
  const oldColor = pixels[start];
  const newColor = colorPicker.value;
  if (oldColor === newColor) return;

  const stack = [start];

  while (stack.length > 0) {
    const i = stack.pop();
    if (pixels[i] !== oldColor) continue;

    setPixel(i, newColor);

    const x = i % size;
    const y = Math.floor(i / size);

    if (x > 0) stack.push(i - 1);
    if (x < size - 1) stack.push(i + 1);
    if (y > 0) stack.push(i - size);
    if (y < size - 1) stack.push(i + size);
  }
}

function saveHistory() {
  history.push(pixels.slice());
  if (history.length > 30) history.shift();
}

// pointer events work for both mouse and touch
grid.addEventListener("pointerdown", (e) => {
  const box = e.target.closest(".box");
  if (!box) return;
  e.preventDefault();

  saveHistory();
  const i = Number(box.dataset.index);

  if (tool === "fill") {
    floodFill(i);
    return;
  }

  drawing = true;
  paint(i);
});

grid.addEventListener("pointermove", (e) => {
  if (!drawing) return;
  const el = document.elementFromPoint(e.clientX, e.clientY);
  if (el && el.classList.contains("box")) {
    paint(Number(el.dataset.index));
  }
});

document.addEventListener("pointerup", () => {
  drawing = false;
});

// ---------- tool buttons ----------

function chooseTool(name) {
  tool = name;
  document.getElementById("pen").classList.remove("active");
  document.getElementById("eraser").classList.remove("active");
  document.getElementById("fill").classList.remove("active");
  document.getElementById(name).classList.add("active");
}

document.getElementById("pen").onclick = () => chooseTool("pen");
document.getElementById("eraser").onclick = () => chooseTool("eraser");
document.getElementById("fill").onclick = () => chooseTool("fill");

// picking a colour switches back to the pen automatically
colorPicker.addEventListener("input", () => {
  if (tool === "eraser") chooseTool("pen");
});

document.getElementById("undo").onclick = () => {
  if (history.length === 0) {
    showMessage("Nothing to undo");
    return;
  }
  pixels = history.pop();
  drawGrid();
};

document.getElementById("clear").onclick = () => {
  saveHistory();
  pixels = new Array(size * size).fill(EMPTY);
  drawGrid();
};

document.getElementById("gridToggle").onclick = () => {
  grid.classList.toggle("no-lines");
};

sizeSelect.onchange = () => {
  size = Number(sizeSelect.value);
  makeNewGrid();
};

// ---------- save and load ----------

document.getElementById("save").onclick = () => {
  const data = { size: size, pixels: pixels };
  localStorage.setItem("pixelArt", JSON.stringify(data));
  showMessage("Saved");
};

document.getElementById("load").onclick = () => {
  const saved = localStorage.getItem("pixelArt");
  if (!saved) {
    showMessage("No saved drawing found");
    return;
  }
  const data = JSON.parse(saved);
  size = data.size;
  pixels = data.pixels;
  sizeSelect.value = size;
  history = [];
  drawGrid();
  showMessage("Loaded");
};

// ---------- download as PNG ----------

document.getElementById("download").onclick = () => {
  const scale = 20; // each pixel becomes 20 x 20 in the image
  const canvas = document.createElement("canvas");
  canvas.width = size * scale;
  canvas.height = size * scale;
  const ctx = canvas.getContext("2d");

  for (let i = 0; i < pixels.length; i++) {
    const x = i % size;
    const y = Math.floor(i / size);
    ctx.fillStyle = pixels[i];
    ctx.fillRect(x * scale, y * scale, scale, scale);
  }

  const link = document.createElement("a");
  link.download = "my-pixel-art.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
};

// start the app
makeNewGrid();
