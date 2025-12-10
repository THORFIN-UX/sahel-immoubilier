"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

const Hero = () => {
    const { t, lang, isRTL } = useLanguage();
    const [scrollY, setScrollY] = useState(0);

    // Parallax effect
    useEffect(() => {
        const handleScroll = () => setScrollY(window.scrollY);
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Staggered animation variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.3,
            }
        },
        exit: {
            opacity: 0,
            transition: { staggerChildren: 0.05, staggerDirection: -1 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 25 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }
        },
        exit: {
            opacity: 0,
            y: -15,
            transition: { duration: 0.3 }
        },
    };

    // Button hover config
    const buttonHover = {
        scale: 1.05,
        boxShadow: "0 0 25px rgba(211, 47, 47, 0.5)",
        transition: { duration: 0.3, ease: "easeOut" }
    };

    return (
        <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
            {/* Background Image with Parallax */}
            <motion.div
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                className="absolute inset-0 z-0"
                style={{
                    transform: `translateY(${scrollY * 0.025}px)`,
                }}
            >
                <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-110"
                    style={{
                        backgroundImage: "url('/hero-agadir.jpg')",
                    }}
                />
                {/* Cinematic overlay */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1.5, delay: 0.5 }}
                    className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/70"
                />
            </motion.div>

            {/* Content */}
            <div className="relative z-10 container mx-auto px-6 text-center text-white mt-16">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={lang}
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                    >
                        {/* Badge */}
                        <motion.div variants={itemVariants} className="flex justify-center mb-6">
                            <span className="bg-white/15 backdrop-blur-lg px-6 py-2 rounded-full text-sm font-medium tracking-wider border border-white/20 flex items-center gap-2 shadow-lg">
                                <Star size={14} className="text-yellow-400 fill-yellow-400" />
                                {t.hero.badge}
                            </span>
                        </motion.div>

                        {/* Title */}
                        <motion.h1
                            variants={itemVariants}
                            className="text-[2.75rem] md:text-[4rem] lg:text-[4.75rem] font-bold font-poppins leading-[1.08] mb-8"
                            style={{ textShadow: "2px 4px 25px rgba(0,0,0,0.5)" }}
                        >
                            {t.hero.title} <br />
                            <span className="text-secondary">{t.hero.titleHighlight}</span>
                        </motion.h1>

                        {/* Subtitle */}
                        <motion.p
                            variants={itemVariants}
                            className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto mb-12 font-light leading-relaxed"
                        >
                            {t.hero.subtitle}
                        </motion.p>

                        {/* CTA Buttons */}
                        <motion.div
                            variants={itemVariants}
                            className="flex flex-col md:flex-row gap-5 justify-center"
                        >
                            <motion.a
                                whileHover={buttonHover}
                                whileTap={{ scale: 0.97 }}
                                href="#contact"
                                className="bg-secondary text-white px-10 py-5 rounded-full text-lg font-bold shadow-xl flex items-center justify-center gap-3 transition-all duration-300"
                            >
                                {t.hero.cta1}
                                <ArrowRight size={20} className={`${isRTL ? "rotate-180" : ""} transition-transform group-hover:translate-x-1`} />
                            </motion.a>

                            <motion.a
                                whileHover={{
                                    scale: 1.05,
                                    boxShadow: "0 0 20px rgba(255,255,255,0.3)",
                                    transition: { duration: 0.3 }
                                }}
                                whileTap={{ scale: 0.97 }}
                                href="#services"
                                className="bg-white/10 backdrop-blur-md border border-white/30 text-white px-10 py-5 rounded-full text-lg font-bold shadow-lg hover:bg-white/20 transition-all duration-300"
                            >
                                {t.hero.cta2}
                            </motion.a>
                        </motion.div>
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5, duration: 0.8 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2"
            >
                <motion.div
                    animate={{ y: [0, 10, 0], opacity: [0.6, 1, 0.6] }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                    className="w-8 h-14 border-2 border-white/50 rounded-full flex justify-center pt-3 backdrop-blur-sm bg-white/5 shadow-lg"
                >
                    <motion.div
                        animate={{ y: [0, 16, 0], opacity: [1, 0.3, 1] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                        className="w-2.5 h-2.5 bg-white rounded-full shadow-md"
                    />
                </motion.div>
            </motion.div>

            {/* Bottom gradient fade (section transition) - subtle */}
            <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-white/20 via-white/10 to-transparent z-20" />
        </section>
    );
};

export default Hero;
