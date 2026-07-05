const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    type: "OAuth2",
    user: process.env.EMAIL_USER,
    clientId: process.env.CLIENT_ID,
    clientSecret: process.env.CLIENT_SECRET,
    refreshToken: process.env.REFRESH_TOKEN,
  },
});

//Verify the connection configuration
transporter.verify((error, success) => {
  if (error) {
    console.error("Error connecting to Email server:", error);
  } else {
    console.log("Email server is ready to send messages");
  }
});

// Function to Send Email
const sendEmail = async (to, subject, text, html) => {
  try {
    console.log("process.env.EMAIL_USER", process.env.EMAIL_USER);
    const info = await transporter.sendMail({
      from: `"Banking Backend" <${process.env.EMAIL_USER}>`, //sender Address
      to, // list of receivers
      subject, //Subject line
      text, //plain text body
      html, //html body
    });

    console.log("Message Sent: %s", info.messageId);
    console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));
  } catch (error) {
    console.error("Error while sending Email: ", error);
  }
};

async function sendRegistrationEmail(userEmail, name) {
  const subject = "Welcome to Backend Ledger!";
  const text = `Hello ${name}\n\nThank you for registeration at Banking Backend.We are excited to have you on board!\n\n
    Best Regards,\nThe Banking Backend Team`;
  const html = `<p>Hello ${name},</p><p>Thank you for registeration at Banking Backend.We are excited to have you on board!</p><p>
    Best Regards,<br>The Banking Backend Team</p>`;

  await sendEmail(userEmail, subject, text, html);
}

module.exports = { sendRegistrationEmail };
