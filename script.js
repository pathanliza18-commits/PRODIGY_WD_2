const display = document.getElementById('display');
const startBtn = document.getElementById('startBtn');
const lapBtn = document.getElementById('lapBtn');
const resetBtn = document.getElementById('resetBtn');
const lapsList = document.getElementById('laps');
const ring = document.getElementById('ring');

let startTime = 0, elapsed = 0, timer = null, laps = [], lastLap = 0;

function format(ms) {
  const m = Math.floor(ms / 60000);
  const s = Math.floor((ms % 60000) / 1000);
  const cs = Math.floor((ms % 1000) / 10);
  return { main: `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`, cs: '.' + String(cs).padStart(2,'0') };
}

function render() {
  const t = format(elapsed);
  display.innerHTML = `${t.main}<small>${t.cs}</small>`;
  // Ring har 60 second mein ek chakkar lagata hai
  ring.style.strokeDashoffset = 565.5 * (1 - (elapsed % 60000) / 60000);
}

function tick() {
  elapsed = Date.now() - startTime;
  render();
}

function start() {
  startTime = Date.now() - elapsed;
  timer = setInterval(tick, 10);
  startBtn.textContent = 'Pause';
  startBtn.className = 'pause';
  lapBtn.disabled = false;
  resetBtn.disabled = true;
}

function pause() {
  clearInterval(timer);
  timer = null;
  startBtn.textContent = 'Resume';
  startBtn.className = 'start';
  lapBtn.disabled = true;
  resetBtn.disabled = false;
}

function reset() {
  elapsed = 0; laps = []; lastLap = 0;
  render();
  lapsList.innerHTML = '';
  startBtn.textContent = 'Start';
  resetBtn.disabled = true;
}

function lap() {
  laps.push(elapsed - lastLap);
  lastLap = elapsed;
  renderLaps();
}

function renderLaps() {
  const min = Math.min(...laps), max = Math.max(...laps);
  lapsList.innerHTML = laps.map((l, i) => {
    const t = format(l);
    let cls = laps.length > 1 && l === min ? 'best' : laps.length > 1 && l === max ? 'worst' : '';
    return `<li class="${cls}"><span>Lap ${i + 1}</span><span>${t.main}${t.cs}</span></li>`;
  }).reverse().join('');
}

startBtn.addEventListener('click', () => timer ? pause() : start());
lapBtn.addEventListener('click', lap);
resetBtn.addEventListener('click', reset);
