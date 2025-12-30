const canvas = document.getElementById("canvas");

const ctx = canvas.getContext("2d");

const colorPicker = document.getElementById("colorPicker");
const brushSize = document.getElementById("brushSize");
const clearBtn = document.getElementById("clearBtn");
const eraser = document.getElementById("eraser");
const save = document.getElementById("Save");
const hamburger = document.getElementById("hamburger");
const toolbar = document.querySelector("toolbar");

let isDrawing = false;
let isErasing = false;
let lastX = 0;
let lastY = 0;

hamburger.addEventListener('click', () =>{
  if (toolbar.style.display == 'flex'){
    toolbar.style.display = 'none';
  }
  else {
    toolbar.style.display = 'flex';
  }
})

canvas.addEventListener("mousedown", (e) => {
  isDrawing = true;
  lastX = e.offsetX;
  lastY = e.offsetY;
});

canvas.addEventListener("mousemove", (e) => {
  if (!isDrawing) return;

  ctx.beginPath();
  ctx.moveTo(lastX, lastY);
  ctx.lineTo(e.offsetX, e.offsetY);

  ctx.strokeStyle = isErasing ? "white" : colorPicker.value;
  ctx.lineWidth = brushSize.value;
  ctx.lineCap = "round";

  ctx.stroke();

  lastX = e.offsetX;
  lastY = e.offsetY;
});

canvas.addEventListener("mouseup", () => (isDrawing = false));
canvas.addEventListener("mouseleave", () => (isDrawing = false));

clearBtn.addEventListener("click", () => {
  const choice = confirm("Are you sure?");
  if (choice) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
});

eraser.addEventListener("click", () => {
  isErasing = !isErasing;
  if (isErasing) {
    eraser.style.backgroundColor = "rgb(255, 170, 184)";
  } else {
    eraser.style.backgroundColor = "rgb(255, 223, 228)";
  }
});

save.addEventListener("click", async () => {
  try {
    const blob = await new Promise((resolve) =>
      canvas.toBlob(resolve, "image/png")
    );

    const handle = await window.showSaveFilePicker({
      suggestedName: "drawing.png",
      types: [{ description: "PNG Image", accept: { "image/png": [".png"] } }],
    });

    const writable = await handle.createWritable();
    await writable.wrtie(blob);
    await writable.close();
    alert("Saved Successfully!");
  } catch (err) {
    console.error(err);
    alert("Failed to save the drawing. Try again!");
  }
});
