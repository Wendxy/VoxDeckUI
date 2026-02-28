const pttButton = document.getElementById("pttButton");
const agentPanel = document.getElementById("agentPanel");
const agentSubPanel = document.getElementById("agentSubPanel");
const statusEl = document.getElementById("status");

let userSpeaking = false;
let agentSpeaking = false;

const setStatus = (value) => {
  statusEl.textContent = value;
};

const syncClasses = () => {
  pttButton.classList.toggle("is-user-speaking", userSpeaking);
  agentPanel?.classList.toggle("is-agent-speaking", agentSpeaking);
  agentSubPanel?.classList.toggle("is-agent-speaking", agentSpeaking);
};

const startUserSpeaking = () => {
  if (userSpeaking) return;
  if (agentSpeaking) {
    stopAgentSpeaking();
  }
  userSpeaking = true;
  setStatus("You are speaking...");
  syncClasses();
  window.voxdeckPTT?.onStart?.();
};

const stopUserSpeaking = () => {
  if (!userSpeaking) return;
  userSpeaking = false;
  setStatus(agentSpeaking ? "Agent speaking..." : "Agent idle");
  syncClasses();
  window.voxdeckPTT?.onStop?.();
};

const startAgentSpeaking = () => {
  // Enforce one active speaker: agent cannot speak while user is speaking.
  if (userSpeaking || agentSpeaking) return;
  agentSpeaking = true;
  setStatus("Agent speaking...");
  syncClasses();
  window.voxdeckPTT?.onAgentStart?.();
};

const stopAgentSpeaking = () => {
  if (!agentSpeaking) return;
  agentSpeaking = false;
  setStatus(userSpeaking ? "You are speaking..." : "Agent idle");
  syncClasses();
  window.voxdeckPTT?.onAgentStop?.();
};

const toggleUserSpeaking = () => {
  if (userSpeaking) {
    stopUserSpeaking();
    return;
  }
  startUserSpeaking();
};

pttButton.addEventListener("click", toggleUserSpeaking);

window.addEventListener("keydown", (event) => {
  if (event.repeat) return;
  if (event.code !== "Space" && event.code !== "Enter") return;
  event.preventDefault();
  toggleUserSpeaking();
});

window.voxdeckPTT = {
  ...window.voxdeckPTT,
  forceStart: startUserSpeaking,
  forceStop: stopUserSpeaking,
  forceAgentStart: startAgentSpeaking,
  forceAgentStop: stopAgentSpeaking,
};
