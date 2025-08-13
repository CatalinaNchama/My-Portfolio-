// Message system configuration
export const messageConfig = {
  // Maximum number of messages to store
  maxMessages: 100,

  // Whether to log notifications to console
  logNotifications: true,

  // Email notification settings
  email: {
    // Whether to attempt to send email notifications
    // This is currently disabled by default since we're using console logging
    sendEmailNotifications: false,

    // The email address where notifications will be sent
    notificationEmail: "Catrinamor92@gmail.com",

    // The site URL for links in emails
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://your-portfolio-url.com",
  },
}
