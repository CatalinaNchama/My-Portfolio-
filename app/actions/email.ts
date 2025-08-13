"use server"

import type { Message } from "./messages"

// Send notification email when a new message is received
export async function sendNotificationEmail(message: Message): Promise<boolean> {
  try {
    // Log the notification attempt
    console.log("Attempting to send notification for message:", message.id)

    // Instead of using Nodemailer which requires DNS lookup,
    // we'll use a simple logging approach for now
    console.log("New message notification (would be sent to Catrinamor92@gmail.com):")
    console.log(`From: ${message.name} (${message.email})`)
    console.log(`Subject: ${message.subject}`)
    console.log(`Date: ${new Date(message.date).toLocaleString()}`)
    console.log(`Message: ${message.message.substring(0, 100)}${message.message.length > 100 ? "..." : ""}`)

    // In a production environment, you would replace this with a call to an email API service
    // that works well in serverless environments, such as:
    // - Resend (https://resend.com)
    // - SendGrid (https://sendgrid.com)
    // - Mailgun (https://www.mailgun.com)
    // - EmailJS (https://www.emailjs.com)

    // Example of how you might implement this with a service like EmailJS:
    /*
    const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        service_id: 'your_service_id',
        template_id: 'your_template_id',
        user_id: 'your_user_id',
        template_params: {
          from_name: message.name,
          from_email: message.email,
          subject: message.subject,
          message: message.message,
          message_date: new Date(message.date).toLocaleString(),
          to_email: 'Catrinamor92@gmail.com',
        }
      }),
    });
    
    return response.status === 200;
    */

    // For now, we'll just return true to indicate "success"
    return true
  } catch (error) {
    console.error("Error sending notification:", error)
    return false
  }
}
