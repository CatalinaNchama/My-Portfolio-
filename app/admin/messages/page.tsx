"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"
import { ArrowLeft, Inbox, CheckCircle, Clock, Search, Trash2, Send, Loader2 } from "lucide-react"
import { getMessages, markAsRead, replyToMessage, deleteMessage } from "@/app/actions/messages"
import type { Message } from "@/app/actions/messages"

// Add this import
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Info } from "lucide-react"

export default function MessagesPage() {
  const { toast } = useToast()
  const router = useRouter()
  const [messages, setMessages] = useState<Message[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null)
  const [replyContent, setReplyContent] = useState("")
  const [sendingReply, setSendingReply] = useState(false)

  // Fetch messages
  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const data = await getMessages()
        setMessages(data)
      } catch (error) {
        console.error("Error fetching messages:", error)
        toast({
          title: "Error",
          description: "Failed to load messages. Please try again.",
          variant: "destructive",
        })
      } finally {
        setLoading(false)
      }
    }

    fetchMessages()
  }, [toast])

  // Filter messages based on active tab and search query
  const filteredMessages = messages.filter((message) => {
    const matchesTab =
      activeTab === "all" || (activeTab === "unread" && !message.read) || (activeTab === "replied" && message.replied)

    const matchesSearch =
      message.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      message.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      message.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      message.message.toLowerCase().includes(searchQuery.toLowerCase())

    return matchesTab && matchesSearch
  })

  // Handle message selection
  const handleSelectMessage = async (message: Message) => {
    setSelectedMessage(message)

    // Mark as read if not already
    if (!message.read) {
      try {
        await markAsRead(message.id)
        setMessages(messages.map((msg) => (msg.id === message.id ? { ...msg, read: true } : msg)))
      } catch (error) {
        console.error("Error marking message as read:", error)
      }
    }
  }

  // Handle reply submission
  const handleSendReply = async () => {
    if (!selectedMessage || !replyContent.trim()) return

    setSendingReply(true)

    try {
      const result = await replyToMessage(selectedMessage.id, replyContent)

      if (result.success) {
        toast({
          title: "Reply Sent",
          description: "Your reply has been sent successfully.",
        })

        // Update messages state
        setMessages(
          messages.map((msg) =>
            msg.id === selectedMessage.id
              ? {
                  ...msg,
                  replied: true,
                  replyContent,
                  replyDate: new Date().toISOString(),
                }
              : msg,
          ),
        )

        setReplyContent("")
      } else {
        toast({
          title: "Error",
          description: result.message || "Failed to send reply. Please try again.",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to send reply. Please try again.",
        variant: "destructive",
      })
    } finally {
      setSendingReply(false)
    }
  }

  // Handle message deletion
  const handleDeleteMessage = async (id: string) => {
    if (!confirm("Are you sure you want to delete this message?")) return

    try {
      const result = await deleteMessage(id)

      if (result.success) {
        toast({
          title: "Message Deleted",
          description: "The message has been deleted successfully.",
        })

        // Update messages state
        setMessages(messages.filter((msg) => msg.id !== id))

        // Clear selected message if it was deleted
        if (selectedMessage?.id === id) {
          setSelectedMessage(null)
        }
      } else {
        toast({
          title: "Error",
          description: "Failed to delete message. Please try again.",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete message. Please try again.",
        variant: "destructive",
      })
    }
  }

  // Format date
  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-background/80 pt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="mb-8">
          <Link href="/" className="inline-flex items-center text-teal-500 hover:text-teal-600 transition-colors">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Link>
        </div>

        <div className="flex flex-col">
          <h1 className="text-3xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-teal-600 to-cyan-500">
            Message Center
          </h1>
          <p className="text-muted-foreground mb-8">Manage and respond to messages from your portfolio visitors.</p>

          <Alert className="mb-6 border-blue-500/50 bg-blue-500/10">
            <Info className="h-4 w-4 text-blue-500" />
            <AlertTitle className="text-blue-500">Email Notifications</AlertTitle>
            <AlertDescription>
              Currently, email notifications are logged to the console. Messages will be saved in the system and visible
              here. To receive actual email notifications at Catrinamor92@gmail.com, you'll need to integrate with an
              email service API like Resend, SendGrid, or EmailJS. Check the email.ts file for implementation details.
            </AlertDescription>
          </Alert>
        </div>

        <div className="flex flex-col">
          <div className="grid md:grid-cols-3 gap-6">
            {/* Message List */}
            <div className="md:col-span-1">
              <Card className="bg-gradient-to-br from-teal-500/5 to-cyan-500/5 border-teal-500/20 shadow-lg shadow-teal-500/5">
                <CardHeader className="pb-3">
                  <CardTitle>Messages</CardTitle>
                  <CardDescription>
                    {filteredMessages.length} {filteredMessages.length === 1 ? "message" : "messages"} found
                  </CardDescription>

                  <div className="relative mt-2">
                    <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search messages..."
                      className="pl-8 border-teal-500/30 focus-visible:ring-teal-500"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                </CardHeader>

                <CardContent className="pb-1">
                  <Tabs defaultValue="all" value={activeTab} onValueChange={setActiveTab}>
                    <TabsList className="grid grid-cols-3 mb-4">
                      <TabsTrigger value="all" className="flex items-center gap-1">
                        <Inbox className="h-4 w-4" />
                        <span className="hidden sm:inline">All</span>
                      </TabsTrigger>
                      <TabsTrigger value="unread" className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        <span className="hidden sm:inline">Unread</span>
                      </TabsTrigger>
                      <TabsTrigger value="replied" className="flex items-center gap-1">
                        <CheckCircle className="h-4 w-4" />
                        <span className="hidden sm:inline">Replied</span>
                      </TabsTrigger>
                    </TabsList>

                    <TabsContent value="all" className="m-0">
                      {renderMessageList(filteredMessages)}
                    </TabsContent>
                    <TabsContent value="unread" className="m-0">
                      {renderMessageList(filteredMessages)}
                    </TabsContent>
                    <TabsContent value="replied" className="m-0">
                      {renderMessageList(filteredMessages)}
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>
            </div>

            {/* Message Detail */}
            <div className="md:col-span-2">
              <Card className="bg-gradient-to-br from-teal-500/5 to-cyan-500/5 border-teal-500/20 shadow-lg shadow-teal-500/5 h-full">
                {selectedMessage ? (
                  <>
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle>{selectedMessage.subject}</CardTitle>
                          <CardDescription>
                            From: {selectedMessage.name} ({selectedMessage.email})
                          </CardDescription>
                        </div>
                        <div className="flex items-center gap-2">
                          {!selectedMessage.read && (
                            <Badge variant="outline" className="bg-teal-500/20 text-teal-700 dark:text-teal-300">
                              New
                            </Badge>
                          )}
                          {selectedMessage.replied && (
                            <Badge variant="outline" className="bg-cyan-500/20 text-cyan-700 dark:text-cyan-300">
                              Replied
                            </Badge>
                          )}
                          <Button
                            variant="ghost"
                            size="icon"
                            className="text-red-500 hover:text-red-700 hover:bg-red-100/20"
                            onClick={() => handleDeleteMessage(selectedMessage.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground">Received: {formatDate(selectedMessage.date)}</p>
                    </CardHeader>

                    <CardContent>
                      <div className="bg-background/50 p-4 rounded-md mb-6">
                        <p className="whitespace-pre-wrap">{selectedMessage.message}</p>
                      </div>

                      {selectedMessage.replied && (
                        <div className="mb-6">
                          <h3 className="text-sm font-medium mb-2 flex items-center text-teal-600 dark:text-teal-400">
                            <Send className="h-4 w-4 mr-1" />
                            Your Reply ({formatDate(selectedMessage.replyDate || "")})
                          </h3>
                          <div className="bg-teal-500/10 p-4 rounded-md">
                            <p className="whitespace-pre-wrap">{selectedMessage.replyContent}</p>
                          </div>
                        </div>
                      )}

                      {!selectedMessage.replied && (
                        <div>
                          <h3 className="text-sm font-medium mb-2">Reply to this message</h3>
                          <Textarea
                            placeholder="Type your reply here..."
                            className="min-h-[120px] border-teal-500/30 focus-visible:ring-teal-500 mb-4"
                            value={replyContent}
                            onChange={(e) => setReplyContent(e.target.value)}
                          />
                          <Button
                            className="bg-gradient-to-r from-teal-600 to-cyan-500 hover:from-teal-700 hover:to-cyan-600 text-white border-none"
                            onClick={handleSendReply}
                            disabled={!replyContent.trim() || sendingReply}
                          >
                            {sendingReply ? (
                              <span className="flex items-center gap-2">
                                <Loader2 className="h-4 w-4 animate-spin" />
                                Sending...
                              </span>
                            ) : (
                              <span className="flex items-center gap-2">
                                <Send className="h-4 w-4" />
                                Send Reply
                              </span>
                            )}
                          </Button>
                        </div>
                      )}
                    </CardContent>
                  </>
                ) : (
                  <CardContent className="flex flex-col items-center justify-center h-full py-16">
                    <div className="bg-teal-500/20 p-4 rounded-full mb-4">
                      <Inbox className="h-10 w-10 text-teal-600 dark:text-teal-400" />
                    </div>
                    <h3 className="text-xl font-medium mb-2">No Message Selected</h3>
                    <p className="text-muted-foreground text-center max-w-md">
                      {loading
                        ? "Loading messages..."
                        : messages.length === 0
                          ? "No messages yet. When visitors send you messages, they will appear here."
                          : "Select a message from the list to view its contents."}
                    </p>
                  </CardContent>
                )}
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  // Helper function to render message list
  function renderMessageList(messages: Message[]) {
    if (loading) {
      return (
        <div className="flex justify-center py-8">
          <Loader2 className="h-8 w-8 animate-spin text-teal-500" />
        </div>
      )
    }

    if (messages.length === 0) {
      return <div className="text-center py-8 text-muted-foreground">No messages found</div>
    }

    return (
      <div className="space-y-2 max-h-[500px] overflow-y-auto pr-2">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`p-3 rounded-md cursor-pointer transition-colors ${
              selectedMessage?.id === message.id ? "bg-teal-500/20" : "hover:bg-teal-500/10"
            } ${!message.read ? "border-l-2 border-teal-500" : ""}`}
            onClick={() => handleSelectMessage(message)}
          >
            <div className="flex justify-between items-start mb-1">
              <h3 className={`font-medium text-sm ${!message.read ? "font-semibold" : ""}`}>{message.name}</h3>
              <span className="text-xs text-muted-foreground">{new Date(message.date).toLocaleDateString()}</span>
            </div>
            <p className="text-sm font-medium truncate">{message.subject}</p>
            <p className="text-xs text-muted-foreground truncate">{message.message}</p>
          </div>
        ))}
      </div>
    )
  }
}
