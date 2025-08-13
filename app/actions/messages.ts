"use server"

import { revalidatePath } from "next/cache"
import fs from "fs"
import path from "path"
// Import the email notification function at the top of the file
import { sendNotificationEmail } from "./email"

// Define message types
export type Message = {
  id: string
  name: string
  email: string
  subject: string
  message: string
  date: string
  read: boolean
  replied: boolean
  replyContent?: string
  replyDate?: string
}

// Path to the JSON file that will store messages
const DATA_FILE_PATH = path.join(process.cwd(), "data", "messages.json")

// Ensure the data directory exists
const ensureDataDir = () => {
  const dir = path.join(process.cwd(), "data")
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true })
  }

  if (!fs.existsSync(DATA_FILE_PATH)) {
    fs.writeFileSync(DATA_FILE_PATH, JSON.stringify([]))
  }
}

// Get all messages
export async function getMessages(): Promise<Message[]> {
  ensureDataDir()

  try {
    const data = fs.readFileSync(DATA_FILE_PATH, "utf8")
    return JSON.parse(data)
  } catch (error) {
    console.error("Error reading messages:", error)
    return []
  }
}

// Add a new message
export async function addMessage(formData: FormData): Promise<{ success: boolean; message: string }> {
  ensureDataDir()

  try {
    const name = formData.get("name") as string
    const email = formData.get("email") as string
    const subject = formData.get("subject") as string
    const message = formData.get("message") as string

    if (!name || !email || !subject || !message) {
      return { success: false, message: "All fields are required" }
    }

    const messages = await getMessages()

    const newMessage: Message = {
      id: Date.now().toString(),
      name,
      email,
      subject,
      message,
      date: new Date().toISOString(),
      read: false,
      replied: false,
    }

    messages.unshift(newMessage) // Add to the beginning of the array

    fs.writeFileSync(DATA_FILE_PATH, JSON.stringify(messages, null, 2))

    // Send email notification - but don't wait for it or let it block the response
    try {
      // Use a non-blocking approach
      sendNotificationEmail(newMessage).catch((error) => {
        console.error("Background notification error:", error)
      })
    } catch (error) {
      console.error("Error initiating notification:", error)
      // Continue even if notification fails - the message is still saved
    }

    revalidatePath("/admin/messages")
    revalidatePath("/contact")

    return { success: true, message: "Message sent successfully!" }
  } catch (error) {
    console.error("Error adding message:", error)
    return { success: false, message: "Failed to send message. Please try again." }
  }
}

// Mark a message as read
export async function markAsRead(id: string): Promise<{ success: boolean }> {
  try {
    const messages = await getMessages()
    const updatedMessages = messages.map((msg) => (msg.id === id ? { ...msg, read: true } : msg))

    fs.writeFileSync(DATA_FILE_PATH, JSON.stringify(updatedMessages, null, 2))

    revalidatePath("/admin/messages")

    return { success: true }
  } catch (error) {
    console.error("Error marking message as read:", error)
    return { success: false }
  }
}

// Reply to a message
export async function replyToMessage(id: string, replyContent: string): Promise<{ success: boolean; message: string }> {
  try {
    if (!replyContent.trim()) {
      return { success: false, message: "Reply content cannot be empty" }
    }

    const messages = await getMessages()
    const updatedMessages = messages.map((msg) =>
      msg.id === id
        ? {
            ...msg,
            replied: true,
            replyContent,
            replyDate: new Date().toISOString(),
          }
        : msg,
    )

    fs.writeFileSync(DATA_FILE_PATH, JSON.stringify(updatedMessages, null, 2))

    revalidatePath("/admin/messages")

    return { success: true, message: "Reply sent successfully!" }
  } catch (error) {
    console.error("Error replying to message:", error)
    return { success: false, message: "Failed to send reply. Please try again." }
  }
}

// Delete a message
export async function deleteMessage(id: string): Promise<{ success: boolean }> {
  try {
    const messages = await getMessages()
    const updatedMessages = messages.filter((msg) => msg.id !== id)

    fs.writeFileSync(DATA_FILE_PATH, JSON.stringify(updatedMessages, null, 2))

    revalidatePath("/admin/messages")

    return { success: true }
  } catch (error) {
    console.error("Error deleting message:", error)
    return { success: false }
  }
}
