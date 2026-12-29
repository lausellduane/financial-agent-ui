# Running and shipping the app

The app is used as a web page, served from the same server as the API at `https://money.capcourt.app`, behind Cloudflare Access.

## While working on it

| Command | What you get |
| --- | --- |
| `npm run web` | The app with live reload. Point it at an API with `EXPO_PUBLIC_API_URL` (see `.env.example`) |
| `npm run preview:api` | The mock API alone on `http://127.0.0.1:8788`, with invented data |
| `npm run export:web` | The production web build, in `dist/` |
| `npm run preview` | That build and the mock API together on `http://127.0.0.1:8787`, on one origin, as the real server serves them |
| `npm test` | The tests for the logic modules |

The mock API is `dev/mock-api/index.js`. It needs nothing but Node.

## Shipping it

Build it on your own computer and copy the files to the server. Leave `EXPO_PUBLIC_API_URL` unset, so the app calls `/api` on its own name.

```bash
npm run export:web
```

```bash
rsync -a --delete dist/ root@SERVER_IP:/srv/finance-ui/
```

The server side is described in `deploy/README.md` of `financial-agent-server`. CI runs the tests and the export on every pull request, and deploys nothing.
