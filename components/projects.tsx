"use client"

import { useRef } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { motion, useInView } from "framer-motion"

export default function Projects() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  // Sample projects since no specific projects were mentioned in the CV
  const projects = [
    {
      id: 1,
      title: "University IT System Upgrade",
      description:
        "Problem Solved: Outdated university IT systems often suffer from slow performance, poor user experience, and lack of integration, making it difficult for staff and students to access essential services efficiently. Led the upgrade of the university's IT infrastructure by modernizing outdated systems, improving network performance, and integrating digital platforms for academics and administration. Focused on enhancing system reliability, security, and user accessibility to support a more efficient and connected campus environment.",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/c1fbd4b5-7237-4ee3-97dd-2c2874511e68-hMCDz0drOIjHbtIE7xracmsIn1YLSA.jpeg",
      tags: ["IT Support", "System Administration", "Troubleshooting"],
      demoLink: "#",
      repoLink: "#",
    },
    {
      id: 2,
      title: "Quality Assurance Mobile App",
      description:
        "Problem Solved: Traditional quality assurance methods often rely on paper-based systems or scattered digital tools, leading to inefficiencies, human errors, and delayed reporting. This affects the consistency and reliability of QA processes. Contribution: Designed and developed a mobile app to digitize and streamline quality assurance workflows. The app enables users to perform inspections, record data, and generate real-time reports directly from their mobile devices. It improves accuracy, speeds up decision-making, and ensures consistent quality standards across processes.",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Accounting%20woman%20is%20counting%20money%20_%20Premium%20AI-generated%20vector-uvzOr8BqC9csDWAN0boxauUEaasx2y.jpeg",
      tags: ["Web Design", "UI/UX", "Content Management"],
      demoLink: "#",
      repoLink: "#",
    },
    {
      id: 3,
      title: "Color Replacement in an Image",
      description:
        "Many users, especially designers and content creators, need quick and simple tools to modify image colors without using complex software like Photoshop. Traditional tools can be time-consuming, require advanced skills, or are not easily accessible on all devices. This project addresses the need for an easy-to-use, web-based solution that allows users to upload an image and replace specific colors with minimal effort.",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/At%20BriMarc%20Noel%20LLC%2C%20we%20believe%20in%20building%20strong%E2%80%A6-WpyT0QqAfpN0x1m4AhyOme52SpfvEs.jpeg",
      tags: ["Graphic Design", "Branding", "Visual Communication"],
      demoLink: "/projects/color-replacement",
      repoLink: "https://github.com/CatalinaNchama/color-replacement",
    },
    {
      id: 4,
      title: "ECommerce App",
      description:
        "Traditional shopping methods often lack convenience, speed, and accessibility, especially for users with busy schedules or limited access to physical stores. Existing online platforms can be cluttered, lack personalization, or have complicated checkout processes. This project aimed to solve these issues by building an intuitive and efficient ECommerce mobile application that allows users to browse products, add them to a cart, and complete purchases quickly and securely — all from their mobile devices.",
      image:
        "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Financial%20Financial%20Management%20Advisory%20Manager%2C%20Client%2C%20Fund%2C%20Saving%20Illustration%20Background%20And%20Wallpaper%20For%20Free%20Download%20-%20Pngtree-qo20V0hF4G5DhtSbcqqbyru8WFX7CB.jpeg",
      tags: ["Web Development", "Database Management", "User Experience"],
      demoLink: "#",
      repoLink: "#",
    },
  ]

  return (
    <section id="projects" ref={ref} className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-teal-500/5 via-transparent to-cyan-500/5 dark:from-teal-900/10 dark:via-transparent dark:to-cyan-900/10"></div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-teal-600 to-cyan-500">
            My Projects
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-teal-600 to-cyan-500 mx-auto"></div>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            A showcase of my recent work and projects I've been involved with.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
            >
              <Card className="overflow-hidden group bg-gradient-to-br from-teal-500/5 to-cyan-500/5 border-teal-500/20 hover:shadow-xl hover:shadow-teal-500/10 transition-all duration-500 h-full flex flex-col">
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="bg-background/80 backdrop-blur-sm border-teal-500/30 hover:bg-teal-500/20"
                        asChild
                      >
                        <Link href={project.demoLink}>
                          <ExternalLink className="h-4 w-4 mr-2" />
                          Demo
                        </Link>
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="bg-background/80 backdrop-blur-sm border-teal-500/30 hover:bg-teal-500/20"
                        asChild
                      >
                        <Link href={project.repoLink}>
                          <Github className="h-4 w-4 mr-2" />
                          Code
                        </Link>
                      </Button>
                    </div>
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="bg-clip-text text-transparent bg-gradient-to-r from-teal-600 to-cyan-500">
                    {project.title}
                  </CardTitle>
                  <CardDescription className="line-clamp-4">{project.description}</CardDescription>
                </CardHeader>
                <CardContent className="mt-auto">
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="secondary"
                        className="bg-gradient-to-r from-teal-500/20 to-cyan-500/20 text-teal-700 dark:text-teal-300"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <p className="text-muted-foreground mb-4">Want to see more of my work? Check out my GitHub repository.</p>
          <Button
            className="bg-gradient-to-r from-teal-600 to-cyan-500 hover:from-teal-700 hover:to-cyan-600 text-white border-none"
            asChild
          >
            <Link href="https://github.com/CatalinaNchama" target="_blank">
              <Github className="h-4 w-4 mr-2" />
              View More Projects
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
