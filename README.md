# Lead Capture & Auto Follow-up System

A simple backend-driven system that captures leads from a form and automatically sends confirmation and follow-up emails using Nodemailer.

---

## Problem It Solves

Many small businesses lose potential customers because:
- They don’t respond instantly
- They forget to follow up
- They don’t track leads properly

This system ensures every lead is captured and followed up automatically.

---

## ⚙️ Features

-  Lead capture form (Name, Email, Phone, Message)
-  Store leads in database (MongoDB)
-  Instant auto-response email
-  Automated follow-up emails (e.g., after 1 day, 2 days)
-  Secure backend handling

---

## Tech Stack

- Backend: Node.js + Express
- Database: MongoDB
- Email Service: Nodemailer
- Frontend: Basic HTML / CSS / JavaScript

---

## Workflow

1. User fills out the form
2. Data is sent to backend (Express API)
3. Lead is stored in MongoDB
4. Instant email is sent using Nodemailer
5. Follow-up emails are scheduled using backend logic (setTimeout / cron jobs)

---

## Demo

## 📸 Screenshots

<img src="./screenshots/Screenshot 2026-05-12 155317.png" width="500"/>
<img src="./screenshots/Screenshot 2026-05-12 160051.png" width="500"/>
<img src="./screenshots/Screenshot 2026-05-12 160713.png" width="500"/>
<img src="./screenshots/Screenshot 2026-05-12 161446.png" width="500"/>

---

## Use Cases

- Gyms
- Coaching centers
- Freelancers
- Real estate agents
- Local businesses

---

## Business Value

- Never miss a lead
- Instant response improves trust
- Automated follow-ups increase conversion
- Saves manual effort

---

## Getting Started

1. Clone the repository

git clone https://github.com/your-username/lead-capture-system.git

cd lead-capture-system

2. Install dependencies

npm install

3. Setup environment variables

Create a .env file in the root folder:

PORT=5000
MONGO_URI=your_mongodb_connection_string

EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_email_app_password
TWILIO_SID=your_twilio_sid
TWILIO_AUTH_TOKEN=your_twilio_auth_token

4. Run the server

npm start

Server will run on:
http://localhost:5000
