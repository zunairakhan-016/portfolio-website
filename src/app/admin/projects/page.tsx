"use client";

import { useState, useEffect } from "react";
import { Plus, Trash2, Edit2, Star, Link as LinkIcon, Github, X, Save, Image as ImageIcon } from "lucide-react";
import Image from "next/image";
import toast from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";

export default function ProjectsManagement() {
    const [projects, setProjects] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingProject, setEditingProject] = useState<any>(null);
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        fetchProjects();
    }, []);

    const fetchProjects = async () => {
        try {
            const res = await fetch("/api/projects");
            const data = await res.json();
            setProjects(data);
        } catch (error) {
            toast.error("Failed to load projects");
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setSubmitting(true);
        const formData = new FormData(e.currentTarget);

        try {
            const url = editingProject
                ? `/api/projects/${editingProject._id}`
                : "/api/projects";
            const method = editingProject ? "PUT" : "POST";

            const res = await fetch(url, {
                method,
                body: formData,
            });

            if (res.ok) {
                toast.success(editingProject ? "Project updated" : "Project added");
                setIsModalOpen(false);
                setEditingProject(null);
                fetchProjects();
            } else {
                const error = await res.json();
                toast.error(error.error || "Operation failed");
            }
        } catch (error) {
            toast.error("Something went wrong");
        } finally {
            setSubmitting(false);
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure you want to delete this project?")) return;

        try {
            const res = await fetch(`/api/projects/${id}`, { method: "DELETE" });
            if (res.ok) {
                toast.success("Project deleted");
                fetchProjects();
            } else {
                toast.error("Failed to delete project");
            }
        } catch (error) {
            toast.error("Something went wrong");
        }
    };

    const inputClasses = "w-full bg-secondary border border-border rounded-xl p-4 text-foreground outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all placeholder:text-foreground/20";
    const labelClasses = "block text-foreground/70 text-sm font-bold mb-2 ml-1";

    return (
        <div className="pb-20">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
                <div>
                    <h1 className="text-4xl font-extrabold text-foreground mb-2">Manage <span className="text-gradient">Projects</span></h1>
                    <p className="text-foreground/50 font-medium">Create, edit and showcase your best work.</p>
                </div>
                <button
                    onClick={() => {
                        setEditingProject(null);
                        setIsModalOpen(true);
                    }}
                    className="btn-primary flex items-center gap-2 py-4 px-8 shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
                >
                    <Plus size={24} />
                    <span className="font-bold">Add New Project</span>
                </button>
            </div>

            {loading ? (
                <div className="text-center py-20 text-foreground/40 italic">Loading your projects...</div>
            ) : projects.length === 0 ? (
                <div className="text-center py-24 glass rounded-3xl border border-border">
                    <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center mx-auto mb-6 text-foreground/20">
                        <ImageIcon size={40} />
                    </div>
                    <p className="text-foreground/40 text-lg font-medium">No projects found. Level up your portfolio!</p>
                </div>
            ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, idx) => (
                        <motion.div
                            key={project._id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.05 }}
                            className="group glass rounded-3xl overflow-hidden border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/5 flex flex-col"
                        >
                            <div className="relative h-56 w-full overflow-hidden">
                                <Image
                                    src={project.image.url}
                                    alt={project.title}
                                    fill
                                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                                />
                                {project.featured && (
                                    <div className="absolute top-4 right-4 bg-primary text-white p-2 rounded-xl shadow-lg">
                                        <Star size={16} fill="white" />
                                    </div>
                                )}
                                <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm flex items-center justify-center gap-3">
                                    <button
                                        onClick={() => {
                                            setEditingProject(project);
                                            setIsModalOpen(true);
                                        }}
                                        className="w-12 h-12 bg-white text-black rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-all shadow-xl hover:scale-110"
                                        title="Edit Project"
                                    >
                                        <Edit2 size={20} />
                                    </button>
                                    <button
                                        onClick={() => handleDelete(project._id)}
                                        className="w-12 h-12 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-all shadow-xl hover:scale-110"
                                        title="Delete Project"
                                    >
                                        <Trash2 size={20} />
                                    </button>
                                </div>
                            </div>
                            <div className="p-8 flex flex-col flex-grow">
                                <div className="flex justify-between items-start mb-4">
                                    <h3 className="text-xl font-extrabold text-foreground group-hover:text-primary transition-colors truncate">
                                        {project.title}
                                    </h3>
                                    <span className="text-[10px] font-bold px-3 py-1 bg-primary/10 text-primary rounded-full uppercase tracking-widest border border-primary/20">
                                        {project.category}
                                    </span>
                                </div>
                                <p className="text-foreground/60 text-sm mb-6 line-clamp-2 leading-relaxed flex-grow">
                                    {project.description}
                                </p>
                                <div className="flex gap-4 border-t border-border pt-6">
                                    {project.githubUrl && (
                                        <a href={project.githubUrl} target="_blank" className="text-foreground/40 hover:text-primary transition-colors">
                                            <Github size={18} />
                                        </a>
                                    )}
                                    {project.liveUrl && (
                                        <a href={project.liveUrl} target="_blank" className="text-foreground/40 hover:text-primary transition-colors">
                                            <LinkIcon size={18} />
                                        </a>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            )}

            {/* Project Modal */}
            <AnimatePresence>
                {isModalOpen && (
                    <div className="fixed inset-0 z-[60] flex items-center justify-center px-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsModalOpen(false)}
                            className="absolute inset-0 bg-background/80 backdrop-blur-md"
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-card border border-border shadow-2xl rounded-[32px] p-8 md:p-12"
                        >
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="absolute top-8 right-8 p-2 text-foreground/40 hover:text-foreground hover:bg-secondary rounded-xl transition-all"
                            >
                                <X size={24} />
                            </button>

                            <div className="mb-10">
                                <h2 className="text-3xl font-extrabold text-foreground mb-2">
                                    {editingProject ? "Edit" : "Add"} <span className="text-gradient">Project</span>
                                </h2>
                                <p className="text-foreground/50 font-medium">Fill in the details to showcase your work.</p>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-8">
                                <div className="grid md:grid-cols-2 gap-8">
                                    <div className="space-y-2">
                                        <label className={labelClasses}>Project Title</label>
                                        <input
                                            name="title"
                                            required
                                            defaultValue={editingProject?.title}
                                            className={inputClasses}
                                            placeholder="e.g. AI SaaS Platform"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className={labelClasses}>Category</label>
                                        <input
                                            name="category"
                                            required
                                            defaultValue={editingProject?.category}
                                            className={inputClasses}
                                            placeholder="e.g. Frontend, Web App"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className={labelClasses}>Description</label>
                                    <textarea
                                        name="description"
                                        required
                                        defaultValue={editingProject?.description}
                                        rows={4}
                                        className={`${inputClasses} resize-none leading-relaxed`}
                                        placeholder="Briefly describe what makes this project special..."
                                    />
                                </div>

                                <div className="grid md:grid-cols-2 gap-8">
                                    <div className="space-y-2">
                                        <label className={labelClasses}>Live URL</label>
                                        <div className="relative">
                                            <LinkIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground/20" size={18} />
                                            <input
                                                name="liveUrl"
                                                defaultValue={editingProject?.liveUrl}
                                                className={`${inputClasses} !pl-12`}
                                                placeholder="https://example.com"
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className={labelClasses}>GitHub URL</label>
                                        <div className="relative">
                                            <Github className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground/20" size={18} />
                                            <input
                                                name="githubUrl"
                                                defaultValue={editingProject?.githubUrl}
                                                className={`${inputClasses} !pl-12`}
                                                placeholder="https://github.com/..."
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className={labelClasses}>Tags (comma separated)</label>
                                    <input
                                        name="tags"
                                        defaultValue={editingProject?.tags?.join(", ")}
                                        className={inputClasses}
                                        placeholder="React, Next.js, Tailwind, MongoDB..."
                                    />
                                </div>

                                <div className="flex flex-col md:flex-row items-stretch md:items-center gap-8 bg-secondary/30 p-8 rounded-3xl border border-border border-dashed">
                                    <div className="flex-grow space-y-2">
                                        <label className={labelClasses}>Project Cover Image</label>
                                        <input
                                            name="image"
                                            type="file"
                                            accept="image/*"
                                            required={!editingProject}
                                            className="w-full text-foreground/40 text-sm file:mr-4 file:py-2.5 file:px-6 file:rounded-xl file:border-0 file:text-sm file:font-bold file:bg-primary file:text-white hover:file:scale-105 file:transition-all cursor-pointer"
                                        />
                                    </div>
                                    <div className="flex items-center gap-3 md:pt-6">
                                        <div className="relative inline-flex items-center cursor-pointer group">
                                            <input
                                                name="featured"
                                                type="checkbox"
                                                id="featured_modal"
                                                defaultChecked={editingProject?.featured}
                                                value="true"
                                                className="w-6 h-6 rounded-lg border-2 border-border accent-primary cursor-pointer transition-all"
                                            />
                                            <label htmlFor="featured_modal" className="ml-3 text-foreground font-bold text-sm select-none cursor-pointer">
                                                Featured Work
                                            </label>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex gap-4 pt-6">
                                    <button
                                        type="submit"
                                        disabled={submitting}
                                        className="flex-grow btn-primary py-5 rounded-2xl flex items-center justify-center gap-3 font-bold text-lg shadow-xl shadow-primary/20"
                                    >
                                        {submitting ? (
                                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                        ) : <Save size={20} />}
                                        {submitting ? "Processing..." : (editingProject ? "Update Project" : "Create Project")}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsModalOpen(false)}
                                        className="px-10 bg-secondary text-foreground font-bold rounded-2xl hover:bg-border transition-all border border-border"
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}
