"use client"

import { useRef, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, Palette, Figma, ImageIcon, Layout, ChevronUp, Folder } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { motion, useInView, AnimatePresence } from "framer-motion"

export default function GraphicDesign() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })
  const [showAllProjects, setShowAllProjects] = useState(false)

  const projects = [
    {
      id: 1,
      title: "MANEN TECH Logo Design",
      description:
        "A minimalist logo design featuring the letter 'M' with elegant floral elements. The design balances simplicity with sophistication, making it versatile for various applications.",
      image: "/images/mt-logo.png",
      tags: ["Logo Design", "Branding", "Identity"],
      tools: ["Figma", "Photoshop"],
    },
    {
      id: 2,
      title: "Business Card Collection",
      description:
        "A series of business card designs showcasing different color schemes and layouts while maintaining a consistent personal brand. Each design features a circular profile photo and essential contact information.",
      image: "/images/business-card-gold.png",
      tags: ["Business Cards", "Personal Branding", "Print Design"],
      tools: ["Canva", "Photoshop"],
    },
    {
      id: 3,
      title: "NANA Coffee Shop Menu",
      description:
        "A visually appealing menu design for a coffee shop that effectively showcases their best-selling products. The design incorporates appetizing imagery and clear pricing to enhance the customer experience.",
      image: "/images/nana-coffee-menu.jpeg",
      tags: ["Menu Design", "Food & Beverage", "Print Design"],
      tools: ["Canva", "Photoshop"],
    },
    {
      id: 4,
      title: "Birthday Card Designs",
      description:
        "Custom birthday card designs in contrasting styles - one with a dark, grunge aesthetic and another with a clean, elegant approach. Both designs demonstrate versatility in creating occasion-specific graphics.",
      image: "/images/birthday-card-dark.png",
      tags: ["Social Media", "Greeting Cards", "Event Design"],
      tools: ["Canva", "Photoshop"],
    },
    {
      id: 5,
      title: "MANENTECH Services Flyer",
      description:
        "A comprehensive service flyer in Spanish showcasing graphic design and corporate identity services. The design uses a vibrant blue background with clear service listings and visual examples of work.",
      image: "/images/manentech-flyer.png",
      tags: ["Flyer Design", "Marketing Materials", "Corporate Identity"],
      tools: ["Figma", "Canva"],
    },
  ]

  // Display only the first two projects initially
  const visibleProjects = showAllProjects ? projects : projects.slice(0, 2)

  return (
    <section id="graphic-design" ref={ref} className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 via-transparent to-teal-500/5 dark:from-cyan-900/10 dark:via-transparent dark:to-teal-900/10"></div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-teal-600 to-cyan-500">
            Graphic Design Projects
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-teal-600 to-cyan-500 mx-auto"></div>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Creative design solutions I've developed for various clients and projects.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {visibleProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
            >
              <Card className="overflow-hidden group bg-gradient-to-br from-teal-500/5 to-cyan-500/5 border-teal-500/20 hover:shadow-xl hover:shadow-teal-500/10 transition-all duration-500 h-full flex flex-col">
                <div className="relative h-64 overflow-hidden bg-black">
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    fill
                    className="object-contain transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <CardHeader>
                  <div className="flex items-center gap-2">
                    {project.id === 1 && <Layout className="h-5 w-5 text-teal-500" />}
                    {project.id === 2 && <Palette className="h-5 w-5 text-teal-500" />}
                    {project.id === 3 && <ImageIcon className="h-5 w-5 text-teal-500" />}
                    {project.id === 4 && <ImageIcon className="h-5 w-5 text-teal-500" />}
                    {project.id === 5 && <Figma className="h-5 w-5 text-teal-500" />}
                    <CardTitle className="bg-clip-text text-transparent bg-gradient-to-r from-teal-600 to-cyan-500">
                      {project.title}
                    </CardTitle>
                  </div>
                  <CardDescription className="line-clamp-3">{project.description}</CardDescription>
                </CardHeader>
                <CardContent className="mt-auto">
                  <div className="flex flex-wrap gap-2 mb-4">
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
                  <div className="flex flex-wrap gap-2">
                    <span className="text-sm text-muted-foreground">Tools:</span>
                    {project.tools.map((tool) => (
                      <Badge key={tool} variant="outline" className="text-xs">
                        {tool}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* View More/Less Button */}
        <motion.div
          className="text-center mt-8"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <Button
            variant="outline"
            onClick={() => setShowAllProjects(!showAllProjects)}
            className="border-teal-500/30 hover:bg-teal-500/10 group"
          >
            {showAllProjects ? (
              <>
                <ChevronUp className="h-4 w-4 mr-2 group-hover:-translate-y-1 transition-transform" />
                View Less
              </>
            ) : (
              <>
                <Folder className="h-4 w-4 mr-2 group-hover:scale-110 transition-transform" />
                View More Designs ({projects.length - 2})
              </>
            )}
          </Button>
        </motion.div>

        {/* Thumbnail Gallery - Only show when all projects are visible */}
        <AnimatePresence>
          {showAllProjects && (
            <motion.div
              className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4"
              initial={{ opacity: 0, y: 30, height: 0 }}
              animate={{ opacity: 1, y: 0, height: "auto" }}
              exit={{ opacity: 0, y: 30, height: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="relative h-32 rounded-lg overflow-hidden">
                <Image
                  src="/images/business-card-green.png"
                  alt="Business Card Green"
                  fill
                  className="object-cover hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="relative h-32 rounded-lg overflow-hidden">
                <Image
                  src="/images/business-card-teal.png"
                  alt="Business Card Teal"
                  fill
                  className="object-cover hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="relative h-32 rounded-lg overflow-hidden">
                <Image
                  src="/images/business-card-blue.png"
                  alt="Business Card Blue"
                  fill
                  className="object-cover hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="relative h-32 rounded-lg overflow-hidden">
                <Image
                  src="/images/birthday-card-light.png"
                  alt="Birthday Card Light"
                  fill
                  className="object-cover hover:scale-110 transition-transform duration-300"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: 0.8 }}
        >
          <Button
            className="bg-gradient-to-r from-teal-600 to-cyan-500 hover:from-teal-700 hover:to-cyan-600 text-white border-none"
            asChild
          >
            <Link href="https://www.linkedin.com/feed/?trk=404_page" target="_blank">
              <ExternalLink className="h-4 w-4 mr-2" />
              See More Projects on LinkedIn
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
