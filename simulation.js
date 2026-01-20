let systemRunning = false;
let systemHealth = 100;
let activeErrors = 0;
let recoveryCount = 0;
let monitorInterval;

const healthEl = document.getElementById("health");
const errorEl = document.getElementById("errors");
const recoveryEl = document.getElementById("recoveries");
const logs = document.getElementById("logs");

function log(message, type = "info") {
  const div = document.createElement("div");
  div.className = `log ${type}`;
  div.textContent = `[${new Date().toLocaleTimeString()}] ${message}`;
  logs.prepend(div);
}

function updateUI() {
  healthEl.textContent = systemHealth + "%";
  errorEl.textContent = activeErrors;
  recoveryEl.textContent = recoveryCount;
}

function startSystem() {
  if (systemRunning) return;

  systemRunning = true;
  log("System started. Monitoring active.", "success");

  monitorInterval = setInterval(() => {
    if (activeErrors === 0 && systemHealth < 100) {
      systemHealth += 1;
      updateUI();
    }
  }, 1500);
}

function injectError(type) {
  if (!systemRunning) {
    log("Start the system first.", "warning");
    return;
  }

  activeErrors++;
  systemHealth -= Math.floor(Math.random() * 15) + 10;

  log(`Error detected: ${type}`, "error");
  log("Detection phase triggered.", "warning");

  updateUI();

  setTimeout(() => diagnose(type), 2000);
}

function diagnose(type) {
  log(`Diagnosis in progress for ${type}`, "info");
  setTimeout(() => recover(type), 2000);
}

function recover(type) {
  activeErrors--;
  recoveryCount++;
  systemHealth += Math.floor(Math.random() * 20) + 15;
  if (systemHealth > 100) systemHealth = 100;

  log(`Recovery successful: ${type}`, "success");
  log("System stabilized.", "success");

  updateUI();
}

function resetSystem() {
  clearInterval(monitorInterval);
  systemRunning = false;
  systemHealth = 100;
  activeErrors = 0;
  recoveryCount = 0;
  logs.innerHTML = "";
  updateUI();
  log("System reset completed.", "info");
}
