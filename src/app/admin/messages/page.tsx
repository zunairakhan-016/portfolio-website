"use client";

import { useState, useEffect } from "react";
import { Mail, Trash2, Eye, EyeOff, Calendar, User, Search, Inbox, ArrowRight } from "lucide-react";
import toast from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";

export default function MessagesManagement() {
    const [messages, setMessages] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedMessage, setSelectedMessage] = useState<any>(null);
    const [searchTerm, setSearchTerm] = useState("");

    useEffect(() => {
        fetchMessages();
    }, []);

    const fetchMessages = async () => {
        try {
            const res = await fetch("/api/messages");
            const data = await res.json();
            setMessages(data);
        } catch (error) {
            toast.error("Failed to load messages");
        } finally {
            setLoading(false);
        }
    };

    const toggleReadStatus = async (id: string, currentStatus: boolean) => {
        try {
            const res = await fetch(`/api/messages/${id}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ isRead: !currentStatus }),
            });
            if (res.ok) {
                fetchMessages();
                if (selectedMessage?._id === id) {
                    setSelectedMessage({ ...selectedMessage, isRead: !currentStatus });
                }
            }
        } catch (error) {
            toast.error("Failed to update status");
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm("Delete this message permanently?")) return;
        try {
            const res = await fetch(`/api/messages/${id}`, { method: "DELETE" });
            if (res.ok) {
                toast.success("Message deleted");
                setSelectedMessage(null);
                fetchMessages();
            }
        } catch (error) {
            toast.error("Failed to delete message");
        }
    };

    const filteredMessages = messages.filter(msg =>
        (msg?.name || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
        (msg?.subject || "").toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="pb-20">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
                <div>
                    <h1 className="text-4xl font-extrabold text-foreground mb-2">My <span className="text-gradient">Messages</span></h1>
                    <p className="text-foreground/50 font-medium">Keep track of inquiries and connections.</p>
                </div>

                <div className="relative w-full md:w-80">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground/20" size={18} />
                    <input
                        type="text"
                        placeholder="Search messages..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full bg-secondary border border-border rounded-2xl py-3 pl-12 pr-4 text-foreground focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all placeholder:text-foreground/20 text-sm font-medium"
                    />
                </div>
            </div>

            <div className="grid lg:grid-cols-12 gap-8 items-start">
                {/* List */}
                <div className="lg:col-span-5 space-y-4 max-h-[75vh] overflow-y-auto pr-2 custom-scrollbar">
                    {loading ? (
                        <div className="text-center py-20 text-foreground/40 italic">Loading conversation history...</div>
                    ) : filteredMessages.length === 0 ? (
                        <div className="text-center py-20 glass rounded-3xl border border-border">
                            <Inbox size={40} className="mx-auto mb-4 text-foreground/20" />
                            <p className="text-foreground/40 font-medium">No messages found.</p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {filteredMessages.map((msg, idx) => (
                                <motion.div
                                    key={msg._id}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: idx * 0.05 }}
                                    onClick={() => setSelectedMessage(msg)}
                                    className={`p-6 rounded-3xl cursor-pointer transition-all border group relative overflow-hidden ${selectedMessage?._id === msg._id
                                        ? "bg-primary/5 border-primary shadow-lg shadow-primary/5"
                                        : msg.isRead
                                            ? "glass border-border/50 opacity-60 grayscale hover:grayscale-0 hover:opacity-100"
                                            : "glass border-border shadow-md border-l-4 border-l-primary"
                                        }`}
                                >
                                    <div className="flex justify-between items-start mb-3">
                                        <h4 className="font-extrabold text-foreground truncate max-w-[70%]">{msg?.name || "Anonymous"}</h4>
                                        <span className="text-[10px] font-bold text-foreground/30 uppercase tracking-tighter">
                                            {msg?.createdAt ? new Date(msg.createdAt).toLocaleDateString() : "Unknown Date"}
                                        </span>
                                    </div>
                                    <p className={`text-sm mb-2 font-bold truncate ${selectedMessage?._id === msg._id ? "text-primary" : "text-foreground/80"}`}>
                                        {msg?.subject || "No Subject"}
                                    </p>
                                    <p className="text-xs text-foreground/40 line-clamp-1 italic">{msg.message}</p>

                                    <div className="absolute right-4 bottom-4 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <ArrowRight size={14} className="text-primary" />
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Detail */}
                <div className="lg:col-span-7 h-full">
                    <AnimatePresence mode="wait">
                        {selectedMessage ? (
                            <motion.div
                                key={selectedMessage._id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                className="glass p-8 md:p-12 rounded-[32px] border border-border shadow-2xl relative overflow-hidden sticky top-8"
                            >
                                <div className="absolute top-0 right-0 w-40 h-40 bg-primary/5 rounded-full blur-3xl" />

                                <div className="flex justify-between items-center mb-10 relative z-10">
                                    <div className="flex gap-3">
                                        <button
                                            onClick={() => toggleReadStatus(selectedMessage._id, selectedMessage.isRead)}
                                            className="p-3 bg-secondary text-foreground/60 hover:text-primary hover:bg-primary/10 rounded-xl transition-all border border-border"
                                            title={selectedMessage.isRead ? "Mark as Unread" : "Mark as Read"}
                                        >
                                            {selectedMessage.isRead ? <EyeOff size={20} /> : <Eye size={20} />}
                                        </button>
                                        <button
                                            onClick={() => handleDelete(selectedMessage._id)}
                                            className="p-3 bg-secondary text-foreground/60 hover:text-red-500 hover:bg-red-500/10 rounded-xl transition-all border border-border"
                                            title="Delete Message"
                                        >
                                            <Trash2 size={20} />
                                        </button>
                                    </div>
                                    <div className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest ${selectedMessage.isRead ? "bg-secondary text-foreground/40" : "bg-primary text-white shadow-lg shadow-primary/20 animate-pulse"}`}>
                                        {selectedMessage.isRead ? "Read" : "New Message"}
                                    </div>
                                </div>

                                <div className="space-y-8 relative z-10">
                                    <div>
                                        <h2 className="text-3xl font-extrabold text-foreground mb-6 leading-tight">{selectedMessage?.subject || "No Subject"}</h2>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div className="flex items-center gap-3 p-4 bg-secondary/50 rounded-2xl border border-border/50">
                                                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                                                    <User size={18} />
                                                </div>
                                                <div className="flex flex-col">
                                                    <span className="text-[10px] font-bold text-foreground/30 uppercase">From</span>
                                                    <span className="text-sm font-bold text-foreground">{selectedMessage?.name || "Anonymous"}</span>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-3 p-4 bg-secondary/50 rounded-2xl border border-border/50">
                                                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center text-accent">
                                                    <Mail size={18} />
                                                </div>
                                                <div className="flex flex-col">
                                                    <span className="text-[10px] font-bold text-foreground/30 uppercase">Email</span>
                                                    <span className="text-sm font-bold text-foreground truncate max-w-[150px]">{selectedMessage?.email || "N/A"}</span>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-3 p-4 bg-secondary/50 rounded-2xl border border-border/50 md:col-span-2">
                                                <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-500">
                                                    <Calendar size={18} />
                                                </div>
                                                <div className="flex flex-col">
                                                    <span className="text-[10px] font-bold text-foreground/30 uppercase">Received At</span>
                                                    <span className="text-sm font-bold text-foreground">{selectedMessage?.createdAt ? new Date(selectedMessage.createdAt).toLocaleString() : "Unknown"}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="p-8 bg-secondary/30 rounded-3xl border border-border/50 text-foreground/80 leading-relaxed whitespace-pre-wrap text-lg font-medium shadow-inner">
                                        {selectedMessage?.message || "No message content."}
                                    </div>

                                    <div className="pt-4">
                                        <a
                                            href={`mailto:${selectedMessage.email}?subject=Re: ${selectedMessage.subject}`}
                                            className="btn-primary w-full py-5 text-xl font-bold flex items-center justify-center gap-3 shadow-2xl shadow-primary/20 hover:scale-[1.01] transition-all"
                                        >
                                            <Mail size={24} />
                                            <span>Reply to {(selectedMessage?.name || "User").split(' ')[0]}</span>
                                        </a>
                                    </div>
                                </div>
                            </motion.div>
                        ) : (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="glass p-20 rounded-[32px] border border-border border-dashed flex flex-col items-center justify-center text-foreground/20 space-y-6 h-[60vh]"
                            >
                                <div className="w-24 h-24 bg-secondary rounded-full flex items-center justify-center">
                                    <Mail size={48} className="opacity-20 translate-y-1" />
                                </div>
                                <div className="text-center">
                                    <p className="text-xl font-bold text-foreground/40 mb-2">Inbox Quiet?</p>
                                    <p className="text-sm font-medium">Select a conversation from the list to view details.</p>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}
