// 1. Initialize the Client with Properties
import { createMascotteClient } from "@mascotte/avatar-sdk";

// Update the DOM display helper
const updateStatus = (state) => {
  document.getElementById("status").textContent = state.toUpperCase();
};

const updateCredits = (balance) => {
  document.getElementById("credits").textContent = Number(balance).toFixed(2);
};
const container = document.getElementById("avatar-container");
// 1. Initialize Client with all properties and Event Callbacks
const client = createMascotteClient(
  {
    mascotteApiKey: import.meta.env.VITE_MASCOTTE_API_KEY,
    userToken: import.meta.env.VITE_MASCOTTE_USER_TOKEN,
    container: container,
    customization: {
      voice: "Samantha",
      hair: "Hair_Wavy_02",
      avatar: "Xiao",
    },
    showChat: true,
    showControls: true,
    showLoading: true,
    debug: true,
  },
  {
    // --- ALL EVENT CALLBACKS AS PROPERTIES ---
    onConnect: () => {
      console.log("Connected to server");
    },
    onReady: () => {
      console.log("Avatar ready!");
      updateStatus("ready");
    },
    onDisconnect: (reason) => {
      console.log("Disconnected:", reason);
      updateStatus("disconnected");
    },
    onMessage: (msg) => {
      console.log("AI response:", msg.content);
    },
    onSpeakStart: (text) => {
      console.log("Avatar started speaking:", text);
    },
    onSpeakEnd: () => {
      console.log("Avatar finished speaking");
    },
    onError: (error) => {
      console.error("Avatar Error:", error.code);
    },
    onStateChange: (state) => {
      updateStatus(state);
    },
    onSessionStart: (session) => {
      updateCredits(session.creditBalance);
    },
    onCreditUpdate: (status) => {
      updateCredits(status.balance);
    },
    onLowCredits: (balance) => {
      alert(`Low credits: ${balance}`);
    },
  }
);

// 2. Select Menu Options
const options = {
  voices: ["Samantha", "Richard", "Emily", "John", "Puck"],
  hairs: [
    "Hair_Male_01",
    "Hair_Male_03",
    "Hair_Wavy_02",
    "Hair_Straight_02",
    "Pixie_cut",
  ],
  avatars: [
    "Xiao",
    "Achaya",
    "African_Male",
    "Asian_Female",
    "Lu",
    "Alex",
    "Caucasian_Male",
  ],
  camera: ["head", "torso", "body"],
};

// 3. Helper to populate dropdowns
const fillSelect = (id, list) => {
  const el = document.getElementById(id);
  list.forEach((item) => {
    const opt = document.createElement("option");
    opt.value = item;
    opt.textContent = item;
    el.appendChild(opt);
  });
};

fillSelect("voice-select", options.voices);
fillSelect("hair-select", options.hairs);
fillSelect("avatar-select", options.avatars);
fillSelect("camera-select", options.camera);

// 4. Methods / Interactions
document.getElementById("voice-select").onchange = (e) =>
  client.setVoice(e.target.value);
document.getElementById("hair-select").onchange = (e) =>
  client.setHair(e.target.value);
document.getElementById("avatar-select").onchange = (e) =>
  client.setAvatar(e.target.value);
document.getElementById("camera-select").onchange = (e) =>
  client.setCamera(e.target.value);

document.getElementById("btn-speak").onclick = () =>
  client.speak("Hello! I am your AI avatar.");
document.getElementById("btn-ask").onclick = () =>
  client.sendMessage("Tell me a joke");
document.getElementById("btn-stop").onclick = () => client.stopSpeaking();
document.getElementById("btn-reconnect").onclick = () => client.reconnect();
document.getElementById("btn-get-state").onclick = () => {
  console.log("Current State:", client.getState());
};

document.getElementById("btn-is-ready").onclick = () => {
  console.log("Is Avatar Ready?:", client.isReady());
};

document.getElementById("btn-session").onclick = () => {
  console.log("Session Info:", client.getSessionInfo());
};

document.getElementById("btn-credit-status").onclick = () => {
  console.log("Credit Status:", client.getCreditStatus());
};

document.getElementById("btn-disconnect").onclick = () => {
  client.disconnect();
};

document.getElementById("btn-reconnect").onclick = () => client.reconnect();

// 5. Connect the client

client.connect(container);
