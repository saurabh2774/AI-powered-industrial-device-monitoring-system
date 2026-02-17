# AI-powered-industrial-device-monitoring-system
AI-Powered Industrial Device Monitoring & Diagnostic System

* Overview

IndusGuard AI is a full-stack industrial monitoring system designed to simulate real-world industrial device operations and enhance traditional alert systems using AI-based diagnostics.

The system detects abnormal device parameters such as temperature, pressure, and voltage, classifies severity levels, generates intelligent maintenance recommendations using a Large Language Model (LLM), and visualizes alerts through a web dashboard.

🏗 System Architecture
Device Log File
        ↓
C++ Monitoring Engine
        ↓
REST API (Node.js)
        ↓
Severity Classification
        ↓
AI Diagnostic Engine (OpenRouter LLM)
        ↓
MySQL Database
        ↓
Frontend Dashboard

🚀 Key Features

Log-based industrial device monitoring

Threshold-based anomaly detection

RESTful communication architecture

Severity classification (Warning / Critical)

AI-generated root cause analysis

Preventive maintenance recommendations

MySQL-based persistent storage

Real-time dashboard visualization

Modular layered architecture

Graceful AI failure handling

🧠 Technologies Used
Device Layer

C++

Backend Layer

Node.js

Express.js

OpenRouter API (LLM Integration)

Database

MySQL

Frontend

HTML

CSS

JavaScript

⚙ How It Works

Device sensor data is logged in a structured file.

The C++ engine parses the log and checks for threshold violations.

Alerts are sent to the backend via REST API.

Backend classifies severity levels.

Alert data is enriched with AI-generated diagnostics.

Data is stored in MySQL.

Dashboard displays real-time alerts and recommendations.

📂 Project Structure
IndusGuard-AI/
│
├── device/
│   ├── device.cpp
│   └── device_log.txt
│
├── backend/
│   ├── index.js
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── index.html
│   ├── styles.css
│   └── script.js
│
└── README.md

🛠 Setup Instructions
1️⃣ Install Dependencies

Backend:

cd backend
npm install

2️⃣ Configure Environment

Create .env inside backend:

OPENROUTER_API_KEY=your_api_key_here

3️⃣ Start Backend
node index.js

4️⃣ Compile and Run Device Simulation
cd device
g++ device.cpp -o device
device

5️⃣ Open Dashboard

Visit:

http://localhost:3000

🎯 Future Improvements

Continuous real-time monitoring loop

Graphical sensor trend visualization

Predictive anomaly detection using ML

User authentication for dashboard

Cloud deployment

📈 Why This Project Matters

Traditional monitoring systems only display alerts.
This System enhances industrial monitoring by integrating AI-based diagnostics that provide actionable maintenance insights, improving operational efficiency and reducing downtime.

👨‍💻 Author

SAURABH CHIKTE
Computer Engineering Student
