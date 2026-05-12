const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// MAIN FUNCTION
const sendEmail = async (type, data) => {
  try {
    let mailOptions;

    // =========================
    // CUSTOMER WELCOME EMAIL
    // =========================
    if (type === "customer_welcome") {
      mailOptions = {
        from: process.env.EMAIL_USER,
        to: data.email,
        subject: "Got your request — we’ll connect shortly ",
        html: `
        <div style="font-family: Arial, sans-serif; background:#f4f4f4; padding:20px;">
          <div style="max-width:600px; margin:auto; background:#ffffff; padding:30px; border-radius:10px; box-shadow:0 0 10px rgba(0,0,0,0.05);">
            
            <h2 style="color:#333;">Hi ${data.name}, </h2>
            
            <p style="font-size:16px; color:#555;">
              Thanks for reaching out — really glad you did 
            </p>
    
            <p style="font-size:15px; color:#555;">
              We've received your request and our team is already taking a look at it.
            </p>
    
            <div style="background:#f9f9f9; padding:15px; border-radius:8px; margin:20px 0;">
              <p style="margin:0; font-weight:bold;">Your request:</p>
              <p style="margin:5px 0 0; color:#666;">
                ${data.requirement || "Not specified"}
              </p>
            </div>
    
            <p style="font-size:15px; color:#555;">
              You can expect a response from us shortly.  
              If anything is urgent, just reply to this email — we’ll make sure to prioritize it.
            </p>
    
            <p style="margin-top:25px; font-size:15px; color:#333;">
              Looking forward to speaking with you 
            </p>
    
            <p style="margin-top:15px; font-size:14px; color:#777;">
              – Team
            </p>
    
          </div>
        </div>
        `
      };
    }

    // =========================
    // FOLLOW-UP 1
    // =========================
    if (type === "followup_1") {
      mailOptions = {
        from: process.env.EMAIL_USER,
        to: data.email,
        subject: "Just wanted to check in ",
        html: `
        <div style="font-family: Arial, sans-serif; background:#f9f9f9; padding:20px;">
          <div style="max-width:600px; margin:auto; background:#ffffff; padding:25px; border-radius:10px;">
            
            <h3 style="color:#333;">Hi ${data.name},</h3>
            
            <p style="font-size:15px; color:#555;">
              Just wanted to quickly check in with you 
            </p>
    
            <p style="font-size:15px; color:#555;">
              We came across your request from earlier and thought we’d reach out in case you're still looking for help.
            </p>
    
            <p style="font-size:15px; color:#555;">
              If yes, just reply here or let us know a good time to connect — we’ll take it from there.
            </p>
    
            <p style="font-size:14px; color:#777; margin-top:20px;">
              No pressure at all, just didn’t want your request to go unnoticed.
            </p>
    
            <p style="margin-top:15px; font-size:14px; color:#555;">
              – Team
            </p>
    
          </div>
        </div>
        `
      };
    }

    // =========================
    // FOLLOW-UP 2 (LAST PUSH)
    // =========================
    if (type === "followup_2") {
      mailOptions = {
        from: process.env.EMAIL_USER,
        to: data.email,
        subject: "Should we close your request?",
        html: `
        <div style="font-family: Arial, sans-serif; background:#f9f9f9; padding:20px;">
          <div style="max-width:600px; margin:auto; background:#ffffff; padding:25px; border-radius:10px;">
            
            <h3 style="color:#333;">Hi ${data.name},</h3>
            
            <p style="font-size:15px; color:#555;">
              Just a quick final check from our side.
            </p>
    
            <p style="font-size:15px; color:#555;">
              We haven’t heard back regarding your request, so just wanted to see if you still need help or if things are already sorted.
            </p>
    
            <p style="font-size:15px; color:#555;">
              If you’re still interested, just reply and we’ll take it forward 
            </p>
    
            <p style="font-size:14px; color:#777; margin-top:20px;">
              If not, no worries at all — we won’t bother you again.
            </p>
    
            <p style="margin-top:15px; font-size:14px; color:#555;">
              Wishing you the best!
              <br/>– Team
            </p>
    
          </div>
        </div>
        `
      };
    }

    // =========================
    // OWNER EMAIL
    // =========================
    if (type === "owner") {
      mailOptions = {
        from: process.env.EMAIL_USER,
        to: process.env.EMAIL_USER,
        subject: "New Lead Received",
        text: `
Name: ${data.name}
Email: ${data.email}
Phone: ${data.phone}
Requirement: ${data.requirement}
        `
      };
    }

    await transporter.sendMail(mailOptions);
    console.log(`Email sent (${type})`);

  } catch (error) {
    console.error("Email error:", error);
  }
};

module.exports = sendEmail;