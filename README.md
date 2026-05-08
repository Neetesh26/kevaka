# Crypto Market Intelligence Platform

## Overview
A production-ready full-stack platform for real-time crypto market intelligence. It fetches live crypto pricing from CoinGecko every 10 seconds, processes analytics, triggers alerts, and delivers a modern dashboard experience with real-time updates.

## Tech Stack & Justification
- **Backend:** Node.js + Express + TypeScript — fast development, strong ecosystem, and reliable WebSocket support.
- **Database:** PostgreSQL — structured storage for price history, alerts, and portfolio positions with relational queries.
- **Cache:** Redis — caches external API responses and reduces CoinGecko requests to avoid rate limits.
- **Frontend:** React + Vite + TypeScript — responsive SPA with performant hot reload and modern component model.
- **Real-time:** Socket.io — robust WebSocket layer with auto-reconnect and broadcast support.

## Architecture
The system includes:
- **Background Worker:** fetches live prices, processes volatility/correlation analytics, saves snapshots, and evaluates alerts.
- **PostgreSQL:** stores price history, current snapshots, portfolio data, and alert records.
- **Redis:** caches market data and avoids redundant API calls.
- **Backend API + WebSocket:** serves REST endpoints and real-time updates to clients.
- **React Frontend:** displays live dashboard, coin details, alerts, portfolio tracking, and analytics.

## Setup Instructions
```bash
# Clone repo
git clone [repo-url]
cd crypto-platform
# Start all services
docker-compose up --build
```

Application URLs:
- Frontend: http://localhost:3000
- Backend: http://localhost:4000
- API Docs: http://localhost:4000/docs

Demo Credentials
- Email: demo@kuvaka.io
- Password: demo123

API Documentation
- Swagger UI available at `http://localhost:4000/docs`

Known Limitations
- Correlation analytics are based on recent history and can be expanded with longer windows.
- Alert delivery is simulated via WebSocket and could be extended with email/SMS.
- Portfolio supports USD P&L only; multi-currency support is future work.

Time Breakdown (approx.)
- Backend: 12h
- Frontend: 14h
- Testing and docs: 4h

