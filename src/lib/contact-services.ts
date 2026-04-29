import dbConnect from "@/lib/mongodb";
import Contact from "@/models/Contact";
import nodemailer from "nodemailer";
import { google } from "googleapis";

interface ContactData {
  name: string;
  email: string;
  message: string;
}

export async function saveToMongo(data: ContactData) {
  try {
    await dbConnect();
    await Contact.create({
      name: data.name.trim(),
      email: data.email.trim().toLowerCase(),
      message: data.message.trim(),
    });
    console.log("✅ Saved to MongoDB successfully");
  } catch (error) {
    console.error("❌ MongoDB Save Error:", error);
  }
}

export async function sendEmail(data: ContactData) {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // Premium HTML Email Template
    const htmlTemplate = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <style>
          body { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; background-color: #050505; color: #f5f5f5; margin: 0; padding: 40px; }
          .container { max-width: 600px; margin: 0 auto; background-color: #111111; border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 16px; overflow: hidden; box-shadow: 0 20px 40px rgba(0,0,0,0.4); }
          .header { padding: 30px; border-bottom: 1px solid rgba(255, 255, 255, 0.05); text-align: center; }
          .header h2 { margin: 0; font-size: 20px; font-weight: 600; letter-spacing: 2px; text-transform: uppercase; color: #d9f135; }
          .content { padding: 40px 30px; }
          .field { margin-bottom: 25px; }
          .label { font-size: 11px; text-transform: uppercase; letter-spacing: 1.5px; color: #888888; margin-bottom: 8px; font-weight: 700; }
          .value { font-size: 16px; line-height: 1.6; color: #ffffff; }
          .value a { color: #d9f135; text-decoration: none; }
          .message-box { background-color: rgba(255, 255, 255, 0.03); padding: 20px; border-radius: 12px; border-left: 3px solid #d9f135; margin-top: 10px; font-size: 15px; line-height: 1.7; color: #e0e0e0; white-space: pre-wrap; }
          .footer { padding: 20px 30px; background-color: rgba(0, 0, 0, 0.2); border-top: 1px solid rgba(255, 255, 255, 0.05); text-align: center; font-size: 12px; color: #666666; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h2>New Contact Submission</h2>
          </div>
          <div class="content">
            <div class="field">
              <div class="label">Client Name</div>
              <div class="value">${data.name}</div>
            </div>
            <div class="field">
              <div class="label">Email Address</div>
              <div class="value"><a href="mailto:${data.email}">${data.email}</a></div>
            </div>
            <div class="field" style="margin-bottom: 0;">
              <div class="label">Message</div>
              <div class="message-box">${data.message}</div>
            </div>
          </div>
          <div class="footer">
            Submitted via Portfolio at ${new Date().toLocaleString('en-US', { timeZoneName: 'short' })}
          </div>
        </div>
      </body>
      </html>
    `;

    await transporter.sendMail({
      from: "Portfolio Alert <" + process.env.EMAIL_USER + ">",
      to: process.env.EMAIL_TO,
      subject: "New Project Inquiry from " + data.name,
      html: htmlTemplate,
    });
    
    console.log("✅ Email sent successfully");
  } catch (error) {
    console.error("❌ Email Sending Error:", error);
  }
}

export async function appendToSheet(data: ContactData) {
  try {
    const auth = new google.auth.GoogleAuth({
      credentials: {
        client_email: process.env.GOOGLE_CLIENT_EMAIL,
        private_key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
      },
      scopes: ["https://www.googleapis.com/auth/spreadsheets"],
    });

    const sheets = google.sheets({ version: "v4", auth });
    
    await sheets.spreadsheets.values.append({
      spreadsheetId: process.env.GOOGLE_SHEET_ID,
      range: "Sheet1!A:D",
      valueInputOption: "USER_ENTERED",
      requestBody: {
        values: [
          [new Date().toLocaleString(), data.name, data.email, data.message]
        ],
      },
    });
    
    console.log("✅ Appended to Google Sheets successfully");
  } catch (error) {
    console.error("❌ Google Sheets Append Error:", error);
  }
}
