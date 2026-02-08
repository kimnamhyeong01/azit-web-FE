import { motion } from 'framer-motion';
import Button from '../components/ui/Button';

const COLUMNS = [
    {
        id: 1,
        title: "The Future of Global Exchange",
        excerpt: "How digital platforms are bridging the gap between cultures in the post-pandemic era.",
        date: "Feb 1, 2026",
        tag: "Trend"
    },
    {
        id: 2,
        title: "Networking 101 for Students",
        excerpt: "Essential tips for building meaningful connections during exchange programs.",
        date: "Jan 28, 2026",
        tag: "Guide"
    },
    {
        id: 3,
        title: "Top 10 Cities for Exchange",
        excerpt: "A curated list of the most student-friendly cities around the globe.",
        date: "Jan 15, 2026",
        tag: "Life"
    },
    {
        id: 4,
        title: "Language Learning Hacks",
        excerpt: "Speed up your language acquisition with these proven methods.",
        date: "Jan 10, 2026",
        tag: "Education"
    },
];

const Column = () => {
    return (
        <section id="column" className="py-24 bg-navy relative overflow-hidden border-t border-yellow/20">
            {/* Decorative blob */}
            <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 bg-yellow rounded-full blur-3xl opacity-10 z-0 pointer-events-none" />

            <div className="container mx-auto px-4 relative z-10">
                <div className="flex items-end justify-between mb-12">
                    <div>
                        <span className="text-yellow font-semibold tracking-wider uppercase text-sm">AZIT Insights</span>
                        <h2 className="text-4xl font-bold mt-2 text-white">Column</h2>
                    </div>
                    <div className="hidden md:block">
                        <Button className="border border-gray-600 text-gray-300 hover:bg-white/5 hover:text-white">View All</Button>
                    </div>
                </div>

                {/* Horizontal Scroll Container */}
                <div className="flex gap-6 overflow-x-auto pb-8 snap-x snap-mandatory hide-scrollbar">
                    {COLUMNS.map((col, index) => (
                        <motion.div
                            key={col.id}
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="min-w-[300px] md:min-w-[350px] bg-navy/50 p-8 rounded-2xl snap-center border border-gray-700 hover:border-yellow/50 transition-colors cursor-pointer group backdrop-blur-sm"
                        >
                            <div className="flex justify-between items-start mb-6">
                                <span className="bg-yellow text-navy px-3 py-1 rounded-full text-xs font-bold shadow-sm">{col.tag}</span>
                                <span className="text-gray-400 text-xs">{col.date}</span>
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-white group-hover:text-yellow transition-colors">{col.title}</h3>
                            <p className="text-gray-400 text-sm leading-relaxed mb-6">
                                {col.excerpt}
                            </p>
                            <div className="text-yellow font-medium text-sm flex items-center gap-1 group-hover:translate-x-2 transition-transform">
                                Read More &rarr;
                            </div>
                        </motion.div>
                    ))}

                    {/* Padding for end of scroll */}
                    <div className="min-w-[20px]" />
                </div>

                <div className="md:hidden mt-6 text-center">
                    <Button className="border border-gray-600 text-gray-300 hover:bg-white/5">View All</Button>
                </div>
            </div>
        </section>
    );
};

export default Column;
