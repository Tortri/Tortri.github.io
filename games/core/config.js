// Where the backend lives. Locally (python -m http.server 8000 + wrangler dev) it talks to port 8787.
const local = ['localhost', '127.0.0.1'].includes(location.hostname);
export const API_BASE = local ? `http://${location.hostname}:8787` : 'https://games-backend.tortrix03.workers.dev';
