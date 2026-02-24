"use client";

import { useEffect, useState } from "react";
import { Briefcase, Mail, Star, Eye } from "lucide-react";
import { motion } from "framer-motion";

export default function AdminDashboard() {
    const [stats, setStats] = useState({
        projects: 0,
        messages: 0,
        unreadMessages: 0,
        featuredProjects: 0
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchStats() {
            try {
                const [projectsRes, messagesRes] = await Promise.all([
                    fetch("/api/projects"),
                    fetch("/api/messages")
                ]);

                const projects = await projectsRes.json();
                const messages = await messagesRes.json();

                setStats({
                    projects: projects.length || 0,
                    messages: messages.length || 0,
                    unreadMessages: messages.filter((m: any) => !m.isRead).length || 0,
                    featuredProjects: projects.filter((p: any) => p.featured).length || 0
                });
            } catch (error) {
                console.error("Dashboard stats error:", error);
            } finally {
                setLoading(false);
            }
        }
        fetchStats();
    }, []);

    const cardItems = [
        { title: "Total Projects", value: stats.projects, icon: Briefcase, color: "text-primary", bg: "bg-primary/10" },
        { title: "Messages", value: stats.messages, icon: Mail, color: "text-accent", bg: "bg-accent/10" },
        { title: "Unread", value: stats.unreadMessages, icon: Eye, color: "text-amber-500", bg: "bg-amber-500/10" },
        { title: "Featured", value: stats.featuredProjects, icon: Star, color: "text-rose-500", bg: "bg-rose-500/10" },
    ];

    return (
        <div className="pb-20">
            <h1 className="text-4xl font-extrabold mb-10 text-foreground">Dashboard <span className="text-gradient">Overview</span></h1>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {cardItems.map((item, idx) => (
                    <motion.div
                        key={item.title}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="glass p-8 rounded-3xl border border-border shadow-xl relative overflow-hidden group hover:scale-[1.02] transition-all"
                    >
                        <div className="absolute top-0 right-0 w-20 h-20 bg-primary/5 rounded-full blur-2xl -mr-10 -mt-10" />
                        <div className="flex items-center justify-between mb-6">
                            <div className={`p-4 rounded-2xl ${item.bg} ${item.color} shadow-lg shadow-black/5`}>
                                <item.icon size={26} />
                            </div>
                        </div>
                        <h3 className="text-foreground/50 text-xs font-bold uppercase tracking-widest mb-2">{item.title}</h3>
                        <p className="text-4xl font-extrabold text-foreground">{loading ? "..." : item.value}</p>
                    </motion.div>
                ))}
            </div>

            <div className="mt-12 glass p-10 rounded-3xl border border-border shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-[80px]" />
                <h3 className="text-2xl font-extrabold mb-6 flex items-center gap-3 text-foreground">
                    <span className="w-2 h-8 bg-primary rounded-full" />
                    Welcome Back, Admin!
                </h3>
                <p className="text-foreground/70 leading-relaxed text-lg max-w-3xl">
                    From here you can manage your portfolio projects, update your profile information,
                    and respond to inquiries from potential clients. Use the sidebar to navigate through
                    different management tools. Your dashboard is now fully theme-adaptive and optimized for both light and dark modes.
                </p>
                <div className="mt-10 flex flex-wrap gap-4">
                    <a href="/admin/projects" className="btn-primary py-3 px-8 text-sm font-bold shadow-lg shadow-primary/20">Manage Projects</a>
                    <a href="/admin/messages" className="btn-secondary py-3 px-8 text-sm font-bold border border-border">Check Messages</a>
                </div>
            </div>
        </div>
    );
}
