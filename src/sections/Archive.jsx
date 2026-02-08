import { motion } from 'framer-motion';
import Button from '../components/ui/Button';

const ARCHIVE_ITEMS = [
    {
        id: 1,
        title: "정기회의 (Regular Meeting)",
        category: "Team",
        image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=600&auto=format&fit=crop",
        desc: "Weekly brainstorming and planning sessions."
    },
    {
        id: 2,
        title: "파티 (Party)",
        category: "Social",
        image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=600&auto=format&fit=crop",
        desc: "Celebrating diversity and friendship."
    },
    {
        id: 3,
        title: "위켄드 (Weekend)",
        category: "Trip",
        image: "https://images.unsplash.com/photo-1538485399081-7191377e8241?q=80&w=600&auto=format&fit=crop",
        desc: "Short getaways to explore Korea."
    },
    {
        id: 4,
        title: "미니메이트 (Mini-Mate)",
        category: "Activity",
        image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=600&auto=format&fit=crop",
        desc: "Small group exchange activities."
    },
    {
        id: 5,
        title: "스터디 (Study)",
        category: "Education",
        image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=600&auto=format&fit=crop",
        desc: "Language exchange and academic study groups."
    },
    {
        id: 6,
        title: "기업과 콜라보 (Corporate Collab)",
        category: "Business",
        image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=600&auto=format&fit=crop",
        desc: "Projects with industry leaders."
    }
];

const Archive = () => {
    return (
        <section id="archive" className="py-24 bg-navy relative border-t border-yellow/20">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold mb-4 text-white">Archive</h2>
                    <p className="text-gray-400">Activities and Memories</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                    {ARCHIVE_ITEMS.map((item, index) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -10 }}
                            className="bg-navy rounded-2xl overflow-hidden shadow-lg hover:shadow-yellow/50 transition-all border border-yellow/30 group"
                        >
                            <div className="h-48 overflow-hidden relative">
                                <div className="absolute inset-0 bg-navy/20 group-hover:bg-transparent transition-colors z-10" />
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-full h-full object-cover transition-transform hover:scale-110 duration-500"
                                />
                            </div>
                            <div className="p-6 relative z-10">
                                <span className="text-xs font-semibold text-yellow uppercase tracking-wider">{item.category}</span>
                                <h3 className="text-xl font-bold mt-2 mb-3 text-white">{item.title}</h3>
                                <p className="text-gray-400 mb-4 text-sm line-clamp-2">{item.desc}</p>
                                <a href="#" className="inline-flex items-center text-yellow font-medium hover:underline text-sm">
                                    View Details
                                </a>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="text-center">
                    <Button className="bg-slate-900 text-white hover:bg-slate-800">
                        View More
                    </Button>
                </div>
            </div>
        </section>
    );
};

export default Archive;
