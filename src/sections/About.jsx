import { motion } from 'framer-motion';
import Button from '../components/ui/Button';

const PARTNERS = [
    { name: "Samsung Galaxy", src: "/samsung.png" },
    { name: "Red Bull", src: "/redbull.png" },
    { name: "KT&G", src: "/ktng.png" },
    { name: "Notion", src: "/notion.png" },
    { name: "Inha Startup", src: "/inha.png" }
];

// Duplicate the list to create seamless loop
const SLIDER_CONTENT = [...PARTNERS, ...PARTNERS, ...PARTNERS, ...PARTNERS];

const About = () => {
    return (
        <section id="about" className="py-24 bg-navy overflow-hidden border-t border-yellow/20">
            <div className="container mx-auto px-4 mb-16 text-center">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl font-bold mb-4 text-white"
                >
                    Our Partners
                </motion.h2>
                <p className="text-gray-400 max-w-2xl mx-auto">
                    We collaborate with top-tier global companies to provide the best experiences.
                </p>
            </div>

            {/* Infinite Slider */}
            <div className="relative w-full overflow-hidden mb-16 bg-navy/50 py-12">
                <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-navy to-transparent z-10" />
                <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-navy to-transparent z-10" />

                <motion.div
                    className="flex gap-16 w-max"
                    animate={{ x: ["0%", "-33.33%"] }}
                    transition={{
                        duration: 20,
                        ease: "linear",
                        repeat: Infinity
                    }}
                >
                    {SLIDER_CONTENT.map((partner, index) => (
                        <div key={index} className="flex items-center justify-center min-w-[200px] h-24 px-6 bg-white/5 rounded-xl border border-white/10 hover:border-yellow/30 transition-all">
                            <img
                                src={partner.src}
                                alt={partner.name}
                                className="h-12 w-auto max-w-[150px] object-contain transition-all duration-300 transform hover:scale-110"
                            />
                        </div>
                    ))}
                </motion.div>
            </div>

            <div className="text-center">
                <Button className="border-2 border-yellow text-yellow hover:bg-yellow hover:text-navy font-bold">
                    View More
                </Button>
            </div>
        </section>
    );
};

export default About;
