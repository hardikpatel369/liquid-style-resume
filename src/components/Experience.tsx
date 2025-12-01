"use client"
import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import { RESUME_DATA } from "@/lib/data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Briefcase, Calendar } from "lucide-react"

export function Experience() {
    const containerRef = useRef<HTMLDivElement>(null)
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    })

    const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"])

    return (
        <section ref={containerRef} className="py-32 px-6 max-w-5xl mx-auto relative z-10">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-20"
            >
                <h2 className="text-5xl md:text-6xl font-bold text-white mb-6 font-playfair drop-shadow-lg">Work Experience</h2>
                <p className="text-gray-400 max-w-2xl mx-auto text-lg">My professional journey and career milestones.</p>
            </motion.div>

            <div className="space-y-16 relative">
                {/* Animated Line - Rule 2: Curated Colors */}
                <div className="absolute left-5 md:left-1/2 top-0 bottom-0 w-0.5 bg-white/10 -translate-x-1/2 h-full">
                    <motion.div
                        style={{ height: lineHeight }}
                        className="w-full bg-gradient-to-b from-[hsl(var(--emerald-rich))] via-[hsl(var(--cyan-rich))] to-[hsl(var(--teal-accent))] origin-top"
                    />
                </div>

                {RESUME_DATA.experience.map((job, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.5, delay: index * 0.2 }}
                        className="relative flex items-start justify-between md:justify-normal md:odd:flex-row-reverse group"
                    >
                        <div className="flex items-center justify-center w-12 h-12 rounded-full border-2 border-[hsl(var(--emerald-rich))]/50 bg-black/20 backdrop-blur-md shadow-[0_0_20px_rgba(16,185,129,0.3)] shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 mt-1 group-hover:scale-110 transition-transform duration-300">
                            <Briefcase className="w-5 h-5 text-[hsl(var(--emerald-glow))]" />
                        </div>

                        <Card className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] bg-white/5 border-white/10 backdrop-blur-xl text-white hover:bg-white/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-[hsl(var(--emerald-rich))]/10 relative overflow-hidden">
                            <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-[hsl(var(--emerald-rich))] to-[hsl(var(--cyan-rich))] opacity-0 group-hover:opacity-100 transition-opacity" />
                            <CardHeader className="pb-2">
                                <div className="flex justify-between items-start flex-wrap gap-2">
                                    <div>
                                        {/* Rule 1: Typography */}
                                        <CardTitle className="text-2xl font-bold text-white font-playfair tracking-wide">{job.role}</CardTitle>
                                        <p className="text-lg text-[hsl(var(--emerald-glow))] font-medium">{job.company}</p>
                                    </div>
                                    <div className="flex items-center text-xs text-gray-300 bg-white/10 px-3 py-1 rounded-full border border-white/5">
                                        <Calendar className="mr-1.5 h-3 w-3" />
                                        {job.period}
                                    </div>
                                </div>
                                <p className="text-sm text-gray-500 italic">{job.location}</p>
                            </CardHeader>
                            <CardContent>
                                <p className="text-gray-300 text-base leading-relaxed">{job.description}</p>
                            </CardContent>
                        </Card>
                    </motion.div>
                ))}
            </div>
        </section>
    )
}
