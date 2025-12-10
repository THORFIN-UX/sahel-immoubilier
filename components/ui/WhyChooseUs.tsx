"use client";

import { motion } from "framer-motion";
import { Shield, Award, Clock, HeartHandshake } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

const WhyChooseUs = () => {
    const { lang, isRTL } = useLanguage();

    const reasons = [
        {
            icon: Shield,
            titleFR: "Confiance Absolue",
            titleAR: "ثقة مطلقة",
            descFR: "Transactions sécurisées et transparence totale à chaque étape.",
            descAR: "معاملات آمنة وشفافية كاملة في كل مرحلة.",
        },
        {
            icon: Award,
            titleFR: "Excellence Reconnue",
            titleAR: "تميز معترف به",
            descFR: "Plus de 7 ans d'expertise sur le marché immobilier d'Agadir.",
            descAR: "أكثر من 7 سنوات من الخبرة في سوق العقارات بأكادير.",
        },
        {
            icon: Clock,
            titleFR: "Réactivité Premium",
            titleAR: "استجابة متميزة",
            descFR: "Réponse garantie sous 15 minutes via WhatsApp.",
            descAR: "رد مضمون في غضون 15 دقيقة عبر واتساب.",
        },
        {
            icon: HeartHandshake,
            titleFR: "Accompagnement Personnalisé",
            titleAR: "مرافقة شخصية",
            descFR: "Un conseiller dédié pour chaque projet immobilier.",
            descAR: "مستشار مخصص لكل مشروع عقاري.",
        },
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.15, delayChildren: 0.2 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 25 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }
        }
    };

    return (
        <section className="py-20 bg-white relative overflow-hidden">
            {/* Subtle background decoration */}
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/3 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-secondary/3 rounded-full blur-3xl" />

            <div className="container mx-auto px-6 relative z-10">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="text-center mb-16"
                >
                    <h4 className="text-secondary font-bold uppercase tracking-widest mb-3 font-inter text-sm">
                        {lang === "FR" ? "Notre Engagement" : "التزامنا"}
                    </h4>
                    <h2 className="text-3xl md:text-5xl font-bold font-poppins text-primary">
                        {lang === "FR" ? "Pourquoi Sahel Immobilier ?" : "لماذا ساحل العقارية؟"}
                    </h2>
                </motion.div>

                {/* Reasons Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
                >
                    {reasons.map((reason, idx) => (
                        <motion.div
                            key={idx}
                            variants={itemVariants}
                            whileHover={{ y: -5, transition: { duration: 0.25 } }}
                            className={`group p-8 rounded-2xl bg-gradient-to-br from-white to-accent/20 border border-gray-100 hover:border-primary/20 hover:shadow-xl transition-all duration-300 ${isRTL ? "text-right" : ""}`}
                        >
                            <motion.div
                                whileHover={{ rotate: 5, scale: 1.1 }}
                                transition={{ duration: 0.25 }}
                                className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary transition-colors duration-300"
                            >
                                <reason.icon className="w-7 h-7 text-primary group-hover:text-white transition-colors duration-300" />
                            </motion.div>

                            <h3 className="text-lg font-bold font-poppins text-neutral-dark mb-2">
                                {lang === "FR" ? reason.titleFR : reason.titleAR}
                            </h3>

                            <p className="text-neutral-dark/70 text-sm leading-relaxed">
                                {lang === "FR" ? reason.descFR : reason.descAR}
                            </p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
