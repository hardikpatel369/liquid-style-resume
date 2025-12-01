"use client"
import { useRef } from "react"
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion"
import { RESUME_DATA } from "@/lib/data"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, Folder } from "lucide-react"

function ProjectCard({ project, index }: { project: any, index: number }) {
    const ref = useRef<HTMLDivElement>(null)

    const x = useMotionValue(0)
    const y = useMotionValue(0)

    const mouseXSpring = useSpring(x)
    const mouseYSpring = useSpring(y)

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["17.5deg", "-17.5deg"])
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-17.5deg", "17.5deg"])

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!ref.current) return

        const rect = ref.current.getBoundingClientRect()

        const width = rect.width
        const height = rect.height

        const mouseX = e.clientX - rect.left
        const mouseY = e.clientY - rect.top

        const xPct = mouseX / width - 0.5
        const yPct = mouseY / height - 0.5

        x.set(xPct)
        y.set(yPct)
    }

    const handleMouseLeave = () => {
        x.set(0)
        y.set(0)
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            style={{
                perspective: 1000,
            }}
        >
            <motion.div
                ref={ref}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                style={{
                    rotateX,
                    rotateY,
                    transformStyle: "preserve-3d",
                }}
                // Rule 4: Depth & Rule 2: Curated Colors
                className="relative h-full w-full rounded-xl bg-white/5 border border-white/10 backdrop-blur-xl p-8 shadow-xl transition-all duration-200 hover:shadow-2xl hover:shadow-[hsl(var(--emerald-rich))]/20 group"
            >
                <div style={{ transform: "translateZ(75px)" }} className="absolute inset-4 rounded-xl bg-black/20 blur-xl -z-10" />

                <div style={{ transform: "translateZ(50px)" }} className="flex justify-between items-start mb-6">
                    <div className="p-3 bg-[hsl(var(--emerald-deep))]/50 rounded-xl text-[hsl(var(--emerald-glow))] group-hover:text-white transition-colors shadow-lg shadow-[hsl(var(--emerald-rich))]/10">
                        <Folder className="h-8 w-8" />
                    </div>
                    <Badge variant="outline" className="text-xs text-gray-300 border-gray-600 bg-black/40 backdrop-blur-sm px-3 py-1">{project.year}</Badge>
                </div>

                {/* Rule 1: Typography */}
                <h3 style={{ transform: "translateZ(50px)" }} className="text-2xl font-bold text-white mb-2 group-hover:text-[hsl(var(--emerald-glow))] transition-colors font-playfair tracking-wide">{project.title}</h3>
                <p style={{ transform: "translateZ(40px)" }} className="text-sm text-[hsl(var(--cyan-glow))] mb-4 font-medium tracking-wide uppercase">{project.tech}</p>

                <p style={{ transform: "translateZ(30px)" }} className="text-gray-300 text-sm leading-relaxed mb-6">
                    {project.description}
                </p>

                <div style={{ transform: "translateZ(40px)" }}>
                    {project.link !== "#" ? (
                        <Button variant="outline" size="sm" className="w-full border-white/20 text-white hover:bg-white hover:text-black transition-all group/btn" asChild>
                            <a href={project.link} target="_blank" rel="noopener noreferrer">
                                View Project <ExternalLink className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                            </a>
                        </Button>
                    ) : (
                        <Button variant="ghost" size="sm" className="w-full text-gray-500 cursor-not-allowed hover:bg-transparent hover:text-gray-500 border border-white/5">
                            Internal Project
                        </Button>
                    )}
                </div>
            </motion.div>
        </motion.div>
    )
}

export function Projects() {
    return (
        <section className="py-32 px-6 max-w-7xl mx-auto relative z-10">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-20"
            >
                <h2 className="text-5xl md:text-6xl font-bold text-white mb-6 font-playfair drop-shadow-lg">Featured Projects</h2>
                <p className="text-gray-400 max-w-2xl mx-auto text-lg">A selection of my recent work, featuring full-stack applications and mobile solutions.</p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
                {RESUME_DATA.projects.map((project, index) => (
                    <ProjectCard key={index} project={project} index={index} />
                ))}
            </div>
        </section>
    )
}
