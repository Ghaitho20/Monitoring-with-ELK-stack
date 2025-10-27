const fs = require("fs");
const path = require("path");

// Define logs folder
const logDir = path.join(__dirname, "logs");
console.log(logDir)

// Create logs folder if it doesn't exist
if (!fs.existsSync(logDir)){
    fs.mkdirSync(logDir, { recursive: true });
}

// Log file path
const logFile = path.join(logDir, "api.log");

// Logging helper function
function log(message) {
    const timestamp = new Date().toISOString();
    const logLine = `[${timestamp}] ${message}\n`;
    fs.appendFileSync(logFile, logLine); // write to file
    console.log(logLine.trim());         // also print to stdout
}

// Example routes
const express = require("express");
const { console } = require("inspector/promises");
const app = express();
const PORT = 3000;
app.use(express.json());

app.get("/", (req, res) => {
    log("GET / request received");
    res.send("Hello from Node API!");
});

app.post("/data", (req, res) => {
    log(`POST /data payload: ${JSON.stringify(req.body)}`);
    res.json({ status: "ok" });
});

app.listen(PORT, () => {
    log(`Node API running on port ${PORT}`);
});
