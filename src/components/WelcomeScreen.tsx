"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

export default function WelcomeScreen({ onComplete }: { onComplete: () => void }) {
    const [text, setText] = useState("");
    const fullText = "Welcome to My Digital Portfolio";
    const [index, setIndex] = useState(0);

    useEffect(() => {
        if (index < fullText.length) {
            const timeout = setTimeout(() => {
                setText((prev) => prev + fullText[index]);
                setIndex((prev) => prev + 1);
            }, 70);
            return () => clearTimeout(timeout);
        } else {
            const timeout = setTimeout(() => {
                onComplete();
            }, 1500);
            return () => clearTimeout(timeout);
        }
    }, [index, onComplete]);

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950"
        >
            <div className="text-center">
                <motion.h1
                    className="text-4xl md:text-6xl font-bold text-gradient mb-4"
                    initial={{ y: 20 }}
                    animate={{ y: 0 }}
                >
                    {text}
                    <motion.span
                        animate={{ opacity: [0, 1, 0] }}
                        transition={{ repeat: Infinity, duration: 0.8 }}
                        className="inline-block w-1 h-10 md:h-16 bg-sky-500 ml-1"
                    />
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="text-slate-400 text-lg"
                >
                    Full Stack Excellence • Creative Solutions
                </motion.p>
            </div>
        </motion.div>
    );
}
