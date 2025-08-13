"use client"

import { useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import {
  Monitor,
  FileText,
  Brain,
  MessageSquare,
  Users,
  Presentation,
  HelpCircle,
  Wrench,
  Palette,
  Figma,
  ImageIcon,
  ImagePlus,
  Frame,
  Code,
  Smartphone,
  BarChart,
  Terminal,
  Search,
  Mail,
  Calendar,
  Cloud,
  Database,
} from "lucide-react"
import { motion, useInView } from "framer-motion"

export default function Skills() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  const technicalSkills = [
    { name: "MS Office", icon: <FileText className="h-6 w-6" />, proficiency: 90 },
    { name: "Microsoft Word", icon: <FileText className="h-6 w-6" />, proficiency: 95 },
    { name: "PowerPoint", icon: <Presentation className="h-6 w-6" />, proficiency: 88 },
    { name: "Access", icon: <Database className="h-6 w-6" />, proficiency: 82 },
    { name: "Google Drive", icon: <Cloud className="h-6 w-6" />, proficiency: 92 },
    { name: "IT Troubleshooting", icon: <Wrench className="h-6 w-6" />, proficiency: 85 },
    { name: "Technical Support", icon: <HelpCircle className="h-6 w-6" />, proficiency: 80 },
    { name: "UI/UX Design", icon: <Palette className="h-6 w-6" />, proficiency: 75 },
    { name: "Figma", icon: <Figma className="h-6 w-6" />, proficiency: 85 },
    { name: "Canva", icon: <ImageIcon className="h-6 w-6" />, proficiency: 90 },
    { name: "Photoshop", icon: <ImagePlus className="h-6 w-6" />, proficiency: 78 },
    { name: "Framer", icon: <Frame className="h-6 w-6" />, proficiency: 75 },
    { name: "Python", icon: <Code className="h-6 w-6" />, proficiency: 70 },
    { name: "React Native", icon: <Smartphone className="h-6 w-6" />, proficiency: 65 },
    { name: "NumPy", icon: <BarChart className="h-6 w-6" />, proficiency: 68 },
  ]

  const softSkills = [
    { name: "Project Planning", icon: <Brain className="h-6 w-6" />, proficiency: 85 },
    { name: "Communication", icon: <MessageSquare className="h-6 w-6" />, proficiency: 90 },
    { name: "Team Management", icon: <Users className="h-6 w-6" />, proficiency: 80 },
    { name: "Public Speaking", icon: <Presentation className="h-6 w-6" />, proficiency: 75 },
    { name: "Customer Relations", icon: <Users className="h-6 w-6" />, proficiency: 85 },
  ]

  const aiAndProductivityTools = [
    { name: "ChatGPT", icon: <MessageSquare className="h-6 w-6" />, proficiency: 88 },
    { name: "V0 by Vercel", icon: <Terminal className="h-6 w-6" />, proficiency: 82 },
    { name: "Deepseek", icon: <Search className="h-6 w-6" />, proficiency: 75 },
    { name: "Email Management", icon: <Mail className="h-6 w-6" />, proficiency: 95 },
    { name: "Calendar", icon: <Calendar className="h-6 w-6" />, proficiency: 90 },
  ]

  return (
    <section id="skills" ref={ref} className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 via-transparent to-teal-500/5 dark:from-cyan-900/10 dark:via-transparent dark:to-teal-900/10"></div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-teal-600 to-cyan-500">
            My Skills
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-teal-600 to-cyan-500 mx-auto"></div>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            A showcase of my technical abilities and soft skills that I've developed throughout my career.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="text-xl font-semibold mb-6 flex items-center bg-clip-text text-transparent bg-gradient-to-r from-teal-600 to-cyan-500">
              <Monitor className="mr-2 h-5 w-5 text-teal-500" />
              Technical Skills
            </h3>
            <div className="space-y-6">
              {technicalSkills.slice(0, 8).map((skill, index) => (
                <motion.div
                  key={skill.name}
                  className="space-y-2"
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                  transition={{ duration: 0.3, delay: 0.3 + index * 0.1 }}
                >
                  <div className="flex justify-between items-center">
                    <div className="flex items-center">
                      <div className="mr-3 text-teal-500">{skill.icon}</div>
                      <span className="font-medium">{skill.name}</span>
                    </div>
                    <span className="text-sm text-muted-foreground">{skill.proficiency}%</span>
                  </div>
                  <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-teal-600 to-cyan-500 rounded-full"
                      initial={{ width: 0 }}
                      animate={isInView ? { width: `${skill.proficiency}%` } : { width: 0 }}
                      transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                    ></motion.div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="text-xl font-semibold mb-6 flex items-center bg-clip-text text-transparent bg-gradient-to-r from-teal-600 to-cyan-500">
              <Brain className="mr-2 h-5 w-5 text-teal-500" />
              Soft Skills
            </h3>
            <div className="space-y-6">
              {softSkills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  className="space-y-2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
                  transition={{ duration: 0.3, delay: 0.3 + index * 0.1 }}
                >
                  <div className="flex justify-between items-center">
                    <div className="flex items-center">
                      <div className="mr-3 text-teal-500">{skill.icon}</div>
                      <span className="font-medium">{skill.name}</span>
                    </div>
                    <span className="text-sm text-muted-foreground">{skill.proficiency}%</span>
                  </div>
                  <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-cyan-500 to-teal-600 rounded-full"
                      initial={{ width: 0 }}
                      animate={isInView ? { width: `${skill.proficiency}%` } : { width: 0 }}
                      transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                    ></motion.div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Design & Development Tools Section */}
        <motion.div
          className="mt-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <h3 className="text-xl font-semibold mb-6 flex items-center bg-clip-text text-transparent bg-gradient-to-r from-teal-600 to-cyan-500 text-center md:text-left">
            <Palette className="mr-2 h-5 w-5 text-teal-500" />
            Design & Development Tools
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {technicalSkills.slice(8).map((skill, index) => (
              <motion.div
                key={skill.name}
                className="space-y-2"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
              >
                <div className="flex justify-between items-center">
                  <div className="flex items-center">
                    <div className="mr-3 text-teal-500">{skill.icon}</div>
                    <span className="font-medium">{skill.name}</span>
                  </div>
                  <span className="text-sm text-muted-foreground">{skill.proficiency}%</span>
                </div>
                <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-teal-600 to-cyan-500 rounded-full"
                    initial={{ width: 0 }}
                    animate={isInView ? { width: `${skill.proficiency}%` } : { width: 0 }}
                    transition={{ duration: 1, delay: 0.7 + index * 0.1 }}
                  ></motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* AI & Productivity Tools Section */}
        <motion.div
          className="mt-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <h3 className="text-xl font-semibold mb-6 flex items-center bg-clip-text text-transparent bg-gradient-to-r from-teal-600 to-cyan-500 text-center md:text-left">
            <Terminal className="mr-2 h-5 w-5 text-teal-500" />
            AI & Productivity Tools
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {aiAndProductivityTools.map((skill, index) => (
              <motion.div
                key={skill.name}
                className="space-y-2"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.3, delay: 0.7 + index * 0.1 }}
              >
                <div className="flex justify-between items-center">
                  <div className="flex items-center">
                    <div className="mr-3 text-teal-500">{skill.icon}</div>
                    <span className="font-medium">{skill.name}</span>
                  </div>
                  <span className="text-sm text-muted-foreground">{skill.proficiency}%</span>
                </div>
                <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-cyan-500 to-teal-600 rounded-full"
                    initial={{ width: 0 }}
                    animate={isInView ? { width: `${skill.proficiency}%` } : { width: 0 }}
                    transition={{ duration: 1, delay: 0.9 + index * 0.1 }}
                  ></motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <div className="mt-16 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {[
            "Calm under pressure",
            "Decision-making",
            "Research",
            "Analytical thinking",
            "Friendly attitude",
            "Self-Directed",
            "Adaptability",
            "Problem-solving",
          ].map((skill, index) => (
            <motion.div
              key={skill}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.3, delay: 0.7 + index * 0.1 }}
            >
              <Card className="bg-gradient-to-r from-teal-500/10 to-cyan-500/10 border-teal-500/20 hover:shadow-md hover:shadow-teal-500/10 transition-all duration-300 transform hover:-translate-y-1">
                <CardContent className="p-4 text-center">
                  <span className="text-sm font-medium">{skill}</span>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
