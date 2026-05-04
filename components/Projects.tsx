"use client";

import Section, { fadeInUp } from "./Section";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const projects = [
    {
        title: "WhatsApp Cloud",
        description: "A real-time WhatsApp integration platform that enables sending and receiving messages, media, and status updates. Built with Node.js, MongoDB, and Cloudinary for scalable data and media handling.",
        tags: ["Node.js", "MongoDB", "Cloudinary", "WPPConnect"],
        gradient: "from-green-600/10 to-emerald-500/10",
        // link: "https://github.com/kkedia803/WhatsappCloud",
        github: "https://github.com/kkedia803/WhatsappCloud",
    },
    {
        title: "Tracoit",
        description: "A full-stack travel marketplace connecting users with travel agencies. Features role-based dashboards, booking system, and payment integration using Next.js and Supabase.",
        tags: ["Next.js", "Supabase", "Cloudinary", "Razorpay"],
        gradient: "from-blue-600/10 to-cyan-500/10",
        link: "https://tracoit.com",
        github: "https://github.com/kkedia803/Travel-MarketPlace",
    },
    {
        title: "PinPoint",
        description: "A MERN-based interactive map platform where users can explore, review, and rate locations globally using Mapbox integration.",
        tags: ["React", "Node.js", "MongoDB", "Mapbox"],
        gradient: "from-purple-600/10 to-indigo-500/10",
        link: "https://pin-point.vercel.app/",
        github: "https://github.com/kkedia803/PinPoint",
    },
    {
        title: "DocuGen",
        description: "An AI-powered documentation generator that connects with GitHub repositories to create README files and API docs using Gemini.",
        tags: ["Next.js", "Prisma", "Gemini", "GitHub API"],
        gradient: "from-yellow-600/10 to-orange-500/10",
        link: "https://docu-gen-ten.vercel.app/",
        github: "https://github.com/kkedia803/DocuGen",
    },
    {
        title: "Blogic",
        description: "A full-stack blogging platform where users can create, edit, and publish blogs with secure authentication and CRUD functionality.",
        tags: ["React", "Node.js", "MongoDB"],
        gradient: "from-pink-600/10 to-rose-500/10",
        // link: "https://github.com/kkedia803/Blogic",
        github: "https://github.com/kkedia803/Blogic",
    },
    {
        title: "TicTac Arena",
        description: "A real-time multiplayer Tic Tac Toe game with live gameplay using Socket.io and unique room-based sharing.",
        tags: ["React", "Node.js", "MongoDB", "Socket.io"],
        gradient: "from-red-600/10 to-orange-500/10",
        // link: "https://github.com/kkedia803/Tic-Tac-Arena",
        github: "https://github.com/kkedia803/Tic-Tac-Arena",
    },
    {
        title: "InternHub",
        description: "An internship management system with role-based dashboards for interns, mentors, and HR to manage tasks, submissions, and evaluations.",
        tags: ["Next.js", "Prisma"],
        gradient: "from-indigo-600/10 to-blue-500/10",
        link: "https://intern-management-system.vercel.app/",
        github: "https://github.com/kkedia803/InternHub",
    },
    {
        title: "StockOps",
        description: "A POS and inventory management system with barcode support, real-time stock tracking, and sales processing.",
        tags: ["React", "Node.js", "MongoDB"],
        gradient: "from-teal-600/10 to-green-500/10",
        // link: "https://github.com/kkedia803/StockOps",
        github: "https://github.com/kkedia803/StockOps",
    }
];

export default function Projects() {
    return (
        <Section id="projects" className="bg-white">
            <div className="container mx-auto px-6 md:px-12">
                <motion.h2 variants={fadeInUp} className="text-5xl md:text-7xl font-bold mb-20 text-foreground tracking-tighter">
                    My <span className="text-muted-foreground font-serif italic font-light">Projects</span>
                </motion.h2>

                <div className="grid grid-cols-2 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            variants={fadeInUp}
                            key={index}
                            className="group relative rounded-[2.5rem] bg-neutral-50 border border-black/5 p-8 md:p-12 hover:border-black/20 hover:shadow-2xl transition-all duration-500 overflow-hidden"
                        >
                            <div className="flex flex-col md:flex-row md:items-start justify-between gap-8 mb-8 relative z-10">
                                <div>
                                    <h3 className="text-3xl md:text-5xl font-bold mb-6 group-hover:translate-x-2 transition-transform duration-500">{project.title}</h3>
                                    <div className="flex flex-wrap gap-3">
                                        {project.tags.map(tag => (
                                            <span key={tag} className="px-3 py-1 bg-white rounded-full text-xs font-semibold tracking-wide border border-black/5 uppercase text-muted-foreground">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                {project.link && <Link href={project.link} target="_blank" className="flex items-center gap-2 px-6 py-3 bg-white rounded-full border border-black/10 font-bold hover:bg-black hover:text-white transition-all shadow-sm">
                                    Live <ArrowUpRight className="w-4 h-4" />
                                </Link>}
                                <Link href={project.github} target="_blank" className="flex items-center gap-2 px-6 py-3 bg-white rounded-full border border-black/10 font-bold transition-all shadow-sm">
                                    <Image src='/github.svg' alt="github" width={25} height={25}/>
                                </Link>
                            </div>

                            <div className="md:w-3/4 relative z-10">
                                <p className="text-xl md:text-2xl text-muted-foreground font-light leading-relaxed group-hover:text-foreground transition-colors duration-500">
                                    {project.description}
                                </p>
                            </div>

                            {/* Radiant Glow on Hover */}
                            <div className={`absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl ${project.gradient} opacity-0 group-hover:opacity-100 blur-[100px] transition-opacity duration-700 pointer-events-none rounded-full translate-x-1/2 -translate-y-1/2`} />
                        </motion.div>
                    ))}
                </div>
            </div>
        </Section>
    );
}
