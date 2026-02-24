"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Mail, User, MessageSquare } from "lucide-react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

type FormData = {
    name: string;
    email: string;
    subject: string;
    message: string;
};

export default function ContactForm() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>();

    const onSubmit = async (data: FormData) => {
        setIsSubmitting(true);
        try {
            const res = await fetch("/api/messages", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            });

            if (!res.ok) throw new Error("Failed to send message");

            toast.success("Message sent successfully!");
            reset();
        } catch (error) {
            toast.error("Something went wrong. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id="contact" className="py-24 bg-background">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-16 items-start">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-4xl md:text-5xl font-bold mb-6">
                            Let&apos;s <span className="text-gradient">Connect</span>
                        </h2>
                        <p className="text-foreground/60 text-lg mb-10 leading-relaxed">
                            Have a project in mind or just want to chat? Feel free to reach out.
                            I&apos;m always open to discussing new projects, creative ideas or opportunities to be part of your visions.
                        </p>

                        <div className="space-y-8">
                            <div className="flex items-center gap-6 group">
                                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300 shadow-lg shadow-primary/5">
                                    <Mail size={28} />
                                </div>
                                <div className="flex flex-col">
                                    <h4 className="text-foreground font-bold text-lg">Email Me</h4>
                                    <p className="text-foreground/60 font-medium">haider15012004@gmail.com</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="glass p-10 rounded-3xl border border-border shadow-2xl relative overflow-hidden"
                    >
                        {/* Decorative background flair inside the card */}
                        <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/5 rounded-full blur-2xl" />

                        <form onSubmit={handleSubmit(onSubmit)} className="relative z-10 space-y-8">
                            <div className="grid md:grid-cols-2 gap-8">
                                <div className="space-y-2">
                                    <label className="block text-foreground/80 text-sm font-bold ml-1">Name</label>
                                    <div className="relative">
                                        <User className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground/40" size={18} />
                                        <input
                                            {...register("name", { required: "Name is required" })}
                                            className="w-full bg-secondary/50 border border-border rounded-xl py-4 pl-12 pr-4 text-foreground focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all placeholder:text-foreground/20"
                                            placeholder="John Doe"
                                        />
                                    </div>
                                    {errors.name && <p className="text-red-500 text-xs font-medium mt-1 ml-1">{errors.name.message}</p>}
                                </div>

                                <div className="space-y-2">
                                    <label className="block text-foreground/80 text-sm font-bold ml-1">Email</label>
                                    <div className="relative">
                                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground/40" size={18} />
                                        <input
                                            {...register("email", {
                                                required: "Email is required",
                                                pattern: { value: /^\S+@\S+$/i, message: "Invalid email" }
                                            })}
                                            className="w-full bg-secondary/50 border border-border rounded-xl py-4 pl-12 pr-4 text-foreground focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all placeholder:text-foreground/20"
                                            placeholder="john@example.com"
                                        />
                                    </div>
                                    {errors.email && <p className="text-red-500 text-xs font-medium mt-1 ml-1">{errors.email.message}</p>}
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="block text-foreground/80 text-sm font-bold ml-1">Subject</label>
                                <input
                                    {...register("subject", { required: "Subject is required" })}
                                    className="w-full bg-secondary/50 border border-border rounded-xl py-4 px-5 text-foreground focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all placeholder:text-foreground/20"
                                    placeholder="Inquiry about project"
                                />
                                {errors.subject && <p className="text-red-500 text-xs font-medium mt-1 ml-1">{errors.subject.message}</p>}
                            </div>

                            <div className="space-y-2">
                                <label className="block text-foreground/80 text-sm font-bold ml-1">Message</label>
                                <div className="relative">
                                    <MessageSquare className="absolute left-4 top-5 text-foreground/40" size={18} />
                                    <textarea
                                        {...register("message", { required: "Message is required" })}
                                        rows={5}
                                        className="w-full bg-secondary/50 border border-border rounded-xl py-4 pl-12 pr-4 text-foreground focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all resize-none placeholder:text-foreground/20"
                                        placeholder="Tell me more about your project..."
                                    />
                                </div>
                                {errors.message && <p className="text-red-500 text-xs font-medium mt-1 ml-1">{errors.message.message}</p>}
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full btn-primary flex items-center justify-center gap-3 group py-4 text-lg shadow-xl shadow-primary/20"
                            >
                                {isSubmitting ? "Sending Your Message..." : "Send Message"}
                                {!isSubmitting && <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
