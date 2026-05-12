require('dotenv').config();

const express = require('express');
const bodyParser = require('body-parser');

const connectDB = require('./config/db');
const Lead = require('./models/lead');

const sendEmail = require('./services/emailService');

const scheduleFollowUps = require('./services/followupService');

const app = express();

const path = require('path');

// serve static files
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const sendWhatsApp = require('./services/whatsappService');

// Connect to MongoDB
connectDB();

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// Test route (optional)
app.get('/', (req, res) => {
    res.send('Server is running');
});

// Handle form submission
app.post('/submit', async (req, res) => {
    try {
        const { name, phone, email, requirement } = req.body;

        const newLead = new Lead({
            name,
            phone,
            email,
            requirement
        });

        await newLead.save();

        await sendWhatsApp(phone, name, requirement);

        // Instant email
        await sendEmail("customer_welcome", { name, email, requirement });

        await sendEmail("owner", { name, email, phone, requirement });

        // 🔥 Schedule follow-ups
        scheduleFollowUps(email, name, requirement);

        console.log("Lead Saved + Emails Scheduled");

        res.send("Form submitted, saved & follow-ups scheduled!");
    } catch (error) {
        console.error("Error:", error);
        res.status(500).send("Server Error");
    }
});

// Start server
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
