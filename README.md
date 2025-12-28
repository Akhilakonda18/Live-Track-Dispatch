# Real-Time Logistics & Fleet Tracker

A High-Performance Geolocation System built with Node.js and WebSockets.

## 📋 Project Overview

This project is a real-time tracking dashboard designed to provide sub-second location updates for logistics fleets. It replaces traditional "pull-based" HTTP polling with a stateful WebSocket architecture to ensure zero-latency visibility between drivers and dispatchers.

## 🚀 Key Features

- **Live Movement Streams**: Utilizes Socket.io for bi-directional, event-based communication.
- **Interactive Mapping**: Powered by Leaflet.js and OpenStreetMap for high-resolution, street-level tracking.
- **Automated Geolocation**: Integrated with the browser's Geolocation API to track movements autonomously.
- **Scalable Backend**: Node.js/Express server capable of handling multiple concurrent driver connections.

## 🧠 AIML Value & Future Scope

As an AIML student, this system serves as a high-fidelity data pipeline for future machine learning integrations:

- **Data Collection**: The system generates a continuous stream of time-series GPS data, which is essential for training ETA Prediction models.
- **Route Optimization**: The real-time feeds can be integrated with Reinforcement Learning algorithms to optimize delivery paths based on live traffic.
- **Predictive Analytics**: Historical movement patterns captured here can be used for Demand Forecasting and predictive maintenance of fleet vehicles.

## 🛠️ Tech Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+), Leaflet.js
- **Backend**: Node.js, Express.js
- **Real-Time Engine**: Socket.io (WebSockets)

## 🔧 Installation & Setup

Clone the repository:

```bash
git clone [Your-GitHub-Link-Here]
cd real-time-logistics-tracker
```

Install dependencies:

```bash
npm install
```

Start the server:

```bash
npm start
```

Access the Dashboard: Open https://403a8152-f144-4d4c-bb99-7bb69b769e2f-00-s72j6axqmsm7.kirk.replit.dev/ in your browser.
