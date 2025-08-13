"use client"

import { useRef } from "react"
import Link from "next/link"
import { Github, Linkedin, Mail, Twitter, Lock } from "lucide-react"
import { motion, useInView } from "framer-motion"
import CustomLogo from "./custom-logo"

// Add these imports at the top
import { useState, useEffect } from "react"
import { getMessages } from "@/app/actions/messages"
import { Badge } from "@/components/ui/badge"

export default function Footer() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })
  const currentYear = new Date().getFullYear()

  // Add this state inside the Footer component
  const [unreadCount, setUnreadCount] = useState(0)

  // Add this effect to fetch unread messages count
  useEffect(() => {
    const fetchUnreadCount = async () => {
      try {
        const messages = await getMessages()
        const unread = messages.filter((msg) => !msg.read).length
        setUnreadCount(unread)
      } catch (error) {
        console.error("Error fetching unread messages:", error)
      }
    }

    fetchUnreadCount()

    // Set up interval to check for new messages every minute
    const interval = setInterval(fetchUnreadCount, 60000)
    return () => clearInterval(interval)
  }, [])

  return (
    <footer ref={ref} className="py-12 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-teal-500/10 to-transparent dark:from-teal-900/20"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <motion.div
            className="mb-6 md:mb-0"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5 }}
          >
            <Link href="/" className="flex items-center gap-2">
              <CustomLogo size={40} showText={false} />
              <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-teal-600 to-cyan-500">
                MANEN
              </span>
            </Link>
            <p className="mt-2 text-muted-foreground max-w-md">
              UI/UX Designer & IT Professional based in Accra, Ghana. Specializing in creating user-friendly digital
              experiences.
            </p>
          </motion.div>

          <motion.div
            className="grid grid-cols-2 gap-8 sm:grid-cols-3 sm:gap-6"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div>
              <h3 className="text-sm font-semibold mb-4 text-teal-600 dark:text-teal-400">Quick Links</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="#about" className="text-muted-foreground hover:text-teal-500 transition-colors">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="#skills" className="text-muted-foreground hover:text-teal-500 transition-colors">
                    Skills
                  </Link>
                </li>
                <li>
                  <Link href="#projects" className="text-muted-foreground hover:text-teal-500 transition-colors">
                    Projects
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold mb-4 text-teal-600 dark:text-teal-400">Contact</h3>
              <ul className="space-y-2">
                <li>
                  <Link
                    href="mailto:Catrinamor92@gmail.com"
                    className="text-muted-foreground hover:text-teal-500 transition-colors"
                  >
                    Email
                  </Link>
                </li>
                <li>
                  <Link href="tel:0555678007" className="text-muted-foreground hover:text-teal-500 transition-colors">
                    Phone
                  </Link>
                </li>
                <li>
                  <Link href="#contact" className="text-muted-foreground hover:text-teal-500 transition-colors">
                    Get in Touch
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold mb-4 text-teal-600 dark:text-teal-400">Admin</h3>
              <ul className="space-y-2">
                {/* Update the Message Center link to include the badge */}
                <li>
                  <Link
                    href="/admin/messages"
                    className="text-muted-foreground hover:text-teal-500 transition-colors flex items-center gap-1"
                  >
                    <Lock className="h-3 w-3" />
                    Message Center
                    {unreadCount > 0 && (
                      <Badge className="ml-2 bg-teal-500 hover:bg-teal-600 text-white">{unreadCount}</Badge>
                    )}
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-muted-foreground hover:text-teal-500 transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-muted-foreground hover:text-teal-500 transition-colors">
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="mt-8 pt-8 border-t border-teal-500/20 flex flex-col md:flex-row items-center justify-between"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <p className="text-sm text-muted-foreground">© {currentYear} Maria Amparo Ndoho. All rights reserved.</p>

          <div className="flex space-x-4 mt-4 md:mt-0">
            {[
              {
                icon: <Linkedin className="h-5 w-5" />,
                href: "https://www.linkedin.com/feed/?trk=404_page",
                label: "LinkedIn",
              },
              { icon: <Github className="h-5 w-5" />, href: "https://github.com/CatalinaNchama", label: "GitHub" },
              { icon: <Twitter className="h-5 w-5" />, href: "https://x.com/ebananzang90635?s=21", label: "Twitter" },
              { icon: <Mail className="h-5 w-5" />, href: "mailto:Catrinamor92@gmail.com", label: "Email" },
              {
                icon: (
                  <svg
                    className="h-5 w-5"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                  </svg>
                ),
                href: "https://www.instagram.com/manentech?igsh=MWE0YXJ3ZzBvaDF2cQ%3D%3D&utm_source=qr",
                label: "Instagram",
              },
              {
                icon: (
                  <svg
                    className="h-5 w-5"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M21 8v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5h8a5 5 0 0 1 5 5z"></path>
                    <path d="M10 12a3 3 0 1 1 3 3 3 3 0 0 1-3-3z"></path>
                    <path d="M17.5 6.5h.01"></path>
                  </svg>
                ),
                href: "https://www.tiktok.com/@manentech?_r=1&_d=ei0hbi95gcchm3&sec_uid=MS4wLjABAAAA7qu3Mc82_nLqaysmslqQBi1cnuXvXwNQfqYSQKUCjQzGgj0myhzy78dgRI9qFq1Q&share_author_id=7399369375306318854&sharer_language=en&source=h5_m&u_code=efej8141e6hd64&ug_btm=b8727,b0&social_share_type=4&utm_source=copy&sec_user_id=MS4wLjABAAAA7qu3Mc82_nLqaysmslqQBi1cnuXvXwNQfqYSQKUCjQzGgj0myhzy78dgRI9qFq1Q&tt_from=copy&utm_medium=ios&utm_campaign=client_share&enable_checksum=1&user_id=7399369375306318854&share_link_id=C4114DD6-B8FE-4EB4-8E95-73C279E30EE4&share_app_id=1233",
                label: "TikTok",
              },
              {
                icon: (
                  <svg
                    className="h-5 w-5"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                  </svg>
                ),
                href: "https://www.facebook.com/share/1BJqLLR1A9/?mibextid=wwXIfr",
                label: "Facebook",
              },
            ].map((social, index) => (
              <motion.div key={social.label} whileHover={{ scale: 1.1, y: -2 }} whileTap={{ scale: 0.9 }}>
                <Link
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-teal-500 transition-colors"
                >
                  {social.icon}
                  <span className="sr-only">{social.label}</span>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
