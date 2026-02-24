"use client";

import { useEffect, useState } from "react";
import WelcomeScreen from "@/components/WelcomeScreen";
import Hero from "@/components/Hero";
import ProjectCard from "@/components/ProjectCard";
import SkillSection from "@/components/SkillSection";
import ContactForm from "@/components/ContactForm";
import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
  const [showWelcome, setShowWelcome] = useState(true);
  const [profile, setProfile] = useState<any>(null);
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [profileRes, projectsRes] = await Promise.all([
          fetch("/api/profile"),
          fetch("/api/projects"),
        ]);
        const profileData = await profileRes.json();
        const projectsData = await projectsRes.json();

        setProfile(profileData);
        setProjects(Array.isArray(projectsData) ? projectsData : []);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  return (
    <div className="bg-background transition-colors duration-300">
      <AnimatePresence mode="wait">
        {showWelcome && <WelcomeScreen key="welcome" onComplete={() => setShowWelcome(false)} />}
      </AnimatePresence>

      <div className={showWelcome ? "hidden" : "block"}>
        {!loading && (
          <>
            <Hero profile={profile || {}} />

            <section id="projects" className="py-24">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                  <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-5xl font-bold mb-4"
                  >
                    Featured <span className="text-gradient">Projects</span>
                  </motion.h2>
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="text-foreground/60 max-w-2xl mx-auto"
                  >
                    Explore a curated selection of my most recent work, ranging from complex web apps to creative frontend experiments.
                  </motion.p>
                </div>

                {projects.length > 0 ? (
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                      <ProjectCard key={project._id} project={project} index={index} />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-20 text-foreground/40 italic">
                    <p>No projects showcased yet. Check back soon!</p>
                  </div>
                )}
              </div>
            </section>

            <SkillSection skills={profile?.skills || []} />

            <ContactForm />
          </>
        )}
      </div>
    </div>
  );
}
