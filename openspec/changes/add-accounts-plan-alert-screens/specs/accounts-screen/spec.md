# Spec Delta

## Purpose

Shows the owner which bank accounts the server syncs and how that sync is doing, and lets the owner decide what each account is used for.

## ADDED Requirements

### Requirement: Accounts are listed by bank
The screen SHALL list every account the server reports, grouped under its bank, with the account's name, its role, its latest balance and the date that balance is from.

#### Scenario: Accounts with roles
- **WHEN** the server reports a cash account and two card accounts
- **THEN** each is shown under its bank with its role, balance and balance date

#### Scenario: A card's balance
- **WHEN** a card account owes $1,250.40
- **THEN** it is shown as $1,250.40 owed

#### Scenario: An account with no balance yet
- **WHEN** an account has a role and no balance has been recorded
- **THEN** it shows that its first sync is still to come, and no amount

### Requirement: New accounts ask for a role
An account with no role SHALL be shown apart from the others, marked as needing a choice, with a note that nothing is stored from it until one is made.

#### Scenario: A new account appears
- **WHEN** the server reports an account with no role
- **THEN** it is listed under a heading for accounts that need a choice, with Cash, Card and Ignore offered

### Requirement: Setting a role
The owner SHALL be able to set or change an account's role to cash, card or ignored. The screen SHALL show the new role only after the server accepts it, and SHALL say what the role will do.

#### Scenario: Choosing Card
- **WHEN** the owner sets a new account to Card and the server accepts
- **THEN** the account moves to the card accounts and a note says its history arrives with the next sync

#### Scenario: Choosing Ignore
- **WHEN** the owner is about to set an account with stored transactions to Ignored
- **THEN** the screen says that nothing more will be stored from it, and asks for confirmation before sending

#### Scenario: The server refuses
- **WHEN** the server rejects a role change
- **THEN** the account keeps the role it had and the server's message is shown

### Requirement: Sync status
The screen SHALL show when the last sync succeeded, and each problem the server reports, naming the bank and what to do about it.

#### Scenario: All is well
- **WHEN** the last sync succeeded an hour ago with no problems
- **THEN** the screen says the accounts were updated an hour ago

#### Scenario: A bank needs a sign-in
- **WHEN** the server reports that a bank's connection failed to authenticate
- **THEN** that bank is marked, with a message to sign in again at SimpleFIN, and the other banks show as normal

#### Scenario: Sync is not set up
- **WHEN** the server says sync is not configured
- **THEN** the screen says sync is set up on the server and shows no accounts, and uploading statements on Home still works

#### Scenario: Old data
- **WHEN** the last successful sync is more than 36 hours ago
- **THEN** the date is shown with a warning that balances may be out of date

### Requirement: Sync now
The owner SHALL be able to ask for a sync. While it runs the button SHALL be disabled, and a refusal from the server SHALL be shown in the server's words.

#### Scenario: A sync succeeds
- **WHEN** the owner taps Sync now and the sync finishes
- **THEN** the accounts, balances and status are refreshed

#### Scenario: The allowance is used up
- **WHEN** the server refuses because the day's allowance is used
- **THEN** the screen shows when the next sync can run, and the button is enabled again

### Requirement: Correcting a card's balance direction
For a card account, the owner SHALL be able to flip whether the bank's reported balance means money owed, for the case where a card shows a negative amount owed.

#### Scenario: A card showing owed as negative
- **WHEN** a card account shows a negative amount owed and the owner flips its direction
- **THEN** after the server accepts, the same balance is shown as a positive amount owed
