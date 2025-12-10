"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

const ContactSection = () => {
    const { t, lang, isRTL } = useLanguage();
    const phoneNumber = "+212600000000";
    const whatsappLink = `https://wa.me/${phoneNumber.replace(/\+/g, '')}`;

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.15, delayChildren: 0.1 }
        }
    };

    const cardVariants = {
        hidden: { opacity: 0, y: 40 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }
        }
    };

    return (
        <section id="contact" className="py-24 md:py-32 bg-white relative overflow-hidden">
            {/* Background Decorations */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-secondary/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

            <div className="container mx-auto px-6 relative z-10">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <h4 className="text-secondary font-bold uppercase tracking-widest mb-3 font-inter text-sm">{t.contact.subtitle}</h4>
                    <h2 className="text-3xl md:text-5xl font-bold font-poppins text-primary mb-4">{t.contact.title}</h2>
                    <p className="text-neutral-dark/70 text-lg max-w-xl mx-auto">
                        {t.contact.description}
                    </p>
                </motion.div>

                {/* Contact Cards */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto"
                >
                    {/* WhatsApp Card */}
                    <motion.a
                        href={whatsappLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        variants={cardVariants}
                        whileHover={{
                            y: -8,
                            boxShadow: "0 20px 40px rgba(34, 197, 94, 0.3)",
                            transition: { duration: 0.3 }
                        }}
                        className="bg-gradient-to-br from-green-500 to-green-600 p-8 rounded-3xl shadow-xl text-white cursor-pointer group md:col-span-2 lg:col-span-1"
                    >
                        <div className={`flex items-center gap-4 mb-6 ${isRTL ? "flex-row-reverse" : ""}`}>
                            <motion.div
                                whileHover={{ rotate: 10, scale: 1.1 }}
                                className="bg-white/20 p-4 rounded-2xl backdrop-blur-sm"
                            >
                                <MessageCircle size={32} />
                            </motion.div>
                            <div className={isRTL ? "text-right" : ""}>
                                <h3 className="font-bold text-xl font-poppins">{t.contact.whatsapp.title}</h3>
                                <p className="text-white/80 text-sm">{t.contact.whatsapp.subtitle}</p>
                            </div>
                        </div>
                        <p className={`text-white/90 mb-6 ${isRTL ? "text-right" : ""}`}>{t.contact.whatsapp.description}</p>
                        <div className={`flex items-center text-white font-semibold gap-2 group-hover:gap-3 transition-all ${isRTL ? "flex-row-reverse" : ""}`}>
                            {t.contact.whatsapp.cta} <span className="text-xl">{isRTL ? "←" : "→"}</span>
                        </div>
                    </motion.a>

                    {/* Phone Card */}
                    <motion.a
                        href={`tel:${phoneNumber}`}
                        variants={cardVariants}
                        whileHover={{
                            y: -8,
                            boxShadow: "0 20px 40px rgba(26, 35, 126, 0.2)",
                            transition: { duration: 0.3 }
                        }}
                        className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100 cursor-pointer group"
                    >
                        <div className={`flex items-center gap-4 mb-6 ${isRTL ? "flex-row-reverse" : ""}`}>
                            <motion.div
                                whileHover={{ rotate: -10, scale: 1.1 }}
                                className="bg-primary/10 p-4 rounded-2xl text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300"
                            >
                                <Phone size={32} />
                            </motion.div>
                            <div className={isRTL ? "text-right" : ""}>
                                <h3 className="font-bold text-xl font-poppins text-neutral-dark">{t.contact.phone.title}</h3>
                                <p className="text-neutral-dark/60 text-sm">{t.contact.phone.subtitle}</p>
                            </div>
                        </div>
                        <p className={`text-2xl font-bold text-primary font-poppins mb-2 ${isRTL ? "text-right" : ""}`} dir="ltr">+212 6 00 00 00 00</p>
                        <p className={`text-neutral-dark/70 ${isRTL ? "text-right" : ""}`}>{t.contact.phone.availability}</p>
                    </motion.a>

                    {/* Email Card */}
                    <motion.a
                        href="mailto:contact@sahel-immobilier.ma"
                        variants={cardVariants}
                        whileHover={{
                            y: -8,
                            boxShadow: "0 20px 40px rgba(211, 47, 47, 0.2)",
                            transition: { duration: 0.3 }
                        }}
                        className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100 cursor-pointer group"
                    >
                        <div className={`flex items-center gap-4 mb-6 ${isRTL ? "flex-row-reverse" : ""}`}>
                            <motion.div
                                whileHover={{ rotate: 10, scale: 1.1 }}
                                className="bg-secondary/10 p-4 rounded-2xl text-secondary group-hover:bg-secondary group-hover:text-white transition-all duration-300"
                            >
                                <Mail size={32} />
                            </motion.div>
                            <div className={isRTL ? "text-right" : ""}>
                                <h3 className="font-bold text-xl font-poppins text-neutral-dark">{t.contact.email.title}</h3>
                                <p className="text-neutral-dark/60 text-sm">{t.contact.email.subtitle}</p>
                            </div>
                        </div>
                        <p className={`text-lg font-semibold text-neutral-dark mb-2 ${isRTL ? "text-right" : ""}`}>contact@sahel-immobilier.ma</p>
                        <p className={`text-neutral-dark/70 ${isRTL ? "text-right" : ""}`}>{t.contact.email.responseTime}</p>
                    </motion.a>
                </motion.div>

                {/* Location */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                    className="mt-16 text-center"
                >
                    <motion.div
                        whileHover={{ scale: 1.02 }}
                        className={`inline-flex items-center gap-3 bg-accent/50 px-8 py-4 rounded-full shadow-md border border-accent ${isRTL ? "flex-row-reverse" : ""}`}
                    >
                        <MapPin className="text-primary" size={22} />
                        <span className="text-neutral-dark font-medium">Av. Hassan II, Agadir 80000, Maroc</span>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default ContactSection;
