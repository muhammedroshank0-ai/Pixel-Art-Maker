Pixel Art Maker

i made this pixel art maker with html, css and js. i am roshan and my english is not that good, so i wrote this simply the way i talk. this is a small browser drawing thing where you can pick a color and draw boxes like old pixel art. it works on computer mouse and also on phone touch.

grid size:
you can change between 8x8, 16x16 and 32x32. when you change the size it makes a fresh grid and clears old history.

tools:
pen draws the color you picked in the color box. if you are using eraser and you pick a new color it switches back to pen automatically.
eraser puts white color back on that box.
fill is bucket fill. it checks the color of the box you tapped and fills connected boxes of that same color using a stack loop so it does not freeze easily.
undo brings back the old state. it keeps up to 30 steps in history. if nothing is left it shows nothing to undo.
clear wipes the whole grid back to white after saving history so you can undo it.

view and saving:
grid on/off toggles the lines on the boxes using a class so you can see how the art looks without borders.
save stores the grid size and pixel array in localStorage under pixelArt.
load reads it back from localStorage and puts the size dropdown and grid back. if nothing is saved it shows a message.
download png makes a hidden canvas, scales each pixel to 20x20, draws every box, and downloads my-pixel-art.png.

how it works inside:
pixels array holds the color of every box in one flat list. pointerdown, pointermove and pointerup handle drawing, and touch-action none stops the phone screen from scrolling while dragging.

known issues:
still learning js so there can be bugs. maybe undo after loading or big grids can feel slow because drawGrid rebuilds divs.
