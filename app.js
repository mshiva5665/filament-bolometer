"use strict";

const ambientTemperature = 293.2;
const chartScale = 8;
const materials = {
  tungsten: { label: "Tungsten element", resistance: 10, coefficient: 0.0063 },
  platinum: { label: "Platinum element", resistance: 10.6, coefficient: 0.00385 },
  nichrome: { label: "Nichrome element", resistance: 7.5, coefficient: 0.0004 }
};

const elements = {
  chart: document.querySelector("#response-chart"),
  drive: document.querySelector("#drive"),
  driveOutput: document.querySelector("#drive-output"),
  irradiance: document.querySelector("#irradiance"),
  irradianceOutput: document.querySelector("#irradiance-output"),
  material: document.querySelector("#material"),
  temperature: document.querySelector("#temperature"),
  resistance: document.querySelector("#resistance"),
  signal: document.querySelector("#signal"),
  materialLabel: document.querySelector("#material-label"),
  runToggle: document.querySelector("#run-toggle"),
  reset: document.querySelector("#reset"),
  clock: document.querySelector("#clock")
};

const chartContext = elements.chart.getContext("2d");
const history = Array.from({ length: 120 }, () => 2.84);
let running = true;
let displayedSignal = 2.84;

function readSettings() {
  return {
    drive: Number(elements.drive.value),
    irradiance: Number(elements.irradiance.value) / 10,
    material: materials[elements.material.value]
  };
}

function updateReadouts() {
  const settings = readSettings();
  const temperature = ambientTemperature + settings.drive * 1.56 + settings.irradiance * 9;
  const resistance = settings.material.resistance *
    (1 + settings.material.coefficient * (temperature - ambientTemperature));
  const signal = settings.irradiance * 0.676;

  elements.driveOutput.innerHTML = `${settings.drive} <small>mA</small>`;
  elements.irradianceOutput.innerHTML = `${settings.irradiance.toFixed(1)} <small>mW</small>`;
  elements.temperature.innerHTML = `${Math.round(temperature)}<span> K</span>`;
  elements.resistance.innerHTML = `${resistance.toFixed(2)}<span> Ω</span>`;
  elements.signal.innerHTML = `${signal.toFixed(2)}<span> mV</span>`;
  elements.materialLabel.textContent = settings.material.label;
  elements.drive.style.setProperty("--range-progress", `${(settings.drive - 10) / 90 * 100}%`);
  elements.irradiance.style.setProperty("--range-progress", `${settings.irradiance * 10}%`);
  displayedSignal = signal;
}

function drawChart() {
  const bounds = elements.chart.getBoundingClientRect();
  if (!bounds.width || !bounds.height) return;

  const pixelRatio = window.devicePixelRatio || 1;
  const width = Math.round(bounds.width * pixelRatio);
  const height = Math.round(bounds.height * pixelRatio);
  if (elements.chart.width !== width || elements.chart.height !== height) {
    elements.chart.width = width;
    elements.chart.height = height;
  }

  chartContext.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  const chartWidth = bounds.width;
  const chartHeight = bounds.height;
  chartContext.clearRect(0, 0, chartWidth, chartHeight);

  chartContext.lineWidth = 1;
  chartContext.strokeStyle = "rgba(112, 132, 143, 0.14)";
  for (let index = 0; index <= 4; index += 1) {
    const y = Math.round(index * chartHeight / 4) + 0.5;
    chartContext.beginPath();
    chartContext.moveTo(0, y);
    chartContext.lineTo(chartWidth, y);
    chartContext.stroke();
  }
  for (let index = 0; index <= 4; index += 1) {
    const x = Math.round(index * chartWidth / 4) + 0.5;
    chartContext.beginPath();
    chartContext.moveTo(x, 0);
    chartContext.lineTo(x, chartHeight);
    chartContext.stroke();
  }

  const points = history.map((value, index) => ({
    x: index * chartWidth / (history.length - 1),
    y: chartHeight - Math.max(0, Math.min(chartScale, value)) / chartScale * chartHeight
  }));

  const fill = chartContext.createLinearGradient(0, 0, 0, chartHeight);
  fill.addColorStop(0, "rgba(102, 226, 211, 0.18)");
  fill.addColorStop(1, "rgba(102, 226, 211, 0)");
  chartContext.beginPath();
  chartContext.moveTo(points[0].x, chartHeight);
  points.forEach((point) => chartContext.lineTo(point.x, point.y));
  chartContext.lineTo(points[points.length - 1].x, chartHeight);
  chartContext.closePath();
  chartContext.fillStyle = fill;
  chartContext.fill();

  chartContext.beginPath();
  points.forEach((point, index) => {
    if (index === 0) chartContext.moveTo(point.x, point.y);
    else chartContext.lineTo(point.x, point.y);
  });
  chartContext.strokeStyle = "#66e2d3";
  chartContext.lineWidth = 1.7;
  chartContext.shadowColor = "rgba(102, 226, 211, 0.6)";
  chartContext.shadowBlur = 8;
  chartContext.stroke();
  chartContext.shadowBlur = 0;
  const latest = points[points.length - 1];
  chartContext.beginPath();
  chartContext.arc(latest.x, latest.y, 2.5, 0, Math.PI * 2);
  chartContext.fillStyle = "#a8fff1";
  chartContext.fill();
}

function updateClock() {
  elements.clock.textContent = `${new Date().toISOString().slice(11, 19)} UTC`;
}

function takeSample() {
  if (!running) return;
  const noise = (Math.random() - 0.5) * 0.045;
  const previous = history[history.length - 1];
  history.push(Math.max(0, displayedSignal + noise + (displayedSignal - previous) * 0.08));
  history.shift();
  drawChart();
}

function setRunning(nextRunning) {
  running = nextRunning;
  elements.runToggle.innerHTML = running
    ? '<span class="run-icon" aria-hidden="true">Ⅱ</span><span>PAUSE</span>'
    : '<span class="run-icon" aria-hidden="true">▶</span><span>RESUME</span>';
  elements.runToggle.setAttribute("aria-label", running ? "Pause simulation" : "Resume simulation");
}

[elements.drive, elements.irradiance].forEach((control) => {
  control.addEventListener("input", updateReadouts);
});
elements.material.addEventListener("change", updateReadouts);
elements.runToggle.addEventListener("click", () => setRunning(!running));
elements.reset.addEventListener("click", () => {
  elements.drive.value = "62";
  elements.irradiance.value = "42";
  elements.material.value = "tungsten";
  setRunning(true);
  updateReadouts();
  history.fill(displayedSignal);
  drawChart();
});
window.addEventListener("resize", drawChart);

updateReadouts();
updateClock();
drawChart();
window.setInterval(takeSample, 500);
window.setInterval(updateClock, 1000);
