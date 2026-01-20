// ================= SYSTEM STATE =================
let systemRunning = false;
let systemHealth = 100;
let activeErrors = 0;
let recoveryCount = 0;

// ================= ELEMENT REFERENCES =================
const healthEl = document.getElementById("health");
const errorEl = document.getElementById("errors");
const recoveryEl = document.getElementById("recoveries");
const logBox = document.getElementById("logs");

// ================= UTILITY FUNCTIONS =================
function log(message, type = "info") {
  const entry = document.createElement("div");
  entry.className = `log ${type}`;
  entry.innerText = `[${new Date().toLocaleTimeString()}] ${message}`;
  logBox.prepend(entry);
}

function updateUI() {
  healthEl.innerText = systemHealth + "%";
  errorEl.innerText = activeErrors;
  recoveryEl.innerText = recoveryCount;
}

// ================= SYSTEM CONTROL =================
function startSystem() {
  if (systemRunning) return;

  systemRunning = true;
  log("System started. Monitoring initiated.", "success");

  // Continuous monitoring loop
  window.monitorInterval = setInterval(() => {
    if (activeErrors === 0 && systemHealth < 100) {
      systemHealth += 2;
      updateUI();
    }
  }, 1500);
}

function stopSystem() {
  systemRunning = false;
  clearInterval(window.monitorInterval);
  log("System stopped.", "warning");
}

// ================= ERROR INJECTION =================
function injectError(type) {
  if (!systemRunning) {
    log("Start system before injecting errors.", "warning");
    return;
  }

  activeErrors++;
  systemHealth -= Math.floor(Math.random() * 15) + 10;

  log(`Error Injected: ${type}`, "error");
  log("Detection phase activated.", "warning");

  updateUI();

  // Diagnosis & Recovery
  setTimeout(() => diagnose(type), 2000);
}

// ================= DIAGNOSIS =================
function diagnose(type) {
  log(`Diagnosis started for ${type}.`, "info");

  setTimeout(() => recover(type), 2000);
}

// ================= RECOVERY =================
function recover(type) {
  activeErrors--;
  recoveryCount++;
  systemHealth += Math.floor(Math.random() * 20) + 15;

  if (systemHealth > 100) systemHealth = 100;

  log(`Recovery successful for ${type}.`, "success");
  log("System returned to stable state.", "success");

  updateUI();
}

// ================= RESET =================
function resetSystem() {
  stopSystem();
  systemHealth = 100;
  activeErrors = 0;
  recoveryCount = 0;
  logBox.innerHTML = "";
  updateUI();
  log("System reset completed.", "info");
}
