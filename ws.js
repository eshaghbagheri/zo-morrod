// frontend/ws.js

let socket = null;

// -------------------------
// Connect WebSocket
// -------------------------

function connectWS() {
    socket = new WebSocket("ws://127.0.0.1:8000/ws");

    socket.onopen = () => {
        console.log("[WS] Connected");
        updateStatus("CONNECTED");
    };

    socket.onmessage = (event) => {
        const data = JSON.parse(event.data);
        updateDashboard(data);
    };

    socket.onclose = () => {
        console.log("[WS] Disconnected");
        updateStatus("DISCONNECTED");

        // auto reconnect
        setTimeout(() => {
            connectWS();
        }, 2000);
    };

    socket.onerror = (err) => {
        console.error("[WS ERROR]", err);
    };
}

// -------------------------
// UI updates
// -------------------------

function updateStatus(status) {
    const box = document.getElementById("statusBox");
    if (!box) return;

    box.innerText = "Status: " + status;
}

// -------------------------
// Dashboard update
// -------------------------

function updateDashboard(data) {
    const profitBox = document.getElementById("profitBox");
    const positionsBox = document.getElementById("positionsBox");
    const stateBox = document.getElementById("stateBox");

    if (profitBox) {
        profitBox.innerText = "Profit: " + (data.profit || 0);
    }

    if (positionsBox) {
        positionsBox.innerText = "Positions: " + (data.positions || 0);
    }

    if (stateBox) {
        stateBox.innerText = "State: " + (data.state || "UNKNOWN");
    }
}

// auto start
connectWS();