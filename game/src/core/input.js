// Collect keyboard and pointer state for immediate simulation-frame controls.
const down = new Set();
const pressed = new Set();
const pointer = { x: 640, y: 430, held: false, released: false };

export function installInput(canvas) {
  window.addEventListener("keydown", (event) => {
    const key = event.key.toLowerCase();
    if (!down.has(key)) pressed.add(key);
    down.add(key);
    if ([" ", "arrowleft", "arrowright"].includes(key)) event.preventDefault();
  });
  window.addEventListener("keyup", (event) => {
    down.delete(event.key.toLowerCase());
  });
  const locate = (event) => {
    const rect = canvas.getBoundingClientRect();
    pointer.x = (event.clientX - rect.left) * 1280 / rect.width;
    pointer.y = (event.clientY - rect.top) * 800 / rect.height;
  };
  canvas.addEventListener("pointermove", locate);
  canvas.addEventListener("pointerdown", (event) => {
    locate(event); pointer.held = true; canvas.setPointerCapture(event.pointerId);
  });
  canvas.addEventListener("pointerup", (event) => {
    locate(event); pointer.held = false; pointer.released = true;
  });
}

export function held(key) { return down.has(key); }
export function tapped(key) { return pressed.has(key); }
export function pointerState() { return pointer; }
export function endInputFrame() { pressed.clear(); pointer.released = false; }

export function scriptInputFrame({ keys = [], x = pointer.x, y = pointer.y, held: isHeld = false, released = false } = {}) {
  down.clear(); pressed.clear();
  for (const key of keys) { down.add(key); pressed.add(key); }
  pointer.x = x; pointer.y = y; pointer.held = isHeld; pointer.released = released;
}
