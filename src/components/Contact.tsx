"use client"
import { motion } from "framer-motion"
import { RESUME_DATA } from "@/lib/data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Mail, Phone, MapPin } from "lucide-react"

export function Contact() {
    return (
        <section className="py-20 px-6 max-w-4xl mx-auto relative z-10 mb-20">
            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-4xl font-bold text-white mb-12 text-center drop-shadow-md"
            >
                Get In Touch
            </motion.h2>
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="grid gap-8"
            >
                <Card className="bg-black/40 border-white/10 backdrop-blur-md text-white overflow-hidden">
                    <CardHeader className="text-center pb-2">
                        <CardTitle className="text-2xl">Contact Information</CardTitle>
                        <p className="text-gray-400">Feel free to reach out for collaborations or opportunities.</p>
                    </CardHeader>
                    <CardContent className="grid md:grid-cols-3 gap-6 p-8">
                        <div className="flex flex-col items-center gap-3 text-center group">
                            <div className="p-4 bg-blue-500/20 rounded-full text-blue-400 group-hover:bg-blue-500/30 transition-colors">
                                <Mail className="h-6 w-6" />
                            </div>
                            <div>
                                <p className="text-sm text-gray-400 mb-1">Email</p>
                                <a href={`mailto:${RESUME_DATA.contact.email}`} className="text-white hover:text-blue-400 transition-colors font-medium">
                                    {RESUME_DATA.contact.email}
                                </a>
                            </div>
                        </div>

                        <div className="flex flex-col items-center gap-3 text-center group">
                            <div className="p-4 bg-purple-500/20 rounded-full text-purple-400 group-hover:bg-purple-500/30 transition-colors">
                                <Phone className="h-6 w-6" />
                            </div>
                            <div>
                                <p className="text-sm text-gray-400 mb-1">Phone</p>
                                <a href={`tel:${RESUME_DATA.contact.phone}`} className="text-white hover:text-purple-400 transition-colors font-medium">
                                    {RESUME_DATA.contact.phone}
                                </a>
                            </div>
                        </div>

                        <div className="flex flex-col items-center gap-3 text-center group">
                            <div className="p-4 bg-green-500/20 rounded-full text-green-400 group-hover:bg-green-500/30 transition-colors">
                                <MapPin className="h-6 w-6" />
                            </div>
                            <div>
                                <p className="text-sm text-gray-400 mb-1">Location</p>
                                <p className="text-white font-medium">Surat, Gujarat</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </motion.div>
        </section>
    )
}
