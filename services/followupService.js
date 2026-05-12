const sendEmail = require('./emailService');

const scheduleFollowUps = (email, name, requirement) => {

  setTimeout(() => {
    sendEmail("followup_1", { name, email, requirement });
    console.log("Follow-up 1 sent");
  }, 24 * 60 * 60 * 1000);

  setTimeout(() => {
    sendEmail("followup_2", { name, email, requirement });
    console.log("Follow-up 2 sent");
  }, 48 * 60 * 60 * 1000);

};

module.exports = scheduleFollowUps;