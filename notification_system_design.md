# Notification System Design

## Overview
This document outlines the design for the notification system, which includes a backend for managing notifications and a frontend for displaying them to users.

## Architecture
- **Frontend (notification_app_fe)**: A React/Vite-based application to display real-time notifications.
- **Backend (notification_app_be)**: A Node.js/Express service to handle notification logic and delivery.
- **Logging Middleware**: A centralized logging system to track application behavior and errors.

## Components
1. **Notification Trigger**: APIs or hooks that initiate a notification.
2. **Notification Delivery**: Real-time delivery using WebSockets or Server-Sent Events (SSE).
3. **Notification UI**: A user-friendly interface to view and interact with notifications.

## Logging Strategy
All components will use the `logging_middleware` to send logs to the centralized evaluation service.
- **Stacks**: frontend, backend
- **Levels**: debug, info, warn, error, fatal
- **Packages**: api, component, hook, page, state, style

## API Endpoints (Planned)
- `POST /api/notifications`: Create a new notification.
- `GET /api/notifications`: Retrieve user notifications.
- `PUT /api/notifications/:id/read`: Mark a notification as read.
