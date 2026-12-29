"use strict";

const ambientTemperature = 293.2;
const chartScale = 8;
const materials = {
  tungsten: { label: "Tungsten element", resistance: 10, coefficient: 0.0063 },
  platinum: { label: "Platinum element", resistance: 10.6, coefficient: 0.00385 },
  nichrome: { label: "Nichrome element", resistance: 7.5, coefficient: 0.0004 }
};
const levels = {
  "001": {
    name: "Filament Basics",
    experimentTag: "EXPERIMENT 001 · BEGINNER",
    experimentIntro: "A calm guided calibration. Lock all three hidden signatures and catch the two shutters on green beats.",
    arrayLabel: "DETECTOR ARRAY / CHANNEL 01",
    chamberLabel: "LEVEL 01 / GUIDED CALIBRATION",
    chamberTitle: "Filament basics",
    chamberDetail: "ONE LANE · 3 SOURCES · 2 SHUTTERS",
    canvasDescription: "Glowing tungsten filament and three hidden heat sources behind timed shutters in a glass vacuum chamber",
    controlsDescription: "Interactive bolometer sensor. Move the mouse or use WASD and arrow keys to aim along the single lane. Press Space to toggle the scanning beam.",
    sensorHint: "MOUSE / WASD · FOLLOW THE LANE",
    rhythmDescription: "Wide beginner scanning pulse timing window",
    drive: 48,
    irradiance: 28,
    material: "tungsten",
    beatDuration: 1800,
    hitWindow: 0.2,
    lockBeats: 2,
    laneTolerance: 14,
    accuracy: { perfect: 14, great: 30, good: 55 },
    sources: [
      { x: 425, y: 107, gateId: "gate-a" },
      { x: 545, y: 107, gateId: null },
      { x: 640, y: 107, gateId: "gate-b" }
    ],
    gates: [
      { id: "gate-a", x: 465, phaseOffset: 2, reward: 100, cleared: false },
      { id: "gate-b", x: 590, phaseOffset: 0, reward: 100, cleared: false }
    ]
  },
  "002": {
    name: "Thermal Drift",
    experimentTag: "EXPERIMENT 002 · DUAL ARRAY",
    experimentIntro: "Track four sources across two independent lanes. Match the fast A/B beat, watch the moving glass anodes, and cool them before they overheat; a beam collision with a hot anode aborts the run.",
    arrayLabel: "DUAL DETECTOR ARRAY / CHANNELS 01–02",
    chamberLabel: "LEVEL 02 / DUAL-LANE ARRAY",
    chamberTitle: "Thermal drift",
    chamberDetail: "2 LANES · A/B PULSE · GLASS HAZARDS",
    canvasDescription: "Blue-violet dual-lane thermal chamber with four hidden heat sources, moving glass anodes, and a scanning bolometer",
    controlsDescription: "Interactive dual-lane bolometer sensor. Use Up and Down to switch between lanes, Left and Right to aim along a lane, or move the mouse to aim. Match the alternating lane rhythm, avoid moving glass anodes when hot, and press Space to pause the scan and cool them.",
    sensorHint: "MOUSE · ↑↓ LANE · ←→ AIM",
    rhythmDescription: "Fast alternating lane A and B scanning pulse pattern",
    drive: 72,
    irradiance: 56,
    material: "platinum",
    beatDuration: 1050,
    hitWindow: 0.16,
    lockBeats: 3,
    laneTolerance: 12,
    laneYs: [68, 148],
    lanePattern: [0, 1, 0, 1],
    anodeInitialTemperature: 360,
    anodeWarningTemperature: 450,
    anodeCriticalTemperature: 520,
    anodeFailureTemperature: 590,
    accuracy: { perfect: 8, great: 18, good: 34 },
    sources: [
      { x: 410, y: 68, gateId: null },
      { x: 610, y: 68, gateId: null },
      { x: 410, y: 148, gateId: null },
      { x: 610, y: 148, gateId: null }
    ]
  },
  "003": {
    name: "EMP Overload",
    experimentTag: "EXPERIMENT 003 · EMP OVERLOAD",
    experimentIntro: "Track five shifting heat signatures across three scan channels, manage your limited sensor reserve, avoid overheating moving anodes, and survive the reactor's EMP surges.",
    arrayLabel: "EMP ARRAY / CHANNEL 03",
    chamberLabel: "LEVEL 03 / EMP OVERLOAD",
    chamberTitle: "EMP overload",
    chamberDetail: "3 CHANNELS · HOT ANODES · LIMITED RESERVE",
    canvasDescription: "EMP overload chamber with a glowing reactor, three scanning lanes, moving heat targets and glass anodes, electric-blue discharges, and advanced vacuum tubes",
    controlsDescription: "Interactive bolometer sensor. Move the mouse or use Up and Down to switch between three scanning lanes, and Left or Right to aim. Avoid moving glass anodes when hot. Scanning drains the limited sensor reserve; press Space to pause and recharge.",
    sensorHint: "AIM · DODGE · PAUSE TO RECHARGE",
    rhythmDescription: "Rapid three-channel scanning pulse sequence",
    drive: 91,
    irradiance: 83,
    material: "nichrome",
    laneYs: [76, 119, 162],
    lanePattern: [0, 2, 1, 2, 0, 1],
    laneTolerance: 12,
    movingTargets: true,
    sensorEnergyCapacity: 72,
    sensorEnergyDrainRate: 1.8,
    sensorEnergyRechargeRate: 1.1,
    targetMinX: 368,
    targetMaxX: 654,
    targetMoveInterval: { min: 0.8, max: 1.5 },
    targetMoveSpeed: { min: 74, max: 118 },
    empPulseInterval: 15,
    empWarningDuration: 3,
    empLockDuration: 4,
    anodeInitialTemperature: 385,
    anodeWarningTemperature: 465,
    anodeCriticalTemperature: 525,
    anodeFailureTemperature: 585,
    beatDuration: 820,
    hitWindow: 0.13,
    lockBeats: 3,
    accuracy: { perfect: 7, great: 16, good: 28 },
    sources: [
      { x: 405, y: 76 },
      { x: 570, y: 76 },
      { x: 480, y: 119 },
      { x: 410, y: 162 },
      { x: 610, y: 162 }
    ]
  },
  "004": {
    name: "Tungsten Reactor",
    experimentTag: "EXPERIMENT 004 · FINAL SCAN",
    experimentIntro: "The final scan: find six shifting signatures inside a giant tungsten reactor while its core, cooling anodes, power cell, and EMP shielding approach critical limits.",
    arrayLabel: "TUNGSTEN CORE ARRAY / CHANNELS 01–03",
    chamberLabel: "LEVEL 04 / TUNGSTEN REACTOR",
    chamberTitle: "Tungsten reactor",
    chamberDetail: "6 HIDDEN SOURCES · 3 CHANNELS · CORE REDLINE",
    canvasDescription: "Giant glowing tungsten reactor with three scan channels, six hidden heat sources, moving cooling anodes, and a pulsing redline core",
    controlsDescription: "Final bolometer scan. The beam starts paused. Use Up and Down to cycle three channels, Left and Right to aim, or move the mouse. Scan in short bursts, pause to recharge the limited sensor reserve and cool the reactor, avoid hot moving anodes, and watch the critical core-temperature warning.",
    sensorHint: "FINAL SCAN · MANAGE HEAT / RECHARGE",
    rhythmDescription: "Final high-speed three-channel scan pattern",
    drive: 98,
    irradiance: 94,
    material: "tungsten",
    laneYs: [66, 114, 162],
    lanePattern: [0, 2, 1, 2, 0, 1, 2, 0],
    laneTolerance: 10,
    startScanEnabled: false,
    movingTargets: true,
    retainLockProgressOnPause: true,
    targetMinX: 326,
    targetMaxX: 680,
    targetMoveInterval: { min: 0.65, max: 1.2 },
    targetMoveSpeed: { min: 90, max: 140 },
    sensorEnergyCapacity: 60,
    sensorEnergyDrainRate: 2.2,
    sensorEnergyRechargeRate: 0.9,
    empPulseInterval: 12,
    empWarningDuration: 3,
    empLockDuration: 4,
    anodeInitialTemperature: 405,
    anodeWarningTemperature: 480,
    anodeCriticalTemperature: 550,
    anodeFailureTemperature: 630,
    reactorInitialTemperature: 1080,
    reactorWarningTemperature: 1450,
    reactorCriticalTemperature: 1600,
    reactorFailureTemperature: 1750,
    reactorHeatRate: 26,
    reactorCoolingRate: 20,
    beatDuration: 720,
    hitWindow: 0.1,
    lockBeats: 4,
    accuracy: { perfect: 5, great: 12, good: 20 },
    sources: [
      { x: 365, y: 66 },
      { x: 565, y: 66 },
      { x: 420, y: 114 },
      { x: 620, y: 114 },
      { x: 380, y: 162 },
      { x: 600, y: 162 }
    ]
  }
};

const elements = {
  appShell: document.querySelector("#app-shell"),
  menuScreen: document.querySelector("#main-menu"),
  menuHome: document.querySelector("#menu-home"),
  menuLevels: document.querySelector("#menu-levels"),
  menuInstructions: document.querySelector("#menu-instructions"),
  sensorControls: document.querySelector("#sensor-controls"),
  sensorInstructions: document.querySelector("#sensor-instructions"),
  aimReticle: document.querySelector("#aim-reticle"),
  aimReadout: document.querySelector("#aim-readout"),
  scanToggle: document.querySelector("#scan-toggle"),
  scanState: document.querySelector("#scan-state"),
  playGame: document.querySelector("#play-game"),
  levelSelect: document.querySelector("#level-select-control"),
  instructions: document.querySelector("#instructions-control"),
  soundToggle: document.querySelector("#sound-toggle"),
  soundState: document.querySelector("#sound-state"),
  soundFeedback: document.querySelector("#sound-feedback"),
  gameSoundToggle: document.querySelector("#game-sound-toggle"),
  gameSoundState: document.querySelector("#game-sound-state"),
  gameSoundFeedback: document.querySelector("#game-sound-feedback"),
  returnToMenu: document.querySelector("#return-to-menu"),
  experimentNumber: document.querySelector("#experiment-number"),
  activeLevel: document.querySelector("#active-level"),
  hudLevel: document.querySelector("#hud-level"),
  hudLevelName: document.querySelector("#hud-level-name"),
  hudMissionObjective: document.querySelector("#hud-mission-objective"),
  hudSensorMaterial: document.querySelector("#hud-sensor-material"),
  hudScore: document.querySelector("#hud-score"),
  hudTimer: document.querySelector("#hud-timer"),
  hudSourceCount: document.querySelector("#hud-source-count"),
  hudSensorStatus: document.querySelector("#hud-sensor-status"),
  hudEnergy: document.querySelector("#hud-energy"),
  hudEnergyMeter: document.querySelector("#hud-energy-meter"),
  hudEnergyBar: document.querySelector("#hud-energy-bar"),
  hudEnergyCell: document.querySelector(".hud-energy-cell"),
  hudScanCell: document.querySelector(".hud-scan-cell"),
  hudScanStatus: document.querySelector("#hud-scan-status"),
  hudScanDetail: document.querySelector("#hud-scan-detail"),
  missionComplete: document.querySelector("#mission-complete"),
  missionReward: document.querySelector("#mission-reward"),
  defeatScreen: document.querySelector("#defeat-screen"),
  creditsScreen: document.querySelector("#credits-screen"),
  creditsReturn: document.querySelector("#credits-return"),
  defeatScore: document.querySelector("#defeat-score"),
  defeatSources: document.querySelector("#defeat-sources"),
  defeatTime: document.querySelector("#defeat-time"),
  defeatReason: document.querySelector("#defeat-reason"),
  defeatKicker: document.querySelector("#defeat-kicker"),
  defeatTitle: document.querySelector("#defeat-title"),
  defeatRetry: document.querySelector("#defeat-retry"),
  defeatRetryLabel: document.querySelector("#defeat-retry-label"),
  defeatMenu: document.querySelector("#defeat-menu"),
  anodeTelemetry: document.querySelector("#anode-telemetry"),
  anodeTemperatureA: document.querySelector("#anode-temperature-a"),
  anodeTemperatureB: document.querySelector("#anode-temperature-b"),
  anodeTemperatureC: document.querySelector("#anode-temperature-c"),
  anodeWarning: document.querySelector("#anode-warning"),
  reactorTelemetry: document.querySelector("#reactor-telemetry"),
  reactorTemperature: document.querySelector("#reactor-temperature"),
  reactorTemperatureMeter: document.querySelector("#reactor-temperature-meter"),
  reactorTemperatureBar: document.querySelector("#reactor-temperature-bar"),
  reactorWarning: document.querySelector("#reactor-warning"),
  replayLevel: document.querySelector("#replay-level"),
  victoryScreen: document.querySelector("#victory-screen"),
  victoryScore: document.querySelector("#victory-score"),
  victoryKickerText: document.querySelector("#victory-kicker-text"),
  victoryTitleLevel: document.querySelector("#victory-title-level"),
  victoryMessage: document.querySelector("#victory-message"),
  victorySources: document.querySelector("#victory-sources"),
  victoryShutters: document.querySelector("#victory-shutters"),
  victorySecondaryLabel: document.querySelector("#victory-secondary-label"),
  victoryTime: document.querySelector("#victory-time"),
  victoryDetectionScore: document.querySelector("#victory-detection-score"),
  victoryAccuracyScore: document.querySelector("#victory-accuracy-score"),
  victoryClearanceScore: document.querySelector("#victory-clearance-score"),
  victoryClearanceLabel: document.querySelector("#victory-clearance-label"),
  victoryUnlockStatus: document.querySelector("#victory-unlock-status"),
  victoryRecordStatus: document.querySelector("#victory-record-status"),
  defeatRecordStatus: document.querySelector("#defeat-record-status"),
  victoryReplay: document.querySelector("#victory-replay"),
  victoryCredits: document.querySelector("#victory-credits"),
  victoryContinue: document.querySelector("#victory-continue"),
  victoryActions: document.querySelector("#victory-actions"),
  victoryReplayLabel: document.querySelector("#victory-replay-label"),
  victoryContinueLabel: document.querySelector("#victory-continue-label"),
  level2Card: document.querySelector("#level-002-card"),
  level2Meta: document.querySelector("#level-002-meta"),
  level2Description: document.querySelector("#level-002-description"),
  level1Best: document.querySelector("#level-001-best"),
  level2Best: document.querySelector("#level-002-best"),
  level3Best: document.querySelector("#level-003-best"),
  level4Best: document.querySelector("#level-004-best"),
  level3Card: document.querySelector("#level-003-card"),
  level3Meta: document.querySelector("#level-003-meta"),
  level3Description: document.querySelector("#level-003-description"),
  level4Card: document.querySelector("#level-004-card"),
  level4Meta: document.querySelector("#level-004-meta"),
  level4Description: document.querySelector("#level-004-description"),
  gameAnnouncement: document.querySelector("#game-announcement"),
  rhythmReadout: document.querySelector(".rhythm-readout"),
  rhythmMarker: document.querySelector("#rhythm-marker"),
  rhythmStatus: document.querySelector("#rhythm-status"),
  accuracyFeedback: document.querySelector("#accuracy-feedback"),
  targetProgressLabel: document.querySelector("#target-progress-label"),
  targetProgressCount: document.querySelector("#target-progress-count"),
  targetProgressMeter: document.querySelector("#target-progress-meter"),
  targetProgressFill: document.querySelector("#target-progress-fill"),
  missionProgressDetail: document.querySelector("#mission-progress-detail"),
  empStatus: document.querySelector("#emp-status"),
  empStatusLabel: document.querySelector("#emp-status-label"),
  empStatusDetail: document.querySelector("#emp-status-detail"),
  empCountdown: document.querySelector("#emp-countdown"),
  labCaptionLabel: document.querySelector("#lab-level-label"),
  labCaptionTitle: document.querySelector("#lab-chamber-title"),
  labCaptionDetail: document.querySelector("#lab-chamber-detail"),
  experimentTitle: document.querySelector("#experiment-title"),
  experimentDescription: document.querySelector("#experiment-description"),
  instrumentArrayLabel: document.querySelector("#instrument-array-label"),
  schematicMaterial: document.querySelector("#schematic-material"),
  schematicChamber: document.querySelector("#schematic-chamber"),
  rhythmTrack: document.querySelector("#rhythm-track"),
  chart: document.querySelector("#response-chart"),
  labCanvas: document.querySelector("#lab-canvas"),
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
const labContext = elements.labCanvas.getContext("2d");
const history = Array.from({ length: 120 }, () => 2.84);
const labParticles = Array.from({ length: 34 }, () => ({
  x: 170 + Math.random() * 690,
  y: Math.random() * 230,
  speed: 2 + Math.random() * 8,
  radius: 0.5 + Math.random() * 1.4,
  phase: Math.random() * Math.PI * 2
}));
const beamParticles = Array.from({ length: 18 }, () => ({
  phase: Math.random(),
  speed: 0.28 + Math.random() * 0.48,
  side: (Math.random() - 0.5) * 5,
  size: 0.8 + Math.random() * 1.5
}));
let visualBursts = [];
function createHeatSources(levelId) {
  const level = levels[levelId];
  return level.sources.map((source) => ({
    ...source,
    ...(level.movingTargets ? {
      moveTargetX: source.x,
      moveSpeed: level.targetMoveSpeed.min
        + Math.random() * (level.targetMoveSpeed.max - level.targetMoveSpeed.min),
      moveTimer: 0.6 + Math.random() * 0.5
    } : {}),
    detected: false,
    lockHits: 0,
    accuracyBonus: 0,
    detectedReward: 0,
    detectedAt: 0
  }));
}

let heatSources = createHeatSources("001");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let running = false;
let displayedSignal = 2.84;
const sensorAim = { x: 425, y: 107 };
let activeLaneIndex = 0;
let sensorAngle = 0;
let scanEnabled = true;
let sessionLevelId = "001";
let elapsedSeconds = 0;
let rhythmElapsed = 0;
let lastBeatIndex = 0;
let score = 0;
let sensorEnergy = 100;
let levelCompleted = false;
let levelFailed = false;
let level2Unlocked = false;
let level3Unlocked = false;
let level4Unlocked = false;
let bestScores = {};
let scoreStorageAvailable = true;
let currentRunSetNewBest = false;
let completionBonus = 0;
let laboratoryAnimationFrame = null;
let victoryReplayLevelId = "001";
let victoryContinueLevelId = "002";
let anodeTemperatures = [];
let reactorTemperature = ambientTemperature;
let empPulseCountdown = 0;
let empLockRemaining = 0;
let empLockedSwitch = null;
let lastUsedSwitch = "scan";
let levelStartedAt = performance.now();
let lastGameTick = performance.now();
let lastAccuracyEvent = null;
let audioEnabled = false;
let audioContext = null;
let masterGain = null;
let ambientGain = null;
let ambientOscillators = [];
let scanGain = null;
let scanFilter = null;
let scanOscillators = [];
let musicInterval = null;
let musicStep = 0;
let lastAnodeAudioState = "stable";
let lastReactorAudioState = "stable";
let lastEmpAudioState = "standby";

const level2UnlockStorageKey = "filament.level2-unlocked";
const level3UnlockStorageKey = "filament.level3-unlocked";
const level4UnlockStorageKey = "filament.level4-unlocked";
const bestScoresStorageKey = "filament.best-scores";
try {
  level2Unlocked = window.localStorage.getItem(level2UnlockStorageKey) === "true";
  level3Unlocked = level2Unlocked && window.localStorage.getItem(level3UnlockStorageKey) === "true";
  level4Unlocked = level3Unlocked && window.localStorage.getItem(level4UnlockStorageKey) === "true";
} catch (error) {
  console.error("Unable to read campaign unlock progress.", error);
}

function readBestScores() {
  const storedScores = window.localStorage.getItem(bestScoresStorageKey);
  if (storedScores === null) return {};

  const parsedScores = JSON.parse(storedScores);
  if (!parsedScores || typeof parsedScores !== "object" || Array.isArray(parsedScores)) {
    throw new TypeError("Saved laboratory scores must be an object.");
  }

  return Object.keys(levels).reduce((records, levelId) => {
    const savedScore = parsedScores[levelId];
    if (savedScore === undefined) return records;
    if (!Number.isSafeInteger(savedScore) || savedScore < 0) {
      throw new TypeError(`Saved score for level ${levelId} is invalid.`);
    }
    records[levelId] = savedScore;
    return records;
  }, {});
}

try {
  bestScores = readBestScores();
} catch (error) {
  scoreStorageAvailable = false;
  console.error("Unable to read saved laboratory scores.", error);
}

function showMenuView(view) {
  const views = {
    home: elements.menuHome,
    levels: elements.menuLevels,
    instructions: elements.menuInstructions
  };
  Object.entries(views).forEach(([viewName, viewElement]) => {
    viewElement.hidden = viewName !== view;
    if (viewName !== view) viewElement.classList.remove("is-view-entering");
  });
  const activeView = views[view];
  activeView.classList.remove("is-view-entering");
  void activeView.offsetWidth;
  activeView.classList.add("is-view-entering");
}

function updateLevelUnlockState() {
  elements.level2Card.disabled = !level2Unlocked;
  elements.level2Meta.textContent = level2Unlocked ? "DUAL SCANNING" : "LOCKED";
  elements.level2Description.textContent = level2Unlocked
    ? "Four sources, moving anodes, and a fast A/B scan."
    : "Complete Filament Basics to unlock.";
  elements.level2Card.classList.toggle("is-unlocked", level2Unlocked);
  elements.level3Card.disabled = !level3Unlocked;
  elements.level3Meta.textContent = level3Unlocked ? "HIGH-FIELD" : "LOCKED";
  elements.level3Description.textContent = level3Unlocked
    ? "Shifting targets, hot anodes, EMP, limited reserve."
    : "Complete Thermal Drift to unlock.";
  elements.level3Card.classList.toggle("is-unlocked", level3Unlocked);
  elements.level4Card.disabled = !level4Unlocked;
  elements.level4Meta.textContent = level4Unlocked ? "FINAL SCAN" : "LOCKED";
  elements.level4Description.textContent = level4Unlocked
    ? "Six moving signatures inside the tungsten core redline."
    : "Complete EMP Overload to unlock.";
  elements.level4Card.classList.toggle("is-unlocked", level4Unlocked);
  updateLevelCardAccessibilityLabels();
}

function getBestScoreDescription(levelId) {
  const bestScore = bestScores[levelId];
  return bestScore === undefined ? "No saved score." : `Best score ${bestScore.toLocaleString("en-US")} data.`;
}

function updateLevelCardAccessibilityLabels() {
  elements.level2Card.setAttribute("aria-label", level2Unlocked
    ? `Level 2, Thermal Drift, unlocked. ${getBestScoreDescription("002")}`
    : `Level 2, Thermal Drift, locked. Complete Filament Basics to unlock. ${getBestScoreDescription("002")}`);
  elements.level3Card.setAttribute("aria-label", level3Unlocked
    ? `Level 3, EMP Overload, unlocked. ${getBestScoreDescription("003")}`
    : `Level 3, EMP Overload, locked. Complete Thermal Drift to unlock. ${getBestScoreDescription("003")}`);
  elements.level4Card.setAttribute("aria-label", level4Unlocked
    ? `Level 4, Tungsten Reactor, unlocked. ${getBestScoreDescription("004")}`
    : `Level 4, Tungsten Reactor, locked. Complete EMP Overload to unlock. ${getBestScoreDescription("004")}`);
}

function updateLevelBestScores() {
  const scoreElements = {
    "001": elements.level1Best,
    "002": elements.level2Best,
    "003": elements.level3Best,
    "004": elements.level4Best
  };
  Object.entries(scoreElements).forEach(([levelId, scoreElement]) => {
    const bestScore = bestScores[levelId];
    scoreElement.textContent = bestScore === undefined
      ? "NO SAVED SCORE"
      : `BEST ${bestScore.toLocaleString("en-US")} DATA`;
  });
  updateLevelCardAccessibilityLabels();
}

function saveBestScore(levelId, newScore) {
  const previousBest = bestScores[levelId] || 0;
  if (newScore <= previousBest) return;

  const updatedScores = { ...bestScores, [levelId]: newScore };
  try {
    window.localStorage.setItem(bestScoresStorageKey, JSON.stringify(updatedScores));
    bestScores = updatedScores;
    scoreStorageAvailable = true;
    currentRunSetNewBest = true;
    updateLevelBestScores();
  } catch (error) {
    scoreStorageAvailable = false;
    console.error("Unable to save the laboratory score.", error);
  }
}

function updateScoreRecordStatus(statusElement) {
  if (!scoreStorageAvailable) {
    statusElement.dataset.state = "error";
    statusElement.textContent = "SCORE NOT SAVED · BROWSER STORAGE UNAVAILABLE";
    return;
  }
  statusElement.dataset.state = "saved";
  const bestScore = bestScores[sessionLevelId] || 0;
  if (!bestScore) {
    statusElement.textContent = "NO SAVED SCORE YET";
    return;
  }
  statusElement.textContent = `${currentRunSetNewBest ? "NEW BEST" : "PERSONAL BEST"} · ${bestScore.toLocaleString("en-US")} DATA SAVED`;
}

function unlockLevel2() {
  level2Unlocked = true;
  updateLevelUnlockState();
  try {
    window.localStorage.setItem(level2UnlockStorageKey, "true");
    elements.victoryUnlockStatus.textContent = "LEVEL 02 UNLOCKED · PROGRESS SAVED";
  } catch (error) {
    elements.victoryUnlockStatus.textContent = "LEVEL 02 UNLOCKED FOR THIS SESSION";
    console.error("Unable to save the Level 2 campaign unlock.", error);
  }
}

function unlockLevel3() {
  level3Unlocked = true;
  updateLevelUnlockState();
  try {
    window.localStorage.setItem(level3UnlockStorageKey, "true");
    elements.victoryUnlockStatus.textContent = "LEVEL 03 UNLOCKED · PROGRESS SAVED";
  } catch (error) {
    elements.victoryUnlockStatus.textContent = "LEVEL 03 UNLOCKED FOR THIS SESSION";
    console.error("Unable to save the Level 3 campaign unlock.", error);
  }
}

function unlockLevel4() {
  level4Unlocked = true;
  updateLevelUnlockState();
  try {
    window.localStorage.setItem(level4UnlockStorageKey, "true");
    elements.victoryUnlockStatus.textContent = "LEVEL 04 UNLOCKED · PROGRESS SAVED";
  } catch (error) {
    elements.victoryUnlockStatus.textContent = "LEVEL 04 UNLOCKED FOR THIS SESSION";
    console.error("Unable to save the Level 4 campaign unlock.", error);
  }
}

function getPatternLaneIndex(beatIndex, rhythm = levels[sessionLevelId]) {
  if (!rhythm.lanePattern) return null;
  return rhythm.lanePattern[(beatIndex - 1) % rhythm.lanePattern.length];
}

function getScheduledLaneIndex(rhythm = levels[sessionLevelId]) {
  if (!rhythm.lanePattern) return null;
  const phase = (rhythmElapsed % rhythm.beatDuration) / rhythm.beatDuration;
  const currentBeatIndex = Math.floor(rhythmElapsed / rhythm.beatDuration);
  const scheduledBeatIndex = phase <= rhythm.hitWindow
    ? Math.max(1, currentBeatIndex)
    : currentBeatIndex + 1;
  return getPatternLaneIndex(scheduledBeatIndex, rhythm);
}

function getSourceDistance(source, rhythm) {
  if (rhythm.laneYs && source.y !== rhythm.laneYs[activeLaneIndex]) return Infinity;
  const deltaX = Math.abs(sensorAim.x - source.x);
  const deltaY = Math.abs(sensorAim.y - source.y);
  return rhythm.laneTolerance
    ? deltaY > rhythm.laneTolerance ? Infinity : deltaX
    : Math.hypot(deltaX, deltaY);
}

function resetLaneLockProgress(rhythm, laneIndex = null) {
  heatSources.forEach((source) => {
    if (!source.detected && (laneIndex === null || !rhythm.laneYs || source.y === rhythm.laneYs[laneIndex])) {
      source.lockHits = 0;
    }
  });
}

function updateAnodeTelemetry() {
  const rhythm = levels[sessionLevelId];
  const hasAnodes = Boolean(rhythm.laneYs && rhythm.anodeInitialTemperature);
  elements.anodeTelemetry.hidden = !hasAnodes;
  if (!hasAnodes) {
    elements.anodeWarning.hidden = true;
    lastAnodeAudioState = "stable";
    return;
  }

  const temperatureElements = [
    elements.anodeTemperatureA,
    elements.anodeTemperatureB,
    elements.anodeTemperatureC
  ];
  temperatureElements.forEach((temperatureElement, index) => {
    const temperature = anodeTemperatures[index];
    temperatureElement.hidden = temperature === undefined;
    if (temperatureElement.hidden) return;
    const laneLabel = String.fromCharCode(65 + index);
    const thermalState = temperature >= rhythm.anodeCriticalTemperature ? "critical"
      : temperature >= rhythm.anodeWarningTemperature ? "warning" : "stable";
    temperatureElement.textContent = `${laneLabel} · ${Math.round(temperature)} K`;
    temperatureElement.dataset.state = thermalState;
  });

  const hottestLane = anodeTemperatures.reduce((hottest, temperature, index) => (
    temperature > anodeTemperatures[hottest] ? index : hottest
  ), 0);
  const hottestTemperature = anodeTemperatures[hottestLane];
  const laneLabel = String.fromCharCode(65 + hottestLane);
  const audioState = hottestTemperature >= rhythm.anodeCriticalTemperature ? "critical"
    : hottestTemperature >= rhythm.anodeWarningTemperature ? "warning" : "stable";
  if (audioState !== lastAnodeAudioState) {
    if (audioState !== "stable") playWarningAlarm(audioState === "critical");
    lastAnodeAudioState = audioState;
  }
  const warning = hottestTemperature >= rhythm.anodeCriticalTemperature
    ? `CRITICAL HEAT · LANE ${laneLabel} · PAUSE TO COOL`
    : hottestTemperature >= rhythm.anodeWarningTemperature
      ? `OVERHEAT WARNING · LANE ${laneLabel} · AVOID COLLISION`
      : "";
  elements.anodeWarning.hidden = !warning;
  if (elements.anodeWarning.textContent !== warning) elements.anodeWarning.textContent = warning;
}

function updateReactorTelemetry() {
  const level = levels[sessionLevelId];
  const hasReactor = Boolean(level.reactorInitialTemperature);
  elements.reactorTelemetry.hidden = !hasReactor;
  if (!hasReactor) {
    elements.reactorWarning.hidden = true;
    return;
  }

  const thermalState = reactorTemperature >= level.reactorCriticalTemperature ? "critical"
    : reactorTemperature >= level.reactorWarningTemperature ? "warning" : "stable";
  if (thermalState !== lastReactorAudioState) {
    if (thermalState !== "stable") playWarningAlarm(thermalState === "critical");
    lastReactorAudioState = thermalState;
  }
  const temperature = Math.round(reactorTemperature);
  const fill = Math.min(100, (reactorTemperature / level.reactorFailureTemperature) * 100);
  elements.reactorTemperature.textContent = `${temperature} K`;
  elements.reactorTemperatureBar.style.width = `${fill}%`;
  elements.reactorTemperatureMeter.setAttribute("aria-valuenow", String(temperature));
  elements.reactorTemperatureMeter.setAttribute("aria-valuemax", String(level.reactorFailureTemperature));
  elements.reactorTemperatureMeter.dataset.state = thermalState;

  const warning = thermalState === "critical"
    ? `CRITICAL CORE · ${temperature} K · PAUSE TO COOL`
    : thermalState === "warning"
      ? `CORE TEMPERATURE RISING · ${temperature} K`
      : "";
  elements.reactorWarning.hidden = !warning;
  if (elements.reactorWarning.textContent !== warning) elements.reactorWarning.textContent = warning;
}

function getMovingAnodePosition(timestamp, laneIndex) {
  const rhythm = levels[sessionLevelId];
  const elapsed = Math.max(0, (timestamp - levelStartedAt) / 1000);
  const phase = elapsed * 0.82 + laneIndex * Math.PI;
  return {
    x: 506 + Math.sin(phase) * 100,
    y: rhythm.laneYs[laneIndex] + Math.sin(phase * 1.7) * 7,
    radius: 10
  };
}

function updateAnodeTemperatures(elapsed) {
  const rhythm = levels[sessionLevelId];
  if (!rhythm.anodeInitialTemperature) return false;

  const driveLoad = Number(elements.drive.value) / 100;
  const irradianceLoad = Number(elements.irradiance.value) / 100;
  const heatRate = 12 + (driveLoad * 0.55 + irradianceLoad * 0.45) * 26;
  const coolingRate = scanEnabled ? 7 : 14;
  anodeTemperatures = anodeTemperatures.map((temperature, index) => {
    const isActivelyScanned = scanEnabled && index === activeLaneIndex;
    const nextTemperature = temperature + (isActivelyScanned ? heatRate : -coolingRate) * elapsed;
    return Math.max(ambientTemperature, nextTemperature);
  });
  updateAnodeTelemetry();

  const overheatedLane = anodeTemperatures.findIndex((temperature) => temperature >= rhythm.anodeFailureTemperature);
  if (overheatedLane !== -1) {
    const laneLabel = String.fromCharCode(65 + overheatedLane);
    failLevel(`Glass anode ${laneLabel} reached ${Math.round(anodeTemperatures[overheatedLane])} K`);
    return true;
  }
  return false;
}

function updateReactorTemperature(elapsed) {
  const level = levels[sessionLevelId];
  if (!level.reactorInitialTemperature) return false;

  const temperatureDelta = scanEnabled ? level.reactorHeatRate : -level.reactorCoolingRate;
  reactorTemperature = Math.max(ambientTemperature, reactorTemperature + temperatureDelta * elapsed);
  updateReactorTelemetry();
  if (reactorTemperature >= level.reactorFailureTemperature) {
    failLevel(`Tungsten reactor core reached ${Math.round(reactorTemperature)} K`);
    return true;
  }
  return false;
}

function isEmpSwitchLocked(switchName) {
  return Boolean(levels[sessionLevelId].empPulseInterval)
    && empLockRemaining > 0
    && empLockedSwitch === switchName;
}

function updateEmpStatus() {
  const level = levels[sessionLevelId];
  const empEnabled = Boolean(level.empPulseInterval);
  const isLocked = empLockRemaining > 0;
  const isWarning = empEnabled && !isLocked && empPulseCountdown <= level.empWarningDuration;

  elements.scanToggle.disabled = levelCompleted || levelFailed || isEmpSwitchLocked("scan");
  elements.runToggle.disabled = levelCompleted || levelFailed || isEmpSwitchLocked("run");
  elements.empStatus.hidden = !empEnabled;
  elements.sensorControls.classList.toggle("is-emp-warning", isWarning);
  elements.sensorControls.classList.toggle("is-emp-locked", isLocked);
  if (!empEnabled) {
    lastEmpAudioState = "standby";
    return;
  }

  const switchLabel = lastUsedSwitch === "run" ? "PAUSE / RESUME" : "SCAN SWEEP";
  const state = isLocked ? "locked" : isWarning ? "warning" : "standby";
  if (state !== lastEmpAudioState) {
    if (state === "warning") playEmpWarningSound();
    else if (state === "locked") playEmpDischargeSound();
    lastEmpAudioState = state;
  }
  const label = isLocked
    ? "EMP SWITCH LOCKED"
    : isWarning ? "EMP DISCHARGE IMMINENT" : "NEXT EMP PULSE";
  const detail = isLocked
    ? `${empLockedSwitch === "run" ? "PAUSE / RESUME" : "SCAN SWEEP"} WILL AUTO-UNLOCK`
    : isWarning ? `${switchLabel} WILL LOCK` : "MOST-RECENT SWITCH WILL LOCK";
  const countdown = `${Math.ceil(Math.max(0, isLocked ? empLockRemaining : empPulseCountdown))} S`;
  if (elements.empStatus.dataset.state !== state) elements.empStatus.dataset.state = state;
  if (elements.empStatusLabel.textContent !== label) elements.empStatusLabel.textContent = label;
  if (elements.empStatusDetail.textContent !== detail) elements.empStatusDetail.textContent = detail;
  if (elements.empCountdown.textContent !== countdown) elements.empCountdown.textContent = countdown;
}

function updateGameHud() {
  const minutes = String(Math.floor(elapsedSeconds / 60)).padStart(2, "0");
  const seconds = String(Math.floor(elapsedSeconds % 60)).padStart(2, "0");
  const detectedCount = heatSources.filter((source) => source.detected).length;
  const displayedEnergy = Math.ceil(sensorEnergy);
  const requiredHits = levels[sessionLevelId].lockBeats;
  const rhythm = levels[sessionLevelId];
  const focusedSource = heatSources
    .filter((source) => !source.detected)
    .map((source) => {
      return { source, distance: getSourceDistance(source, rhythm) };
    })
    .sort((first, second) => first.distance - second.distance)[0];
  const lockHits = focusedSource && focusedSource.distance <= 70 ? focusedSource.source.lockHits : 0;
  const gates = levels[sessionLevelId].gates || [];
  const clearedGates = gates.filter((gate) => gate.cleared).length;
  const openGates = gates.filter((gate) => isGateOpen(gate)).length;

  elements.hudLevel.textContent = String(Number(sessionLevelId)).padStart(2, "0");
  elements.hudLevelName.textContent = levels[sessionLevelId].name.toUpperCase();
  elements.hudMissionObjective.textContent = `LOCATE ${heatSources.length} HEAT SOURCES`;
  const selectedMaterial = elements.material.value;
  const materialCode = selectedMaterial === "nichrome" ? "NiCr" : selectedMaterial === "platinum" ? "Pt" : "W";
  elements.hudSensorMaterial.textContent = `${selectedMaterial.toUpperCase()} · ${materialCode}`;
  elements.schematicMaterial.textContent = `${materialCode} / 0.02 mm`;
  elements.schematicChamber.textContent = `${rhythm.movingTargets ? "EMP MULTI-CHANNEL" : rhythm.laneYs ? "DUAL ARRAY" : "VACUUM CELL"} · 1.2 × 10⁻³ Pa`;
  elements.hudScore.textContent = String(score).padStart(4, "0");
  elements.hudTimer.textContent = `${minutes}:${seconds}`;
  elements.hudSourceCount.innerHTML = `${detectedCount} <span>/ ${heatSources.length}</span>`;
  elements.hudSensorStatus.textContent = levelCompleted
    ? "LOCKED"
    : levelFailed ? "FAILED"
      : sensorEnergy <= 0 ? "OFFLINE" : !running ? "PAUSED" : scanEnabled ? "TRACKING" : "STANDBY";
  elements.hudEnergy.textContent = `${displayedEnergy}%`;
  elements.hudEnergyMeter.setAttribute("aria-valuenow", String(displayedEnergy));
  elements.hudEnergyBar.style.width = `${sensorEnergy}%`;
  elements.hudEnergyCell.classList.toggle("low-energy", displayedEnergy <= 20);
  elements.hudScanStatus.textContent = scanEnabled ? "ACTIVE" : "STANDBY";
  elements.hudScanDetail.textContent = scanEnabled ? "SWEEPING" : "SCAN PAUSED";
  elements.hudScanCell.classList.toggle("is-active", scanEnabled);
  const laneLabel = rhythm.laneYs ? String.fromCharCode(65 + activeLaneIndex) : null;
  elements.targetProgressLabel.textContent = rhythm.lanePattern
    ? `LANE ${laneLabel} LOCK`
    : lockHits ? "DETECTION LOCK" : "ACQUIRE SIGNAL";
  elements.targetProgressCount.textContent = `${lockHits} / ${requiredHits}`;
  elements.targetProgressMeter.setAttribute("aria-valuemax", String(requiredHits));
  elements.targetProgressMeter.setAttribute("aria-valuenow", String(lockHits));
  elements.targetProgressFill.style.width = `${lockHits / requiredHits * 100}%`;
  elements.missionProgressDetail.textContent = gates.length
    ? `SHUTTERS ${clearedGates}/${gates.length} CLEARED · ${openGates} OPEN`
    : rhythm.movingTargets
      ? `${rhythm.laneYs.length} LANES · ${heatSources.length} MOVING TARGETS`
    : rhythm.laneYs
      ? rhythm.lanePattern
        ? `A/B PATTERN · ${heatSources.length} SOURCES`
        : `DUAL LANES · ${heatSources.length} SOURCES`
      : "NO SHUTTERS IN THIS RUN";
  updateEmpStatus();
  updateAnodeTelemetry();
}

function isGateOpen(gate, beatIndex = Math.floor(rhythmElapsed / levels[sessionLevelId].beatDuration)) {
  return (beatIndex + gate.phaseOffset) % 3 < 2;
}

function getBeamStopPoint(target) {
  const gates = levels[sessionLevelId].gates || [];
  const beatIndex = Math.floor(rhythmElapsed / levels[sessionLevelId].beatDuration);
  const direction = Math.sign(target.x - 506);
  const blocker = gates
    .filter((gate) => !isGateOpen(gate, beatIndex)
      && Math.sign(gate.x - 506) === direction
      && Math.abs(gate.x - 506) < Math.abs(target.x - 506))
    .sort((first, second) => Math.abs(first.x - 506) - Math.abs(second.x - 506))[0];
  if (!blocker || target.x === 506) return target;

  const y = 107 + (target.y - 107) * (blocker.x - 506) / (target.x - 506);
  return y >= 97 && y <= 117 ? { x: blocker.x, y } : target;
}

function getGateForSource(source) {
  const gates = levels[sessionLevelId].gates || [];
  return gates.find((gate) => gate.id === source.gateId);
}

function getBeamTarget(timestamp) {
  const sweepTime = timestamp / 1000;
  const animateSweep = scanEnabled && !reducedMotion.matches;
  return {
    x: Math.max(325, Math.min(870, sensorAim.x + (animateSweep ? Math.sin(sweepTime * 1.35) * 12 : 0))),
    y: Math.max(28, Math.min(190, sensorAim.y))
  };
}

function updateRhythmReadout() {
  const rhythm = levels[sessionLevelId];
  const phase = (rhythmElapsed % rhythm.beatDuration) / rhythm.beatDuration;
  const inWindow = phase <= rhythm.hitWindow || phase >= 1 - rhythm.hitWindow;
  const scheduledLane = getScheduledLaneIndex(rhythm);
  elements.rhythmMarker.style.left = `${phase * 100}%`;
  elements.rhythmReadout.style.setProperty("--hit-window-width", `${rhythm.hitWindow * 100}%`);
  elements.rhythmReadout.classList.toggle("is-dual-lane", Boolean(rhythm.lanePattern));
  elements.rhythmReadout.classList.toggle("is-window", inWindow && scanEnabled && running);
  elements.rhythmStatus.textContent = !scanEnabled
    ? "PAUSED"
    : rhythm.lanePattern
      ? `LANE ${String.fromCharCode(65 + scheduledLane)} ${inWindow && running ? "HIT" : "NEXT"}`
      : inWindow && running ? "HIT WINDOW" : "SYNC";
}

function setAccuracyFeedback(rating, detail) {
  elements.accuracyFeedback.dataset.rating = rating;
  elements.accuracyFeedback.textContent = detail;
}

function distanceToSegment(point, end) {
  const startX = 506;
  const startY = 107;
  const deltaX = end.x - startX;
  const deltaY = end.y - startY;
  const segmentLength = deltaX * deltaX + deltaY * deltaY;
  const projection = segmentLength === 0
    ? 0
    : Math.max(0, Math.min(1, ((point.x - startX) * deltaX + (point.y - startY) * deltaY) / segmentLength));
  const closestX = startX + projection * deltaX;
  const closestY = startY + projection * deltaY;
  return Math.hypot(point.x - closestX, point.y - closestY);
}

function processGlassAnodeCollision(timestamp, rhythm) {
  if (!rhythm.laneYs || !rhythm.anodeInitialTemperature) return false;

  const anode = getMovingAnodePosition(timestamp, activeLaneIndex);
  const beamTarget = getBeamStopPoint(getBeamTarget(timestamp));
  if (distanceToSegment(anode, beamTarget) > anode.radius + 3) return false;

  const temperature = anodeTemperatures[activeLaneIndex];
  const laneLabel = String.fromCharCode(65 + activeLaneIndex);
  if (temperature >= rhythm.anodeWarningTemperature) {
    failLevel(`The scan beam struck overheated glass anode ${laneLabel} at ${Math.round(temperature)} K`);
    return true;
  }

  resetLaneLockProgress(rhythm, activeLaneIndex);
  setAccuracyFeedback("BLOCKED", `GLASS ANODE ${laneLabel} · WAIT FOR CLEARANCE`);
  lastAccuracyEvent = { x: anode.x, y: anode.y, label: "BLOCKED", at: timestamp };
  drawLaboratory(timestamp);
  return true;
}

function processRhythmPulse(timestamp, beatIndex = Math.floor(rhythmElapsed / levels[sessionLevelId].beatDuration)) {
  if (levelFailed || levelCompleted) return;
  const rhythm = levels[sessionLevelId];
  if (!scanEnabled || sensorEnergy <= 0) {
    if (!rhythm.retainLockProgressOnPause) resetLaneLockProgress(rhythm);
    setAccuracyFeedback("SCAN OFF", "SCAN OFF · HOLD");
    lastAccuracyEvent = { x: sensorAim.x, y: sensorAim.y, label: "SCAN OFF", at: timestamp };
    return;
  }

  if (processGlassAnodeCollision(timestamp, rhythm)) return;

  const expectedLane = getPatternLaneIndex(beatIndex, rhythm);
  if (expectedLane !== null && activeLaneIndex !== expectedLane) {
    const laneLabel = String.fromCharCode(65 + expectedLane);
    setAccuracyFeedback("SWITCH", `PATTERN · SWITCH TO LANE ${laneLabel}`);
    lastAccuracyEvent = { x: sensorAim.x, y: sensorAim.y, label: `LANE ${laneLabel}`, at: timestamp };
    drawLaboratory(timestamp);
    return;
  }

  const target = heatSources
    .filter((source) => !source.detected)
    .map((source) => ({ source, distance: getSourceDistance(source, rhythm) }))
    .sort((first, second) => first.distance - second.distance)[0];

  if (!target || target.distance > 70 || distanceToSegment(target.source, getBeamTarget(timestamp)) > 48) {
    resetLaneLockProgress(rhythm, rhythm.laneYs ? activeLaneIndex : null);
    setAccuracyFeedback("MISS", "MISS · AIM FOR SIGNAL");
    lastAccuracyEvent = { x: sensorAim.x, y: sensorAim.y, label: "MISS", at: timestamp };
    drawLaboratory(timestamp);
    return;
  }

  const accuracy = rhythm.accuracy;
  const rating = target.distance <= accuracy.perfect ? "PERFECT"
    : target.distance <= accuracy.great ? "GREAT"
      : target.distance <= accuracy.good ? "GOOD" : "MISS";
  if (rating === "MISS") {
    resetLaneLockProgress(rhythm, rhythm.laneYs ? activeLaneIndex : null);
    setAccuracyFeedback(rating, "MISS · CENTER AIM");
    lastAccuracyEvent = { x: target.source.x, y: target.source.y, label: rating, at: timestamp };
    drawLaboratory(timestamp);
    return;
  }

  const gate = getGateForSource(target.source);
  if (gate && !isGateOpen(gate, beatIndex)) {
    setAccuracyFeedback("BLOCKED", "SHUTTER CLOSED · WAIT FOR GREEN");
    lastAccuracyEvent = { x: gate.x, y: target.source.y, label: "BLOCKED", at: timestamp };
    drawLaboratory(timestamp);
    return;
  }

  heatSources.forEach((source) => {
    if (source !== target.source
      && !source.detected
      && (!rhythm.laneYs || source.y === rhythm.laneYs[activeLaneIndex])) {
      source.lockHits = 0;
    }
  });
  target.source.lockHits += 1;
  target.source.accuracyBonus += rating === "PERFECT" ? 50 : rating === "GREAT" ? 25 : 10;
  const lockHits = target.source.lockHits;
  const requiredHits = levels[sessionLevelId].lockBeats;
  setAccuracyFeedback(rating, `${rating} · LOCK ${lockHits}/${requiredHits}`);
  lastAccuracyEvent = { x: target.source.x, y: target.source.y, label: rating, at: timestamp };

  if (lockHits >= requiredHits) {
    target.source.detected = true;
    target.source.detectedAt = timestamp;
    spawnVisualBurst(target.source.x, target.source.y, timestamp, "detection");
    playDetectionSound();
    if (gate) gate.cleared = true;
    const gateReward = gate ? gate.reward : 0;
    const reward = 250 + target.source.accuracyBonus + gateReward;
    target.source.detectedReward = reward;
    score += reward;
    saveBestScore(sessionLevelId, score);
    const detectedCount = heatSources.filter((source) => source.detected).length;
    setAccuracyFeedback(rating, `${rating} · +${reward}`);
    elements.gameAnnouncement.textContent =
      `${rating} scan lock. Heat source detected. ${reward} points awarded${gateReward ? `, including ${gateReward} shutter-clearance bonus` : ""}. ${detectedCount} of ${heatSources.length} sources found.`;
    lastAccuracyEvent = { x: target.source.x, y: target.source.y, label: `+${reward}`, at: timestamp };
    if (detectedCount === heatSources.length && (levels[sessionLevelId].gates || []).every((item) => item.cleared)) completeLevel();
  }

  drawLaboratory(timestamp);
}

function updateVictorySummary() {
  const detectedSources = heatSources.filter((source) => source.detected);
  const gates = levels[sessionLevelId].gates || [];
  const lanes = levels[sessionLevelId].laneYs || [];
  const baseRewards = detectedSources.length * 250;
  const accuracyRewards = detectedSources.reduce((total, source) => total + source.accuracyBonus, 0);
  const shutterRewards = detectedSources.reduce((total, source) => (
    total + Math.max(0, source.detectedReward - 250 - source.accuracyBonus)
  ), 0);
  const minutes = String(Math.floor(elapsedSeconds / 60)).padStart(2, "0");
  const seconds = String(Math.floor(elapsedSeconds % 60)).padStart(2, "0");

  elements.victoryScore.textContent = score.toLocaleString("en-US");
  elements.victorySources.textContent = `${String(detectedSources.length).padStart(2, "0")} / ${String(heatSources.length).padStart(2, "0")}`;
  elements.victorySecondaryLabel.textContent = gates.length ? "SHUTTERS" : "SCAN LANES";
  elements.victoryShutters.textContent = gates.length
    ? `${String(gates.filter((gate) => gate.cleared).length).padStart(2, "0")} / ${String(gates.length).padStart(2, "0")}`
    : `${String(lanes.length).padStart(2, "0")} / ${String(lanes.length).padStart(2, "0")}`;
  elements.victoryTime.textContent = `${minutes}:${seconds}`;
  elements.victoryDetectionScore.textContent = baseRewards.toLocaleString("en-US");
  elements.victoryAccuracyScore.textContent = accuracyRewards.toLocaleString("en-US");
  elements.victoryClearanceLabel.textContent = gates.length ? "SHUTTER CLEARANCE" : "ARRAY CLEAR BONUS";
  elements.victoryClearanceScore.textContent = (shutterRewards + completionBonus).toLocaleString("en-US");
}

function showCampaignVictory(nextLevelId = null) {
  const levelNumber = String(Number(sessionLevelId)).padStart(2, "0");
  const campaignSize = String(Object.keys(levels).length).padStart(2, "0");
  const campaignComplete = nextLevelId === null;
  const nextLevelNumber = campaignComplete ? null : String(Number(nextLevelId)).padStart(2, "0");
  const sourceCount = heatSources.length;
  victoryReplayLevelId = sessionLevelId;
  victoryContinueLevelId = nextLevelId;
  elements.victoryKickerText.textContent = campaignComplete
    ? `CAMPAIGN COMPLETE · ${levelNumber} / ${campaignSize}`
    : `CAMPAIGN MILESTONE · ${levelNumber} / ${campaignSize}`;
  elements.victoryTitleLevel.textContent = levels[sessionLevelId].name;
  elements.victoryMessage.textContent = campaignComplete
    ? `All ${sourceCount} final heat signatures identified. The tungsten reactor is stable. Campaign data archive complete.`
    : `All ${sourceCount} heat signatures identified. Level ${Number(nextLevelId)} is now unlocked.`;
  elements.victoryReplayLabel.textContent = `REPLAY LEVEL ${Number(sessionLevelId)}`;
  elements.victoryContinueLabel.textContent = campaignComplete ? "RETURN TO MENU" : `CONTINUE TO LEVEL ${nextLevelNumber}`;
  elements.victoryCredits.hidden = !campaignComplete;
  elements.victoryActions.classList.toggle("is-campaign-complete", campaignComplete);
  elements.creditsScreen.hidden = true;
  elements.victoryScreen.removeAttribute("aria-hidden");
  if (campaignComplete) elements.victoryUnlockStatus.textContent = "ALL OPERATIONS COMPLETE · DATA ARCHIVE SECURED";
  updateVictorySummary();
  elements.victoryScreen.hidden = false;
  elements.victoryContinue.focus({ preventScroll: true });
}

function completeLevel() {
  if (levelCompleted || levelFailed) return;
  if (!heatSources.every((source) => source.detected)
    || !(levels[sessionLevelId].gates || []).every((gate) => gate.cleared)) return;
  levelCompleted = true;
  spawnVisualBurst(506, 107, performance.now(), "victory");
  playVictorySound();
  completionBonus = sessionLevelId === "002" ? 500 : sessionLevelId === "004" ? 1000 : 0;
  score += completionBonus;
  saveBestScore(sessionLevelId, score);
  const gates = levels[sessionLevelId].gates || [];
  const clearance = gates.length ? ` · ${gates.length}/${gates.length} SHUTTERS CLEARED` : "";
  const bonusMessage = completionBonus ? ` A ${completionBonus}-point array clearance reward was added.` : "";
  elements.gameAnnouncement.textContent = `Level complete. Final score ${score}. All heat sources detected${gates.length ? " and both shutters cleared" : ""}.${bonusMessage}`;
  elements.missionReward.textContent = `ALL ${heatSources.length} HEAT SOURCES${clearance} · ${score} DATA`;
  if (sessionLevelId === "001") {
    unlockLevel2();
    showCampaignVictory("002");
  } else if (sessionLevelId === "002") {
    unlockLevel3();
    showCampaignVictory("003");
  } else if (sessionLevelId === "003") {
    unlockLevel4();
    showCampaignVictory("004");
  } else {
    showCampaignVictory();
  }
  updateScoreRecordStatus(elements.victoryRecordStatus);
  setRunning(false);
  elements.runToggle.disabled = true;
  elements.scanToggle.disabled = true;
  setScanEnabled(false);
}

function failLevel(reason) {
  if (levelFailed || levelCompleted) return;
  levelFailed = true;
  spawnVisualBurst(506, sessionLevelId === "004" ? 50 : sessionLevelId === "003" ? 58 : 107, performance.now(), "failure");
  playDefeatSound();
  const detectedCount = heatSources.filter((source) => source.detected).length;
  const minutes = String(Math.floor(elapsedSeconds / 60)).padStart(2, "0");
  const seconds = String(Math.floor(elapsedSeconds % 60)).padStart(2, "0");
  elements.defeatScore.textContent = score.toLocaleString("en-US");
  updateScoreRecordStatus(elements.defeatRecordStatus);
  elements.defeatSources.textContent = `${String(detectedCount).padStart(2, "0")} / ${String(heatSources.length).padStart(2, "0")}`;
  elements.defeatTime.textContent = `${minutes}:${seconds}`;
  elements.defeatReason.textContent = reason;
  const levelNumber = String(Number(sessionLevelId)).padStart(2, "0");
  elements.defeatKicker.textContent = `OPERATION ${levelNumber} · FAILURE`;
  elements.defeatTitle.textContent = `${levels[sessionLevelId].name} failure.`;
  elements.defeatRetryLabel.textContent = `RETRY LEVEL ${Number(sessionLevelId)}`;
  elements.defeatScreen.hidden = false;
  elements.gameAnnouncement.textContent = `Level failed. ${reason}. Retry the experiment after adjusting the scan.`;
  setRunning(false);
  elements.runToggle.disabled = true;
  elements.scanToggle.disabled = true;
  setScanEnabled(false);
  elements.defeatRetry.focus({ preventScroll: true });
}

function updateGameState() {
  const now = performance.now();
  const elapsed = Math.max(0, Math.min(0.1, (now - lastGameTick) / 1000));
  lastGameTick = now;
  if (elements.appShell.hidden || !running || levelCompleted || levelFailed) return;
  const level = levels[sessionLevelId];
  const energyCapacity = level.sensorEnergyCapacity || 100;

  elapsedSeconds += elapsed;
  rhythmElapsed += elapsed * 1000;
  if (scanEnabled) {
    sensorEnergy = Math.max(0, sensorEnergy - elapsed * (level.sensorEnergyDrainRate || 0.42));
  } else {
    sensorEnergy = Math.min(energyCapacity, sensorEnergy + elapsed * (level.sensorEnergyRechargeRate || 1.4));
  }

  updateMovingHeatTargets(elapsed);
  updateEmpSystem(elapsed);
  if (updateAnodeTemperatures(elapsed)) return;
  if (updateReactorTemperature(elapsed)) return;

  const beatIndex = Math.floor(rhythmElapsed / levels[sessionLevelId].beatDuration);
  if (beatIndex > lastBeatIndex) {
    lastBeatIndex = beatIndex;
    processRhythmPulse(now, beatIndex);
  }
  updateRhythmReadout();

  if (sensorEnergy > 0 && !levels[sessionLevelId].retainLockProgressOnPause) {
    heatSources.forEach((source) => {
      if (!source.detected && !scanEnabled) source.lockHits = 0;
    });
  }

  if (sensorEnergy <= 0 && scanEnabled) setScanEnabled(false);
  updateGameHud();
}

function updateEmpSystem(elapsed) {
  const level = levels[sessionLevelId];
  if (!level.empPulseInterval) return;

  empPulseCountdown -= elapsed;
  if (empLockRemaining > 0) {
    empLockRemaining = Math.max(0, empLockRemaining - elapsed);
    if (empLockRemaining === 0) empLockedSwitch = null;
  }

  if (empPulseCountdown <= 0) {
    empPulseCountdown = level.empPulseInterval;
    empLockedSwitch = lastUsedSwitch;
    empLockRemaining = level.empLockDuration;
    spawnVisualBurst(506, sessionLevelId === "004" ? 50 : 58, performance.now(), "emp");
  }
  updateEmpStatus();
}

function updateMovingHeatTargets(elapsed) {
  const level = levels[sessionLevelId];
  if (!level.movingTargets) return;

  heatSources.forEach((source) => {
    if (source.detected) return;
    source.moveTimer -= elapsed;
    if (source.moveTimer <= 0) {
      source.moveTargetX = level.targetMinX + Math.random() * (level.targetMaxX - level.targetMinX);
      source.moveSpeed = level.targetMoveSpeed.min
        + Math.random() * (level.targetMoveSpeed.max - level.targetMoveSpeed.min);
      source.moveTimer = level.targetMoveInterval.min
        + Math.random() * (level.targetMoveInterval.max - level.targetMoveInterval.min);
    }

    const distance = source.moveTargetX - source.x;
    source.x += Math.sign(distance) * Math.min(Math.abs(distance), source.moveSpeed * elapsed);
  });
}

function startLevel(levelId) {
  const level = levels[levelId];
  if (!level) {
    console.error("Cannot start an unknown laboratory level.", levelId);
    return;
  }
  if ((levelId === "002" && !level2Unlocked)
    || (levelId === "003" && !level3Unlocked)
    || (levelId === "004" && !level4Unlocked)) return;

  const openingFromMenu = elements.appShell.hidden;
  elements.appShell.classList.remove("is-screen-entering", "is-level-transition");
  elements.menuScreen.hidden = true;
  elements.appShell.hidden = false;
  void elements.appShell.offsetWidth;
  elements.appShell.classList.add(openingFromMenu ? "is-screen-entering" : "is-level-transition");
  elements.experimentNumber.textContent = level.experimentTag;
  elements.activeLevel.textContent = `LEVEL ${Number(levelId)} · ${level.name.toUpperCase()}`;
  elements.experimentTitle.textContent = level.name;
  elements.experimentDescription.textContent = level.experimentIntro;
  elements.instrumentArrayLabel.textContent = level.arrayLabel;
  sessionLevelId = levelId;
  activeLaneIndex = 0;
  heatSources = createHeatSources(levelId);
  elapsedSeconds = 0;
  rhythmElapsed = level.beatDuration / 2;
  lastBeatIndex = 0;
  score = 0;
  currentRunSetNewBest = false;
  completionBonus = 0;
  sensorEnergy = level.sensorEnergyCapacity || 100;
  reactorTemperature = level.reactorInitialTemperature || ambientTemperature;
  empPulseCountdown = level.empPulseInterval || 0;
  empLockRemaining = 0;
  empLockedSwitch = null;
  lastUsedSwitch = "scan";
  lastAnodeAudioState = "stable";
  lastReactorAudioState = "stable";
  lastEmpAudioState = "standby";
  levelCompleted = false;
  levelFailed = false;
  anodeTemperatures = level.anodeInitialTemperature ? level.laneYs.map(() => level.anodeInitialTemperature) : [];
  updateAnodeTelemetry();
  updateReactorTelemetry();
  levelStartedAt = performance.now();
  sensorAim.x = level.laneTolerance ? heatSources[0].x : 760;
  sensorAim.y = level.laneTolerance ? heatSources[0].y : 52;
  elements.labCaptionLabel.textContent = level.chamberLabel;
  elements.labCaptionTitle.textContent = level.chamberTitle;
  elements.labCaptionDetail.textContent = level.chamberDetail;
  elements.labCanvas.setAttribute("aria-label", level.canvasDescription);
  elements.sensorControls.setAttribute("aria-label", level.controlsDescription);
  elements.sensorControls.classList.toggle("is-dual-lane", Boolean(level.laneYs));
  elements.sensorControls.classList.toggle("is-emp-overload", levelId === "003");
  elements.sensorControls.classList.toggle("is-tungsten-reactor", levelId === "004");
  elements.appShell.classList.toggle("is-emp-overload", levelId === "003");
  elements.appShell.classList.toggle("is-tungsten-reactor", levelId === "004");
  elements.sensorInstructions.textContent = level.sensorHint;
  elements.rhythmTrack.setAttribute("aria-label", level.rhythmDescription);
  sensorAngle = 0;
  (level.gates || []).forEach((gate) => {
    gate.cleared = false;
  });
  lastAccuracyEvent = null;
  visualBursts = [];
  elements.missionReward.textContent = (level.gates || []).length
    ? `DETECT ALL ${heatSources.length} SOURCES AND CLEAR EVERY SHUTTER`
    : `DETECT ALL ${heatSources.length} HEAT SOURCES`;
  setAccuracyFeedback("SYNC", "AIM FOR THE PULSE");
  elements.gameAnnouncement.textContent = "";
  elements.missionComplete.hidden = true;
  elements.defeatScreen.hidden = true;
  elements.victoryScreen.hidden = true;
  elements.drive.value = String(level.drive);
  elements.irradiance.value = String(level.irradiance);
  elements.material.value = level.material;
  elements.runToggle.disabled = false;
  elements.scanToggle.disabled = false;
  updateAimReadout();
  setScanEnabled(level.startScanEnabled !== false);
  setRunning(true);
  lastGameTick = performance.now();
  updateReadouts();
  history.fill(displayedSignal);
  updateGameHud();
  drawChart();
  drawLaboratory();
  requestLaboratoryAnimation();
}

function returnToMainMenu() {
  setRunning(false);
  stopLaboratoryAnimation();
  elements.creditsScreen.hidden = true;
  elements.victoryScreen.removeAttribute("aria-hidden");
  elements.appShell.classList.remove("is-screen-entering", "is-level-transition");
  elements.menuScreen.classList.remove("is-screen-entering");
  elements.appShell.hidden = true;
  elements.menuScreen.hidden = false;
  void elements.menuScreen.offsetWidth;
  elements.menuScreen.classList.add("is-screen-entering");
  showMenuView("home");
  elements.playGame.focus();
}

function updateSoundControl() {
  const state = audioEnabled ? "ON" : "MUTED";
  const label = audioEnabled ? "Mute all game audio" : "Unmute all game audio";
  [elements.soundToggle, elements.gameSoundToggle].forEach((toggle) => {
    toggle.setAttribute("aria-pressed", String(audioEnabled));
    toggle.setAttribute("aria-label", label);
  });
  elements.soundState.textContent = state;
  elements.gameSoundState.textContent = state;
}

function updateAimReadout() {
  const azimuth = Math.round((sensorAim.x - 450) / 900 * 120);
  const elevation = Math.round((115 - sensorAim.y) / 230 * 60);
  const azimuthSign = azimuth >= 0 ? "+" : "";
  const elevationSign = elevation >= 0 ? "+" : "";
  elements.aimReadout.textContent = `AZ ${azimuthSign}${azimuth}° · EL ${elevationSign}${elevation}°`;
  elements.aimReticle.style.left = `${sensorAim.x / 9}%`;
  elements.aimReticle.style.top = `${sensorAim.y / 2.3}%`;
}

function aimSensorAtPointer(event) {
  if (event.target.closest("button")) return;
  const bounds = elements.sensorControls.getBoundingClientRect();
  if (!bounds.width || !bounds.height) return;
  sensorAim.x = Math.max(0, Math.min(900, (event.clientX - bounds.left) / bounds.width * 900));
  sensorAim.y = Math.max(0, Math.min(230, (event.clientY - bounds.top) / bounds.height * 230));
  const laneYs = levels[sessionLevelId].laneYs;
  if (laneYs) {
    activeLaneIndex = laneYs.reduce((closest, laneY, index) => (
      Math.abs(laneY - sensorAim.y) < Math.abs(laneYs[closest] - sensorAim.y) ? index : closest
    ), 0);
  }
  updateAimReadout();
  updateGameHud();
  drawLaboratory(performance.now());
}

function switchScanLane(laneIndex) {
  const laneYs = levels[sessionLevelId].laneYs;
  if (levelFailed || !laneYs || laneIndex < 0 || laneIndex >= laneYs.length) return;

  activeLaneIndex = laneIndex;
  sensorAim.y = laneYs[laneIndex];
  const laneLabel = String.fromCharCode(65 + laneIndex);
  elements.gameAnnouncement.textContent = `Lane ${laneLabel} selected. Match the pulse sequence.`;
  updateAimReadout();
  updateGameHud();
  drawLaboratory(performance.now());
}

function handleSensorKeydown(event) {
  if (event.target !== elements.sensorControls || levelFailed) return;

  const key = event.key.toLowerCase();
  if (event.code === "Space") {
    event.preventDefault();
    if (isEmpSwitchLocked("scan")) return;
    lastUsedSwitch = "scan";
    setScanEnabled(!scanEnabled);
    return;
  }

  const laneYs = levels[sessionLevelId].laneYs;
  if (laneYs && ["arrowup", "w", "arrowdown", "s"].includes(key)) {
    event.preventDefault();
    const direction = ["arrowup", "w"].includes(key) ? -1 : 1;
    switchScanLane((activeLaneIndex + direction + laneYs.length) % laneYs.length);
    return;
  }

  const movement = {
    arrowup: [0, -20], w: [0, -20],
    arrowdown: [0, 20], s: [0, 20],
    arrowleft: [-20, 0], a: [-20, 0],
    arrowright: [20, 0], d: [20, 0]
  }[key];
  if (!movement) return;

  event.preventDefault();
  sensorAim.x = Math.max(0, Math.min(900, sensorAim.x + movement[0]));
  sensorAim.y = Math.max(0, Math.min(230, sensorAim.y + movement[1]));
  updateAimReadout();
  drawLaboratory(performance.now());
}

function setScanEnabled(enabled) {
  if (enabled && isEmpSwitchLocked("scan")) return;
  const wasEnabled = scanEnabled;
  if (enabled && (sensorEnergy <= 0 || levelCompleted || levelFailed)) {
    scanEnabled = false;
    elements.scanToggle.setAttribute("aria-pressed", "false");
    elements.scanToggle.setAttribute("aria-label", "Resume scanning beam");
    elements.scanState.textContent = "OFF";
    elements.scanToggle.disabled = levelCompleted || levelFailed || isEmpSwitchLocked("scan");
    if (wasEnabled) playScanSwitchSound(false);
    updateScanAudio();
    updateGameHud();
    return;
  }
  scanEnabled = enabled;
  elements.scanToggle.setAttribute("aria-pressed", String(scanEnabled));
  elements.scanToggle.setAttribute("aria-label", scanEnabled ? "Pause scanning beam" : "Resume scanning beam");
  elements.scanState.textContent = scanEnabled ? "ON" : "OFF";
  elements.scanToggle.disabled = levelCompleted || levelFailed || isEmpSwitchLocked("scan");
  if (!scanEnabled && running && !levelCompleted && !levels[sessionLevelId].retainLockProgressOnPause) {
    heatSources.forEach((source) => {
      if (!source.detected) source.lockHits = 0;
    });
    setAccuracyFeedback("SCAN OFF", "SCAN OFF · HOLD");
  } else if (scanEnabled && running) {
    setAccuracyFeedback("SYNC", "WAIT FOR PULSE");
  }
  if (wasEnabled !== scanEnabled) playScanSwitchSound(scanEnabled);
  updateScanAudio();
  updateGameHud();
  updateRhythmReadout();
  drawLaboratory(performance.now());
}

function initializeAudioGraph() {
  if (masterGain) return;

  masterGain = audioContext.createGain();
  masterGain.gain.setValueAtTime(0, audioContext.currentTime);
  masterGain.connect(audioContext.destination);

  ambientGain = audioContext.createGain();
  ambientGain.gain.setValueAtTime(0.012, audioContext.currentTime);
  ambientGain.connect(masterGain);
  ambientOscillators = [48, 72].map((frequency, index) => {
    const oscillator = audioContext.createOscillator();
    oscillator.type = index === 0 ? "sine" : "triangle";
    oscillator.frequency.value = frequency;
    oscillator.connect(ambientGain);
    oscillator.start();
    return oscillator;
  });

  scanGain = audioContext.createGain();
  scanGain.gain.setValueAtTime(0, audioContext.currentTime);
  scanGain.connect(masterGain);
  scanFilter = audioContext.createBiquadFilter();
  scanFilter.type = "lowpass";
  scanFilter.frequency.value = 260;
  scanFilter.Q.value = 1.2;
  scanFilter.connect(scanGain);
  scanOscillators = [92, 184].map((frequency, index) => {
    const oscillator = audioContext.createOscillator();
    oscillator.type = index === 0 ? "triangle" : "sine";
    oscillator.frequency.value = frequency;
    oscillator.connect(scanFilter);
    oscillator.start();
    return oscillator;
  });

  const scanLfo = audioContext.createOscillator();
  const scanLfoDepth = audioContext.createGain();
  scanLfo.frequency.value = 0.32;
  scanLfoDepth.gain.value = 90;
  scanLfo.connect(scanLfoDepth);
  scanLfoDepth.connect(scanFilter.frequency);
  scanLfo.start();
}

function updateScanAudio() {
  if (!audioContext || !scanGain) return;
  const targetGain = audioEnabled && running && scanEnabled ? 0.045 : 0;
  scanGain.gain.cancelScheduledValues(audioContext.currentTime);
  scanGain.gain.setTargetAtTime(targetGain, audioContext.currentTime, 0.12);
}

function playAudioTone(frequency, duration, volume, type = "sine", delay = 0, endFrequency = frequency) {
  if (!audioEnabled || !audioContext || !masterGain) return;

  const startAt = audioContext.currentTime + delay;
  const oscillator = audioContext.createOscillator();
  const envelope = audioContext.createGain();
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, startAt);
  if (endFrequency !== frequency) {
    oscillator.frequency.exponentialRampToValueAtTime(Math.max(1, endFrequency), startAt + duration);
  }
  envelope.gain.setValueAtTime(0.0001, startAt);
  envelope.gain.exponentialRampToValueAtTime(volume, startAt + Math.min(0.04, duration / 3));
  envelope.gain.exponentialRampToValueAtTime(0.0001, startAt + duration);
  oscillator.connect(envelope);
  envelope.connect(masterGain);
  oscillator.start(startAt);
  oscillator.stop(startAt + duration + 0.03);
}

function playAudioNoise(delay, duration, volume, centerFrequency) {
  if (!audioEnabled || !audioContext || !masterGain) return;

  const startAt = audioContext.currentTime + delay;
  const frameCount = Math.ceil(audioContext.sampleRate * duration);
  const noiseBuffer = audioContext.createBuffer(1, frameCount, audioContext.sampleRate);
  const channel = noiseBuffer.getChannelData(0);
  for (let index = 0; index < frameCount; index += 1) {
    channel[index] = Math.random() * 2 - 1;
  }
  const source = audioContext.createBufferSource();
  const filter = audioContext.createBiquadFilter();
  const envelope = audioContext.createGain();
  source.buffer = noiseBuffer;
  filter.type = "bandpass";
  filter.frequency.value = centerFrequency;
  filter.Q.value = 0.8;
  envelope.gain.setValueAtTime(0.0001, startAt);
  envelope.gain.exponentialRampToValueAtTime(volume, startAt + 0.015);
  envelope.gain.exponentialRampToValueAtTime(0.0001, startAt + duration);
  source.connect(filter);
  filter.connect(envelope);
  envelope.connect(masterGain);
  source.start(startAt);
  source.stop(startAt + duration + 0.02);
}

function playBackgroundNote() {
  if (!audioEnabled) return;
  const notes = [110, 164.81, 220, 146.83, 196, 246.94, 164.81, 220];
  const frequency = notes[musicStep % notes.length];
  musicStep += 1;
  playAudioTone(frequency, 1.65, 0.025, "sine");
  playAudioTone(frequency * 1.5, 1.1, 0.007, "triangle");
}

function startBackgroundMusic() {
  if (musicInterval !== null) return;
  musicStep = 0;
  playBackgroundNote();
  musicInterval = window.setInterval(playBackgroundNote, 1800);
}

function stopBackgroundMusic() {
  if (musicInterval === null) return;
  window.clearInterval(musicInterval);
  musicInterval = null;
}

function playScanSwitchSound(enabled) {
  playAudioTone(enabled ? 420 : 320, 0.12, 0.035, "sine", 0, enabled ? 620 : 190);
}

function playDetectionSound() {
  [659.25, 880, 1174.66].forEach((frequency, index) => {
    playAudioTone(frequency, 0.2, 0.055, "sine", index * 0.085);
  });
}

function playEmpWarningSound() {
  playAudioTone(540, 0.16, 0.07, "square");
  playAudioTone(680, 0.16, 0.07, "square", 0.25);
}

function playEmpDischargeSound() {
  playAudioTone(118, 0.5, 0.12, "sawtooth", 0, 38);
  playAudioTone(980, 0.22, 0.045, "sine", 0.02, 170);
  playAudioNoise(0, 0.32, 0.055, 1250);
}

function playWarningAlarm(critical = false) {
  const frequency = critical ? 920 : 720;
  playAudioTone(frequency, 0.19, 0.08, "square");
  playAudioTone(frequency * 0.78, 0.2, 0.07, "square", 0.27);
}

function playVictorySound() {
  [523.25, 659.25, 783.99, 1046.5].forEach((frequency, index) => {
    playAudioTone(frequency, 0.62, 0.07, "sine", index * 0.16);
  });
}

function playDefeatSound() {
  playAudioTone(260, 0.45, 0.09, "triangle", 0, 92);
  playAudioTone(130, 0.62, 0.06, "sine", 0.22, 65);
}

async function toggleGameAudio() {
  elements.soundToggle.disabled = true;
  elements.gameSoundToggle.disabled = true;
  elements.soundFeedback.textContent = "";
  elements.gameSoundFeedback.textContent = "";
  try {
    if (audioEnabled) {
      audioEnabled = false;
      stopBackgroundMusic();
      if (masterGain && audioContext) {
        masterGain.gain.setTargetAtTime(0, audioContext.currentTime, 0.06);
      }
      updateScanAudio();
      updateSoundControl();
      window.setTimeout(() => {
        if (!audioEnabled && audioContext && audioContext.state === "running") audioContext.suspend();
      }, 220);
      return;
    }

    const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextConstructor) {
      elements.soundFeedback.textContent = "AUDIO IS NOT AVAILABLE IN THIS BROWSER.";
      elements.gameSoundFeedback.textContent = "AUDIO IS NOT AVAILABLE IN THIS BROWSER.";
      return;
    }

    audioContext = audioContext || new AudioContextConstructor();
    await audioContext.resume();
    initializeAudioGraph();
    audioEnabled = true;
    masterGain.gain.cancelScheduledValues(audioContext.currentTime);
    masterGain.gain.setTargetAtTime(0.58, audioContext.currentTime, 0.12);
    updateSoundControl();
    updateScanAudio();
    if (!elements.appShell.hidden) {
      lastAnodeAudioState = "stable";
      lastReactorAudioState = "stable";
      lastEmpAudioState = "standby";
      updateAnodeTelemetry();
      updateReactorTelemetry();
      updateEmpStatus();
    }
    startBackgroundMusic();
  } catch (error) {
    audioEnabled = false;
    stopBackgroundMusic();
    if (masterGain && audioContext) masterGain.gain.setTargetAtTime(0, audioContext.currentTime, 0.06);
    updateScanAudio();
    updateSoundControl();
    elements.soundFeedback.textContent = "AUDIO COULD NOT START. CHECK BROWSER PERMISSIONS.";
    elements.gameSoundFeedback.textContent = "AUDIO COULD NOT START. CHECK BROWSER PERMISSIONS.";
    console.error("Unable to toggle laboratory audio.", error);
  } finally {
    elements.soundToggle.disabled = false;
    elements.gameSoundToggle.disabled = false;
  }
}

function roundedRect(context, x, y, width, height, radius) {
  const corner = Math.min(radius, width / 2, height / 2);
  context.beginPath();
  context.moveTo(x + corner, y);
  context.lineTo(x + width - corner, y);
  context.quadraticCurveTo(x + width, y, x + width, y + corner);
  context.lineTo(x + width, y + height - corner);
  context.quadraticCurveTo(x + width, y + height, x + width - corner, y + height);
  context.lineTo(x + corner, y + height);
  context.quadraticCurveTo(x, y + height, x, y + height - corner);
  context.lineTo(x, y + corner);
  context.quadraticCurveTo(x, y, x + corner, y);
  context.closePath();
}

function spawnVisualBurst(x, y, timestamp, kind = "detection") {
  const palette = kind === "emp"
    ? { rgb: "104, 201, 255", color: "#d8f4ff", glow: "#48baff" }
    : kind === "failure"
      ? { rgb: "255, 101, 71", color: "#ffe0be", glow: "#ff573f" }
      : kind === "victory"
        ? { rgb: "126, 255, 202", color: "#e0fff1", glow: "#58f0bd" }
        : sessionLevelId === "001"
          ? { rgb: "112, 255, 218", color: "#dcfff5", glow: "#57ffcf" }
          : sessionLevelId === "002"
            ? { rgb: "177, 190, 255", color: "#f1f3ff", glow: "#93a8ff" }
            : sessionLevelId === "003"
              ? { rgb: "119, 200, 255", color: "#e9f8ff", glow: "#4eabff" }
              : { rgb: "255, 190, 92", color: "#fff1c8", glow: "#ffae45" };
  const particleCount = kind === "detection" ? 28 : 42;
  const particles = Array.from({ length: particleCount }, () => {
    const angle = Math.random() * Math.PI * 2;
    return {
      angle,
      speed: 36 + Math.random() * (kind === "emp" ? 150 : 116),
      size: 0.8 + Math.random() * 1.8,
      color: Math.random() > 0.55 ? palette.color : palette.glow
    };
  });
  visualBursts.push({
    x,
    y,
    startedAt: timestamp,
    duration: kind === "emp" ? 720 : kind === "failure" ? 1080 : 900,
    kind,
    particles,
    ...palette
  });
  if (visualBursts.length > 8) visualBursts.shift();
}

function drawBeamParticles(timestamp, targetX, targetY, reactorMode, empOverloadMode, dualLaneMode) {
  if (!scanEnabled || !running) return;
  const deltaX = targetX - 506;
  const deltaY = targetY - 107;
  const beamLength = Math.hypot(deltaX, deltaY);
  if (!beamLength) return;
  const perpendicularX = -deltaY / beamLength;
  const perpendicularY = deltaX / beamLength;
  const color = empOverloadMode ? "123, 207, 255"
    : reactorMode ? "255, 205, 109"
      : dualLaneMode ? "209, 217, 255" : "153, 255, 225";

  labContext.save();
  labContext.globalCompositeOperation = "lighter";
  beamParticles.forEach((particle) => {
    const progress = (particle.phase + timestamp / 1000 * particle.speed) % 1;
    const shimmer = Math.sin(timestamp / 115 + particle.phase * 12) * 1.1;
    const offset = particle.side + shimmer;
    const x = 506 + deltaX * progress + perpendicularX * offset;
    const y = 107 + deltaY * progress + perpendicularY * offset;
    const tailProgress = Math.max(0, progress - 0.035);
    const tailX = 506 + deltaX * tailProgress + perpendicularX * offset;
    const tailY = 107 + deltaY * tailProgress + perpendicularY * offset;
    const alpha = 0.24 + Math.sin(progress * Math.PI) * 0.66;

    labContext.globalAlpha = alpha;
    labContext.beginPath();
    labContext.moveTo(tailX, tailY);
    labContext.lineTo(x, y);
    labContext.strokeStyle = `rgba(${color}, 0.7)`;
    labContext.lineWidth = particle.size * 0.8;
    labContext.shadowColor = empOverloadMode ? "#67caff" : reactorMode ? "#ffc46a" : dualLaneMode ? "#c1ceff" : "#8dffe0";
    labContext.shadowBlur = 7;
    labContext.stroke();
    labContext.beginPath();
    labContext.arc(x, y, particle.size, 0, Math.PI * 2);
    labContext.fillStyle = "#f4ffff";
    labContext.shadowBlur = 10;
    labContext.fill();
  });
  labContext.restore();
}

function drawImpactEffects(timestamp) {
  visualBursts = visualBursts.filter((burst) => timestamp - burst.startedAt < burst.duration);
  if (!visualBursts.length) return;

  labContext.save();
  labContext.globalCompositeOperation = "lighter";
  visualBursts.forEach((burst) => {
    const age = Math.max(0, timestamp - burst.startedAt);
    const progress = Math.min(1, age / burst.duration);
    const fade = 1 - progress;
    const radius = 7 + progress * (burst.kind === "emp" ? 42 : 34);

    labContext.globalAlpha = fade * 0.82;
    labContext.beginPath();
    labContext.arc(burst.x, burst.y, radius, 0, Math.PI * 2);
    labContext.strokeStyle = `rgba(${burst.rgb}, ${0.72 * fade})`;
    labContext.lineWidth = burst.kind === "failure" ? 2.6 : 1.7;
    labContext.shadowColor = burst.glow;
    labContext.shadowBlur = 13;
    labContext.stroke();

    if (progress < 0.28) {
      const flashRadius = 3 + progress * 48;
      const flash = labContext.createRadialGradient(burst.x, burst.y, 0, burst.x, burst.y, flashRadius);
      flash.addColorStop(0, `rgba(255, 255, 240, ${0.82 * fade})`);
      flash.addColorStop(0.22, `rgba(${burst.rgb}, ${0.56 * fade})`);
      flash.addColorStop(1, `rgba(${burst.rgb}, 0)`);
      labContext.fillStyle = flash;
      labContext.beginPath();
      labContext.arc(burst.x, burst.y, flashRadius, 0, Math.PI * 2);
      labContext.fill();
    }

    burst.particles.forEach((particle) => {
      const travel = particle.speed * age / 1000 * (1 - progress * 0.18);
      const gravity = age * age * 0.000025;
      const directionX = Math.cos(particle.angle);
      const directionY = Math.sin(particle.angle);
      const x = burst.x + directionX * travel;
      const y = burst.y + directionY * travel + gravity;
      const tail = Math.min(13, travel * 0.22 + 2);
      labContext.globalAlpha = fade * 0.9;
      labContext.beginPath();
      labContext.moveTo(x - directionX * tail, y - directionY * tail);
      labContext.lineTo(x, y);
      labContext.strokeStyle = `rgba(${burst.rgb}, ${fade * 0.75})`;
      labContext.lineWidth = particle.size;
      labContext.shadowColor = burst.glow;
      labContext.shadowBlur = 8;
      labContext.stroke();
      labContext.beginPath();
      labContext.arc(x, y, particle.size * fade, 0, Math.PI * 2);
      labContext.fillStyle = particle.color;
      labContext.fill();
    });
  });
  labContext.restore();
}

function drawScanGates() {
  const gates = levels[sessionLevelId].gates || [];
  const beatIndex = Math.floor(rhythmElapsed / levels[sessionLevelId].beatDuration);
  gates.forEach((gate, index) => {
    const open = isGateOpen(gate, beatIndex);
    const accent = gate.cleared ? "#83f3cb" : open ? "#79eac5" : "#ffb56e";
    labContext.save();
    labContext.lineWidth = 2;
    labContext.strokeStyle = "rgba(181, 204, 194, 0.74)";
    labContext.fillStyle = "#263738";
    [-7, 3].forEach((offset) => {
      roundedRect(labContext, gate.x + offset, 97, 4, 20, 1);
      labContext.fill();
      labContext.stroke();
    });
    labContext.shadowColor = accent;
    labContext.shadowBlur = open ? 9 : 12;
    labContext.strokeStyle = accent;
    labContext.lineWidth = open ? 2 : 3;
    labContext.beginPath();
    if (open) {
      labContext.moveTo(gate.x - 7, 99);
      labContext.lineTo(gate.x + 7, 99);
      labContext.moveTo(gate.x - 7, 115);
      labContext.lineTo(gate.x + 7, 115);
    } else {
      labContext.moveTo(gate.x - 7, 107);
      labContext.lineTo(gate.x + 7, 107);
    }
    labContext.stroke();
    labContext.fillStyle = accent;
    labContext.beginPath();
    labContext.arc(gate.x, 89, 2, 0, Math.PI * 2);
    labContext.fill();
    labContext.shadowBlur = 0;
    labContext.fillStyle = gate.cleared ? "#a8f8db" : "#a1b9ae";
    labContext.font = "6px monospace";
    labContext.textAlign = "center";
    labContext.fillText(`SHUTTER ${String.fromCharCode(65 + index)} · ${gate.cleared ? "CLEAR" : open ? "OPEN" : "CLOSED"}`, gate.x, 82);
    labContext.restore();
  });
}

function drawHeatSources(timestamp) {
  const dualLaneMode = Boolean(levels[sessionLevelId].laneYs);
  const empOverloadMode = sessionLevelId === "003";
  const reactorMode = sessionLevelId === "004";
  heatSources.forEach((source, index) => {
    if (!source.detected && source.lockHits === 0) return;

    const age = source.detected ? Math.max(0, timestamp - source.detectedAt) : 0;
    const pulse = 0.65 + (Math.sin(timestamp / 270 + index) + 1) * 0.15;
    const lockProgress = source.lockHits / levels[sessionLevelId].lockBeats;
    const detectedColor = empOverloadMode ? "#b8e8ff" : reactorMode ? "#fff0b2" : dualLaneMode ? "#c9d7ff" : "#a2ffe0";
    const activeColor = empOverloadMode ? "#ff9b58" : reactorMode ? "#ffb85c" : dualLaneMode ? "#d2c6ff" : "#ffd195";
    const detectedGlow = empOverloadMode ? "#55baff" : reactorMode ? "#ffcc65" : dualLaneMode ? "#9fb5ff" : "#73f9c9";
    const activeGlow = empOverloadMode ? "#ff5a2e" : reactorMode ? "#ff7432" : dualLaneMode ? "#a88aff" : "#ffb56e";
    const glowRadius = source.detected ? dualLaneMode ? 23 : 19 : 8 + lockProgress * 12;
    const glow = labContext.createRadialGradient(source.x, source.y, 1, source.x, source.y, glowRadius);
    glow.addColorStop(0, source.detected
      ? empOverloadMode ? "rgba(155, 220, 255, 0.98)"
        : reactorMode ? "rgba(255, 233, 164, 0.98)"
        : dualLaneMode ? "rgba(172, 196, 255, 0.98)" : "rgba(146, 255, 224, 0.96)"
      : empOverloadMode
        ? `rgba(255, 132, 68, ${0.08 + lockProgress * 0.78})`
        : reactorMode ? `rgba(255, 175, 65, ${0.08 + lockProgress * 0.78})`
        : dualLaneMode
        ? `rgba(169, 139, 255, ${0.08 + lockProgress * 0.78})`
        : `rgba(255, 184, 108, ${0.08 + lockProgress * 0.72})`);
    glow.addColorStop(1, empOverloadMode ? "rgba(59, 142, 255, 0)"
      : reactorMode ? "rgba(255, 92, 36, 0)"
      : dualLaneMode ? "rgba(111, 142, 255, 0)" : "rgba(255, 156, 91, 0)");
    labContext.save();
    labContext.globalCompositeOperation = "lighter";
    labContext.fillStyle = glow;
    labContext.beginPath();
    labContext.arc(source.x, source.y, glowRadius, 0, Math.PI * 2);
    labContext.fill();
    labContext.beginPath();
    labContext.arc(source.x, source.y, source.detected ? 4.5 : 2 + lockProgress * 2, 0, Math.PI * 2);
    labContext.fillStyle = source.detected ? detectedColor : activeColor;
    labContext.shadowColor = source.detected ? detectedGlow : activeGlow;
    labContext.shadowBlur = source.detected ? 15 : 4 + lockProgress * 8;
    labContext.fill();

    if (source.detected) {
      const ringCount = dualLaneMode || empOverloadMode ? 4 : 3;
      const ringDuration = reactorMode ? 1150 : dualLaneMode ? 1050 : empOverloadMode ? 900 : 800;
      for (let ring = 0; ring < ringCount; ring += 1) {
        const wave = (age / ringDuration + ring / ringCount) % 1;
        labContext.beginPath();
        labContext.arc(source.x, source.y, 6 + wave * (reactorMode ? 54 : dualLaneMode ? 48 : 38), 0, Math.PI * 2);
        labContext.strokeStyle = empOverloadMode
          ? `rgba(89, 181, 255, ${(1 - wave) * 0.88})`
          : reactorMode ? `rgba(255, 202, 102, ${(1 - wave) * 0.88})`
          : dualLaneMode
          ? `rgba(147, 176, 255, ${(1 - wave) * 0.82})`
          : `rgba(123, 255, 218, ${(1 - wave) * 0.8})`;
        labContext.lineWidth = 1.5;
        labContext.shadowColor = empOverloadMode ? "#4eabff" : reactorMode ? "#ffb94f" : dualLaneMode ? "#91adff" : "#80ffdb";
        labContext.shadowBlur = 8;
        labContext.stroke();
      }
      const rewardDuration = reactorMode ? 1600 : dualLaneMode ? 1550 : empOverloadMode ? 1450 : 1250;
      if (age < rewardDuration) {
        labContext.globalCompositeOperation = "source-over";
        labContext.globalAlpha = 1 - age / rewardDuration;
        labContext.fillStyle = empOverloadMode ? "#c5edff" : reactorMode ? "#fff0bf" : dualLaneMode ? "#e1e8ff" : "#ccffed";
        labContext.font = "bold 17px monospace";
        labContext.shadowColor = empOverloadMode ? "#55baff" : reactorMode ? "#ffab43" : dualLaneMode ? "#93aaff" : "#68ffcf";
        labContext.shadowBlur = 9;
        labContext.fillText(`+${source.detectedReward}`, source.x + 10, source.y - 12 - age / rewardDuration * 16);
      }
    } else {
      labContext.beginPath();
      labContext.arc(source.x, source.y, 5 + lockProgress * 11, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * lockProgress);
      labContext.strokeStyle = empOverloadMode
        ? `rgba(116, 202, 255, ${pulse})`
        : reactorMode ? `rgba(255, 218, 138, ${pulse})`
        : dualLaneMode
        ? `rgba(199, 185, 255, ${pulse})`
        : `rgba(255, 210, 145, ${pulse})`;
      labContext.lineWidth = 1.4;
      labContext.stroke();
    }
    labContext.restore();
  });
}

function drawRhythmEffects(timestamp) {
  const rhythm = levels[sessionLevelId];
  const empOverloadMode = sessionLevelId === "003";
  const reactorMode = sessionLevelId === "004";
  const beatDuration = rhythm.beatDuration;
  const phase = (rhythmElapsed % beatDuration) / beatDuration;
  labContext.save();
  if (rhythm.laneYs) {
    const scheduledLane = getScheduledLaneIndex(rhythm);
    const lanePulseColor = empOverloadMode ? "82, 183, 255" : reactorMode ? "255, 188, 76" : "198, 204, 255";
    const laneIdleColor = empOverloadMode ? "75, 133, 198" : reactorMode ? "184, 111, 55" : "148, 172, 255";
    const laneScheduledShadow = empOverloadMode ? "#69bdff" : reactorMode ? "#ffbf62" : "#bec5ff";
    const laneIdleShadow = empOverloadMode ? "#3379c9" : reactorMode ? "#b45a31" : "#778aff";
    rhythm.laneYs.forEach((laneY, index) => {
      const isScheduledLane = index === scheduledLane;
      const lanePhase = isScheduledLane ? phase : (phase + 0.42) % 1;
      labContext.beginPath();
      labContext.arc(506, laneY, 5 + lanePhase * (isScheduledLane ? 21 : 14), 0, Math.PI * 2);
      labContext.strokeStyle = isScheduledLane
        ? `rgba(${lanePulseColor}, ${0.62 * (1 - lanePhase)})`
        : `rgba(${laneIdleColor}, ${0.2 * (1 - lanePhase)})`;
      labContext.lineWidth = isScheduledLane ? 1.7 : 1;
      labContext.shadowColor = isScheduledLane ? laneScheduledShadow : laneIdleShadow;
      labContext.shadowBlur = isScheduledLane ? 12 : 5;
      labContext.stroke();
    });
  } else {
    const pulseRadius = 5 + phase * 20;
    labContext.beginPath();
    labContext.arc(506, 107, pulseRadius, 0, Math.PI * 2);
    labContext.strokeStyle = empOverloadMode
      ? `rgba(76, 167, 255, ${0.7 * (1 - phase)})`
      : `rgba(116, 255, 219, ${0.46 * (1 - phase)})`;
    labContext.lineWidth = 1.2;
    labContext.shadowColor = empOverloadMode ? "#3e9cff" : "#6fffd2";
    labContext.shadowBlur = empOverloadMode ? 15 : 8;
    labContext.stroke();
  }

  if (lastAccuracyEvent) {
    const age = Math.max(0, timestamp - lastAccuracyEvent.at);
    if (age < 800) {
      const dualLaneMode = Boolean(rhythm.laneYs);
      labContext.globalAlpha = 1 - age / 800;
      labContext.fillStyle = empOverloadMode
        ? lastAccuracyEvent.label.startsWith("+") ? "#e4f5ff" : "#ffbd8b"
        : reactorMode
          ? lastAccuracyEvent.label.startsWith("+") ? "#fff1bf" : "#ffc181"
        : lastAccuracyEvent.label.startsWith("+")
          ? dualLaneMode ? "#e5eaff" : "#dcffae"
          : dualLaneMode ? "#c5ceff" : "#c2fff0";
      labContext.font = "bold 10px monospace";
      labContext.textAlign = "center";
      labContext.shadowColor = empOverloadMode ? "#54baff" : reactorMode ? "#ffad46" : dualLaneMode ? "#9caaff" : "#65f5ce";
      labContext.shadowBlur = 9;
      labContext.fillText(lastAccuracyEvent.label, lastAccuracyEvent.x, lastAccuracyEvent.y - 17 - age / 800 * 13);
    }
  }
  labContext.restore();
}

function drawDualLaneChambers(driveFraction, timestamp) {
  const lanes = levels[sessionLevelId].laneYs;
  const baseGradient = labContext.createLinearGradient(0, 187, 0, 211);
  baseGradient.addColorStop(0, "#8290b0");
  baseGradient.addColorStop(0.2, "#36415a");
  baseGradient.addColorStop(0.66, "#171e31");
  baseGradient.addColorStop(1, "#697897");
  roundedRect(labContext, 337, 190, 326, 13, 5);
  labContext.fillStyle = baseGradient;
  labContext.fill();
  labContext.strokeStyle = "rgba(173, 191, 255, 0.48)";
  labContext.lineWidth = 1;
  labContext.stroke();
  labContext.fillStyle = "rgba(193, 204, 255, 0.72)";
  [353, 647].forEach((x) => {
    labContext.beginPath();
    labContext.arc(x, 196, 2, 0, Math.PI * 2);
    labContext.fill();
  });

  lanes.forEach((laneY, index) => {
    const isSelectedLane = index === activeLaneIndex;
    const channelPulse = 0.5 + (Math.sin(timestamp / 520 + index * 1.2) + 1) * 0.2;
    const channelGlow = labContext.createRadialGradient(506, laneY, 2, 506, laneY, 174);
    channelGlow.addColorStop(0, `rgba(116, 145, 255, ${0.08 + driveFraction * 0.1 + channelPulse * 0.04 + (isSelectedLane ? 0.07 : 0)})`);
    channelGlow.addColorStop(0.62, `rgba(82, 104, 226, ${0.025 + channelPulse * 0.025})`);
    channelGlow.addColorStop(1, "rgba(81, 110, 232, 0)");
    labContext.fillStyle = channelGlow;
    labContext.fillRect(330, laneY - 42, 352, 84);

    labContext.save();
    labContext.shadowColor = isSelectedLane ? "rgba(160, 177, 255, 0.78)" : "rgba(128, 159, 255, 0.42)";
    labContext.shadowBlur = isSelectedLane ? 22 : 12;
    roundedRect(labContext, 348, laneY - 29, 316, 58, 23);
    const chamberGlass = labContext.createLinearGradient(352, laneY - 27, 660, laneY + 27);
    chamberGlass.addColorStop(0, "rgba(185, 201, 255, 0.19)");
    chamberGlass.addColorStop(0.18, "rgba(80, 100, 184, 0.17)");
    chamberGlass.addColorStop(0.52, "rgba(26, 38, 72, 0.5)");
    chamberGlass.addColorStop(0.84, "rgba(107, 129, 220, 0.16)");
    chamberGlass.addColorStop(1, "rgba(183, 193, 255, 0.2)");
    labContext.fillStyle = chamberGlass;
    labContext.fill();
    labContext.shadowBlur = 0;
    labContext.strokeStyle = `rgba(174, 193, 255, ${isSelectedLane ? 0.7 + channelPulse * 0.18 : 0.38 + channelPulse * 0.12})`;
    labContext.lineWidth = isSelectedLane ? 1.8 : 1;
    labContext.stroke();

    roundedRect(labContext, 361, laneY - 21, 290, 42, 17);
    labContext.fillStyle = "rgba(6, 11, 27, 0.62)";
    labContext.fill();
    labContext.strokeStyle = isSelectedLane ? "rgba(171, 184, 255, 0.46)" : "rgba(148, 169, 251, 0.2)";
    labContext.lineWidth = 1;
    labContext.stroke();

    labContext.setLineDash([3, 7]);
    labContext.strokeStyle = `rgba(159, 178, 255, ${isSelectedLane ? 0.4 + channelPulse * 0.12 : 0.16 + channelPulse * 0.08})`;
    labContext.beginPath();
    labContext.moveTo(377, laneY);
    labContext.lineTo(635, laneY);
    labContext.stroke();
    labContext.setLineDash([]);

    labContext.fillStyle = isSelectedLane ? "rgba(223, 230, 255, 0.94)" : "rgba(190, 202, 255, 0.58)";
    labContext.font = "6px monospace";
    labContext.textAlign = "left";
    labContext.fillText(isSelectedLane ? `ARRAY 0${index + 1} · ACTIVE` : `ARRAY 0${index + 1} · STANDBY`, 379, laneY - 10);
    [355, 657].forEach((x) => {
      labContext.fillStyle = "#a7b8ff";
      labContext.fillRect(x, laneY - 9, 4, 18);
      labContext.beginPath();
      labContext.arc(x + 2, laneY, 2, 0, Math.PI * 2);
      labContext.fillStyle = `rgba(191, 205, 255, ${0.52 + channelPulse * 0.4})`;
      labContext.fill();
    });
    labContext.restore();
  });
}

function drawMovingAnodes(timestamp) {
  const rhythm = levels[sessionLevelId];
  const empOverloadMode = sessionLevelId === "003";
  const reactorMode = sessionLevelId === "004";
  rhythm.laneYs.forEach((laneY, index) => {
    const anode = getMovingAnodePosition(timestamp, index);
    const temperature = anodeTemperatures[index];
    const thermalState = temperature >= rhythm.anodeCriticalTemperature ? "critical"
      : temperature >= rhythm.anodeWarningTemperature ? "warning" : "stable";
    const glow = thermalState === "critical" ? "#ff625c"
      : thermalState === "warning" ? "#ffad55" : empOverloadMode ? "#67baff" : reactorMode ? "#ffbd62" : "#a8c3ff";
    const heatPulse = thermalState === "stable" ? 0 : (Math.sin(timestamp / 145) + 1) * 0.5;

    labContext.save();
    labContext.translate(anode.x, anode.y);
    labContext.globalCompositeOperation = "lighter";
    labContext.shadowColor = glow;
    labContext.shadowBlur = 8 + heatPulse * 9;
    labContext.strokeStyle = thermalState === "stable"
      ? empOverloadMode ? "rgba(151, 211, 255, 0.86)" : reactorMode ? "rgba(255, 211, 136, 0.86)" : "rgba(191, 207, 255, 0.82)"
      : thermalState === "critical" ? `rgba(255, 113, 102, ${0.72 + heatPulse * 0.26})`
        : `rgba(255, 181, 112, ${0.72 + heatPulse * 0.26})`;
    labContext.lineWidth = 1.4;
    labContext.beginPath();
    labContext.arc(0, 0, anode.radius, 0, Math.PI * 2);
    labContext.stroke();
    labContext.fillStyle = thermalState === "stable"
      ? empOverloadMode ? "rgba(65, 152, 255, 0.24)" : reactorMode ? "rgba(255, 154, 63, 0.22)" : "rgba(125, 151, 255, 0.24)"
      : thermalState === "critical" ? `rgba(255, 78, 69, ${0.16 + heatPulse * 0.19})`
        : `rgba(255, 157, 74, ${0.15 + heatPulse * 0.17})`;
    labContext.fill();
    labContext.shadowBlur = 0;
    labContext.strokeStyle = glow;
    labContext.lineWidth = 2;
    labContext.beginPath();
    labContext.moveTo(-5, -3);
    labContext.lineTo(5, 3);
    labContext.moveTo(-5, 3);
    labContext.lineTo(5, -3);
    labContext.stroke();
    labContext.strokeStyle = thermalState === "stable"
      ? reactorMode ? "rgba(255, 220, 156, 0.9)" : "rgba(195, 207, 255, 0.9)"
      : glow;
    labContext.lineWidth = 1.5;
    labContext.beginPath();
    labContext.arc(0, 0, 14, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(1, temperature / rhythm.anodeFailureTemperature));
    labContext.stroke();
    labContext.restore();
  });
}

function drawEmpElectricArc(startX, startY, endX, endY, timestamp, phase) {
  const segmentCount = 10;
  const deltaX = endX - startX;
  const deltaY = endY - startY;
  const length = Math.hypot(deltaX, deltaY) || 1;
  const perpendicularX = -deltaY / length;
  const perpendicularY = deltaX / length;

  labContext.save();
  labContext.globalCompositeOperation = "lighter";
  labContext.beginPath();
  labContext.moveTo(startX, startY);
  for (let index = 1; index < segmentCount; index += 1) {
    const progress = index / segmentCount;
    const envelope = Math.sin(progress * Math.PI);
    const jitter = envelope * (
      Math.sin(timestamp * 0.021 + index * 8.7 + phase) * 8
      + Math.sin(timestamp * 0.009 + index * 4.1 + phase) * 5
    );
    labContext.lineTo(
      startX + deltaX * progress + perpendicularX * jitter,
      startY + deltaY * progress + perpendicularY * jitter
    );
  }
  labContext.lineTo(endX, endY);
  labContext.lineWidth = 2.2;
  labContext.strokeStyle = "rgba(60, 153, 255, 0.78)";
  labContext.shadowColor = "#258aff";
  labContext.shadowBlur = 13;
  labContext.stroke();
  labContext.lineWidth = 0.7;
  labContext.strokeStyle = "rgba(218, 242, 255, 0.94)";
  labContext.shadowBlur = 4;
  labContext.stroke();
  labContext.restore();
}

function drawAdvancedVacuumTube(x, y, timestamp, phase) {
  const pulse = 0.55 + (Math.sin(timestamp / 190 + phase) + 1) * 0.2;
  const glass = labContext.createLinearGradient(x - 14, y, x + 14, y);
  glass.addColorStop(0, "rgba(53, 130, 221, 0.2)");
  glass.addColorStop(0.35, `rgba(83, 174, 255, ${0.13 + pulse * 0.12})`);
  glass.addColorStop(0.72, "rgba(23, 45, 94, 0.28)");
  glass.addColorStop(1, "rgba(110, 202, 255, 0.22)");

  labContext.save();
  labContext.globalCompositeOperation = "lighter";
  labContext.shadowColor = "#278dff";
  labContext.shadowBlur = 12 + pulse * 5;
  roundedRect(labContext, x - 13, y - 36, 26, 72, 12);
  labContext.fillStyle = glass;
  labContext.fill();
  labContext.strokeStyle = `rgba(151, 215, 255, ${0.62 + pulse * 0.2})`;
  labContext.lineWidth = 1.2;
  labContext.stroke();
  labContext.shadowBlur = 0;

  const metal = labContext.createLinearGradient(x - 17, y, x + 17, y);
  metal.addColorStop(0, "#24344d");
  metal.addColorStop(0.38, "#8aa6c3");
  metal.addColorStop(0.68, "#3b5572");
  metal.addColorStop(1, "#17253b");
  [-34, 27].forEach((offset) => {
    roundedRect(labContext, x - 17, y + offset, 34, 9, 2);
    labContext.fillStyle = metal;
    labContext.fill();
    labContext.strokeStyle = "rgba(166, 207, 244, 0.7)";
    labContext.lineWidth = 0.8;
    labContext.stroke();
  });

  const plasma = labContext.createLinearGradient(x, y - 25, x, y + 25);
  plasma.addColorStop(0, "rgba(77, 170, 255, 0)");
  plasma.addColorStop(0.45, `rgba(82, 183, 255, ${0.28 + pulse * 0.28})`);
  plasma.addColorStop(1, "rgba(81, 147, 255, 0)");
  labContext.fillStyle = plasma;
  labContext.fillRect(x - 5, y - 25, 10, 50);
  labContext.strokeStyle = "#c3eaff";
  labContext.lineWidth = 1.2;
  labContext.shadowColor = "#46a9ff";
  labContext.shadowBlur = 8;
  labContext.beginPath();
  labContext.moveTo(x, y - 26);
  labContext.lineTo(x, y - 10);
  labContext.quadraticCurveTo(x + Math.sin(timestamp / 160 + phase) * 5, y, x, y + 8);
  labContext.lineTo(x, y + 25);
  labContext.stroke();
  labContext.shadowBlur = 0;
  labContext.fillStyle = "#daefff";
  [-27, 27].forEach((offset) => {
    labContext.beginPath();
    labContext.arc(x, y + offset, 2.2, 0, Math.PI * 2);
    labContext.fill();
  });
  labContext.restore();
}

function drawEmpScanLanes(timestamp) {
  const rhythm = levels[sessionLevelId];
  const scheduledLane = getScheduledLaneIndex(rhythm);

  rhythm.laneYs.forEach((laneY, index) => {
    const isActive = index === activeLaneIndex;
    const isScheduled = index === scheduledLane;
    const shimmer = 0.22 + (Math.sin(timestamp / 320 + index) + 1) * 0.08;
    labContext.save();
    labContext.setLineDash([5, 7]);
    labContext.strokeStyle = isScheduled
      ? `rgba(113, 195, 255, ${0.38 + shimmer})`
      : `rgba(74, 135, 211, ${shimmer + (isActive ? 0.18 : 0)})`;
    labContext.lineWidth = isActive ? 1.4 : 1;
    labContext.shadowColor = isScheduled ? "#58b7ff" : "#3379c9";
    labContext.shadowBlur = isScheduled ? 9 : 4;
    labContext.beginPath();
    labContext.moveTo(366, laneY);
    labContext.lineTo(654, laneY);
    labContext.stroke();
    labContext.setLineDash([]);
    labContext.fillStyle = isActive ? "#c5eaff" : isScheduled ? "#87caff" : "#658dbd";
    labContext.font = "6px monospace";
    labContext.textAlign = "left";
    labContext.fillText(`${isActive ? "ACTIVE" : "CHANNEL"} · ${String.fromCharCode(65 + index)}`, 672, laneY + 3);
    labContext.restore();
  });
}

function drawEmpOverloadChamber(driveFraction, timestamp) {
  const pulseWarning = empPulseCountdown > 0
    && empPulseCountdown <= levels["003"].empWarningDuration;
  const pulseLocked = empLockRemaining > 0;
  const surge = 0.5 + (Math.sin(timestamp / 270) + 1) * 0.25
    + (pulseWarning ? 0.15 : pulseLocked ? 0.28 : 0);
  const chamberGlow = labContext.createRadialGradient(506, 89, 10, 506, 89, 260);
  chamberGlow.addColorStop(0, `rgba(255, 83, 34, ${0.13 + driveFraction * 0.12})`);
  chamberGlow.addColorStop(0.42, `rgba(49, 112, 222, ${0.12 + surge * 0.09})`);
  chamberGlow.addColorStop(1, "rgba(12, 16, 31, 0)");
  labContext.fillStyle = chamberGlow;
  labContext.fillRect(270, 0, 455, 202);

  labContext.save();
  labContext.shadowColor = "rgba(53, 124, 255, 0.48)";
  labContext.shadowBlur = 19;
  roundedRect(labContext, 294, 28, 418, 150, 18);
  const hull = labContext.createLinearGradient(294, 28, 712, 178);
  hull.addColorStop(0, "rgba(67, 88, 125, 0.46)");
  hull.addColorStop(0.22, "rgba(19, 28, 47, 0.84)");
  hull.addColorStop(0.72, "rgba(11, 17, 32, 0.88)");
  hull.addColorStop(1, "rgba(69, 70, 97, 0.5)");
  labContext.fillStyle = hull;
  labContext.fill();
  labContext.shadowBlur = 0;
  labContext.strokeStyle = "rgba(94, 157, 244, 0.72)";
  labContext.lineWidth = 1.4;
  labContext.stroke();
  labContext.restore();

  labContext.strokeStyle = "rgba(86, 137, 208, 0.25)";
  labContext.lineWidth = 1;
  [312, 700].forEach((x) => {
    labContext.beginPath();
    labContext.moveTo(x, 42);
    labContext.lineTo(x, 166);
    labContext.stroke();
  });
  [42, 164].forEach((y) => {
    labContext.beginPath();
    labContext.moveTo(306, y);
    labContext.lineTo(700, y);
    labContext.stroke();
  });

  const coreGlow = labContext.createRadialGradient(506, 58, 3, 506, 58, 80);
  coreGlow.addColorStop(0, `rgba(255, 176, 79, ${0.44 + surge * 0.24})`);
  coreGlow.addColorStop(0.28, `rgba(255, 74, 30, ${0.28 + surge * 0.17})`);
  coreGlow.addColorStop(1, "rgba(255, 50, 25, 0)");
  labContext.save();
  labContext.globalCompositeOperation = "lighter";
  labContext.fillStyle = coreGlow;
  labContext.fillRect(414, 0, 184, 126);
  labContext.restore();

  labContext.save();
  roundedRect(labContext, 462, 24, 88, 66, 21);
  const reactorShell = labContext.createLinearGradient(462, 24, 550, 90);
  reactorShell.addColorStop(0, "#788ca5");
  reactorShell.addColorStop(0.2, "#26354a");
  reactorShell.addColorStop(0.54, "#111a2a");
  reactorShell.addColorStop(0.86, "#4b5a70");
  reactorShell.addColorStop(1, "#182437");
  labContext.fillStyle = reactorShell;
  labContext.fill();
  labContext.strokeStyle = "rgba(110, 184, 255, 0.86)";
  labContext.lineWidth = 1.4;
  labContext.shadowColor = "#318fff";
  labContext.shadowBlur = 13;
  labContext.stroke();
  labContext.shadowBlur = 0;

  labContext.beginPath();
  labContext.ellipse(506, 57, 39, 24, timestamp / 1900, 0, Math.PI * 2);
  labContext.strokeStyle = `rgba(78, 166, 255, ${0.52 + surge * 0.35})`;
  labContext.lineWidth = 2;
  labContext.shadowColor = "#298fff";
  labContext.shadowBlur = 11;
  labContext.stroke();
  labContext.beginPath();
  labContext.ellipse(506, 57, 30, 18, -timestamp / 2300, 0, Math.PI * 2);
  labContext.strokeStyle = `rgba(255, 112, 51, ${0.58 + surge * 0.34})`;
  labContext.lineWidth = 1.5;
  labContext.stroke();

  const core = labContext.createRadialGradient(499, 50, 2, 506, 59, 23);
  core.addColorStop(0, "#fff2b1");
  core.addColorStop(0.22, "#ffb24a");
  core.addColorStop(0.55, "#ff5426");
  core.addColorStop(1, "#9d1d25");
  labContext.beginPath();
  labContext.arc(506, 58, 17 + surge * 2, 0, Math.PI * 2);
  labContext.fillStyle = core;
  labContext.shadowColor = "#ff532c";
  labContext.shadowBlur = 15 + surge * 9;
  labContext.fill();
  labContext.restore();

  if (pulseWarning || pulseLocked) {
    const pulseColor = pulseLocked ? "82, 183, 255" : "255, 102, 57";
    const pulseOpacity = 0.42 + (Math.sin(timestamp / 90) + 1) * 0.16;
    labContext.save();
    labContext.globalCompositeOperation = "lighter";
    labContext.strokeStyle = `rgba(${pulseColor}, ${pulseOpacity})`;
    labContext.lineWidth = pulseLocked ? 2 : 1.5;
    labContext.shadowColor = `rgba(${pulseColor}, 0.72)`;
    labContext.shadowBlur = pulseLocked ? 17 : 11;
    labContext.beginPath();
    labContext.ellipse(506, 58, 55 + Math.sin(timestamp / 120) * 4, 34, timestamp / 1100, 0, Math.PI * 2);
    labContext.stroke();
    labContext.restore();
  }

  drawAdvancedVacuumTube(342, 115, timestamp, 0.4);
  drawAdvancedVacuumTube(686, 115, timestamp, 2.2);
  drawEmpElectricArc(480, 79, 355, 87, timestamp, 0.2);
  drawEmpElectricArc(532, 79, 674, 87, timestamp, 2.1);
  drawEmpElectricArc(354, 145, 451, 126, timestamp, 3.5);
  drawEmpElectricArc(666, 145, 562, 126, timestamp, 4.8);

  const floor = labContext.createLinearGradient(0, 178, 0, 207);
  floor.addColorStop(0, "#78869b");
  floor.addColorStop(0.2, "#28374c");
  floor.addColorStop(1, "#111927");
  roundedRect(labContext, 305, 179, 404, 24, 4);
  labContext.fillStyle = floor;
  labContext.fill();
  labContext.strokeStyle = "rgba(123, 168, 227, 0.72)";
  labContext.lineWidth = 1;
  labContext.stroke();
  labContext.fillStyle = "#ff8751";
  labContext.fillRect(420, 185, 172, 2);
  labContext.fillStyle = "rgba(106, 176, 255, 0.72)";
  for (let index = 0; index < 11; index += 1) {
    labContext.fillRect(324 + index * 35, 196, 19, 2);
  }
  labContext.fillStyle = `rgba(255, 126, 67, ${0.7 + surge * 0.25})`;
  labContext.font = "6px monospace";
  labContext.textAlign = "center";
  labContext.fillText("MAGNETIC CONFINEMENT · EMP CORE", 506, 174);
}

function drawTungstenReactorChamber(driveFraction, timestamp) {
  const level = levels["004"];
  const thermalRatio = reactorTemperature / level.reactorFailureTemperature;
  const pulseWarning = empPulseCountdown > 0 && empPulseCountdown <= level.empWarningDuration;
  const pulseLocked = empLockRemaining > 0;
  const critical = reactorTemperature >= level.reactorCriticalTemperature;
  const surge = 0.42 + (Math.sin(timestamp / 310) + 1) * 0.12 + thermalRatio * 0.24;
  const chamberGlow = labContext.createRadialGradient(506, 83, 12, 506, 83, 282);
  chamberGlow.addColorStop(0, `rgba(255, 102, 34, ${0.16 + driveFraction * 0.12 + thermalRatio * 0.16})`);
  chamberGlow.addColorStop(0.42, `rgba(25, 133, 205, ${0.1 + surge * 0.07})`);
  chamberGlow.addColorStop(1, "rgba(12, 16, 24, 0)");
  labContext.fillStyle = chamberGlow;
  labContext.fillRect(238, 0, 526, 208);

  labContext.save();
  labContext.shadowColor = critical ? "#ff572f" : "#318bc3";
  labContext.shadowBlur = 19 + surge * 8;
  roundedRect(labContext, 264, 15, 484, 188, 23);
  const outerShell = labContext.createLinearGradient(264, 15, 748, 203);
  outerShell.addColorStop(0, "#818d98");
  outerShell.addColorStop(0.12, "#2b3945");
  outerShell.addColorStop(0.46, "#111a22");
  outerShell.addColorStop(0.83, "#263743");
  outerShell.addColorStop(1, "#79828b");
  labContext.fillStyle = outerShell;
  labContext.fill();
  labContext.shadowBlur = 0;
  labContext.strokeStyle = critical ? "rgba(255, 117, 66, 0.8)" : "rgba(104, 180, 220, 0.66)";
  labContext.lineWidth = 1.4;
  labContext.stroke();
  labContext.restore();

  roundedRect(labContext, 285, 28, 442, 153, 20);
  const vacuumGlass = labContext.createLinearGradient(285, 28, 727, 181);
  vacuumGlass.addColorStop(0, "rgba(132, 191, 205, 0.12)");
  vacuumGlass.addColorStop(0.48, "rgba(6, 17, 26, 0.44)");
  vacuumGlass.addColorStop(1, "rgba(202, 147, 102, 0.14)");
  labContext.fillStyle = vacuumGlass;
  labContext.fill();
  labContext.strokeStyle = "rgba(180, 220, 231, 0.42)";
  labContext.lineWidth = 1;
  labContext.stroke();

  labContext.strokeStyle = "rgba(135, 188, 207, 0.52)";
  labContext.lineWidth = 2;
  [300, 712].forEach((x) => {
    labContext.beginPath();
    labContext.moveTo(x, 40);
    labContext.lineTo(x, 169);
    labContext.stroke();
  });
  labContext.strokeStyle = "rgba(71, 157, 208, 0.5)";
  labContext.lineWidth = 2;
  [330, 682].forEach((x) => {
    labContext.beginPath();
    labContext.moveTo(x, 28);
    labContext.lineTo(x, 181);
    labContext.stroke();
  });

  const coreX = 506;
  const coreY = 50;
  const coreRadius = 28 + surge * 5;
  const coreGlow = labContext.createRadialGradient(coreX, coreY, 3, coreX, coreY, 88);
  coreGlow.addColorStop(0, `rgba(255, 215, 132, ${0.55 + surge * 0.28})`);
  coreGlow.addColorStop(0.3, `rgba(255, 87, 35, ${0.32 + thermalRatio * 0.32})`);
  coreGlow.addColorStop(1, "rgba(255, 47, 24, 0)");
  labContext.save();
  labContext.globalCompositeOperation = "lighter";
  labContext.fillStyle = coreGlow;
  labContext.fillRect(410, 0, 192, 135);

  labContext.translate(coreX, coreY);
  labContext.rotate(timestamp / 1800);
  labContext.beginPath();
  labContext.ellipse(0, 0, 65, 24, 0, 0, Math.PI * 2);
  labContext.strokeStyle = `rgba(72, 184, 255, ${0.5 + surge * 0.32})`;
  labContext.lineWidth = 2.5;
  labContext.shadowColor = "#239bff";
  labContext.shadowBlur = 12;
  labContext.stroke();
  labContext.rotate(-timestamp / 900);
  labContext.beginPath();
  labContext.ellipse(0, 0, 48, 32, 0, 0, Math.PI * 2);
  labContext.strokeStyle = `rgba(255, 145, 55, ${0.62 + surge * 0.28})`;
  labContext.lineWidth = 2;
  labContext.shadowColor = "#ff652e";
  labContext.shadowBlur = 13;
  labContext.stroke();
  labContext.shadowBlur = 0;

  const reactorShell = labContext.createRadialGradient(-8, -10, 4, 0, 0, coreRadius + 2);
  reactorShell.addColorStop(0, "#fff4be");
  reactorShell.addColorStop(0.22, "#ffc45b");
  reactorShell.addColorStop(0.54, critical ? "#ff6130" : "#ef5729");
  reactorShell.addColorStop(1, "#6e1f26");
  labContext.beginPath();
  labContext.arc(0, 0, coreRadius, 0, Math.PI * 2);
  labContext.fillStyle = reactorShell;
  labContext.shadowColor = critical ? "#ff3b24" : "#ff782d";
  labContext.shadowBlur = 18 + surge * 12;
  labContext.fill();
  labContext.shadowBlur = 0;
  labContext.strokeStyle = "rgba(255, 225, 160, 0.88)";
  labContext.lineWidth = 1.5;
  labContext.stroke();
  labContext.restore();

  labContext.save();
  labContext.globalCompositeOperation = "lighter";
  labContext.strokeStyle = "rgba(39, 153, 241, 0.58)";
  labContext.lineWidth = 2;
  labContext.shadowColor = "#168dff";
  labContext.shadowBlur = 11;
  labContext.beginPath();
  labContext.moveTo(456, 75);
  labContext.bezierCurveTo(432, 95, 466, 104, 491, 111);
  labContext.moveTo(556, 75);
  labContext.bezierCurveTo(582, 92, 545, 103, 521, 111);
  labContext.stroke();
  labContext.restore();

  if (pulseWarning || pulseLocked || critical) {
    const pulseColor = critical ? "255, 86, 47" : pulseLocked ? "82, 183, 255" : "255, 159, 70";
    const pulseOpacity = 0.34 + (Math.sin(timestamp / 95) + 1) * 0.2;
    labContext.save();
    labContext.globalCompositeOperation = "lighter";
    labContext.strokeStyle = `rgba(${pulseColor}, ${pulseOpacity})`;
    labContext.lineWidth = critical ? 2.5 : 1.5;
    labContext.shadowColor = `rgba(${pulseColor}, 0.8)`;
    labContext.shadowBlur = 14;
    labContext.beginPath();
    labContext.ellipse(coreX, coreY, 75 + Math.sin(timestamp / 120) * 5, 39, timestamp / 1300, 0, Math.PI * 2);
    labContext.stroke();
    labContext.restore();
  }

  const floor = labContext.createLinearGradient(0, 181, 0, 207);
  floor.addColorStop(0, "#89939a");
  floor.addColorStop(0.19, "#38434a");
  floor.addColorStop(1, "#151d23");
  roundedRect(labContext, 281, 180, 450, 24, 5);
  labContext.fillStyle = floor;
  labContext.fill();
  labContext.strokeStyle = "rgba(171, 205, 213, 0.58)";
  labContext.lineWidth = 1;
  labContext.stroke();
  labContext.fillStyle = critical ? "#ff7042" : "#ffae52";
  labContext.fillRect(404, 187, 204, 2);
  labContext.fillStyle = "rgba(70, 169, 227, 0.78)";
  for (let index = 0; index < 12; index += 1) {
    labContext.fillRect(302 + index * 34, 197, 18, 2);
  }
  labContext.font = "6px monospace";
  labContext.textAlign = "center";
  labContext.fillStyle = critical ? "#ffab77" : "rgba(255, 221, 160, 0.86)";
  labContext.fillText(`W-TUNGSTEN CONFINEMENT · ${Math.round(reactorTemperature)} K`, 506, 175);
}

function drawTungstenReactorLanes(timestamp) {
  const rhythm = levels["004"];
  const scheduledLane = getScheduledLaneIndex(rhythm);
  rhythm.laneYs.forEach((laneY, index) => {
    const isActive = index === activeLaneIndex;
    const isScheduled = index === scheduledLane;
    const shimmer = 0.2 + (Math.sin(timestamp / 300 + index) + 1) * 0.08;
    labContext.save();
    labContext.setLineDash([4, 7]);
    labContext.strokeStyle = isScheduled
      ? `rgba(255, 190, 89, ${0.48 + shimmer})`
      : `rgba(184, 117, 63, ${shimmer + (isActive ? 0.2 : 0)})`;
    labContext.lineWidth = isActive ? 1.4 : 1;
    labContext.shadowColor = isScheduled ? "#ffbd5b" : "#b15f35";
    labContext.shadowBlur = isScheduled ? 9 : 4;
    labContext.beginPath();
    labContext.moveTo(326, laneY);
    labContext.lineTo(680, laneY);
    labContext.stroke();
    labContext.setLineDash([]);
    labContext.fillStyle = isActive ? "#fff0c2" : isScheduled ? "#ffd184" : "#bc885b";
    labContext.font = "6px monospace";
    labContext.textAlign = "left";
    labContext.fillText(`${isActive ? "ACTIVE" : "CHANNEL"} · ${String.fromCharCode(65 + index)}`, 690, laneY + 3);
    labContext.restore();
  });
}

function drawLaboratory(timestamp = 0) {
  const bounds = elements.labCanvas.getBoundingClientRect();
  if (!bounds.width || !bounds.height) return;
  const dualLaneMode = Boolean(levels[sessionLevelId].laneYs);
  const empOverloadMode = sessionLevelId === "003";
  const reactorMode = sessionLevelId === "004";
  const driveFraction = Number(elements.drive.value) / 100;
  const beamTarget = getBeamStopPoint(getBeamTarget(timestamp));
  const beamTargetX = beamTarget.x;
  const beamTargetY = beamTarget.y;
  const targetAngle = Math.atan2(beamTargetY - 107, beamTargetX - 506);
  const angleDifference = Math.atan2(Math.sin(targetAngle - sensorAngle), Math.cos(targetAngle - sensorAngle));
  sensorAngle += angleDifference * (reducedMotion.matches ? 1 : 0.14);

  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
  const width = Math.round(bounds.width * pixelRatio);
  const height = Math.round(bounds.height * pixelRatio);
  if (elements.labCanvas.width !== width || elements.labCanvas.height !== height) {
    elements.labCanvas.width = width;
    elements.labCanvas.height = height;
  }

  labContext.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  labContext.scale(bounds.width / 900, bounds.height / 230);
  const background = labContext.createLinearGradient(0, 0, 900, 230);
  background.addColorStop(0, empOverloadMode ? "#211019" : reactorMode ? "#27170f" : dualLaneMode ? "#20213a" : "#182128");
  background.addColorStop(0.46, empOverloadMode ? "#1a1829" : reactorMode ? "#1d1b20" : dualLaneMode ? "#1b2038" : "#172327");
  background.addColorStop(1, empOverloadMode ? "#09111f" : reactorMode ? "#10171e" : dualLaneMode ? "#111727" : "#101820");
  labContext.fillStyle = background;
  labContext.fillRect(0, 0, 900, 230);

  const wallGlow = labContext.createRadialGradient(525, 113, 20, 525, 113, 390);
  wallGlow.addColorStop(0, empOverloadMode ? "rgba(191, 62, 45, 0.2)"
    : reactorMode ? "rgba(255, 111, 48, 0.23)"
    : dualLaneMode ? "rgba(103, 115, 222, 0.2)" : "rgba(60, 147, 132, 0.16)");
  wallGlow.addColorStop(1, empOverloadMode || reactorMode ? "rgba(13, 15, 31, 0)"
    : dualLaneMode ? "rgba(13, 15, 31, 0)" : "rgba(11, 18, 24, 0)");
  labContext.fillStyle = wallGlow;
  labContext.fillRect(0, 0, 900, 230);

  labContext.fillStyle = "rgba(7, 11, 15, 0.25)";
  labContext.fillRect(18, 0, 3, 230);
  labContext.fillRect(882, 0, 3, 230);
  labContext.strokeStyle = empOverloadMode ? "rgba(93, 144, 218, 0.17)"
    : reactorMode ? "rgba(210, 147, 100, 0.15)"
    : dualLaneMode ? "rgba(165, 172, 232, 0.1)" : "rgba(154, 181, 180, 0.09)";
  labContext.lineWidth = 1;
  [36, 115, 194, 742, 821, 864].forEach((x) => {
    labContext.beginPath();
    labContext.moveTo(x, 0);
    labContext.lineTo(x, 230);
    labContext.stroke();
  });
  labContext.fillStyle = empOverloadMode ? "rgba(160, 184, 220, 0.54)"
    : reactorMode ? "rgba(218, 178, 135, 0.56)"
    : dualLaneMode ? "rgba(191, 194, 230, 0.4)" : "rgba(178, 198, 192, 0.34)";
  [[28, 19], [28, 211], [872, 19], [872, 211], [755, 18], [755, 212]].forEach(([x, y]) => {
    labContext.beginPath();
    labContext.arc(x, y, 2, 0, Math.PI * 2);
    labContext.fill();
  });
  for (let index = 0; index < 8; index += 1) {
    const x = 40 + index * 39;
    labContext.fillStyle = empOverloadMode
      ? `rgba(122, 159, 222, ${0.07 + index % 3 * 0.018})`
      : reactorMode
      ? `rgba(201, 126, 71, ${0.07 + index % 3 * 0.018})`
      : dualLaneMode
      ? `rgba(133, 146, 206, ${0.06 + index % 3 * 0.018})`
      : `rgba(122, 160, 159, ${0.05 + index % 3 * 0.015})`;
    labContext.fillRect(x, 207, 20, 1);
  }

  const shadowY = dualLaneMode ? 208 : 178;
  const equipmentShadow = labContext.createRadialGradient(515, shadowY, 8, 515, shadowY, 195);
  equipmentShadow.addColorStop(0, "rgba(0, 0, 0, 0.49)");
  equipmentShadow.addColorStop(1, "rgba(0, 0, 0, 0)");
  labContext.fillStyle = equipmentShadow;
  labContext.fillRect(292, dualLaneMode ? 185 : 135, 440, dualLaneMode ? 45 : 95);

  if (empOverloadMode) {
    drawEmpOverloadChamber(driveFraction, timestamp);
    if (dualLaneMode) drawEmpScanLanes(timestamp);
  } else if (reactorMode) {
    drawTungstenReactorChamber(driveFraction, timestamp);
    drawTungstenReactorLanes(timestamp);
  } else if (dualLaneMode) {
    drawDualLaneChambers(driveFraction, timestamp);
    levels[sessionLevelId].laneYs.forEach((laneY, index) => {
      const isSelectedLane = index === activeLaneIndex;
      labContext.fillStyle = isSelectedLane ? "rgba(216, 223, 255, 0.92)" : "rgba(161, 176, 244, 0.5)";
      labContext.font = "7px monospace";
      labContext.textAlign = "left";
      labContext.fillText(`${isSelectedLane ? "ACTIVE" : "STANDBY"} · ${String.fromCharCode(65 + index)}`, 689, laneY + 3);
    });
  } else {
    labContext.save();
    labContext.shadowColor = "rgba(79, 218, 201, 0.19)";
    labContext.shadowBlur = 18;
    roundedRect(labContext, 363, 38, 302, 142, 42);
    const glass = labContext.createLinearGradient(365, 45, 662, 164);
    glass.addColorStop(0, "rgba(166, 225, 217, 0.17)");
    glass.addColorStop(0.22, "rgba(52, 104, 104, 0.14)");
    glass.addColorStop(0.52, "rgba(113, 182, 171, 0.07)");
    glass.addColorStop(0.84, "rgba(176, 226, 215, 0.15)");
    glass.addColorStop(1, "rgba(41, 86, 84, 0.12)");
    labContext.fillStyle = glass;
    labContext.fill();
    labContext.shadowBlur = 0;
    labContext.strokeStyle = "rgba(160, 222, 211, 0.55)";
    labContext.lineWidth = 1.4;
    labContext.stroke();

    roundedRect(labContext, 376, 51, 276, 114, 35);
    labContext.fillStyle = "rgba(5, 13, 17, 0.43)";
    labContext.fill();
    labContext.strokeStyle = "rgba(129, 189, 181, 0.22)";
    labContext.lineWidth = 1;
    labContext.stroke();
    labContext.restore();

    const radiantGlow = labContext.createRadialGradient(506, 109, 2, 506, 109, 91);
    radiantGlow.addColorStop(0, `rgba(255, 188, 102, ${0.07 + driveFraction * 0.14})`);
    radiantGlow.addColorStop(0.28, `rgba(255, 139, 72, ${0.02 + driveFraction * 0.05})`);
    radiantGlow.addColorStop(1, "rgba(255, 128, 68, 0)");
    labContext.fillStyle = radiantGlow;
    labContext.fillRect(408, 26, 196, 166);

    labContext.save();
    labContext.setLineDash([4, 8]);
    labContext.strokeStyle = "rgba(118, 211, 186, 0.26)";
    labContext.lineWidth = 1;
    labContext.beginPath();
    labContext.moveTo(398, 107);
    labContext.lineTo(660, 107);
    labContext.stroke();
    labContext.setLineDash([]);
    labContext.strokeStyle = "rgba(143, 221, 195, 0.32)";
    [[398, 101, 398, 113], [660, 101, 660, 113]].forEach(([x1, y1, x2, y2]) => {
      labContext.beginPath();
      labContext.moveTo(x1, y1);
      labContext.lineTo(x2, y2);
      labContext.stroke();
    });
    labContext.restore();
  }

  drawScanGates();
  drawHeatSources(timestamp);
  if (levels[sessionLevelId].anodeInitialTemperature) drawMovingAnodes(timestamp);

  const beamDeltaX = beamTargetX - 506;
  const beamDeltaY = beamTargetY - 107;
  const beamLength = Math.max(1, Math.hypot(beamDeltaX, beamDeltaY));
  const beamNormalX = -beamDeltaY / beamLength;
  const beamNormalY = beamDeltaX / beamLength;
  const beamGradient = labContext.createLinearGradient(506, 107, beamTargetX, beamTargetY);
  beamGradient.addColorStop(0, empOverloadMode ? "rgba(99, 173, 255, 0.18)"
    : reactorMode ? "rgba(255, 152, 60, 0.19)"
    : dualLaneMode ? "rgba(152, 172, 255, 0.12)" : "rgba(109, 255, 228, 0.12)");
  beamGradient.addColorStop(0.65, empOverloadMode ? "rgba(75, 153, 255, 0.7)"
    : reactorMode ? "rgba(255, 166, 64, 0.76)"
    : dualLaneMode ? "rgba(129, 151, 255, 0.58)" : "rgba(80, 240, 218, 0.56)");
  beamGradient.addColorStop(1, empOverloadMode ? "rgba(223, 243, 255, 0.99)"
    : reactorMode ? "rgba(255, 244, 193, 0.99)"
    : dualLaneMode ? "rgba(223, 231, 255, 0.98)" : "rgba(184, 255, 233, 0.96)");
  labContext.save();
  labContext.globalCompositeOperation = "lighter";
  const coneWidth = scanEnabled ? 4.2 : 2.1;
  labContext.beginPath();
  labContext.moveTo(506 + beamNormalX * coneWidth, 107 + beamNormalY * coneWidth);
  labContext.lineTo(beamTargetX + beamNormalX, beamTargetY + beamNormalY);
  labContext.lineTo(beamTargetX - beamNormalX, beamTargetY - beamNormalY);
  labContext.lineTo(506 - beamNormalX * coneWidth, 107 - beamNormalY * coneWidth);
  labContext.closePath();
  labContext.fillStyle = beamGradient;
  labContext.fill();

  labContext.beginPath();
  labContext.moveTo(506, 107);
  labContext.lineTo(beamTargetX, beamTargetY);
  labContext.strokeStyle = beamGradient;
  labContext.lineWidth = scanEnabled ? 3.2 : 1.7;
  labContext.shadowColor = empOverloadMode ? "rgba(65, 154, 255, 0.98)"
    : reactorMode ? "rgba(255, 117, 42, 0.98)"
    : dualLaneMode ? "rgba(145, 164, 255, 0.96)" : "rgba(93, 255, 224, 0.9)";
  labContext.shadowBlur = scanEnabled ? 20 : 8;
  labContext.stroke();

  labContext.beginPath();
  labContext.moveTo(506, 107);
  labContext.lineTo(beamTargetX, beamTargetY);
  labContext.strokeStyle = empOverloadMode ? "rgba(231, 250, 255, 0.86)"
    : reactorMode ? "rgba(255, 249, 218, 0.9)"
      : dualLaneMode ? "rgba(238, 241, 255, 0.84)" : "rgba(223, 255, 246, 0.82)";
  labContext.lineWidth = scanEnabled ? 0.9 : 0.65;
  labContext.shadowColor = "#ffffff";
  labContext.shadowBlur = 8;
  labContext.stroke();

  drawBeamParticles(timestamp, beamTargetX, beamTargetY, reactorMode, empOverloadMode, dualLaneMode);
  const endpointPulse = 0.72 + (Math.sin(timestamp / 105) + 1) * 0.14;
  const endpointGlow = labContext.createRadialGradient(beamTargetX, beamTargetY, 0, beamTargetX, beamTargetY, 12 + endpointPulse * 7);
  endpointGlow.addColorStop(0, empOverloadMode ? "rgba(232, 249, 255, 0.82)"
    : reactorMode ? "rgba(255, 239, 188, 0.88)"
      : dualLaneMode ? "rgba(237, 240, 255, 0.8)" : "rgba(218, 255, 243, 0.8)");
  endpointGlow.addColorStop(1, empOverloadMode ? "rgba(104, 201, 255, 0)"
    : reactorMode ? "rgba(255, 157, 63, 0)"
      : dualLaneMode ? "rgba(158, 174, 255, 0)" : "rgba(92, 255, 223, 0)");
  labContext.beginPath();
  labContext.arc(beamTargetX, beamTargetY, 12 + endpointPulse * 7, 0, Math.PI * 2);
  labContext.fillStyle = endpointGlow;
  labContext.fill();
  labContext.beginPath();
  labContext.arc(beamTargetX, beamTargetY, scanEnabled ? 3.7 + endpointPulse : 2.6, 0, Math.PI * 2);
  labContext.fillStyle = empOverloadMode ? "#dff4ff" : reactorMode ? "#fff4ca" : dualLaneMode ? "#e1e8ff" : "#ccfff0";
  labContext.shadowBlur = 18;
  labContext.fill();
  labContext.restore();
  drawImpactEffects(timestamp);

  labContext.save();
  labContext.translate(506, 107);
  labContext.rotate(sensorAngle);
  labContext.save();
  labContext.shadowColor = empOverloadMode ? "rgba(255, 92, 48, 0.9)"
    : reactorMode ? "rgba(255, 111, 39, 0.94)"
    : dualLaneMode ? "rgba(183, 143, 255, 0.88)" : "rgba(255, 160, 80, 0.8)";
  labContext.shadowBlur = 10 + driveFraction * 18;
  labContext.strokeStyle = empOverloadMode ? "#ff9c5b" : reactorMode ? "#ffd078" : dualLaneMode ? "#d9c2ff" : "#ffc078";
  labContext.lineWidth = 2;
  labContext.lineCap = "round";
  labContext.beginPath();
  for (let index = 0; index <= 100; index += 1) {
    const progress = index / 100;
    const x = -57 + progress * 114;
    const y = Math.sin(progress * Math.PI * 16) * 7;
    if (index === 0) labContext.moveTo(x, y);
    else labContext.lineTo(x, y);
  }
  labContext.stroke();
  labContext.restore();

  labContext.strokeStyle = empOverloadMode ? "rgba(87, 169, 255, 0.92)"
    : reactorMode ? "rgba(88, 183, 243, 0.94)"
    : dualLaneMode ? "rgba(160, 176, 255, 0.88)" : "rgba(107, 227, 212, 0.8)";
  labContext.lineWidth = 2;
  labContext.shadowColor = empOverloadMode ? "rgba(54, 142, 255, 0.92)"
    : reactorMode ? "rgba(38, 144, 235, 0.9)"
    : dualLaneMode ? "rgba(128, 151, 255, 0.82)" : "rgba(80, 240, 215, 0.72)";
  labContext.shadowBlur = 11;
  [[-83, -17, -57, 0], [-83, 17, -57, 0], [57, 0, 83, -17], [57, 0, 83, 17]].forEach(([x1, y1, x2, y2]) => {
    labContext.beginPath();
    labContext.moveTo(x1, y1);
    labContext.lineTo(x2, y2);
    labContext.stroke();
  });
  labContext.shadowBlur = 0;
  labContext.fillStyle = empOverloadMode ? "#a9d8ff" : reactorMode ? "#99dfff" : dualLaneMode ? "#d4dcff" : "#a8fff1";
  [[-83, -17], [-83, 17], [83, -17], [83, 17]].forEach(([x, y]) => {
    labContext.beginPath();
    labContext.arc(x, y, 2.2, 0, Math.PI * 2);
    labContext.fill();
  });
  labContext.restore();

  if (!dualLaneMode && !empOverloadMode) {
    const flangeGradient = labContext.createLinearGradient(0, 157, 0, 188);
    flangeGradient.addColorStop(0, "#809894");
    flangeGradient.addColorStop(0.18, "#334345");
    flangeGradient.addColorStop(0.55, "#182427");
    flangeGradient.addColorStop(1, "#647a76");
    roundedRect(labContext, 337, 158, 355, 24, 6);
    labContext.fillStyle = flangeGradient;
    labContext.fill();
    labContext.strokeStyle = "rgba(178, 219, 208, 0.64)";
    labContext.lineWidth = 1;
    labContext.stroke();
    labContext.fillStyle = "#bac8bd";
    [353, 674].forEach((x) => {
      labContext.beginPath();
      labContext.arc(x, 170, 2.2, 0, Math.PI * 2);
      labContext.fill();
    });
    roundedRect(labContext, 455, 180, 120, 12, 3);
    labContext.fillStyle = "#263438";
    labContext.fill();
    labContext.strokeStyle = "rgba(136, 171, 163, 0.34)";
    labContext.stroke();
    labContext.fillStyle = "#8ce8db";
    labContext.fillRect(478, 184, 73, 2);
    labContext.fillStyle = "rgba(180, 203, 197, 0.5)";
    labContext.fillRect(426, 193, 178, 5);
    labContext.fillRect(449, 198, 132, 4);

    labContext.strokeStyle = "rgba(176, 229, 218, 0.42)";
    labContext.lineWidth = 2;
    labContext.beginPath();
    labContext.moveTo(395, 54);
    labContext.quadraticCurveTo(388, 101, 395, 150);
    labContext.moveTo(632, 57);
    labContext.quadraticCurveTo(641, 99, 632, 145);
    labContext.stroke();
    labContext.strokeStyle = "rgba(255, 214, 159, 0.24)";
    labContext.lineWidth = 1;
    labContext.beginPath();
    labContext.moveTo(462, 117);
    labContext.lineTo(557, 117);
    labContext.stroke();
  }

  labParticles.forEach((particle, index) => {
    const y = (particle.y - timestamp / 1000 * particle.speed + 230) % 230;
    const pulse = 0.42 + (Math.sin(timestamp / 640 + particle.phase) + 1) * 0.23;
    const x = particle.x + Math.sin(timestamp / 720 + particle.phase) * 2.5;
    const insideChamber = empOverloadMode
      ? x > 305 && x < 705 && y > 34 && y < 174
      : reactorMode
      ? x > 285 && x < 728 && y > 24 && y < 184
      : dualLaneMode
      ? x > 355 && x < 660 && (y > 40 && y < 96 || y > 120 && y < 176)
      : x > 385 && x < 650 && y > 55 && y < 159;
    const particleRadius = particle.radius * (0.72 + pulse * 0.5);
    if (index % 4 === 0) {
      labContext.beginPath();
      labContext.moveTo(x, y + particleRadius * 2.5);
      labContext.lineTo(x - particle.speed * 0.12, y);
      labContext.strokeStyle = insideChamber
        ? empOverloadMode ? `rgba(119, 207, 255, ${pulse * 0.38})`
          : reactorMode ? `rgba(255, 197, 113, ${pulse * 0.42})`
            : dualLaneMode ? `rgba(188, 200, 255, ${pulse * 0.38})` : `rgba(141, 255, 225, ${pulse * 0.38})`
        : `rgba(154, 196, 213, ${pulse * 0.18})`;
      labContext.lineWidth = 0.6;
      labContext.stroke();
    }
    labContext.beginPath();
    labContext.arc(x, y, particleRadius, 0, Math.PI * 2);
    labContext.fillStyle = insideChamber
      ? empOverloadMode ? `rgba(105, 188, 255, ${pulse})`
        : reactorMode ? `rgba(255, 192, 112, ${pulse})`
        : dualLaneMode ? `rgba(191, 203, 255, ${pulse})` : `rgba(160, 245, 222, ${pulse})`
      : empOverloadMode ? `rgba(93, 138, 226, ${pulse * 0.68})`
        : reactorMode ? `rgba(102, 169, 227, ${pulse * 0.7})`
        : dualLaneMode ? `rgba(142, 154, 235, ${pulse * 0.62})` : `rgba(122, 203, 187, ${pulse * 0.58})`;
    labContext.shadowColor = insideChamber
      ? empOverloadMode ? "#4eabff" : reactorMode ? "#ff9c4c" : dualLaneMode ? "#a9baff" : "#78f1d5"
      : empOverloadMode ? "#376fd0" : reactorMode ? "#4c94d2" : dualLaneMode ? "#7587de" : "#49a891";
    labContext.shadowBlur = insideChamber ? 8 + pulse * 3 : 4 + pulse * 2;
    labContext.fill();
  });
  labContext.shadowBlur = 0;
  labContext.fillStyle = "rgba(148, 180, 174, 0.55)";
  labContext.font = "8px monospace";
  labContext.fillStyle = empOverloadMode ? "rgba(193, 213, 255, 0.84)"
    : reactorMode ? "rgba(255, 214, 163, 0.88)"
    : dualLaneMode ? "rgba(186, 197, 255, 0.74)" : "rgba(148, 180, 174, 0.55)";
  labContext.fillText(reactorMode ? "TUNGSTEN CORE / 04"
    : empOverloadMode ? "EMP ARRAY  /  03" : dualLaneMode ? "DUAL ARRAY  /  02" : "VACUUM CELL  /  01", 707, 52);
  labContext.fillStyle = empOverloadMode ? "rgba(255, 157, 101, 0.86)"
    : reactorMode ? "rgba(125, 199, 241, 0.9)"
    : dualLaneMode ? "rgba(145, 160, 238, 0.82)" : "rgba(111, 164, 154, 0.7)";
  labContext.fillText(reactorMode ? "3 CHANNELS · CORE REDLINE"
    : empOverloadMode ? "CORE  ·  8.4 TESLA" : dualLaneMode ? "Pt  ·  2 CHANNELS" : "W  ·  0.02 mm", 707, 67);
  drawRhythmEffects(timestamp);
}

function animateLaboratory(timestamp) {
  laboratoryAnimationFrame = null;
  if (elements.appShell.hidden) return;
  drawLaboratory(timestamp);
  requestLaboratoryAnimation();
}

function requestLaboratoryAnimation() {
  if (elements.appShell.hidden || reducedMotion.matches || laboratoryAnimationFrame !== null) return;
  laboratoryAnimationFrame = window.requestAnimationFrame(animateLaboratory);
}

function stopLaboratoryAnimation() {
  if (laboratoryAnimationFrame === null) return;
  window.cancelAnimationFrame(laboratoryAnimationFrame);
  laboratoryAnimationFrame = null;
}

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
  drawLaboratory();
}

function drawChart() {
  const bounds = elements.chart.getBoundingClientRect();
  if (!bounds.width || !bounds.height) return;

  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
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
  if (nextRunning && isEmpSwitchLocked("run")) return;
  running = nextRunning;
  elements.runToggle.innerHTML = running
    ? '<span class="run-icon" aria-hidden="true">Ⅱ</span><span>PAUSE</span>'
    : '<span class="run-icon" aria-hidden="true">▶</span><span>RESUME</span>';
  elements.runToggle.setAttribute("aria-label", running ? "Pause simulation" : "Resume simulation");
  elements.runToggle.disabled = levelCompleted || levelFailed || isEmpSwitchLocked("run");
  updateScanAudio();
  updateGameHud();
  updateRhythmReadout();
}

[elements.drive, elements.irradiance].forEach((control) => {
  control.addEventListener("input", updateReadouts);
});
elements.material.addEventListener("change", updateReadouts);
elements.runToggle.addEventListener("click", () => {
  if (isEmpSwitchLocked("run")) return;
  lastUsedSwitch = "run";
  setRunning(!running);
});
elements.reset.addEventListener("click", () => startLevel("001"));
elements.replayLevel.addEventListener("click", () => startLevel(sessionLevelId));
elements.defeatRetry.addEventListener("click", () => startLevel(sessionLevelId));
elements.defeatMenu.addEventListener("click", returnToMainMenu);
elements.victoryReplay.addEventListener("click", () => startLevel(victoryReplayLevelId));
elements.victoryContinue.addEventListener("click", () => {
  if (victoryContinueLevelId) startLevel(victoryContinueLevelId);
  else returnToMainMenu();
});
elements.victoryCredits.addEventListener("click", () => {
  elements.victoryScreen.setAttribute("aria-hidden", "true");
  elements.creditsScreen.hidden = false;
  elements.creditsReturn.focus({ preventScroll: true });
});
elements.creditsReturn.addEventListener("click", () => {
  elements.creditsScreen.hidden = true;
  elements.victoryScreen.removeAttribute("aria-hidden");
  elements.victoryCredits.focus({ preventScroll: true });
});
elements.creditsScreen.addEventListener("keydown", (event) => {
  if (event.key !== "Tab") return;
  event.preventDefault();
  elements.creditsReturn.focus();
});
elements.victoryScreen.addEventListener("keydown", (event) => {
  if (event.key !== "Tab") return;
  if (event.shiftKey && document.activeElement === elements.victoryReplay) {
    event.preventDefault();
    elements.victoryContinue.focus();
  } else if (!event.shiftKey && document.activeElement === elements.victoryContinue) {
    event.preventDefault();
    elements.victoryReplay.focus();
  }
});
elements.defeatScreen.addEventListener("keydown", (event) => {
  if (event.key !== "Tab") return;
  if (event.shiftKey && document.activeElement === elements.defeatMenu) {
    event.preventDefault();
    elements.defeatRetry.focus();
  } else if (!event.shiftKey && document.activeElement === elements.defeatRetry) {
    event.preventDefault();
    elements.defeatMenu.focus();
  }
});
elements.playGame.addEventListener("click", () => startLevel("001"));
elements.levelSelect.addEventListener("click", () => showMenuView("levels"));
elements.instructions.addEventListener("click", () => showMenuView("instructions"));
elements.soundToggle.addEventListener("click", toggleGameAudio);
elements.gameSoundToggle.addEventListener("click", toggleGameAudio);
elements.returnToMenu.addEventListener("click", returnToMainMenu);
elements.sensorControls.addEventListener("pointermove", aimSensorAtPointer);
elements.sensorControls.addEventListener("pointerdown", (event) => {
  if (!event.target.closest("button")) elements.sensorControls.focus({ preventScroll: true });
});
elements.sensorControls.addEventListener("keydown", handleSensorKeydown);
elements.scanToggle.addEventListener("click", () => {
  if (isEmpSwitchLocked("scan")) return;
  lastUsedSwitch = "scan";
  setScanEnabled(!scanEnabled);
});
document.querySelectorAll(".level-card").forEach((card) => {
  card.addEventListener("click", () => startLevel(card.dataset.level));
});
document.querySelector("#back-from-levels").addEventListener("click", () => {
  showMenuView("home");
  elements.levelSelect.focus();
});
document.querySelector("#back-from-instructions").addEventListener("click", () => {
  showMenuView("home");
  elements.instructions.focus();
});
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (!elements.creditsScreen.hidden) {
    elements.creditsScreen.hidden = true;
    elements.victoryScreen.removeAttribute("aria-hidden");
    elements.victoryCredits.focus({ preventScroll: true });
    return;
  }
  if (!elements.appShell.hidden) returnToMainMenu();
  else if (elements.menuHome.hidden) {
    showMenuView("home");
    elements.playGame.focus();
  }
});
window.addEventListener("resize", () => {
  drawChart();
  drawLaboratory();
});
reducedMotion.addEventListener("change", requestLaboratoryAnimation);

showMenuView("home");
updateLevelUnlockState();
updateLevelBestScores();
updateSoundControl();
updateAimReadout();
setScanEnabled(scanEnabled);
setRunning(false);
updateReadouts();
updateGameHud();
updateClock();
drawChart();
window.setInterval(takeSample, 500);
window.setInterval(updateGameState, 50);
window.setInterval(updateClock, 1000);
