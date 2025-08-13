"use client"

import { useRef } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { GraduationCap, Award } from "lucide-react"
import { motion, useInView } from "framer-motion"
import Image from "next/image"

export default function Education() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  const certifications = [
    "Information Technology Infrastructure Library (ITIL)",
    "Responsive Web Design",
    "Data Science and Analytics",
    "Project Writing Seminar",
    "Introduction to Packet Tracer",
    "Effective Leadership",
    "Skincare Formulation and Mastery",
    "Introduction to Cybersecurity Awareness",
    "Hands-on Experience with IT Infrastructure",
    "Virtual Assistant",
    "Financial Analysis and Reporting",
  ]

  return (
    <section id="education" ref={ref} className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 via-transparent to-teal-500/5 dark:from-cyan-900/10 dark:via-transparent dark:to-teal-900/10"></div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-teal-600 to-cyan-500">
            Education
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-teal-600 to-cyan-500 mx-auto"></div>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            My academic background and educational qualifications.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-5 gap-8 items-center">
            <motion.div
              className="md:col-span-3"
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Card className="mb-8 border-l-4 border-l-gradient-to-r border-l-from-teal-600 border-l-to-cyan-500 bg-gradient-to-br from-teal-500/5 to-cyan-500/5 shadow-lg shadow-teal-500/5">
                <CardHeader className="flex flex-row items-start gap-4">
                  <div className="bg-gradient-to-r from-teal-500/20 to-cyan-500/20 p-2 rounded-full">
                    <GraduationCap className="h-6 w-6 text-teal-600 dark:text-teal-400" />
                  </div>
                  <div>
                    <CardTitle className="bg-clip-text text-transparent bg-gradient-to-r from-teal-600 to-cyan-500">
                      Bachelor of Science in Computer Science
                    </CardTitle>
                    <CardDescription>Valley View University, Accra, Ghana</CardDescription>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-2">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Expected Graduation</span>
                      <span className="font-medium">August 2025</span>
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                      <Award className="h-5 w-5 text-teal-500" />
                      <span className="font-medium">Academic Achievement: Best International Student of the Year</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="mb-8 border-l-4 border-l-gradient-to-r border-l-from-teal-600 border-l-to-cyan-500 bg-gradient-to-br from-teal-500/5 to-cyan-500/5 shadow-lg shadow-teal-500/5">
                <CardHeader className="flex flex-row items-start gap-4">
                  <div className="bg-gradient-to-r from-teal-500/20 to-cyan-500/20 p-2 rounded-full">
                    <Award className="h-6 w-6 text-teal-600 dark:text-teal-400" />
                  </div>
                  <div>
                    <CardTitle className="bg-clip-text text-transparent bg-gradient-to-r from-teal-600 to-cyan-500">
                      Financial Analysis and Reporting
                    </CardTitle>
                    <CardDescription>London School of Business Administration</CardDescription>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-2">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Completion Date</span>
                      <span className="font-medium">July 2025</span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-2">
                      Advanced certification in financial analysis, reporting methodologies, and strategic financial
                      planning. Focused on data-driven decision making and modern financial technologies.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              className="md:col-span-2 grid gap-4"
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <div className="relative h-60 md:h-80 rounded-lg overflow-hidden shadow-xl shadow-teal-500/10">
                <Image
                  src="/images/award1.jpeg"
                  alt="Graduation ceremony"
                  fill
                  className="object-cover object-center"
                />
              </div>
              <div className="relative h-40 md:h-60 rounded-lg overflow-hidden shadow-xl shadow-teal-500/10">
                <Image
                  src="/images/award2.jpeg"
                  alt="Graduation ceremony"
                  fill
                  className="object-cover object-center"
                />
              </div>
            </motion.div>
          </div>

          <div className="mt-12">
            <motion.h3
              className="text-xl font-semibold mb-6 flex items-center bg-clip-text text-transparent bg-gradient-to-r from-teal-600 to-cyan-500"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <Award className="mr-2 h-5 w-5 text-teal-500" />
              Certifications
            </motion.h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {certifications.map((cert, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.3, delay: 0.7 + index * 0.05 }}
                >
                  <Card className="border-l-2 border-l-gradient-to-r border-l-from-teal-600 border-l-to-cyan-500 bg-gradient-to-br from-teal-500/5 to-cyan-500/5 hover:shadow-md hover:shadow-teal-500/10 transition-all duration-300 transform hover:-translate-y-1">
                    <CardContent className="p-4">
                      <div className="flex items-start gap-2">
                        <div className="h-5 w-5 rounded-full bg-gradient-to-r from-teal-500/20 to-cyan-500/20 flex items-center justify-center mt-0.5">
                          <div className="h-2 w-2 rounded-full bg-gradient-to-r from-teal-600 to-cyan-500"></div>
                        </div>
                        <span>{cert}</span>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
