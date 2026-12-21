# vnc-gateway

**Remote desktop in a browser.** A self-hosted gateway that lets me open my
Windows PC's desktop from any browser, on the LAN or from outside, without
opening a single port on my router. Built with Claude Code.

```
 browser ─▶ Cloudflare Access (login) ─▶ tunnel ─▶ cloud VM (Caddy) ─Tailscale─┐
 LAN browser ─────────────────────────────────────────────────────────────────┤
                                                                               ▼
                        Node app: host guard · token check · sessions · allowlist
                                                                               │
                                         guacd (no published port) ─ VNC ─▶ Windows PC
```

## What it does

- Opens saved desktops, or any address inside an allowed IP range, in the
  browser. No plugin or client to install; works on amd64 and arm64.
- `guacd` speaks VNC; a small Node app decides who may open what; the front
  end is `guacamole-common-js` with no build step.

## Security, in layers

Each layer works on its own; none relies on another being set up right.

| Layer | Stops |
|---|---|
| Cloudflare Access | Strangers never reach the server |
| Access token checked in the app | Bypassing or misconfiguring Access still gets a 403 |
| Host guard | Unknown hostnames and DNS-rebinding attacks |
| Server-side, single-use sessions | The browser never sees the VNC password; a session handle works once, within 60 s |
| Origin + custom header check | Cross-site requests and WebSocket hijacking |
| IP/port allowlist, no hostnames | Using the gateway to scan the network |
| Rate limiting | Guessing passwords or sweeping the allowed range |
| Hardened containers | Non-root, read-only filesystem, no capabilities |

**Stack:** Node.js · Apache Guacamole (`guacd`) · Docker Compose ·
Cloudflare Access/Tunnel · Caddy · Tailscale · Playwright

## Repository layout

| Folder | What's in it |
|---|---|
| [`src/`](src/) | The Node app: one module per security layer |
| [`public/`](public/) | The browser front end, served as static files with no build step (`index.html`, `app.js`, `style.css`) |
| [`test/`](test/) | Unit, integration and end-to-end browser tests |
| [`proxmox/`](proxmox/) | Host scripts to create and update the container |
| [`oci/`](oci/) | Setup for the public route on the cloud VM |
| [`docs/`](docs/) | Remote-access guide, container setup, full write-up |
| `docker-compose.yml`, `Dockerfile`, `install.sh` | Running and installing the stack |
| `connections.example.json`, `.env.example` | Example saved desktops and settings |

Full technical details: [docs/DETAILS.md](docs/DETAILS.md).
