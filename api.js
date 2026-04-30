// frontend/api.js

const API_URL = "http://127.0.0.1:8000";

// -------------------------
// Generic request helper
// -------------------------

async function post(endpoint, data = {}) {
    const res = await fetch(`${API_URL}${endpoint}`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });

    return await res.json();
}

async function get(endpoint) {
    const res = await fetch(`${API_URL}${endpoint}`);
    return await res.json();
}

// -------------------------
// Bot controls
// -------------------------

async function startBot() {
    return await post("/start");
}

async function stopBot() {
    return await post("/stop");
}

async function closeProfit() {
    return await post("/close-profit");
}

async function closeLoss() {
    return await post("/close-loss");
}

// -------------------------
// Config
// -------------------------

async function getConfig() {
    return await get("/config");
}

async function updateConfig(config) {
    return await post("/config", config);
}

// -------------------------
// Status
// -------------------------

async function getStatus() {
    return await get("/status");
}