"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useLanguage } from "@/lib/LanguageContext";

const properties = [
    {
        id: 1,
        image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=800&auto=format&fit=crop",
        titleFR: "Villa Marina Premium",
        titleAR: "فيلا مارينا الفاخرة",
        priceFR: "À partir de 2.8M MAD",
        priceAR: "ابتداءً من 2.8 مليون درهم",
        location: "Marina Agadir",
    },
    {
        id: 2,
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=800&auto=format&fit=crop",
        titleFR: "Appartement Vue Océan",
        titleAR: "شقة بإطلالة على المحيط",
        priceFR: "À partir de 1.5M MAD",
        priceAR: "ابتداءً من 1.5 مليون درهم",
        location: "Corniche Agadir",
    },
    {
        id: 3,
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop",
        titleFR: "Penthouse Exclusif",
        titleAR: "بنتهاوس حصري",
        priceFR: "À partir de 4.2M MAD",
        priceAR: "ابتداءً من 4.2 مليون درهم",
        location: "Taghazout Bay",
    },
];

const FeaturedProperties = () => {
    const { lang, isRTL } = useLanguage();

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2, delayChildren: 0.1 }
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
        <section className="py-20 bg-accent/20 relative overflow-hidden">
            {/* Top curved divider */}
            <div className="absolute top-0 left-0 right-0 h-20 bg-white">
                <svg viewBox="0 0 1440 100" className="absolute bottom-0 w-full h-20" preserveAspectRatio="none">
                    <path fill="#F5F5DC" fillOpacity="0.2" d="M0,50 C360,100 1080,0 1440,50 L1440,100 L0,100 Z" />
                </svg>
            </div>

            <div className="container mx-auto px-6 pt-10">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <h4 className="text-secondary font-bold uppercase tracking-widest mb-3 font-inter text-sm">
                        {lang === "FR" ? "Sélection Exclusive" : "اختيار حصري"}
                    </h4>
                    <h2 className="text-3xl md:text-5xl font-bold font-poppins text-primary mb-4">
                        {lang === "FR" ? "Propriétés d'Exception" : "عقارات استثنائية"}
                    </h2>
                    <p className="text-neutral-dark/70 text-lg max-w-2xl mx-auto">
                        {lang === "FR"
                            ? "Découvrez notre collection de biens immobiliers haut de gamme, sélectionnés pour leur excellence."
                            : "اكتشف مجموعتنا من العقارات الفاخرة المختارة لتميزها."
                        }
                    </p>
                </motion.div>

                {/* Property Cards */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    {properties.map((property) => (
                        <motion.div
                            key={property.id}
                            variants={cardVariants}
                            whileHover={{ y: -10, transition: { duration: 0.3 } }}
                            className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer"
                        >
                            {/* Image */}
                            <div className="relative h-64 overflow-hidden">
                                <img
                                    src={property.image}
                                    alt={lang === "FR" ? property.titleFR : property.titleAR}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                {/* Location badge */}
                                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-primary">
                                    {property.location}
                                </div>
                            </div>

                            {/* Content */}
                            <div className={`p-6 ${isRTL ? "text-right" : ""}`}>
                                <h3 className="text-xl font-bold font-poppins text-neutral-dark mb-2 group-hover:text-primary transition-colors duration-300">
                                    {lang === "FR" ? property.titleFR : property.titleAR}
                                </h3>
                                <p className="text-secondary font-bold text-lg">
                                    {lang === "FR" ? property.priceFR : property.priceAR}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* View All CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5, duration: 0.6 }}
                    className="text-center mt-12"
                >
                    <motion.a
                        whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(26, 35, 126, 0.3)" }}
                        whileTap={{ scale: 0.97 }}
                        href="#contact"
                        className="inline-block bg-primary text-white px-10 py-4 rounded-full font-bold shadow-lg hover:bg-primary/90 transition-all duration-300"
                    >
                        {lang === "FR" ? "Voir Toutes les Propriétés" : "عرض جميع العقارات"}
                    </motion.a>
                </motion.div>
            </div>

            {/* Bottom curved divider */}
            <div className="absolute bottom-0 left-0 right-0">
                <svg viewBox="0 0 1440 60" className="w-full h-16" preserveAspectRatio="none">
                    <path fill="#ffffff" d="M0,30 C480,60 960,0 1440,30 L1440,60 L0,60 Z" />
                </svg>
            </div>
        </section>
    );
};

export default FeaturedProperties;
