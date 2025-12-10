import Navbar from "@/components/ui/Navbar";
import Hero from "@/components/ui/Hero";
import WhyChooseUs from "@/components/ui/WhyChooseUs";
import AboutSection from "@/components/ui/AboutSection";
import FeaturedProperties from "@/components/ui/FeaturedProperties";
import ServicesCards from "@/components/ui/ServicesCards";
import TrustStats from "@/components/ui/TrustStats";
import ContactSection from "@/components/ui/ContactSection";
import Footer from "@/components/ui/Footer";

export default function Home() {
    return (
        <main className="min-h-screen overflow-x-hidden">
            <Navbar />
            <Hero />
            <div className="relative z-20">
                <WhyChooseUs />
                <AboutSection />
                <FeaturedProperties />
                <ServicesCards />
                <TrustStats />
                <ContactSection />
            </div>
            <Footer />
        </main>
    );
}
