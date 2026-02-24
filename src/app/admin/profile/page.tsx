"use client";

import { useState, useEffect } from "react";
import { Save, User, Globe, Mail, Plus, Trash2, Star } from "lucide-react";
import toast from "react-hot-toast";

export default function ProfileManagement() {
    const [profile, setProfile] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [skills, setSkills] = useState<any[]>([]);

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            const res = await fetch("/api/profile");
            const data = await res.json();
            if (data && data._id) {
                setProfile(data);
                setSkills(data.skills || []);
            }
        } catch (error) {
            toast.error("Failed to load profile");
        } finally {
            setLoading(false);
        }
    };

    const handleAddSkill = () => {
        setSkills([...skills, { name: "", level: 80, category: "Frontend" }]);
    };

    const handleSkillChange = (idx: number, field: string, value: any) => {
        const newSkills = [...skills];
        newSkills[idx][field] = value;
        setSkills(newSkills);
    };

    const handleRemoveSkill = (idx: number) => {
        setSkills(skills.filter((_, i) => i !== idx));
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setSubmitting(true);
        const formData = new FormData(e.currentTarget);
        formData.append("skills", JSON.stringify(skills));

        try {
            const res = await fetch("/api/profile", {
                method: "POST",
                body: formData,
            });

            if (res.ok) {
                toast.success("Profile updated successfully!");
                fetchProfile();
            } else {
                toast.error("Failed to update profile");
            }
        } catch (error) {
            toast.error("An error occurred");
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) return <div className="text-center py-20 text-foreground/40 italic">Loading profile...</div>;

    const inputClasses = "w-full bg-secondary border border-border rounded-xl p-4 text-foreground outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all placeholder:text-foreground/20";
    const labelClasses = "block text-foreground/70 text-sm font-bold mb-2 ml-1";
    const sectionClasses = "glass p-8 rounded-3xl border border-border shadow-xl relative overflow-hidden";
    const sectionTitleClasses = "text-xl font-extrabold mb-8 flex items-center gap-3 text-foreground";

    return (
        <div className="pb-20">
            <h1 className="text-4xl font-extrabold mb-10 text-foreground">Manage <span className="text-gradient">Profile</span></h1>

            <form onSubmit={handleSubmit} className="space-y-10">
                {/* Basic Info */}
                <div className={sectionClasses}>
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl" />
                    <h2 className={sectionTitleClasses}>
                        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                            <User size={20} />
                        </div>
                        Basic Information
                    </h2>
                    <div className="grid md:grid-cols-2 gap-8 relative z-10">
                        <div>
                            <label className={labelClasses}>Full Name</label>
                            <input
                                name="name"
                                required
                                defaultValue={profile?.name}
                                className={inputClasses}
                                placeholder="Muhammad Haider"
                            />
                        </div>
                        <div>
                            <label className={labelClasses}>Job Title</label>
                            <input
                                name="title"
                                required
                                defaultValue={profile?.title}
                                className={inputClasses}
                                placeholder="e.g. Full Stack Developer"
                            />
                        </div>
                        <div className="md:col-span-2">
                            <label className={labelClasses}>Bio / Description</label>
                            <textarea
                                name="bio"
                                required
                                defaultValue={profile?.bio}
                                rows={4}
                                className={`${inputClasses} resize-none`}
                                placeholder="Tell the world about yourself..."
                            />
                        </div>
                    </div>
                </div>

                {/* Media & Files */}
                <div className={sectionClasses}>
                    <div className="absolute bottom-0 left-0 w-32 h-32 bg-accent/5 rounded-full blur-3xl" />
                    <h2 className={sectionTitleClasses}>
                        <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center text-accent">
                            <Globe size={20} />
                        </div>
                        Media & Documents
                    </h2>
                    <div className="grid md:grid-cols-2 gap-10 relative z-10">
                        <div className="space-y-2">
                            <label className={labelClasses}>Profile Image</label>
                            <div className="bg-secondary/50 border-2 border-dashed border-border p-6 rounded-2xl text-center hover:bg-secondary transition-colors cursor-pointer group">
                                <input
                                    name="profileImage"
                                    type="file"
                                    accept="image/*"
                                    className="w-full text-foreground/40 text-sm file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-bold file:bg-primary/10 file:text-primary hover:file:bg-primary hover:file:text-white file:transition-all"
                                />
                            </div>
                            {profile?.profileImage?.url && (
                                <p className="mt-3 text-xs text-foreground/40 font-medium ml-1 flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                                    Active: {profile.profileImage.url.split('/').pop()}
                                </p>
                            )}
                        </div>
                        <div className="space-y-2">
                            <label className={labelClasses}>CV PDF (Resume)</label>
                            <div className="bg-secondary/50 border-2 border-dashed border-border p-6 rounded-2xl text-center hover:bg-secondary transition-colors cursor-pointer group">
                                <input
                                    name="cvFile"
                                    type="file"
                                    accept=".pdf"
                                    className="w-full text-foreground/40 text-sm file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-bold file:bg-accent/10 file:text-accent hover:file:bg-accent hover:file:text-white file:transition-all"
                                />
                            </div>
                            {profile?.cvFile?.url && (
                                <p className="mt-3 text-xs text-foreground/40 font-medium ml-1 flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                                    Active: {profile.cvFile.url.split('/').pop()}
                                </p>
                            )}
                        </div>
                    </div>
                </div>

                {/* Contact & Socials */}
                <div className={sectionClasses}>
                    <h2 className={sectionTitleClasses}>
                        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                            <Mail size={20} />
                        </div>
                        Contact & Socials
                    </h2>
                    <div className="grid md:grid-cols-2 gap-8 relative z-10">
                        <div>
                            <label className={labelClasses}>Email Address</label>
                            <input name="email" required defaultValue={profile?.email} className={inputClasses} placeholder="hello@domain.com" />
                        </div>
                        <div>
                            <label className={labelClasses}>GitHub URL</label>
                            <input name="github" defaultValue={profile?.socials?.github} className={inputClasses} placeholder="github.com/username" />
                        </div>
                        <div>
                            <label className={labelClasses}>LinkedIn URL</label>
                            <input name="linkedin" defaultValue={profile?.socials?.linkedin} className={inputClasses} placeholder="linkedin.com/in/username" />
                        </div>
                        <div>
                            <label className={labelClasses}>Twitter/X URL</label>
                            <input name="twitter" defaultValue={profile?.socials?.twitter} className={inputClasses} placeholder="twitter.com/username" />
                        </div>
                    </div>
                </div>

                {/* Skills */}
                <div className={sectionClasses}>
                    <div className="flex justify-between items-center mb-10">
                        <h2 className="text-xl font-extrabold flex items-center gap-3 text-foreground m-0">
                            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary shadow-lg shadow-primary/5">
                                <Star size={20} />
                            </div>
                            Skills Mastery
                        </h2>
                        <button
                            type="button"
                            onClick={handleAddSkill}
                            className="p-3 bg-primary/10 text-primary rounded-xl hover:bg-primary hover:text-white transition-all shadow-lg shadow-primary/5 group"
                            title="Add New Skill"
                        >
                            <Plus size={24} className="group-hover:rotate-90 transition-transform" />
                        </button>
                    </div>

                    <div className="space-y-6 relative z-10">
                        {skills.map((skill, idx) => (
                            <div key={idx} className="grid md:grid-cols-4 gap-6 items-end bg-secondary/30 p-6 rounded-2xl border border-border/50 hover:bg-secondary/50 transition-colors group">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest ml-1">Skill Name</label>
                                    <input
                                        value={skill.name}
                                        onChange={(e) => handleSkillChange(idx, "name", e.target.value)}
                                        className={`${inputClasses} !p-3 !text-sm`}
                                        placeholder="React, Node.js..."
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest ml-1">Level (0-100)</label>
                                    <input
                                        type="number"
                                        value={skill.level}
                                        onChange={(e) => handleSkillChange(idx, "level", parseInt(e.target.value))}
                                        className={`${inputClasses} !p-3 !text-sm`}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest ml-1">Category</label>
                                    <input
                                        value={skill.category}
                                        onChange={(e) => handleSkillChange(idx, "category", e.target.value)}
                                        className={`${inputClasses} !p-3 !text-sm`}
                                        placeholder="Frontend..."
                                    />
                                </div>
                                <div className="flex justify-end pr-2 pb-1">
                                    <button
                                        type="button"
                                        onClick={() => handleRemoveSkill(idx)}
                                        className="p-3 text-red-500 hover:bg-red-500/10 rounded-xl transition-all"
                                        title="Delete Skill"
                                    >
                                        <Trash2 size={20} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="flex pt-6">
                    <button
                        type="submit"
                        disabled={submitting}
                        className="w-full btn-primary flex items-center justify-center gap-3 py-5 text-xl font-bold shadow-2xl shadow-primary/20 hover:scale-[1.01] active:scale-[0.99] transition-all"
                    >
                        {submitting ? (
                            <>
                                <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin" />
                                <span>Saving Changes...</span>
                            </>
                        ) : (
                            <>
                                <Save size={24} />
                                <span>Save All Profile Settings</span>
                            </>
                        )}
                    </button>
                </div>
            </form >
        </div >
    );
}
