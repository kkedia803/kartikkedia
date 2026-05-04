"use client";

import Section, { fadeInUp } from "./Section";
import { Plane, TentTree, Code } from "lucide-react";
import { motion } from "framer-motion";

export default function About() {
    return (
        <Section id="about" className="bg-white">
            <div className="container mx-auto px-6 md:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    {/* Text Content */}
                    <motion.div variants={fadeInUp} className="order-1 lg:order-1">
                        <h2 className="text-5xl md:text-7xl font-bold mb-10 tracking-tighter text-foreground">
                            About <br /><span className="text-muted-foreground font-serif italic font-light">Myself.</span>
                        </h2>
                        <div className="space-y-6 text-xl text-muted-foreground leading-relaxed font-light">
                            <p>
                                I'm a <strong className="text-foreground font-medium">full-stack developer</strong> with expertise in frontend and backend building scalable applications across multiple domains.
                            </p>
                            <p>
                                I craft digital solutions that are simple, scalable, and human-centered, turning ideas into meaningful web experiences.
                            </p>
                            <p>
                                I build unconventional projects driven by out-of-the-box ideas, using AI to turn concepts into reality faster and smarter.  
                            </p>
                            <p>
                                To unhinge myself, I pack my essentials, and go on trekking trips to uneplored locations.  
                            </p>
                        </div>
                    </motion.div>

                    {/* Cards / Visuals */}
                    <div className="order-2 lg:order-2 grid grid-cols-1 gap-6">
                        <motion.div variants={fadeInUp} className="p-8 rounded-[2rem] border border-black/5 hover:border-black/50 transition-all bg-neutral-50 hover:bg-white hover:shadow-xl group">
                            <div className="flex items-center gap-6 mb-4">
                                <div className="p-4 rounded-2xl bg-white border border-black/5 shadow-sm group-hover:scale-110 transition-transform">
                                    <Plane className="w-6 h-6 text-foreground" />
                                </div>
                                <h4 className="font-bold text-2xl tracking-tight">Travelling</h4>
                            </div>
                            <p className="text-muted-foreground font-light text-lg">Exploring new cultures and places fuels my creativity.</p>
                        </motion.div>

                        <motion.div variants={fadeInUp} className="p-8 rounded-[2rem] border border-black/5 hover:border-black/50 transition-all bg-neutral-50 hover:bg-white hover:shadow-xl group">
                            <div className="flex items-center gap-6 mb-4">
                                <div className="p-4 rounded-2xl bg-white border border-black/5 shadow-sm group-hover:scale-110 transition-transform">
                                    <TentTree className="w-6 h-6 text-foreground" />
                                </div>
                                <h4 className="font-bold text-2xl tracking-tight">Trekking & Hiking</h4>
                            </div>
                            <p className="text-muted-foreground font-light text-lg">Trekking to unexplored raw places and camping allows you to connect with nature.</p>
                        </motion.div>

                        <motion.div variants={fadeInUp} className="p-8 rounded-[2rem] border border-black/5 hover:border-black/50 transition-all bg-neutral-50 hover:bg-white hover:shadow-xl group">
                            <div className="flex items-center gap-6 mb-4">
                                <div className="p-4 rounded-2xl bg-white border border-black/5 shadow-sm group-hover:scale-110 transition-transform">
                                    <Code className="w-6 h-6 text-foreground" />
                                </div>
                                <h4 className="font-bold text-2xl tracking-tight">Thinking & Building</h4>
                            </div>
                            <p className="text-muted-foreground font-light text-lg">I like to materialize cool & different ideas using code.</p>
                        </motion.div>
                    </div>

                </div>
            </div>
        </Section>
    );
}
