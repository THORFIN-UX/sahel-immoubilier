"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Key, Home, ArrowRight } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

const ServicesCards = () => {
    const { t, lang, isRTL } = useLanguage();

    const services = [
        {
            title: t.services.rental.title,
            description: t.services.rental.description,
            icon: Key,
            image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=2000&auto=format&fit=crop",
            color: "bg-primary",
            gradient: "from-primary/90 to-primary/70",
        },
        {
            title: t.services.sales.title,
            description: t.services.sales.description,
            icon: Home,
            image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=2000&auto=format&fit=crop",
            color: "bg-secondary",
            gradient: "from-secondary/90 to-secondary/70",
        },
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2, delayChildren: 0.1 }
        }
    };

    const cardVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }
        }
    };

    return (
        <section id="services" className="py-24 bg-accent/30 relative">
            <div className="container mx-auto px-6">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <h4 className="text-secondary font-bold uppercase tracking-widest mb-3 font-inter text-sm">
                        {lang === "FR" ? "Ce Que Nous Offrons" : "ما نقدمه"}
                    </h4>
                    <h2 className="text-3xl md:text-5xl font-bold font-poppins text-primary mb-4">{t.services.title}</h2>
                    <p className="text-neutral-dark/70 text-lg max-w-2xl mx-auto">
                        {t.services.subtitle}
                    </p>
                </motion.div>

                {/* Cards */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl mx-auto"
                >
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            variants={cardVariants}
                            whileHover={{ y: -8, transition: { duration: 0.3 } }}
                            className="group relative h-[450px] rounded-3xl overflow-hidden shadow-xl cursor-pointer"
                        >
                            {/* Background Image */}
                            <div
                                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                                style={{ backgroundImage: `url(${service.image})` }}
                            />

                            {/* Gradient Overlay */}
                            <div className={`absolute inset-0 bg-gradient-to-t ${service.gradient} opacity-0 group-hover:opacity-90 transition-all duration-500`} />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />

                            {/* Content */}
                            <div className={`absolute bottom-0 ${isRTL ? "right-0 text-right" : "left-0"} w-full p-10`}>
                                <motion.div
                                    className={`inline-flex p-5 rounded-2xl mb-5 ${service.color} text-white shadow-xl`}
                                    whileHover={{ rotate: 5, scale: 1.1, transition: { duration: 0.3 } }}
                                >
                                    <service.icon size={36} />
                                </motion.div>

                                <h3 className="text-3xl font-bold text-white mb-3 font-poppins">{service.title}</h3>

                                <p className="text-gray-200 text-lg mb-6 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                                    {service.description}
                                </p>

                                <motion.div
                                    className={`flex items-center text-white font-semibold gap-2 ${isRTL ? "flex-row-reverse" : ""}`}
                                    whileHover={{ x: isRTL ? -5 : 5, transition: { duration: 0.2 } }}
                                >
                                    {t.services.learnMore}
                                    <ArrowRight size={18} className={isRTL ? "rotate-180" : ""} />
                                </motion.div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default ServicesCards;
