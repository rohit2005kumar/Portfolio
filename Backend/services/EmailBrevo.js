import { BrevoClient } from "@getbrevo/brevo";
const brevo = new BrevoClient({
  apiKey: process.env.EmailApi
});

const sendEmail = async ({
  to,
  subject,
  html,
  name,
}) => {
  try {
    const response = await brevo.transactionalEmails.sendTransacEmail({
      sender: {
        name: process.env.BREVO_SENDER_NAME,
        email: process.env.BREVO_SENDER_EMAIL,
      },

      to: [
        {
          email: to,
          name: name || "",
        },
      ],

      subject,
      htmlContent: html,
    });

    console.log("Email sent:", response.messageId);

    return response;
  } catch (error) {
    console.error("Brevo email error:", error);
    throw error;
  }
};

export default sendEmail