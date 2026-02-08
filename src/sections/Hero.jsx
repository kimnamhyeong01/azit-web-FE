import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../components/ui/Button';
import { ArrowRight } from 'lucide-react';

const SLIDES = [
    "/slide1.jpeg",
    "/slide2.jpeg",
    "/slide3.jpeg"
];

const Hero = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
        }, 3000);
        return () => clearInterval(timer);
    }, []);

    return (
        <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden bg-slate-900 text-white">
            {/* Background Slider */}
            <AnimatePresence mode="popLayout">
                <motion.div
                    key={currentSlide}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1 }}
                    className="absolute inset-0 z-0"
                >
                    <img
                        src={SLIDES[currentSlide]}
                        alt="Hero Background"
                        className="w-full h-full object-cover opacity-60"
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-900/50 via-slate-900/50 to-black/80" />
                </motion.div>
            </AnimatePresence>

            {/* Decorative Circles - Kept for extra atmosphere if desired, or remove if too cluttered. Keeping for now but lowering opacity */}
            <motion.div
                animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
                transition={{ duration: 8, repeat: Infinity }}
                className="absolute top-1/4 -left-20 w-96 h-96 bg-primary rounded-full blur-[128px] opacity-20 z-0"
            />

            <div className="relative z-10 container mx-auto px-4 text-center">
                <motion.h1
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8 }}
                    className="text-5xl md:text-7xl font-bold mb-6 tracking-tight text-white"
                >
                    Connect Globally, <br />
                    <span className="text-yellow">Grow Locally</span>
                </motion.h1>

                <motion.p
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-xl md:text-2xl text-slate-300 mb-10 max-w-2xl mx-auto"
                >
                    Expand your horizons with AZIT, the premier international exchange community.
                </motion.p>

                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                >
                    <Button className="bg-primary hover:bg-primary-dark text-white flex items-center gap-2 mx-auto">
                        View More <ArrowRight size={20} />
                    </Button>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
