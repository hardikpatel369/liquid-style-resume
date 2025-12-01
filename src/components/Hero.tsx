"use client"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRight, Download } from "lucide-react"
import { RESUME_DATA } from "@/lib/data"
import { GooeyText } from "@/components/ui/gooey-text-morphing"

export function Hero() {
    return (
        <section className="min-h-screen flex flex-col justify-center items-center text-center px-6 relative overflow-hidden">
            {/* Spotlight Effect - Rule 2 & 4 */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-[#02754b]/30 rounded-[100%] blur-[100px] -z-10 animate-pulse" />

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="space-y-8 max-w-4xl relative z-10"
            >
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                >
                    {/* Typography Rule 1: Expressive Hierarchy */}
                    <h2 className="text-[#a4cd01] font-medium tracking-[0.2em] uppercase text-sm mb-3">{RESUME_DATA.name}</h2>
                    <p className="text-gray-400 text-sm tracking-widest uppercase mb-6">Software Developer & Manager</p>
                    <h1 className="text-6xl md:text-8xl font-bold text-white font-playfair leading-[1.1] tracking-tight">
                        Building <div className="inline-flex h-[1.1em] w-[300px] md:w-[400px] relative align-bottom justify-center ml-3">
                            <GooeyText
                                texts={["Digital", "Creative", "Modern"]}
                                colors={["#a4cd01", "#e0d205", "#02754b"]}
                                morphTime={1}
                                cooldownTime={0.25}
                                className="font-bold w-full h-full"
                                textClassName="text-6xl md:text-8xl font-playfair font-bold leading-[1.1] tracking-tight drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]"
                            />
                        </div> <br />
                        Experiences
                    </h1>
                </motion.div>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4, duration: 0.8 }}
                    className="text-xl text-gray-300 max-w-2xl mx-auto font-light leading-relaxed"
                >
                    I craft high-performance applications and lead teams to deliver exceptional results.
                    Bridging the gap between technical complexity and business value.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 0.8 }}
                    className="flex flex-col sm:flex-row gap-4 justify-center items-center"
                >
                    <Button size="lg" className="rounded-full px-8 py-6 text-lg bg-white text-black hover:bg-gray-200 transition-all hover:scale-105 group" asChild>
                        <a href="#projects">
                            View Work <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                        </a>
                    </Button>
                    <Button variant="outline" size="lg" className="rounded-full px-8 py-6 text-lg border-white/20 text-white hover:bg-white/10 hover:text-white transition-all hover:scale-105" asChild>
                        <a href="https://hardik-patel.vercel.app" target="_blank" rel="noopener noreferrer">
                            Download Resume <Download className="ml-2 h-5 w-5" />
                        </a>
                    </Button>
                </motion.div>
            </motion.div>
        </section>
    )
}
