"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/lib/LanguageContext";

const TrustStats = () => {
    const { t, lang } = useLanguage();

    const stats = [
        { label: t.stats.experience, value: "7+" },
        { label: t.stats.apartments, value: "24+" },
        { label: t.stats.clients, value: "500+" },
        { label: t.stats.support, value: "24/7" },
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.15, delayChildren: 0.2 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, scale: 0.8, y: 30 },
        visible: {
            opacity: 1,
            scale: 1,
            y: 0,
            transition: { duration: 0.7, type: "spring", stiffness: 100 }
        }
    };

    return (
        <section className="py-20 bg-gradient-to-br from-primary via-primary to-primary/90 text-white relative overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute top-0 left-0 w-full h-full opacity-10">
                <div className="absolute top-10 left-10 w-40 h-40 border border-white/20 rounded-full" />
                <div className="absolute bottom-10 right-10 w-60 h-60 border border-white/20 rounded-full" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-white/10 rounded-full" />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={`stats-${lang}`}
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center"
                    >
                        {stats.map((stat, index) => (
                            <motion.div
                                key={`${stat.label}-${index}`}
                                variants={itemVariants}
                                whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
                                className="p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all duration-300"
                            >
                                <h3 className="text-5xl md:text-6xl font-bold font-poppins mb-3 text-secondary drop-shadow-lg">
                                    {stat.value}
                                </h3>
                                <p className="text-white/80 font-medium text-sm md:text-base uppercase tracking-widest">
                                    {stat.label}
                                </p>
                            </motion.div>
                        ))}
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Top divider */}
            <div className="absolute top-0 left-0 right-0">
                <svg viewBox="0 0 1440 60" className="w-full h-12" preserveAspectRatio="none">
                    <path fill="#F5F5DC" fillOpacity="0.3" d="M0,60 C480,0 960,60 1440,20 L1440,0 L0,0 Z" />
                </svg>
            </div>
        </section>
    );
};

export default TrustStats;
