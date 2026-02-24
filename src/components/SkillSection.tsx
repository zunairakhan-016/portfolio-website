"use client";

import { motion } from "framer-motion";

interface SkillSectionProps {
    skills: any[];
}

export default function SkillSection({ skills }: SkillSectionProps) {
    const categories = Array.from(new Set(skills?.map(s => s.category) || []));

    if (!skills || skills.length === 0) return null;

    return (
        <section id="skills" className="py-24 bg-secondary/30 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-bold mb-4"
                    >
                        Mastery & <span className="text-gradient">Core Skills</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-foreground/60 max-w-2xl mx-auto"
                    >
                        A showcase of my technical expertise and the tools I use to bring ideas to life.
                    </motion.p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {categories.map((category, idx) => (
                        <motion.div
                            key={category}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            viewport={{ once: true }}
                            className="glass p-8 rounded-3xl border border-border shadow-lg"
                        >
                            <h3 className="text-xl font-extrabold text-primary mb-8 flex items-center gap-3">
                                <span className="w-2 h-8 bg-primary rounded-full" />
                                {category}
                            </h3>
                            <div className="space-y-8">
                                {skills
                                    .filter(s => s.category === category)
                                    .map(skill => (
                                        <div key={skill.name}>
                                            <div className="flex justify-between mb-3 items-end">
                                                <span className="font-bold text-foreground/90">{skill.name}</span>
                                                <span className="text-primary text-xs font-mono font-bold tracking-tighter">
                                                    {skill.level}%
                                                </span>
                                            </div>
                                            <div className="h-3 bg-secondary rounded-full overflow-hidden p-0.5 border border-border/50">
                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    whileInView={{ width: `${skill.level}%` }}
                                                    transition={{ duration: 1.5, ease: "circOut" }}
                                                    viewport={{ once: true }}
                                                    className="h-full bg-gradient-to-r from-primary via-primary to-accent rounded-full shadow-[0_0_10px_rgba(var(--primary),0.3)]"
                                                />
                                            </div>
                                        </div>
                                    ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Subtle Background Flairs */}
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-accent/5 rounded-full blur-[120px]" />
            <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-primary/5 rounded-full blur-[120px]" />
        </section>
    );
}
