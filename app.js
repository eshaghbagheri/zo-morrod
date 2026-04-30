// frontend/app.js

// -------------------------
// Load config into UI
// -------------------------

async function loadConfig() {
    const config = await getConfig();

    document.getElementById("lotSize").value = config.lot_size ?? 0.01;
    document.getElementById("profitTarget").value = config.profit_target ?? 1;
    document.getElementById("lossLimit").value = config.loss_limit ?? -1;

    document.getElementById("burstStrong").value = config.burst_strong_count ?? 5;
    document.getElementById("burstWeak").value = config.burst_weak_count ?? 2;
}

// -------------------------
// Save config
// -------------------------

async function saveConfig() {
    const config = {
        lot_size: parseFloat(document.getElementById("lotSize").value),
        profit_target: parseFloat(document.getElementById("profitTarget").value),
        loss_limit: parseFloat(document.getElementById("lossLimit").value),
        burst_strong_count: parseInt(document.getElementById("burstStrong").value),
        burst_weak_count: parseInt(document.getElementById("burstWeak").value)
    };

    await updateConfig(config);

    alert("Config Saved");
}

// -------------------------
// Button bindings
// -------------------------

function bindButtons() {
    document.getElementById("startBtn").onclick = async () => {
        await startBot();
    };

    document.getElementById("stopBtn").onclick = async () => {
        await stopBot();
    };

    document.getElementById("closeProfitBtn").onclick = async () => {
        await closeProfit();
    };

    document.getElementById("closeLossBtn").onclick = async () => {
        await closeLoss();
    };

    document.getElementById("saveConfigBtn").onclick = async () => {
        await saveConfig();
    };
}

// -------------------------
// Init app
// -------------------------

window.onload = async () => {
    bindButtons();
    await loadConfig();
};