"use client";

import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

const AboutSection = () => {
    const { t, lang, isRTL } = useLanguage();

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.15, delayChildren: 0.2 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }
        }
    };

    return (
        <section id="about" className="py-24 md:py-32 bg-white overflow-hidden relative">
            <div className="container mx-auto px-6">
                <div className={`flex flex-col ${isRTL ? "md:flex-row-reverse" : "md:flex-row"} items-center gap-16 lg:gap-24`}>

                    {/* Text Content */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="md:w-1/2"
                    >
                        <motion.h4
                            variants={itemVariants}
                            className="text-secondary font-bold uppercase tracking-widest mb-3 font-inter text-sm"
                        >
                            {t.about.subtitle}
                        </motion.h4>

                        <motion.h2
                            variants={itemVariants}
                            className="text-3xl md:text-5xl font-bold font-poppins text-primary mb-6 leading-tight"
                        >
                            {t.about.title}
                        </motion.h2>

                        <motion.p
                            variants={itemVariants}
                            className="text-neutral-dark/80 text-lg mb-10 leading-relaxed"
                        >
                            {t.about.description}
                        </motion.p>

                        <motion.div
                            variants={containerVariants}
                            className="grid grid-cols-1 sm:grid-cols-2 gap-5"
                        >
                            {t.about.benefits.map((benefit, idx) => (
                                <motion.div
                                    key={idx}
                                    variants={itemVariants}
                                    whileHover={{ x: isRTL ? -5 : 5, transition: { duration: 0.2 } }}
                                    className={`flex items-center gap-3 p-3 rounded-xl bg-accent/30 hover:bg-accent/50 transition-all duration-300 cursor-default ${isRTL ? "flex-row-reverse text-right" : ""}`}
                                >
                                    <CheckCircle2 className="text-secondary flex-shrink-0" size={24} />
                                    <span className="font-medium text-neutral-dark">{benefit}</span>
                                </motion.div>
                            ))}
                        </motion.div>
                    </motion.div>

                    {/* Image/Visual */}
                    <motion.div
                        initial={{ opacity: 0, x: isRTL ? -60 : 60 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9, ease: "easeOut" }}
                        className="md:w-1/2 relative"
                    >
                        <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3] group">
                            <div className="absolute inset-0 bg-primary/5 group-hover:bg-transparent transition-all duration-700 z-10" />
                            <img
                                src="https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=2000&auto=format&fit=crop"
                                alt="Appartement Luxe Agadir"
                                className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-700"
                            />
                        </div>

                        {/* Floating Badge */}
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={`badge-${lang}`}
                                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.5, duration: 0.6, type: "spring" }}
                                className={`absolute -bottom-6 ${isRTL ? "-right-6" : "-left-6"} bg-white p-6 rounded-2xl shadow-2xl z-20 hidden md:block border border-gray-100`}
                            >
                                <p className="text-5xl font-bold text-primary font-poppins">24+</p>
                                <p className="text-sm text-neutral-dark/70 font-medium mt-1">{t.about.propertiesManaged}</p>
                            </motion.div>
                        </AnimatePresence>

                        {/* Decorative element */}
                        <div className={`absolute -z-10 ${isRTL ? "-left-8" : "-right-8"} -top-8 w-72 h-72 bg-secondary/10 rounded-full blur-3xl`} />
                    </motion.div>

                </div>
            </div>

            {/* Section divider */}
            <div className="absolute bottom-0 left-0 right-0">
                <svg viewBox="0 0 1440 60" className="w-full h-16" preserveAspectRatio="none">
                    <path fill="#F5F5DC" fillOpacity="0.3" d="M0,0 C360,60 1080,0 1440,40 L1440,60 L0,60 Z" />
                </svg>
            </div>
        </section>
    );
};

export default AboutSection;
