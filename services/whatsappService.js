const twilio = require('twilio');

const client = twilio(
  process.env.TWILIO_SID,
  process.env.TWILIO_AUTH_TOKEN
);

const sendWhatsApp = async (phone, name, requirement) => {
  try {
    await client.messages.create({
      from: 'whatsapp:+14155238886',
      to: `whatsapp:+91${phone}`,
      body: `Hi ${name}, we received your enquiry.

"${requirement || "No details provided"}"

Our team will contact you shortly `
    });

    console.log("WhatsApp sent to:", phone);

  } catch (error) {
    console.error("WhatsApp error:", error.message);
  }
};

module.exports = sendWhatsApp;