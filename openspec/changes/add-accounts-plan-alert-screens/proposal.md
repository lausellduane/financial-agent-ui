# Proposal

## Why

The server is gaining three things the app cannot yet show or control: accounts synced from the banks, a monthly plan of bills, card payments and paydays, and a daily alert. Without screens for them, each account's role, the confirmed plan and the alert's settings can only be changed by calling the API by hand, so the features cannot be used day to day.

## What Changes

- **Navigation.** The app is one screen today. It gains four destinations: Home (the dashboard and chat that exist now), Plan, Accounts and Alert, each with its own address on the web so a notification can open one directly.
- **Accounts screen.** Each synced account with its role (cash, card, ignored), latest balance and the date it is from. The state of the sync, any bank that needs attention, and a button to sync now.
- **Plan screen.** This month's bills, subscriptions, card payments and paydays with what is paid and what is still due. Suggestions to confirm, change or dismiss. Each card's monthly payment. Marking an item paid or skipped by hand.
- **Alert screen.** Today's alert as it would be sent, with the figures behind each number. The alert's time, private mode, and a test notification.
- **Home.** The upload result shows the server's warning when a statement overlaps dates already synced.
- **Mock API.** The local stand-in gains the new routes, with invented data, so the screens can be built and checked without the server.

Not in this change: a native Android or iOS build (the app is used as a web page on the phone), entering the SimpleFIN token (that is done on the server), any change to the dashboard's charts or the chat, and how the web build is hosted.

## Capabilities

### New Capabilities
- `app-navigation`: moving between the app's screens, and opening a screen from its address.
- `accounts-screen`: showing synced accounts and the sync's state, and setting each account's role.
- `plan-screen`: showing and editing the monthly plan, its suggestions and each item's status for the month.
- `alert-screen`: previewing the daily alert, changing its settings and sending a test.

### Modified Capabilities

None. `openspec/specs/` is new in this repository and holds no capability yet.

## Impact

- **Depends on** two changes in `financial-agent-server`, proposed in its pull request 31: `sync-accounts-simplefin` (routes under `/api/accounts` and `/api/sync`, and the upload warning) and `add-monthly-plan-alert` (routes under `/api/plan` and `/api/alert`). The exact JSON of those routes is fixed when the server documents them; design.md lists what this app needs from each.
- **Code:** `App.tsx` is split so Home becomes one screen among four. New screen components, and new pure modules for money, dates and status text with their own tests.
- **No new dependency.** Navigation is a small piece of state, not a routing library.
- **`dev/mock-api`:** new routes and sample data.
- **OpenSpec:** this change also adds `openspec/config.yaml`, the first OpenSpec file in this repository.
