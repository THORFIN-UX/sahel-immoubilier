"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, Globe } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/lib/LanguageContext";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const { lang, setLang, t, isRTL } = useLanguage();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: t.nav.home, href: "/" },
        { name: t.nav.about, href: "#about" },
        { name: t.nav.services, href: "#services" },
        { name: t.nav.contact, href: "#contact" },
    ];

    const toggleLanguage = () => setLang(lang === "FR" ? "AR" : "FR");

    // Staggered animation variants
    const navVariants = {
        hidden: { opacity: 0, y: -20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
                ease: [0.25, 0.46, 0.45, 0.94],
                staggerChildren: 0.1,
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: -10 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.4, ease: "easeOut" }
        }
    };

    return (
        <motion.nav
            initial="hidden"
            animate="visible"
            variants={navVariants}
            className={cn(
                "fixed w-full z-50 transition-all duration-500 left-0 top-0",
                scrolled
                    ? "bg-white/85 backdrop-blur-xl shadow-md border-b border-gray-200/50 py-3"
                    : "bg-white/5 backdrop-blur-md border-b border-white/10 py-5"
            )}
        >
            <div className="container mx-auto px-4 md:px-8 flex justify-between items-center">
                {/* Logo with micro-animation */}
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
                >
                    <Link href="/" className="z-50 block">
                        <Image
                            src="/logo.png"
                            alt="Sahel Immo Logo"
                            width={230}
                            height={80}
                            className={cn(
                                "h-16 md:h-[72px] w-auto transition-all duration-300 hover:scale-[1.02]",
                                scrolled ? "" : "brightness-0 invert"
                            )}
                            priority
                        />
                    </Link>
                </motion.div>

                {/* Desktop Nav */}
                <motion.div
                    variants={itemVariants}
                    className={cn("hidden md:flex items-center", isRTL ? "space-x-reverse space-x-8" : "space-x-8")}
                >
                    {navLinks.map((link, idx) => (
                        <motion.div
                            key={link.name}
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 + idx * 0.1, duration: 0.4 }}
                        >
                            <Link
                                href={link.href}
                                className={cn(
                                    "relative font-medium transition-colors hover:text-secondary group",
                                    scrolled ? "text-neutral-dark" : "text-white/90"
                                )}
                            >
                                {link.name}
                                {/* Animated underline */}
                                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-secondary transition-all duration-300 group-hover:w-full" />
                            </Link>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Actions (Lang + CTA) */}
                <motion.div
                    variants={itemVariants}
                    className={cn("hidden md:flex items-center", isRTL ? "space-x-reverse space-x-8" : "space-x-5")}
                >
                    <motion.button
                        whileHover={{ scale: 1.05, rotate: 3 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={toggleLanguage}
                        className={cn(
                            "flex items-center gap-2 border px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300",
                            scrolled
                                ? "border-primary/30 text-primary hover:bg-primary hover:text-white hover:border-primary"
                                : "border-white/30 text-white hover:bg-white/20 hover:border-white/50"
                        )}
                    >
                        <Globe size={16} className="transition-transform duration-300 group-hover:rotate-12" />
                        <span>{lang === "FR" ? "العربية" : "Français"}</span>
                    </motion.button>

                    <motion.a
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.5, duration: 0.4 }}
                        whileHover={{
                            scale: 1.05,
                            boxShadow: "0 0 20px rgba(211, 47, 47, 0.4)",
                            transition: { duration: 0.25 }
                        }}
                        whileTap={{ scale: 0.97 }}
                        href="https://wa.me/212600000000"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn(
                            "bg-secondary text-white px-7 py-3 rounded-full font-bold shadow-lg hover:bg-red-700 transition-all duration-300",
                            isRTL ? "mr-3" : ""
                        )}
                    >
                        {t.nav.reserve}
                    </motion.a>
                </motion.div>

                {/* Mobile Menu Button */}
                <motion.button
                    variants={itemVariants}
                    className="md:hidden z-50"
                    onClick={() => setIsOpen(!isOpen)}
                    whileTap={{ scale: 0.9 }}
                >
                    {isOpen ? (
                        <X size={32} className="text-secondary" />
                    ) : (
                        <Menu size={32} className={scrolled ? "text-primary" : "text-white"} />
                    )}
                </motion.button>
            </div>

            {/* Mobile Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="absolute top-0 left-0 w-full h-screen bg-white/95 backdrop-blur-xl flex flex-col items-center justify-center space-y-8"
                    >
                        {navLinks.map((link, idx) => (
                            <motion.div
                                key={link.name}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1 }}
                            >
                                <Link
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className="text-2xl font-poppins font-semibold text-neutral-dark hover:text-primary transition-colors"
                                >
                                    {link.name}
                                </Link>
                            </motion.div>
                        ))}

                        <div className="flex flex-col items-center space-y-4 mt-8">
                            <button
                                onClick={toggleLanguage}
                                className="flex items-center gap-2 border-primary border px-5 py-3 rounded-full text-primary font-bold"
                            >
                                <Globe size={20} />
                                <span>{lang === "FR" ? "العربية" : "Français"}</span>
                            </button>

                            <a
                                href="https://wa.me/212600000000"
                                className="bg-secondary text-white px-10 py-4 rounded-full text-xl font-bold shadow-xl"
                            >
                                {t.nav.contactUs}
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
};

export default Navbar;
