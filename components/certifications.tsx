"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Award } from "lucide-react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export default function Certifications() {
  const [certifications] = useState([
    {
      id: "itil",
      title: "Information Technology Infrastructure Library (ITIL)",
      issuer: "AXELOS",
      date: "2023",
      description: "Framework for IT service management that focuses on aligning IT services with business needs.",
    },
    {
      id: "web-design",
      title: "Responsive Web Design",
      issuer: "freeCodeCamp",
      date: "2022",
      description: "Comprehensive course covering HTML, CSS, responsive design principles, and accessibility.",
    },
    {
      id: "data-science",
      title: "Data Science and Analytics",
      issuer: "Coursera",
      date: "2023",
      description: "Introduction to data analysis, visualization, and basic statistical methods.",
    },
    {
      id: "project-writing",
      title: "Project Writing Seminar",
      issuer: "Valley View University",
      date: "2022",
      description: "Workshop on effective project documentation, research methodologies, and academic writing.",
    },
    {
      id: "packet-tracer",
      title: "Introduction to Packet Tracer",
      issuer: "Cisco Networking Academy",
      date: "2023",
      description: "Hands-on training with Cisco's network simulation tool for designing and configuring networks.",
    },
    {
      id: "leadership",
      title: "Effective Leadership",
      issuer: "Valley View University",
      date: "2024",
      description: "Training on leadership principles, team management, and organizational effectiveness.",
    },
    {
      id: "skincare",
      title: "Skincare Formulation and Mastery",
      issuer: "Online Course",
      date: "2021",
      description: "Comprehensive course on skincare product formulation, ingredients, and production techniques.",
    },
    {
      id: "cybersecurity",
      title: "Introduction to Cybersecurity Awareness",
      issuer: "Cybersecurity and Infrastructure Security Agency",
      date: "2023",
      description: "Basic principles of cybersecurity, threat identification, and best practices for digital safety.",
    },
    {
      id: "it-infrastructure",
      title: "Hands-on Experience with IT Infrastructure",
      issuer: "Valley View University",
      date: "2023",
      description: "Practical training on managing and maintaining IT systems, networks, and hardware.",
    },
    {
      id: "virtual-assistant",
      title: "Virtual Assistant",
      issuer: "Online Course",
      date: "2022",
      description: "Skills and tools for providing remote administrative, technical, and creative assistance.",
    },
  ])

  return (
    <section id="certifications" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Certifications</h2>
          <div className="h-1 w-20 bg-primary mx-auto"></div>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Professional certifications and training I've completed to enhance my skills.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full">
            {certifications.map((cert) => (
              <AccordionItem key={cert.id} value={cert.id}>
                <AccordionTrigger className="hover:no-underline">
                  <div className="flex items-center gap-3 text-left">
                    <Award className="h-5 w-5 text-primary flex-shrink-0" />
                    <div>
                      <h3 className="font-medium">{cert.title}</h3>
                      <p className="text-sm text-muted-foreground">
                        {cert.issuer} • {cert.date}
                      </p>
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <Card>
                    <CardContent className="p-4">
                      <p>{cert.description}</p>
                    </CardContent>
                  </Card>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
