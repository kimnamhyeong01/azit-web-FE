import { motion } from 'framer-motion';
import Button from '../components/ui/Button';
import { Mail, MapPin, Phone } from 'lucide-react';

const Contact = () => {
    return (
        <section id="contact" className="py-24 bg-navy text-white relative border-t border-yellow/20">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

                    {/* Text Content */}
                    <div className="flex flex-col justify-center">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-4xl md:text-5xl font-bold mb-6"
                        >
                            Ready to <span className="text-yellow">Join Us?</span>
                        </motion.h2>
                        <p className="text-gray-400 text-lg mb-10 max-w-md">
                            Whether you have questions about our programs or want to partner with us, we are here to help.
                        </p>

                        <div className="space-y-6 mb-10">
                            <div className="flex items-center gap-4 text-gray-300">
                                <div className="w-12 h-12 bg-navy-light border border-yellow/30 rounded-full flex items-center justify-center text-yellow">
                                    <Mail size={20} />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Email Us</p>
                                    <p className="font-medium text-white">contact@azit-club.com</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4 text-gray-300">
                                <div className="w-12 h-12 bg-navy-light border border-yellow/30 rounded-full flex items-center justify-center text-yellow">
                                    <MapPin size={20} />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Visit Us</p>
                                    <p className="font-medium text-white">Seoul, South Korea</p>
                                </div>
                            </div>
                        </div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                        >
                            <Button className="bg-yellow hover:bg-yellow/90 text-navy font-bold px-8 py-4 text-lg">
                                Send Inquiry
                            </Button>
                        </motion.div>
                    </div>

                    {/* Map Placeholder */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="relative h-[400px] bg-navy-light rounded-2xl overflow-hidden border border-yellow/30"
                    >
                        {/* Simple Map UI Simulation */}
                        <div className="absolute inset-0 bg-[#0a2a66] opacity-60" />
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                            <div className="relative">
                                <div className="w-4 h-4 bg-yellow rounded-full animate-ping absolute inset-0" />
                                <div className="w-4 h-4 bg-yellow rounded-full relative z-10 border-2 border-navy" />
                            </div>
                        </div>
                        <div className="absolute bottom-6 left-6 bg-navy text-white p-4 rounded-lg shadow-lg max-w-[200px] border border-yellow/20">
                            <p className="font-bold text-sm text-yellow">AZIT HQ</p>
                            <p className="text-xs text-gray-400 mt-1">123 Global Way, Seoul</p>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default Contact;
