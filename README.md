# FitBill - Gym Ecosystem Platform

FitBill is a comprehensive gym management system designed to automate membership tracking, attendance, and financial analytics.

## Tech Stack

- **Backend:** Node.js, Express, PostgreSQL, Sequelize
- **Mobile:** React Native (Expo), React Navigation, Expo Camera
- **Database:** PostgreSQL

## Project Structure

- `/backend`: Node.js REST API
- `/mobile`: React Native Expo App

## Setup Instructions

### 1. Database Setup

Ensure PostgreSQL is running and create a database named `fitbill_db`.
Update `backend/.env` if your credentials differ from the default (`postgres`/`postgres`).

### 2. Backend Setup

```bash
cd backend
npm install
npm run dev
// Server will start on port 5000
```

### 3. Mobile App Setup

```bash
cd mobile
npm install
npx expo start
```

- Scan the QR code with your phone (Expo Go app) or press `a` for Android Emulator / `i` for iOS Simulator.

## Features

- **User Roles:** Member, Admin/Staff
- **Membership:** Auto-expiry tracking, Plan management
- **Attendance:** QR Code generation (Member) and Scanning (Staff)
- **Analytics:** Real-time revenue and operational dashboards

## Demo Login

Create an account via the Register screen in the app.

- For **Admin** access: Manually update the `role` in the `Users` database table to `'admin'` or `'owner'` after registration, or use the database seed script (if provided).
