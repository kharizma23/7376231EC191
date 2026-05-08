# Notification App FE

A unique React + Material UI sample app built for frontend notification handling.

## Features
- API fetch from a public endpoint
- Priority sorting: Placement > Result > Event
- Top priority inbox
- Filter by notification type
- Pagination and search
- Read / unread toggling
- Responsive layout with Material UI
- Logging helper for frontend activity

## Run locally
1. `cd notification_app_fe`
2. `npm install`
3. `npm run dev`

## Notes
- This app uses fallback dummy notifications when the API fetch fails.
- Add `.env` with `VITE_LOG_TOKEN` to enable logging to the evaluation service.
