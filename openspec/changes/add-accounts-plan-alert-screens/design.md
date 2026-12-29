# Design

## Context

See proposal.md for why. What shapes the approach:

- The app is one file, `App.tsx` (667 lines), holding the dashboard, the chat and all their state. There is no navigation and no routing library.
- UI is built from the local gluestack components in `components/ui` with NativeWind classes. Layout switches on window width: under 700 is compact, 1000 and over is wide.
- Logic that can be tested lives in plain `.ts` modules beside the app (`report-status.ts`, `chart-data.ts`, `chat-scroll.ts`), tested with `node --test`. There are no component tests.
- Every request uses `fetch` with `credentials: "include"` against the same origin on the web. A 401 means the Access sign-in ran out.
- `dev/mock-api` is a small Worker that stands in for the server during development.
- `AGENTS.md` requires reading the Expo 57 documentation before writing code.
- The owner uses the app as a web page on an Android phone, at `money.capcourt.app`.
- The server routes this needs are proposed, not built: `financial-agent-server` pull request 31.

## Goals / Non-Goals

**Goals:**
- Home behaves exactly as it does now.
- The server is the only place money is calculated. The app formats and displays.
- Each screen works on a phone first.
- Screens can be built and checked against the mock API before the server routes exist.

**Non-Goals:**
- A native build, push notifications in the app, or offline use.
- A routing library, a state library or a data-fetching library.
- Component or browser tests in CI.
- Redesigning Home.

## Decisions

**1. Navigation is one piece of state, synced with the address on the web.**
`App.tsx` keeps a `screen` value of `home`, `plan`, `accounts` or `alert`. On the web it is read from the path at start (`/plan`, `/accounts`, `/alert`, anything else is Home), written with `history.pushState` on a change, and updated on `popstate`. The server's Caddy block already serves `index.html` for any path.
*Instead of* Expo Router: it would mean moving the entry point and every screen into a file-based layout, for four destinations with no nesting.

**2. Home stays mounted.**
The four screens are rendered together and the three that are not open are hidden, so Home's chat log, scroll position and selected month survive a visit elsewhere without lifting that state. The other three screens load their data when first opened and again each time they are opened.
*Instead of* unmounting: Home's state would have to move up into `App.tsx` first, which is a larger and riskier edit to working code.

**3. `App.tsx` is split by moving, not rewriting.**
Home's layout and state move as they are into `screens/HomeScreen.tsx`. `App.tsx` keeps the providers, the missing-API-URL screen, the `screen` state and the navigation bar. This is its own task with no behavior change, done before any new screen.

**4. The navigation bar follows the existing breakpoints.**
Under 700 points it is a bar fixed to the bottom, padded by the bottom safe-area inset, with four labelled buttons. At 700 and over it is a row in the header. Each button is a `Button` from `components/ui` with an accessibility role of tab and a selected state.

**5. One small API module.**
`api.ts` wraps `fetch`: same origin and credentials as today, JSON in and out, and one result shape, `{ ok: true, body }` or `{ ok: false, status, message }`, where `message` is the server's `error` text when there is one. A 401 gives a fixed sign-in message. Screens never call `fetch` themselves. Home's three existing calls are left as they are.

**6. Pure modules carry the logic, and the tests.**
- `money.ts`: cents to `$1,250.40`, and a typed dollar string to cents or a refusal.
- `plan-view.ts`: group items, order overdue first, and the status text for paid, due, overdue, part-paid and skipped.
- `accounts-view.ts`: group by bank, the balance text for cash and card, and the sync status and staleness text.
- `alert-view.ts`: split the server's alert into warning and body, and lay out the figures.
- `screen-path.ts`: path to screen and back.
Each has a `node --test` file, added to the `test` script. Components stay thin.

**7. Server responses are read defensively, as `report-status.ts` does.**
Every field is checked before use. A missing or malformed field degrades to a neutral message, never a crash or a zero shown as a real amount.

**8. Writes wait for the server.**
A role change, a plan edit or a settings change shows a busy state, then re-reads the affected list from the server. Nothing is shown as saved before the server says so. The lists are short, so the extra read costs nothing noticeable and no local copy can drift.

**9. Forms are inline cards, not modals.**
Adding or editing a plan item opens a card in place with name, kind, amount, and schedule. The schedule control offers: once a month on a day; twice a month on two days; every two weeks from a date. "Last day" is a choice for a day. Destructive actions (remove, ignore an account) use the platform's confirm dialog, which Home already uses for errors.

**10. What each screen needs from the server.**
These are the fields this app reads. Where pull request 31 does not yet name one, it is marked as an ask.
- `GET /api/accounts`: per account `id`, `name`, bank name, `role` or none, latest balance in cents with its date, amount owed in cents for a card, the owed-direction flag, earliest synced date, and whether it has stored transactions *(ask)*.
- `PUT /api/accounts/:id`: role and owed-direction flag.
- `GET /api/sync`: configured or not, last success time, last attempt outcome, a list of problems each with bank name and message, whether a sync is running, and when the next manual sync is allowed.
- `POST /api/sync`: outcome, or a refusal with a message.
- `GET /api/plan`: items with kind, name, amount in cents, schedule, this month's dates, status, paid amount, the paying transaction's date, description and amount, plus the month's totals still due and paid *(ask: the totals)*, the card accounts with no payment item, and the cards that are not synced, each with how its payment reads. A card-payment item says whether its card is synced.
- `GET /api/plan/suggestions`: suggestions each with its evidence rows, or a reason there are none.
- `POST`, `PUT`, `DELETE` on plan items, confirm or dismiss on suggestions, and `PUT /api/plan/:id/status`.
- `GET /api/alert/preview`: the alert text, its private-mode text, any leading warning marked as such *(ask: the marker)*, and the figures: cash accounts with balances, the cash total, the next payday, the due items, the spoken-for total and percentage, the free amount, the card totals charged and paid, and the names of any cards those totals leave out.
- `GET` and `PUT /api/alert/settings`: time, time zone, private mode, whether delivery is configured *(ask)*, and when the last daily alert was sent *(ask)*.
- `POST /api/alert/test`: delivered or not, with a message.
- `POST /api/upload`: the count of rows in a synced period, when there are any.

**11. The mock API is the contract until the server exists.**
`dev/mock-api/index.js` gains every route above with invented data that covers the awkward cases: an account with no role, a card owed, a bank needing a sign-in, an overdue item, a part-paid card, a card that is not synced, a suggestion with evidence, and an alert with a warning. No real merchant, bank or amount is used.

## Risks / Trade-offs

- [The server's JSON differs from what the screens were built against] → Decision 10 is sent to the server change as its list of fields, the mock holds one example of each, and the last task group checks every screen against the real server.
- [Keeping Home mounted costs memory on a phone] → Home is the only heavy screen and it is already loaded today. The other three are short lists.
- [Hand-rolled navigation misses something a library gives for free, such as focus handling] → Four flat destinations. The tasks include a keyboard and screen-reader pass on the bar.
- [No component tests, so a layout break is caught only by eye] → The logic is in tested modules, and the tasks include looking at each screen at phone and desktop widths.
- [An amount typed with a comma or a currency sign is misread] → `money.ts` accepts `1,250.40` and `$1250.4`, refuses anything else, and is tested on both.
- [The split of `App.tsx` breaks Home] → It is a move with no behavior change, checked on its own before anything is added.

## Migration Plan

1. Split `App.tsx` and add navigation. Ship that alone if wanted: Home works, and the other three destinations say their data is not available yet.
2. Build each screen against the mock.
3. When the server changes are deployed, check each screen against the server and fix any field that differs.
4. Export the web build and copy it to the server, as `financial-agent-server`'s `deploy/README.md` describes.

Rollback: copy the previous web build back. The screens only read and write through the API, so removing them changes nothing on the server.

## Open Questions

- Whether the Cloudflare deploy in this repository's workflow is retired with the Workers. It does not affect these screens.
