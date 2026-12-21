# src/

The Node.js server. Each file is one concern, so each security layer can be
read and tested on its own.

| File | Responsibility |
|---|---|
| `index.js` | HTTP server, routes, WebSocket tunnel to `guacd` |
| `config.js` | Reads and validates `.env` |
| `guard.js` | Host guard: only listed hostnames are served |
| `access.js` | Verifies the Cloudflare Access token (signature, issuer, audience) |
| `sessions.js` | Mints single-use, short-lived, encrypted connection sessions |
| `allowlist.js` | Free-form connections: IPv4 inside allowed ranges and ports only |
| `profiles.js` | Saved connections from `connections.json` |
| `ratelimit.js` | Per-user limit on minting sessions |
| `metrics.js` | Prometheus `/metrics` |
| `log.js` | Structured logging |
