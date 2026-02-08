import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_ITEMS = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Archive', href: '#archive' },
    { name: 'Column', href: '#column' },
    { name: 'Contact', href: '#contact' },
];

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-navy/90 backdrop-blur-md border-b border-yellow/20 py-4' : 'bg-transparent py-6'
                }`}
        >
            <div className="container mx-auto px-6 relative flex items-center h-20">
                {/* Logo - Aligned Left (1.5x larger) */}
                <a href="#home" className="flex items-center gap-2 relative z-20">
                    <img src="/azit logo.png" alt="AZIT Logo" className="h-24 w-auto object-contain" />
                </a>

                {/* Desktop Menu - Absolutely Centered */}
                <div className="hidden md:flex items-center gap-12 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                    {NAV_ITEMS.map((item) => (
                        <a
                            key={item.name}
                            href={item.href}
                            className="relative text-sm font-medium tracking-wide text-gray-300 transition-colors hover:text-yellow group"
                        >
                            {item.name}
                            <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-yellow transition-all duration-300 group-hover:w-full" />
                        </a>
                    ))}
                </div>

                {/* Mobile Menu Toggle (Placeholder) */}
                <div className="md:hidden ml-auto">
                    {/* Add mobile menu implementation if needed later */}
                </div>
            </div>
        </motion.nav>
    );
};

export default Navbar;
