# Wedding Photo Upload

A Vue 3 app for wedding guests to share memories:

- **Photos** — uploaded to your server
- **Videos** — opens WhatsApp with a pre-filled message to your number (guest attaches the video in WhatsApp)

## Setup

```bash
cp .env.example .env
# Edit .env with your WhatsApp number, couple names, and wedding date
npm install
```

### Environment variables

| Variable | Description |
|----------|-------------|
| `VITE_WHATSAPP_NUMBER` | WhatsApp number with country code, no `+` (e.g. `905551234567`) |
| `VITE_COUPLE_NAMES` | Names shown in the header |
| `VITE_WEDDING_DATE` | Optional date string |
| `VITE_API_URL` | Leave empty for local dev (uses Vite proxy). Set to your server URL in production |
| `PORT` | Backend port (default `3001`) |
| `UPLOAD_DIR` | Folder where photos are stored |

## Development

Run both frontend and backend:

```bash
# Terminal 1
npm run dev:server

# Terminal 2
npm run dev
```

Open http://localhost:5173

## Production (your rented server)

```bash
npm run build
npm start
```

The Express server serves the built frontend and handles photo uploads on port `3001` (or your `PORT`).

### Deploy tips

1. Set `VITE_API_URL` to your public domain before building (e.g. `https://photos.yourwedding.com`)
2. Use a process manager like PM2: `pm2 start server/index.js --name wedding-upload`
3. Put Nginx in front for HTTPS and proxy to your Node port
4. Ensure the `uploads/` directory is writable and backed up regularly

## API

- `POST /api/upload/photos` — multipart form field `photos` (up to 20 files, 15 MB each)
- `GET /api/health` — health check
- `GET /uploads/:filename` — serve uploaded photos
