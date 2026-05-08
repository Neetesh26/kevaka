# Architecture

```
              CoinGecko API
                    |
                    | Every 10s
                    v
           +----------------------+
           | Background Worker    |
           | - fetches prices     |
           | - computes analytics|
           | - evaluates alerts  |
           +----------------------+
                    |
                    | writes
                    v
+-----------+       +----------------+
| Redis     | <-->  | PostgreSQL     |
| (cache)   |      | (storage)      |
+-----------+       +----------------+
      ^                    ^
      |                    |
      |                    |
      v                    v
+--------------------------------------+
| Backend API + Socket.io             |
| - REST endpoints                    |
| - live broadcasts                   |
+--------------------------------------+
                    |
                    v
              React Frontend
              - dashboard
              - alerts
              - portfolio
              - analytics
```

## Service Responsibilities
- **Worker:** central price ingestion, alert checks, correlation/volatility updates.
- **Backend:** authentication, REST API, WebSocket notifications, admin health.
- **Frontend:** responsive UI, charts, live price updates, alert creation.

## Rate Limiting Strategy
- Bulk CoinGecko market query for 10 coins in one request.
- Redis cache keeps the latest payload for 10 seconds.
- Exponential retry for failed API calls.
