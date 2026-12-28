# Spec Delta

## Purpose

Lets the owner move between the app's screens on a phone or a wide window, and open any screen directly from its web address.

## ADDED Requirements

### Requirement: Four destinations
The app SHALL offer Home, Plan, Accounts and Alert as destinations that are always one tap away, and SHALL show which one is open.

#### Scenario: Switching screens
- **WHEN** the owner taps Plan while on Home
- **THEN** the Plan screen is shown and Plan is marked as the open destination

#### Scenario: Home is unchanged
- **WHEN** the app opens with no address beyond the site's own
- **THEN** Home is shown, with the dashboard and chat as they are today

### Requirement: Navigation fits the window
On a narrow window the destinations SHALL be reachable with a thumb without scrolling, and on a wide window they SHALL NOT take space from the content's width.

#### Scenario: On a phone
- **WHEN** the window is narrower than 700 points
- **THEN** the destinations are in a bar fixed to the bottom of the window, above the phone's own gesture area

#### Scenario: On a wide window
- **WHEN** the window is 700 points or wider
- **THEN** the destinations are in the header

### Requirement: Each screen has an address on the web
On the web, each destination SHALL have its own address. Opening that address SHALL show that screen, and the browser's back button SHALL return to the previous one.

#### Scenario: Opening from a notification
- **WHEN** the owner opens the Alert screen's address from outside the app
- **THEN** the Alert screen is shown once the owner is signed in

#### Scenario: Going back
- **WHEN** the owner goes from Home to Accounts and presses the browser's back button
- **THEN** Home is shown

#### Scenario: An address the app does not know
- **WHEN** an address names no destination
- **THEN** Home is shown

### Requirement: Leaving a screen keeps the conversation
Moving between destinations SHALL NOT clear the chat on Home or the month selected in its charts.

#### Scenario: Coming back to Home
- **WHEN** the owner asks a question on Home, opens Plan, and returns to Home
- **THEN** the question and its answer are still shown

### Requirement: A sign-in that has run out is said plainly
When any screen's request is refused for lack of a sign-in, the screen SHALL say to sign in again and SHALL NOT show stale or empty data as if it were current.

#### Scenario: The session expired
- **WHEN** a screen's request is answered with 401
- **THEN** the screen shows a message to sign in again in place of its content
