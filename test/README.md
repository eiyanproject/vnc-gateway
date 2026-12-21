# test/

| Folder | What it tests |
|---|---|
| `unit/` | Each security module alone: guard, allowlist, sessions, rate limit, profiles |
| `integration/` | The real server over HTTP |
| `e2e/` | The whole stack in Docker: a real VNC server, `guacd`, the app and a headless browser |
| `scripts/` | The host scripts, with stubbed commands |

```
bash test/run-unit.sh
bash test/run-scripts.sh
bash test/e2e/run.sh
```
