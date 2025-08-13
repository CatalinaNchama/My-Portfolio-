"use client"

import { useRef } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Briefcase, Radio, Users, FileText, Palette } from "lucide-react"
import { motion, useInView } from "framer-motion"
import Image from "next/image"

export default function Experience() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  const experiences = [
    {
      id: "it-assistant",
      title: "IT Assistant Intern",
      company: "Valley View University",
      location: "Accra, Ghana",
      period: "June 2023 - Current",
      icon: <Briefcase className="h-5 w-5" />,
      image: "/images/experience1.jpeg",
      responsibilities: [
        "Assisted with the installation of operating systems on computers throughout the organization",
        "Assisted users with basic computer operation skills such as Microsoft Office Suite usage",
        "Resolved problems by helping desk requests from internal staff members",
        "Installed new software applications and troubleshot existing software issues",
      ],
    },
    {
      id: "entrepreneur",
      title: "Entrepreneur",
      company: "Self-Employed",
      location: "Malabo, Equatorial Guinea",
      period: "January 2019 - 2024",
      icon: <Briefcase className="h-5 w-5" />,
      image: "/images/experience2.jpeg",
      responsibilities: [
        "Managed own business operations",
        "Developed business strategies",
        "Handled customer relations",
        "Managed finances and resources",
      ],
    },
    {
      id: "radio-host",
      title: "Radio Host, Spanish Program",
      company: "Valley View University Radio",
      location: "Accra, Ghana",
      period: "January 2024 - December 2025",
      icon: <Radio className="h-5 w-5" />,
      image: "/images/experience3.jpeg",
      responsibilities: [
        "Hosted Spanish language radio program",
        "Prepared and presented content for broadcasts",
        "Engaged with listeners and guests",
        "Collaborated with production team",
      ],
    },
    {
      id: "representative",
      title: "Off-Campus Rep at Senate",
      company: "Valley View University",
      location: "Accra, Ghana",
      period: "August 2024 - August 2025",
      icon: <Users className="h-5 w-5" />,
      image: "/images/experience1.jpeg",
      responsibilities: [
        "Represented interests of off-campus students",
        "Communicated student concerns to university administration",
        "Organized events and activities for off-campus students",
        "Participated in student governance meetings",
      ],
    },
    {
      id: "secretary",
      title: "Secretary",
      company: "Valley View University (Ladies in Tech)",
      location: "Accra, Ghana",
      period: "September 2024 - May 2025",
      icon: <FileText className="h-5 w-5" />,
      image: "/images/experience2.jpeg",
      responsibilities: [
        "Maintained records and documentation for the organization",
        "Scheduled and organized meetings",
        "Communicated important information to members",
        "Assisted with event planning and coordination",
      ],
    },
    {
      id: "graphic-designer",
      title: "Graphic Designer",
      company: "Valley View University (International Students Association)",
      location: "Accra, Ghana",
      period: "January 2022 - December 2022",
      icon: <Palette className="h-5 w-5" />,
      image: "/images/experience3.jpeg",
      responsibilities: [
        "Created visual content for events and promotions",
        "Designed posters, flyers, and social media graphics",
        "Collaborated with team members on branding initiatives",
        "Ensured visual consistency across all materials",
      ],
    },
  ]

  return (
    <section id="experience" ref={ref} className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-teal-500/5 via-transparent to-cyan-500/5 dark:from-teal-900/10 dark:via-transparent dark:to-cyan-900/10"></div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-teal-600 to-cyan-500">
            Work Experience
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-teal-600 to-cyan-500 mx-auto"></div>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            My professional journey and the roles I've held throughout my career.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Tabs defaultValue="it-assistant" className="w-full">
            <div className="flex justify-center mb-8 overflow-x-auto pb-2 scrollbar-hide">
              <TabsList className="grid grid-flow-col auto-cols-max gap-2 bg-background/50 backdrop-blur-sm p-1 border border-teal-500/20">
                {experiences.map((exp, index) => (
                  <motion.div
                    key={exp.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                    transition={{ duration: 0.3, delay: 0.3 + index * 0.1 }}
                  >
                    <TabsTrigger
                      value={exp.id}
                      className="flex items-center gap-1 data-[state=active]:bg-gradient-to-r data-[state=active]:from-teal-500/20 data-[state=active]:to-cyan-500/20 data-[state=active]:text-teal-700 dark:data-[state=active]:text-teal-300"
                    >
                      <span className="hidden md:inline-flex">{exp.icon}</span>
                      <span className="text-xs">{exp.title.split(",")[0]}</span>
                    </TabsTrigger>
                  </motion.div>
                ))}
              </TabsList>
            </div>

            {experiences.map((exp, index) => (
              <TabsContent key={exp.id} value={exp.id} className="mt-0">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="grid md:grid-cols-5 gap-8">
                    <div className="md:col-span-3">
                      <Card className="border-t-4 border-t-gradient-to-r border-t-from-teal-600 border-t-to-cyan-500 bg-gradient-to-br from-teal-500/5 to-cyan-500/5 shadow-lg shadow-teal-500/5 h-full">
                        <CardHeader>
                          <div className="flex items-center gap-2 mb-2">
                            <div className="p-2 rounded-full bg-gradient-to-r from-teal-500/20 to-cyan-500/20 text-teal-600 dark:text-teal-400">
                              {exp.icon}
                            </div>
                            <CardTitle className="bg-clip-text text-transparent bg-gradient-to-r from-teal-600 to-cyan-500">
                              {exp.title}
                            </CardTitle>
                          </div>
                          <CardDescription>
                            <span className="font-medium">{exp.company}</span> • {exp.location} • {exp.period}
                          </CardDescription>
                        </CardHeader>
                        <CardContent>
                          <ul className="space-y-2">
                            {exp.responsibilities.map((responsibility, idx) => (
                              <motion.li
                                key={idx}
                                className="flex items-start gap-2"
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.3, delay: 0.1 * idx }}
                              >
                                <div className="h-5 w-5 rounded-full bg-gradient-to-r from-teal-500/20 to-cyan-500/20 flex items-center justify-center mt-0.5">
                                  <div className="h-2 w-2 rounded-full bg-gradient-to-r from-teal-600 to-cyan-500"></div>
                                </div>
                                <span>{responsibility}</span>
                              </motion.li>
                            ))}
                          </ul>
                        </CardContent>
                      </Card>
                    </div>
                    <div className="md:col-span-2">
                      <div className="relative h-60 md:h-80 rounded-lg overflow-hidden shadow-xl shadow-teal-500/10">
                        <Image
                          src={exp.image || "/placeholder.svg"}
                          alt={exp.title}
                          fill
                          className="object-cover object-center"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                        <div className="absolute bottom-4 left-4 right-4">
                          <h3 className="text-white text-lg font-medium">{exp.title}</h3>
                          <p className="text-white/80 text-sm">{exp.company}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </TabsContent>
            ))}
          </Tabs>
        </motion.div>
      </div>
    </section>
  )
}
