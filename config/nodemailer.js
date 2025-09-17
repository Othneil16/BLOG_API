const nodemailer = require("nodemailer")
require("dotenv").config()

exports.transporter = nodemailer.createTransport({
  service:"Gmail",
  auth: {
    user: process.env.SENDER_MAIL,
    pass: process.env.GOOGLE_APP_PASSWORD,
  },
});