"use client"
import { motion } from "framer-motion"
import { RESUME_DATA } from "@/lib/data"
import { Badge } from "@/components/ui/badge"

export function About() {
    return (
        <section className="py-24 px-6 max-w-6xl mx-auto relative z-10">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="flex flex-col gap-16"
            >
                <div className="space-y-8 text-center max-w-4xl mx-auto">
                    <h2 className="text-5xl font-bold text-white drop-shadow-lg font-playfair">About Me</h2>
                    <div className="space-y-6 text-gray-200 text-lg leading-relaxed font-light">
                        <p>
                            I am a motivated <strong>Software Developer</strong> and <strong>Manager</strong> with a unique blend of technical expertise and leadership experience. My journey spans from developing robust Android applications to managing complex operations at Sainsbury's.
                        </p>
                        <p>
                            With a <strong>Master of Business Administration (MBA)</strong> and a background in Information Technology, I bridge the gap between technical implementation and business strategy. I specialize in <strong>Java, Python, and Cloud Technologies</strong>, and I am deeply passionate about leveraging modern AI trends to solve real-world problems.
                        </p>
                        <p>
                            Whether it's building full-stack web platforms, optimizing mobile apps, or leading cross-functional teams, I bring a problem-solving mindset and a commitment to excellence in every project I undertake.
                        </p>
                    </div>
                </div>

                <div className="bg-white/5 backdrop-blur-xl p-10 rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden group max-w-4xl mx-auto w-full text-center">
                    {/* Rule 2: Curated Colors */}
                    <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-[hsl(var(--emerald-deep))]/30 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 group-hover:bg-[hsl(var(--emerald-rich))]/20 transition-colors duration-500" />

                    {/* Rule 1: Typography */}
                    <h3 className="text-3xl font-semibold text-white mb-8 relative z-10 font-playfair tracking-wide">Technical Assets</h3>
                    <div className="flex flex-wrap justify-center gap-3 relative z-10">
                        {RESUME_DATA.skills.map((skill, index) => (
                            <Badge
                                key={index}
                                variant="secondary"
                                className="bg-white/10 text-white hover:bg-white/20 border border-white/5 px-4 py-2 text-sm transition-all hover:scale-105 cursor-default"
                            >
                                {skill}
                            </Badge>
                        ))}
                    </div>
                </div>
            </motion.div>
        </section>
    )
}
