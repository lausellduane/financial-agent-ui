# Tasks

## 1. Groundwork

- [ ] 1.1 Read the Expo 57 documentation named in `AGENTS.md` for web exports, safe-area handling and `Platform` checks, and note in the PR anything that changes design.md. Verify by links to the pages read
- [ ] 1.2 Move Home's layout and state from `App.tsx` into `screens/HomeScreen.tsx` with no behavior change. Verify `npm test` passes, `npm run export:web` succeeds, and Home looks and works the same at 375, 800 and 1280 points wide against the mock API
- [ ] 1.3 Add `api.ts` with the one result shape and the fixed 401 message. Verify with `api.test.ts` cases for success, a server error with a message, a 401, and a network failure, using a fake `fetch`
- [ ] 1.4 Add `money.ts`. Verify with `money.test.ts` cases for formatting cents, negative and zero amounts, and parsing `48.20`, `1,250.40`, `$1250.4`, an empty string and `abc`

## 2. Navigation

- [ ] 2.1 Add `screen-path.ts` and the `screen` state in `App.tsx`, reading the path at start and keeping it in step with `pushState` and `popstate` on the web. Verify with `screen-path.test.ts` for each destination and an unknown path, and by hand that the browser's back button returns to the previous screen
- [ ] 2.2 Add the navigation bar: bottom bar under 700 points with the safe-area inset, header row otherwise, with the open destination marked. Verify by eye at 375 and 1280 points, with the keyboard alone, and with a screen reader that each button announces its name and selected state
- [ ] 2.3 Keep Home mounted while another screen is open. Verify by hand that a chat exchange and the selected month survive a visit to Plan and back
- [ ] 2.4 Give Plan, Accounts and Alert a shared frame with loading, sign-in-again and could-not-load states. Verify each state against the mock by forcing a 401 and a 500

## 3. Mock API

- [ ] 3.1 Add the routes in design.md decision 10 to `dev/mock-api/index.js`, with invented data covering each awkward case named in decision 11. Verify with `npm run preview:api` that each route answers, and that no real bank, merchant or amount appears
- [ ] 3.2 Make the mock's writes change its in-memory data, so a role change or a confirmed suggestion shows on the next read. Verify by changing a role and reading it back

## 4. Accounts screen

- [ ] 4.1 Add `accounts-view.ts`: grouping by bank, balance text for cash and card, sync status and staleness text. Verify with `accounts-view.test.ts` cases for each scenario under "Accounts are listed by bank" and "Sync status"
- [ ] 4.2 Build `screens/AccountsScreen.tsx`: accounts needing a choice first, then by bank, with the role control and the owed-direction switch for cards. Verify against the mock that each scenario under "New accounts ask for a role", "Setting a role" and "Correcting a card's balance direction" behaves as written
- [ ] 4.3 Add the sync status and Sync now, including the running state and a refusal. Verify against the mock for each scenario under "Sync now"

## 5. Plan screen

- [ ] 5.1 Add `plan-view.ts`: the three groups, overdue first, and status text for paid, due, overdue, part-paid, skipped and paid by hand. Verify with `plan-view.test.ts` cases for each scenario under "This month at a glance"
- [ ] 5.2 Build `screens/PlanScreen.tsx` with this month's items, totals, and the empty state. Verify against the mock for "This month at a glance" and "An empty plan explains itself"
- [ ] 5.3 Add the item form with the three schedule shapes, and remove with confirmation. Verify against the mock for each scenario under "Adding and editing items", and with a `plan-view.test.ts` case that a form's values become the request body the server expects
- [ ] 5.4 Add suggestions with their evidence, confirm, change-and-confirm and dismiss, and the cards that need a payment. Verify against the mock for "Suggestions are reviewed one by one" and "Card payments are set by the owner"
- [ ] 5.5 Add marking paid, skipped and clearing, and the paying transaction on a paid item. Verify against the mock for "Correcting an item's status" and "What paid an item can be seen"

## 6. Alert screen

- [ ] 6.1 Add `alert-view.ts`: separate a leading warning from the body, and lay out the figures. Verify with `alert-view.test.ts` cases for an alert with and without a warning, and that no figure is derived in the module
- [ ] 6.2 Build `screens/AlertScreen.tsx` with today's alert and the figures behind it, each due item leading to Plan. Verify against the mock for "Today's alert, as it would be sent" and "The figures behind the alert", and with the mock's request log that opening the screen makes no test or send request
- [ ] 6.3 Add the settings (time, private mode, time zone shown), the private-mode preview, Send test, and the last alert sent. Verify against the mock for "Alert settings", "Sending a test" and "The last alert sent"

## 7. Home

- [ ] 7.1 Show the upload's overlap warning with its count when the server sends one. Verify against the mock with an upload that returns the warning and one that does not

## 8. Documentation

- [ ] 8.1 Add `docs/screens.md`: the four destinations and their addresses, what each screen reads and writes, and how to run them against the mock. Verify by following its run steps from a clean checkout

## 9. Against the real server

- [ ] 9.1 Once `sync-accounts-simplefin` is deployed, check the Accounts screen and the upload warning against it and fix any field that differs from the mock. Verify with the owner on their phone
- [ ] 9.2 Once `add-monthly-plan-alert` is deployed, check the Plan and Alert screens against it the same way. Verify with the owner that the Alert screen's figures match the notification received that morning
- [ ] 9.3 Update the mock to match whatever changed in 9.1 and 9.2. Verify `npm test` and `npm run preview:api` still pass

## Workflow follow-up

- Send design.md decision 10, including the four asks, to the server changes in `financial-agent-server` pull request 31 before their API tasks are built.
- Archive this change once the owner has confirmed 9.1 and 9.2.
