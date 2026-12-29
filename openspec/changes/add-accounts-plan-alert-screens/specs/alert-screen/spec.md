# Spec Delta

## Purpose

Lets the owner see today's alert and exactly what it is built from, and control when and how it is sent.

## ADDED Requirements

### Requirement: Today's alert, as it would be sent
The screen SHALL show the text of today's alert as the server builds it, without causing one to be sent.

#### Scenario: Opening the screen
- **WHEN** the owner opens the Alert screen
- **THEN** today's alert text is shown and no notification is sent

#### Scenario: The alert carries a warning
- **WHEN** the server's alert leads with a problem, such as stale data or a bank that needs a sign-in
- **THEN** that problem is shown first and marked as a warning

### Requirement: The figures behind the alert
The screen SHALL list what the alert's numbers come from: each cash account and balance, the next payday, and each plan item counted as due, with the totals.

#### Scenario: Tracing the percentage
- **WHEN** the alert says 62% of cash is spoken for
- **THEN** the screen shows the cash accounts adding to the cash total, and the due items adding to the amount spoken for

#### Scenario: Card movement
- **WHEN** the alert reports cards up $300 this month
- **THEN** the screen shows the total charged and the total paid that give that difference

#### Scenario: Cards the totals leave out
- **WHEN** the server says the card totals do not include a card that is not synced
- **THEN** the screen names that card beside the totals

#### Scenario: Fixing something from here
- **WHEN** the owner taps a due item in the list
- **THEN** the Plan screen opens

### Requirement: The app does not compute the alert
Every amount and percentage on this screen SHALL be the server's. The app SHALL NOT work out its own.

#### Scenario: The server's figures change
- **WHEN** the screen is refreshed after a sync
- **THEN** it shows the server's new figures, with no figure calculated in the app

### Requirement: Alert settings
The owner SHALL be able to change the time of day the alert is sent and turn private mode on or off, and SHALL see the time zone the time is in.

#### Scenario: Changing the time
- **WHEN** the owner sets the time to 7:30 a.m. and saves
- **THEN** the screen shows 7:30 a.m. and its time zone once the server accepts

#### Scenario: Private mode
- **WHEN** the owner turns private mode on
- **THEN** the screen shows the notification as it will then appear, with no dollar amounts

### Requirement: Sending a test
The owner SHALL be able to send a test notification and SHALL be told whether the server could deliver it.

#### Scenario: A test goes out
- **WHEN** the owner taps Send test and the server delivers it
- **THEN** the screen says a test was sent

#### Scenario: Delivery is not set up
- **WHEN** the server says notifications are not configured or could not be delivered
- **THEN** the screen shows that, and says the alert will not arrive until it is fixed

### Requirement: The last alert sent
The screen SHALL show when the most recent daily alert was sent, or that none has been.

#### Scenario: Sent this morning
- **WHEN** today's alert went out at 8:00 a.m.
- **THEN** the screen shows that time
