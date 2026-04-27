# 🏥 Meridian — Online Appointment Booking App

A full-stack appointment booking application built with **Node.js**, **Express**, **MongoDB**, and a premium HTML/CSS/JS frontend.

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** v16+
- **MongoDB** running locally (or a MongoDB Atlas URI)

---

### 1. Install Dependencies

```bash
cd appointment-app
npm install
```

---

### 2. Configure Environment

```bash
cp .env.example .env
```

Edit `.env`:

```env
PORT=3000
MONGO_URI=mongodb://localhost:27017/appointmentdb
# Or for MongoDB Atlas:
# MONGO_URI=mongodb+srv://<user>:<pass>@cluster0.mongodb.net/appointmentdb
```

---

### 3. Start MongoDB (if running locally)

```bash
mongod
# or
brew services start mongodb-community
```

---

### 4. Run the App

```bash
# Production
npm start

# Development (auto-restart)
npm run dev
```

Visit **http://localhost:3000** in your browser.

On first run, the database is **automatically seeded** with:
- 6 services (Consultation, Massage, Dental, Eye Exam, Nutrition, Physical Therapy)
- 5 specialist staff members

---

## 📁 Project Structure

```
appointment-app/
├── server.js          # Express server + API routes + Mongoose models
├── package.json
├── .env.example
└── public/
    ├── index.html     # Single-page frontend
    ├── style.css      # Premium dark UI styles
    └── app.js         # Frontend JS (API calls, UI logic)
```

---

## 🔌 API Endpoints

| Method | Endpoint                          | Description                           |
|--------|-----------------------------------|---------------------------------------|
| GET    | `/api/services`                   | List all services                     |
| GET    | `/api/staff?serviceId=`           | List staff (optionally by service)    |
| GET    | `/api/slots?staffId=&serviceId=&date=` | Get available time slots         |
| POST   | `/api/appointments`               | Create a new appointment              |
| GET    | `/api/appointments/lookup?email=` | Look up appointments by email         |
| GET    | `/api/appointments/lookup?code=`  | Look up appointment by confirm. code  |
| PATCH  | `/api/appointments/:id/cancel`    | Cancel an appointment                 |
| GET    | `/api/appointments`               | Admin: list all appointments          |

---

## ✨ Features

- **4-step booking wizard** — Service → Provider → Date/Time → Details
- **Interactive calendar** with date picker
- **Real-time time slot availability** (blocks past times and booked slots)
- **Confirmation code** generated for every booking
- **Lookup & cancel** appointments by email or confirmation code
- **Auto-seeded database** with services and staff on first launch
- **Responsive design** — works on mobile and desktop

---

## 🛠 Tech Stack

| Layer     | Technology                  |
|-----------|-----------------------------|
| Frontend  | HTML5, CSS3, Vanilla JS     |
| Backend   | Node.js, Express 4          |
| Database  | MongoDB + Mongoose          |
| Fonts     | Cormorant Garamond, DM Sans |
