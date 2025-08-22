import Mailgen from "mailgen";
import nodemailer from "nodemailer";

// GENERATE THE EMAIL CONTENT
const emailVerificationMailgenContent = (username, verificationUrl) => {
  return {
    body: {
      name: username,
      intro: "Welcome to our APP! We're excited to have you on board.",
      action: {
        instruction: "To verify your email, please click on the following button:",
        button: {
          color: "#22BC66",
          text: "Verify your email",
          link: verificationUrl,
        },
      },
      outro: "Need help or just have a question? Just reply to this email, we'd love to help..."
    },
  };
};

const forgotPasswordMailgenContent = (username, passwordResetUrl) => {
  return {
    body: {
      name: username,
      intro: "We got a request to reset the password of your account.",
      action: {
        instruction: "To reset the password click on the following button or link",
        button: {
          color: "#22BC66",
          text: "Reset the password",
          link: passwordResetUrl,
        },
      },
      outro: "Need help or just have a question? Just reply to this email, we'd love to help..."
    },
  };
};

// SEND THE EMAIL
const sendEmail = async (options) => {
  const mailGenerator = new Mailgen({
    theme: "default",
    product: {
      name: "Task manager",
      link: "https://taskmanagelink.com"
    }
  });

  const emailTextual = mailGenerator.generatePlaintext(options.mailgenContent);
  const emailHtml = mailGenerator.generate(options.mailgenContent);

  const transporter = nodemailer.createTransport({
    host: process.env.MAILTRAP_SMTP_HOST,
    port: process.env.MAILTRAP_SMTP_PORT,
    auth: {
      user: process.env.MAILTRAP_SMTP_USER,
      pass: process.env.MAILTRAP_SMTP_PASS,
    }
  });

  const mail = {
    from: "mailtaskmanger@example.com",
    to: options.email,
    subject: options.subject,
    text: emailTextual,
    html: emailHtml
  };

  try {
    await transporter.sendMail(mail);
  } catch (error) {
    console.error("Email service has failed:", error);
  }
};

export { emailVerificationMailgenContent, forgotPasswordMailgenContent, sendEmail };
