"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download, Github, Linkedin, Twitter } from "lucide-react";
import Image from "next/image";

interface HeroProps {
    profile: any;
}

export default function Hero({ profile }: HeroProps) {
    const { name, title, bio, profileImage, cvFile, socials } = profile;

    return (
        <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-background">
            {/* Background Decorative Elements */}
            <div className="absolute top-1/4 -left-20 w-80 h-80 bg-primary/10 rounded-full blur-3xl opacity-50 dark:opacity-20" />
            <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-accent/10 rounded-full blur-3xl opacity-50 dark:opacity-20" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        <motion.span
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.2 }}
                            className="px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-semibold mb-6 inline-block"
                        >
                            Available for new opportunities
                        </motion.span>

                        <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6">
                            <span className="text-gradient">{name || "Your Name"}</span>
                        </h1>
                        <h2 className="text-2xl md:text-3xl font-bold text-foreground/90 mb-6">
                            {title || "Full Stack Developer"}
                        </h2>
                        <p className="text-lg text-foreground/70 mb-10 max-w-xl leading-relaxed text-justify">
                            {bio || "Crafting digital experiences with modern technologies. Specialized in building scalable web applications and elegant user interfaces."}
                        </p>

                        <div className="flex flex-wrap gap-4 items-center">
                            <a href="#projects" className="btn-primary flex items-center gap-2 shadow-lg shadow-primary/20">
                                View My Work <ArrowRight size={18} />
                            </a>
                            {cvFile?.url && (
                                <a
                                    href={cvFile.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn-secondary flex items-center gap-2 border border-border"
                                >
                                    Download CV <Download size={18} />
                                </a>
                            )}
                        </div>

                        <div className="mt-12 flex gap-6 text-foreground/60">
                            {socials?.github && (
                                <a href={socials.github} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                                    <Github size={26} />
                                </a>
                            )}
                            {socials?.linkedin && (
                                <a href={socials.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                                    <Linkedin size={26} />
                                </a>
                            )}
                            {socials?.twitter && (
                                <a href={socials.twitter} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                                    <Twitter size={26} />
                                </a>
                            )}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="relative flex justify-center"
                    >
                        <div className="relative w-80 h-80 md:w-96 md:h-[450px]">
                            <div className="absolute inset-0 bg-gradient-to-tr from-primary to-accent rounded-3xl rotate-6 blur-sm opacity-30" />
                            <div className="absolute inset-0 bg-secondary rounded-3xl -rotate-3 border border-border" />
                            <div className="relative w-full h-full rounded-3xl overflow-hidden border-2 border-primary/20 shadow-2xl">
                                {profileImage?.url ? (
                                    <Image
                                        src={profileImage.url}
                                        alt={name || "Profile"}
                                        fill
                                        className="object-cover"
                                        priority
                                    />
                                ) : (
                                    <div className="w-full h-full bg-secondary flex items-center justify-center text-foreground/40">
                                        <span className="text-4xl font-bold">IMAGE</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
