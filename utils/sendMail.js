const { transporter } = require("../config/nodemailer");
const fs = require("fs");
const path = require("path");

exports.sendVerficationEmail = async (user, verifyurl) => {
  const emailHtmlTemplatePath = path.join(__dirname, "/email.html");
  console.log(emailHtmlTemplatePath);
  let htmlContent = fs.readFileSync(emailHtmlTemplatePath, "utf8");

  htmlContent = htmlContent
    .replace("{{verifyUrl}}", verifyurl)
    .replace("{{username}}", user.username);

  const sendMail = await transporter.sendMail({
    from: `BLOG-API ${process.env.SENDER_MAIL}`,
    to: user.email,
    subject: "Verify your email",
    html: htmlContent,
  });

  console.log('Email sent sucessfully')
};
