"use client";

import Link from "next/link";
import Image from "next/image";
import { Facebook, Instagram, Linkedin, Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";
import { useLanguage } from "@/lib/LanguageContext";

const Footer = () => {
    const { t, lang, isRTL } = useLanguage();

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1, delayChildren: 0.2 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, ease: "easeOut" }
        }
    };

    const socialLinks = [
        { icon: Facebook, href: "#", label: "Facebook" },
        { icon: Instagram, href: "#", label: "Instagram" },
        { icon: Linkedin, href: "#", label: "LinkedIn" },
    ];

    return (
        <footer className="relative bg-gradient-to-b from-neutral-dark/95 to-neutral-dark text-white pt-20 pb-10 overflow-hidden">
            {/* Top decorative border - thin and subtle */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-white/3 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/5 rounded-full blur-3xl" />

            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16 ${isRTL ? "text-right" : ""}`}
                >
                    {/* Brand Column */}
                    <motion.div variants={itemVariants} className="lg:col-span-2">
                        <motion.div
                            initial={{ opacity: 0, y: 15 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                        >
                            <Image
                                src="/logo.png"
                                alt="Sahel Immo Logo"
                                width={250}
                                height={92}
                                className={`h-24 w-auto mb-6 brightness-0 invert ${isRTL ? "ml-auto" : ""}`}
                            />
                        </motion.div>
                        <p className="text-gray-400 max-w-md leading-relaxed mb-8">
                            {t.footer.description}
                        </p>

                        {/* Social Icons */}
                        <div className={`flex gap-4 ${isRTL ? "justify-end" : ""}`}>
                            {socialLinks.map((social, idx) => (
                                <motion.a
                                    key={idx}
                                    href={social.href}
                                    whileHover={{ y: -3, scale: 1.1, rotate: 5 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="bg-white/10 p-3.5 rounded-full hover:bg-secondary transition-all duration-300 border border-white/10 hover:border-secondary"
                                    aria-label={social.label}
                                >
                                    <social.icon size={20} />
                                </motion.a>
                            ))}
                        </div>
                    </motion.div>

                    {/* Quick Links */}
                    <motion.div variants={itemVariants}>
                        <h4 className="text-lg font-bold mb-6 font-poppins">{t.footer.navigation}</h4>
                        <ul className="space-y-4">
                            {[
                                { name: t.nav.home, href: "#" },
                                { name: t.nav.about, href: "#about" },
                                { name: t.nav.services, href: "#services" },
                                { name: t.nav.contact, href: "#contact" },
                            ].map((link, idx) => (
                                <motion.li
                                    key={idx}
                                    whileHover={{ x: isRTL ? -5 : 5 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    <a
                                        href={link.href}
                                        className="text-gray-400 hover:text-secondary transition-colors duration-300 inline-block relative group"
                                    >
                                        {link.name}
                                        <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-secondary transition-all duration-300 group-hover:w-full" />
                                    </a>
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* Contact Info */}
                    <motion.div variants={itemVariants}>
                        <h4 className="text-lg font-bold mb-6 font-poppins">{t.nav.contact}</h4>
                        <ul className="space-y-5">
                            <motion.li
                                whileHover={{ x: isRTL ? -3 : 3 }}
                                className={`flex items-start gap-3 ${isRTL ? "flex-row-reverse" : ""}`}
                            >
                                <Phone size={18} className="text-secondary mt-1 flex-shrink-0" />
                                <span className="text-gray-400">+212 6 00 00 00 00</span>
                            </motion.li>
                            <motion.li
                                whileHover={{ x: isRTL ? -3 : 3 }}
                                className={`flex items-start gap-3 ${isRTL ? "flex-row-reverse" : ""}`}
                            >
                                <Mail size={18} className="text-secondary mt-1 flex-shrink-0" />
                                <span className="text-gray-400">contact@sahel-immobilier.ma</span>
                            </motion.li>
                            <motion.li
                                whileHover={{ x: isRTL ? -3 : 3 }}
                                className={`flex items-start gap-3 ${isRTL ? "flex-row-reverse" : ""}`}
                            >
                                <MapPin size={18} className="text-secondary mt-1 flex-shrink-0" />
                                <span className="text-gray-400">Av. Hassan II<br />Agadir 80000, Maroc</span>
                            </motion.li>
                        </ul>

                        {/* WhatsApp CTA */}
                        <motion.a
                            href="https://wa.me/212600000000"
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.02, boxShadow: "0 0 20px rgba(34, 197, 94, 0.4)" }}
                            whileTap={{ scale: 0.98 }}
                            className={`mt-6 inline-flex items-center gap-2 bg-green-600 text-white px-5 py-2.5 rounded-full font-semibold text-sm hover:bg-green-700 transition-all duration-300 ${isRTL ? "flex-row-reverse" : ""}`}
                        >
                            <MessageCircle size={18} />
                            WhatsApp
                        </motion.a>
                    </motion.div>
                </motion.div>

                {/* Bottom Bar */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5, duration: 0.6 }}
                    className="pt-8 border-t border-white/10"
                >
                    <div className={`flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 text-sm ${isRTL ? "md:flex-row-reverse" : ""}`}>
                        <p>&copy; {new Date().getFullYear()} {t.footer.copyright}</p>
                        <div className={`flex gap-8 ${isRTL ? "flex-row-reverse" : ""}`}>
                            <a href="#" className="hover:text-secondary transition-colors duration-300 relative group">
                                {t.footer.legal}
                                <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-secondary transition-all duration-300 group-hover:w-full" />
                            </a>
                            <a href="#" className="hover:text-secondary transition-colors duration-300 relative group">
                                {t.footer.privacy}
                                <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-secondary transition-all duration-300 group-hover:w-full" />
                            </a>
                        </div>
                    </div>
                </motion.div>
            </div>
        </footer>
    );
};

export default Footer;
