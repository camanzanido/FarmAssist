# Welcome to FarmAssist
FarmAssist is an offline-first mobile decision support application that assists
farmers and agricultural extension workers in making climate-informed decisions
using the Rapid Climate Decision Analysis (RCDA) model.

The application enables users to continue working without an internet
connection while automatically synchronizing data with the cloud once
connectivity is restored.

## Features

Field users (farmers and extension workers)
- Three decision problems: crop choice, crop variety, and protect or not (from rain)
- Five-step input wizard with a draggable climate forecast donut
- RCDA result with recommended option, earnings vs a normal-year forecast, and a decision tree
- Works fully offline and signed out; decisions sync once signed in
- Saved values: averaged inputs from other farmers, published by researchers (signed in and online)
- History with type filter and sort; how-to-use guide and glossary; update notice for new APKs

Admins (researchers)
- Overview dashboard with charts, filterable by location
- All decisions on a map or as a list, with search, type filter and removal
- PDF and Excel-friendly CSV export, by period and location
- Field user accounts: create, reset password, disable and enable
- Publish predefined input values

Accounts
- Username or email sign-in; email is optional
- Password reset by emailed code, or a temporary password set by an admin
- Terms and privacy consent at sign-up
- A disabled account can't sign in or sync; the app still works offline without signing in

## Technology Stack
React Native (Expo, TypeScript), SQLite, PowerSync, and Supabase (Postgres, Auth, Edge Functions)