# Auction Site Monitor

Monitors selected keywords on a Hungarian auction site, with Discord notifications and a UI for configuration/history.

## Components

- **Backend:** FastAPI (Python), async scraping, SQLite storage, Discord notifier.
- **Frontend:** React (TypeScript), configures keywords, webhook, polling, shows history and error logs.
- **Persistence:** SQLite DB (volume).
- **Notifications:** Discord webhook.

## Running

```sh
docker compose up --build
```

- Frontend: [http://localhost:3000](http://localhost:3000)
- Backend API: [http://localhost:8000](http://localhost:8000)

## Configuration

- All configuration (keywords, webhook URL, polling interval, prune options) is managed via the web UI.
- Data and logs persist in the `db-data` Docker volume.

## Development

- Edit code in `frontend/` and `backend/`.
- Use `.env.example` files to set environment variables if needed.

## Disclaimer
This project is created with AI.
