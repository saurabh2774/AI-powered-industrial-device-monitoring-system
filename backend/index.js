require("dotenv").config();

const express = require("express");
const mysql = require("mysql2");
const axios = require("axios");
const path = require("path");

const app = express();
app.use(express.json());

const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY;

if (!OPENROUTER_API_KEY) {
    console.error("OPENROUTER_API_KEY missing in .env");
    process.exit(1);
}

// ================= DATABASE =================
const db = mysql.createConnection({
    host: "localhost",
    user: "app_user",
    password: "app123",
    database: "industrial_monitoring"
});

db.connect(err => {
    if (err) {
        console.error("Database connection failed:", err);
        return;
    }
    console.log("Connected to MySQL");
});

// ================= AI GENERATION =================
async function generateExplanation(data) {

    const prompt = `
You are a professional industrial maintenance engineer.

An alert has been triggered with the following data:

Device: ${data.device_name}
Temperature: ${data.temperature} °C
Pressure: ${data.pressure} bar
Voltage: ${data.voltage} V
Alert Type: ${data.alert_type}

Respond strictly in this format:

ROOT CAUSE:
...

CORRECTIVE STEPS:
1.
2.
3.

PREVENTIVE MEASURES:
...
`;

    try {

        const response = await axios.post(
            "https://openrouter.ai/api/v1/chat/completions",
            {
                model: "mistralai/mistral-7b-instruct",
                messages: [
                    { role: "user", content: prompt }
                ],
                temperature: 0.4,
                max_tokens: 400
            },
            {
                headers: {
                    "Authorization": `Bearer ${OPENROUTER_API_KEY}`,
                    "Content-Type": "application/json",
                    "HTTP-Referer": "http://localhost:3000",
                    "X-Title": "Industrial Monitoring System"
                },
                timeout: 20000
            }
        );

        console.log("AI explanation generated successfully");

        return response.data.choices[0].message.content;

    } catch (err) {
        console.error("OpenRouter Error:", err.response?.data || err.message);
        return "AI analysis unavailable.";
    }
}

// ================= STORE ALERT =================
app.post("/alert", async (req, res) => {

    const {
        device_name,
        temperature,
        pressure,
        voltage,
        alert_type
    } = req.body;

    let severity = "Warning";

    if (
        temperature > 100 ||
        pressure > 12 ||
        voltage > 260 ||
        voltage < 180
    ) {
        severity = "Critical";
    }

    const ai_explanation = await generateExplanation(req.body);

    db.query(
        `INSERT INTO alerts
        (device_name, temperature, pressure, voltage, alert_type, severity, ai_explanation)
        VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [
            device_name,
            temperature,
            pressure,
            voltage,
            alert_type,
            severity,
            ai_explanation
        ],
        (err) => {
            if (err) {
                console.error("DB Insert Error:", err);
                return res.status(500).send("Database error");
            }
            res.send("Alert stored successfully");
        }
    );
});

// ================= FETCH ALERTS =================
app.get("/alerts", (req, res) => {
    db.query(
        "SELECT * FROM alerts ORDER BY id DESC",
        (err, results) => {
            if (err) {
                console.error("DB Fetch Error:", err);
                return res.status(500).send("Database error");
            }
            res.json(results);
        }
    );
});

// ================= TEST ROUTE =================
app.get("/test-ai", async (req, res) => {

    const output = await generateExplanation({
        device_name: "Test_Device",
        temperature: 150,
        pressure: 20,
        voltage: 300,
        alert_type: "Temperature Alert"
    });

    res.send(output);
});

// ================= SERVE FRONTEND =================
app.use(express.static(path.join(__dirname, "../frontend")));

app.listen(3000, () => {
    console.log("Backend running on port 3000");
});
