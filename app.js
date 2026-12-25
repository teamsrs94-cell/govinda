'use strict';

const W = 1200, H = 800;
const $ = (id) => document.getElementById(id);
const bg = $('bg').getContext('2d');
const draw = $('draw').getContext('2d', { willReadFrequently: true });
const live = $('live').getContext('2d');   // holds the stroke being drawn

const TOOLS = ['Brush', 'Pencil', 'Sketch pen', 'Marker', 'Spray', 'Eraser', 'Fill', 'Line', 'Rectangle', 'Circle'];
const SIZES = [2, 4, 8, 12, 18, 26, 36, 50];   // brush no. 1 to 8
const COLOURS = ['#000000', '#616161', '#bdbdbd', '#ffffff', '#c62828', '#f44336', '#ff9800', '#ffeb3b',
  '#8bc34a', '#2e7d32', '#00bcd4', '#2196f3', '#1a237e', '#9c27b0', '#f48fb1', '#795548'];
const PENS = ['#111111', '#e53935', '#fb8c00', '#fdd835', '#7cb342', '#1b5e20',
  '#29b6f6', '#1e40af', '#8e24aa', '#ec407a', '#6d4c41', '#78909c'];

const state = { tool: 'Brush', size: SIZES[2], colour: '#000000' };
const undoStack = [], redoStack = [];

/* ---------- Side panels ---------- */
function makeButton(parent, cls, label, onClick) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = cls;
  b.title = label;
  b.setAttribute('aria-label', label);
  b.onclick = () => onClick(b);
  $(parent).appendChild(b);
  return b;
}

function mark(parent, chosen) {
  for (const b of $(parent).children) b.classList.toggle('on', b === chosen);
}

const toolButtons = {};
for (const name of TOOLS) {
  const b = makeButton('tools', 'tool', name, () => setTool(name));
  b.textContent = name;
  toolButtons[name] = b;
}

function setTool(name) {
  state.tool = name;
  mark('tools', toolButtons[name]);
  if (name !== 'Sketch pen') mark('pens', null);
}

SIZES.forEach((size, i) => {
  const b = makeButton('sizes', 'size', `Brush number ${i + 1}`, (btn) => {
    state.size = size;
    mark('sizes', btn);
  });
  const d = Math.min(size, 26);
  b.innerHTML = `<span><i style="width:${d}px;height:${d}px"></i></span>No. ${i + 1}`;
  if (size === state.size) b.classList.add('on');
});

function setColour(colour, chosen) {
  state.colour = colour;
  $('picker').value = colour;
  mark('colours', chosen);
  mark('pens', null);
  if (state.tool === 'Eraser') setTool('Brush');
}

COLOURS.forEach((c) => {
  const b = makeButton('colours', 'swatch', `Colour ${c}`, (btn) => setColour(c, btn));
  b.style.background = c;
  if (c === state.colour) b.classList.add('on');
});
$('picker').oninput = (e) => setColour(e.target.value, null);

PENS.forEach((c) => {
  const b = makeButton('pens', 'pen', `Sketch pen ${c}`, (btn) => {
    setColour(c, null);
    setTool('Sketch pen');
    mark('pens', btn);
  });
  b.style.setProperty('--c', c);
  b.innerHTML = '<b></b><i></i>';
});
setTool('Brush');

/* ---------- Background pictures (drawn by code, so no image files needed) ---------- */
function rect(g, c, x, y, w, h) { g.fillStyle = c; g.fillRect(x, y, w, h); }
function circle(g, c, x, y, r) { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); }
function shape(g, c, pts) {
  g.fillStyle = c; g.beginPath();
  pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
  g.closePath(); g.fill();
}

const BACKGROUNDS = {
  'Plain white': (g) => rect(g, '#fff', 0, 0, W, H),
  'Ruled paper': (g) => {
    rect(g, '#fffef7', 0, 0, W, H);
    for (let y = 80; y < H; y += 45) rect(g, '#b7cbe8', 0, y, W, 2);
    rect(g, '#e8a0a0', 100, 0, 2, H);
  },
  'Hills': (g) => {
    rect(g, '#cdeeff', 0, 0, W, H);
    circle(g, '#ffd54f', 980, 140, 75);
    shape(g, '#8d9db6', [[0, 560], [300, 220], [640, 560]]);
    shape(g, '#7b8ba3', [[380, 560], [760, 260], [1200, 560]]);
    rect(g, '#9ccc65', 0, 560, W, H - 560);
  },
  'Sea': (g) => {
    rect(g, '#ffe0b2', 0, 0, W, 430);
    circle(g, '#ff8a65', 600, 430, 120);
    rect(g, '#4fa3d1', 0, 430, W, 250);
    rect(g, '#f2d79b', 0, 680, W, 120);
  },
  'Night sky': (g) => {
    rect(g, '#16214a', 0, 0, W, H);
    for (let i = 0; i < 90; i++) circle(g, '#fff', (i * 397) % W, (i * 211) % 620, (i % 3) + 1);
    circle(g, '#fff6c2', 220, 160, 70);
    circle(g, '#16214a', 250, 140, 62);
    rect(g, '#0b1028', 0, 660, W, 140);
  },
  'Colour the house': (g) => {
    rect(g, '#fff', 0, 0, W, H);
    g.strokeStyle = '#222'; g.lineWidth = 6; g.lineJoin = 'round';
    g.strokeRect(330, 380, 440, 300);
    g.beginPath(); g.moveTo(290, 380); g.lineTo(550, 180); g.lineTo(810, 380); g.closePath(); g.stroke();
    g.strokeRect(500, 530, 100, 150);
    g.strokeRect(380, 450, 80, 80);
    g.strokeRect(640, 450, 80, 80);
    g.beginPath(); g.arc(1010, 150, 70, 0, Math.PI * 2); g.stroke();
    g.strokeRect(955, 500, 40, 180);
    g.beginPath(); g.arc(975, 420, 90, 0, Math.PI * 2); g.stroke();
    g.beginPath(); g.moveTo(0, 680); g.lineTo(W, 680); g.stroke();
  },
};

for (const [name, paint] of Object.entries(BACKGROUNDS)) {
  const b = makeButton('backgrounds', 'thumb', name, (btn) => {
    paint(bg);
    mark('backgrounds', btn);
  });
  const c = document.createElement('canvas');
  c.width = 90; c.height = 60;
  const g = c.getContext('2d');
  g.scale(90 / W, 60 / H);
  paint(g);
  b.appendChild(c);
}
BACKGROUNDS['Plain white'](bg);
mark('backgrounds', $('backgrounds').firstElementChild);

$('upload').onchange = (e) => {
  const file = e.target.files[0];
  e.target.value = '';
  if (!file) return;
  const url = URL.createObjectURL(file);
  const img = new Image();
  img.onload = () => {
    const s = Math.min(W / img.width, H / img.height);   // fit the whole photo
    BACKGROUNDS['Plain white'](bg);
    bg.drawImage(img, (W - img.width * s) / 2, (H - img.height * s) / 2, img.width * s, img.height * s);
    mark('backgrounds', null);
    URL.revokeObjectURL(url);
  };
  img.onerror = () => { URL.revokeObjectURL(url); alert('This file could not be opened as a picture.'); };
  img.src = url;
};

/* ---------- Undo and redo ---------- */
function remember() {
  undoStack.push(draw.getImageData(0, 0, W, H));
  if (undoStack.length > 25) undoStack.shift();
  redoStack.length = 0;
  refreshButtons();
}

function step(from, to) {
  if (stroke || !from.length) return;
  to.push(draw.getImageData(0, 0, W, H));
  draw.putImageData(from.pop(), 0, 0);
  refreshButtons();
}

function refreshButtons() {
  $('undo').disabled = !undoStack.length;
  $('redo').disabled = !redoStack.length;
}

$('undo').onclick = () => step(undoStack, redoStack);
$('redo').onclick = () => step(redoStack, undoStack);
document.addEventListener('keydown', (e) => {
  if (!(e.ctrlKey || e.metaKey)) return;
  const k = e.key.toLowerCase();
  if (k === 'z' && !e.shiftKey) { e.preventDefault(); step(undoStack, redoStack); }
  else if (k === 'y' || k === 'z') { e.preventDefault(); step(redoStack, undoStack); }
});

/* ---------- Drawing ---------- */
let stroke = null;

function point(e) {
  const r = $('live').getBoundingClientRect();
  return { x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height };
}

function setUp(g) {
  g.strokeStyle = g.fillStyle = stroke.colour;
  g.lineWidth = stroke.size;
  g.lineCap = stroke.tool === 'Marker' ? 'square' : 'round';
  g.lineJoin = 'round';
}

// How see-through each tool is
const ALPHA = { 'Pencil': 0.7, 'Marker': 0.4 };

function renderStroke() {
  const { tool, points } = stroke;
  const a = points[0], b = points[points.length - 1];
  live.clearRect(0, 0, W, H);
  setUp(live);
  if (tool === 'Pencil') live.lineWidth = Math.max(1, stroke.size / 3);
  if (tool === 'Sketch pen') live.lineWidth = Math.max(2, stroke.size * 0.6);
  live.beginPath();
  if (tool === 'Rectangle') {
    live.rect(a.x, a.y, b.x - a.x, b.y - a.y);
  } else if (tool === 'Circle') {
    live.ellipse((a.x + b.x) / 2, (a.y + b.y) / 2, Math.abs(b.x - a.x) / 2, Math.abs(b.y - a.y) / 2, 0, 0, Math.PI * 2);
  } else if (tool === 'Line') {
    live.moveTo(a.x, a.y); live.lineTo(b.x, b.y);
  } else {
    live.moveTo(a.x, a.y);
    for (const p of points) live.lineTo(p.x, p.y);
  }
  live.stroke();
}

function erase(from, to) {
  draw.save();
  draw.globalCompositeOperation = 'destination-out';
  draw.lineWidth = stroke.size * 1.5;
  draw.lineCap = 'round';
  draw.beginPath(); draw.moveTo(from.x, from.y); draw.lineTo(to.x, to.y); draw.stroke();
  draw.restore();
}

function spray() {
  const p = stroke.points[stroke.points.length - 1];
  const radius = stroke.size * 1.5;
  draw.fillStyle = stroke.colour;
  for (let i = 0; i < stroke.size + 8; i++) {
    const angle = Math.random() * Math.PI * 2, r = Math.sqrt(Math.random()) * radius;
    draw.fillRect(p.x + Math.cos(angle) * r, p.y + Math.sin(angle) * r, 2, 2);
  }
}

// Fill looks at both layers, so outlines in a background picture also stop the colour.
function fill(start) {
  const x0 = Math.floor(start.x), y0 = Math.floor(start.y);
  if (x0 < 0 || y0 < 0 || x0 >= W || y0 >= H) return;
  const merged = document.createElement('canvas');
  merged.width = W; merged.height = H;
  const g = merged.getContext('2d', { willReadFrequently: true });
  g.drawImage(bg.canvas, 0, 0);
  g.drawImage(draw.canvas, 0, 0);
  const src = g.getImageData(0, 0, W, H).data;
  const s = (y0 * W + x0) * 4;
  const target = [src[s], src[s + 1], src[s + 2]];
  const same = (i) => Math.abs(src[i * 4] - target[0]) + Math.abs(src[i * 4 + 1] - target[1]) + Math.abs(src[i * 4 + 2] - target[2]) < 90;

  const seen = new Uint8Array(W * H);
  const todo = [y0 * W + x0];
  seen[todo[0]] = 1;
  const out = draw.getImageData(0, 0, W, H);
  const n = parseInt(stroke.colour.slice(1), 16);
  const put = (i) => out.data.set([n >> 16, (n >> 8) & 255, n & 255, 255], i * 4);
  while (todo.length) {
    const i = todo.pop();
    put(i);
    const x = i % W;
    for (const j of [x > 0 ? i - 1 : -1, x < W - 1 ? i + 1 : -1, i - W, i + W]) {
      if (j < 0 || j >= W * H || seen[j]) continue;
      seen[j] = 1;
      if (same(j)) todo.push(j);
      else put(j);   // cover the soft edge next to a line
    }
  }
  draw.putImageData(out, 0, 0);
}

const canvas = $('live');
let sprayTimer = null;

canvas.addEventListener('pointerdown', (e) => {
  if (stroke || e.button !== 0) return;
  const p = point(e);
  remember();
  stroke = { id: e.pointerId, tool: state.tool, size: state.size, colour: state.colour, points: [p] };
  if (stroke.tool === 'Fill') { fill(p); stroke = null; return; }
  canvas.setPointerCapture(e.pointerId);
  if (stroke.tool === 'Eraser') erase(p, p);
  else if (stroke.tool === 'Spray') { spray(); sprayTimer = setInterval(spray, 40); }
  else {
    canvas.style.opacity = ALPHA[stroke.tool] || 1;
    renderStroke();
  }
});

canvas.addEventListener('pointermove', (e) => {
  if (!stroke || e.pointerId !== stroke.id) return;
  const p = point(e);
  const last = stroke.points[stroke.points.length - 1];
  stroke.points.push(p);
  if (stroke.tool === 'Eraser') erase(last, p);
  else if (stroke.tool === 'Spray') spray();
  else renderStroke();
});

function finish(e) {
  if (!stroke || e.pointerId !== stroke.id) return;
  clearInterval(sprayTimer);
  draw.save();
  draw.globalAlpha = ALPHA[stroke.tool] || 1;
  draw.drawImage(live.canvas, 0, 0);
  draw.restore();
  live.clearRect(0, 0, W, H);
  canvas.style.opacity = 1;
  stroke = null;
}
canvas.addEventListener('pointerup', finish);
canvas.addEventListener('pointercancel', finish);

/* ---------- New page and save ---------- */
$('clear').onclick = () => {
  if (stroke || !confirm('Clear the drawing and start a new page?')) return;
  remember();
  draw.clearRect(0, 0, W, H);
};

$('save').onclick = () => {
  const out = document.createElement('canvas');
  out.width = W; out.height = H;
  const g = out.getContext('2d');
  g.drawImage(bg.canvas, 0, 0);
  g.drawImage(draw.canvas, 0, 0);
  const a = document.createElement('a');
  a.href = out.toDataURL('image/png');
  a.download = 'my-drawing.png';
  a.click();
};

window.addEventListener('beforeunload', (e) => {
  if (undoStack.length) e.preventDefault();
});
refreshButtons();

/* Lets the phone install it and open it without internet (needs https) */
if ('serviceWorker' in navigator && location.protocol === 'https:') {
  navigator.serviceWorker.register('sw.js');
}
