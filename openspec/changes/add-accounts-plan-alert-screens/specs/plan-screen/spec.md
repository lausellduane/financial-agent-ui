# Spec Delta

## Purpose

Shows the owner what is due and what is paid this month, and lets the owner build and correct the monthly plan the daily alert relies on.

## ADDED Requirements

### Requirement: This month at a glance
The screen SHALL list the confirmed plan items for the current month in three groups (money coming in, bills and subscriptions, card payments), each item with its name, amount, date and status.

#### Scenario: A mix of paid and due
- **WHEN** the plan has a paid mortgage, an electric bill due on the 15th and a card payment due on the 20th
- **THEN** the mortgage shows as paid with the amount that posted, and the other two show as due with their dates

#### Scenario: An overdue item
- **WHEN** an item's date has passed and it is neither paid nor skipped
- **THEN** it is marked overdue and listed before the items that are not yet due

#### Scenario: A part-paid card
- **WHEN** $100 of a $250 card payment has been paid this month
- **THEN** the item shows $100 paid and $150 still due

#### Scenario: Totals
- **WHEN** the month's items are shown
- **THEN** the screen shows the total still due and the total paid, as the server reports them

### Requirement: An empty plan explains itself
With no confirmed item, the screen SHALL say what the plan is for and lead to the suggestions and to adding an item, and SHALL say that the daily alert has no figures until the plan is confirmed.

#### Scenario: First visit
- **WHEN** the plan has no confirmed items
- **THEN** the screen explains the plan in a sentence and offers the suggestions and an Add button

### Requirement: Suggestions are reviewed one by one
The screen SHALL show each suggestion with what it was based on, and SHALL let the owner confirm it as is, change it and confirm, or dismiss it.

#### Scenario: Seeing the evidence
- **WHEN** a subscription is suggested
- **THEN** the suggestion shows the merchant, the amount, the usual day, and the dates and amounts it was seen on

#### Scenario: Confirming with a change
- **WHEN** the owner changes a suggested amount and confirms
- **THEN** the item joins the plan with the changed amount and leaves the suggestions

#### Scenario: Dismissing
- **WHEN** the owner dismisses a suggestion
- **THEN** it leaves the list

#### Scenario: Not enough history
- **WHEN** the server says more history is needed to suggest anything
- **THEN** the screen says so, and adding items by hand still works

### Requirement: Card payments are set by the owner
Each card account without a payment in the plan SHALL be listed as needing one, and the owner SHALL be able to set its monthly amount and day.

#### Scenario: A card with no payment set
- **WHEN** a card account has no payment item
- **THEN** it is listed with a prompt to set its monthly payment, and no amount is filled in for the owner

#### Scenario: Setting a payment
- **WHEN** the owner enters $250 on the 20th for a card and saves
- **THEN** that card's payment is in the plan and the prompt is gone

#### Scenario: A card that is not synced
- **WHEN** the server lists a card that is not synced, found from its payments leaving the cash account
- **THEN** it is shown with how its payment reads and a prompt to set its monthly payment, marked as not synced

#### Scenario: Adding a card that is not synced by hand
- **WHEN** the owner adds a card payment and chooses "a card that is not synced", giving the card's name and how its payment reads on the cash account
- **THEN** the item is in the plan, marked as not synced, with a note that its charges cannot be seen

#### Scenario: Pointing an item at a newly synced card
- **WHEN** a card that was not synced now appears as a card account and the owner edits its item to use that account
- **THEN** the item is no longer marked as not synced

### Requirement: Adding and editing items
The owner SHALL be able to add an item, change any of its fields, and remove it. Amounts SHALL be entered in dollars and cents, and the form SHALL refuse an amount or date it cannot read before sending anything.

#### Scenario: Adding a bill
- **WHEN** the owner adds a bill named Water for $48.20 on the 9th
- **THEN** it appears among the bills for this month as due on the 9th

#### Scenario: Paydays twice a month
- **WHEN** the owner adds income paid on the 15th and the last day of the month
- **THEN** both dates are shown for the item

#### Scenario: Paydays every two weeks
- **WHEN** the owner adds income paid every two weeks from a chosen date
- **THEN** the item shows its next payday

#### Scenario: A bad amount
- **WHEN** the owner types an amount that is not a positive number
- **THEN** the form says so and nothing is sent

#### Scenario: Removing an item
- **WHEN** the owner removes an item
- **THEN** the screen asks for confirmation, and after it the item is gone from this month

### Requirement: Correcting an item's status
The owner SHALL be able to mark an item paid or skipped for this month, and to undo that.

#### Scenario: Marking paid by hand
- **WHEN** the owner marks a due item as paid
- **THEN** it shows as paid by hand, and no longer counts in the total still due

#### Scenario: Undoing
- **WHEN** the owner clears a status set by hand
- **THEN** the item returns to what the server works out from transactions

### Requirement: What paid an item can be seen
For an item marked paid by a transaction, the screen SHALL show that transaction's date, description and amount.

#### Scenario: Checking a match
- **WHEN** the owner opens a paid bill
- **THEN** the transaction that paid it is shown, with a way to clear the match if it is wrong
