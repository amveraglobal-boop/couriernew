import React, { useState } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';

const WhatsAppButton = () => {
    const [hovered, setHovered] = useState(false);
    const phone = '919891064101';
    const message = encodeURIComponent('Hello Tamish Logistics! I would like to know more about your shipping and growth solutions.');
    const href = `https://wa.me/${phone}?text=${message}`;

    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with Tamish Logistics on WhatsApp"
            className="fixed bottom-5 right-5 z-50 flex items-center gap-3 md:bottom-6 md:right-6"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
        >
            <AnimatePresence>
                {hovered && (
                    <Motion.span
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 10 }}
                        transition={{ duration: 0.2 }}
                        className="hidden whitespace-nowrap rounded-full border-2 border-ink bg-surface px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-ink shadow-hard-sm md:block"
                    >
                        Chat on WhatsApp
                    </Motion.span>
                )}
            </AnimatePresence>

            <Motion.span
                whileHover={{ scale: 1.08, rotate: 4 }}
                whileTap={{ scale: 0.95 }}
                className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-ink bg-[#25D366] shadow-hard"
            >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 32 32"
                    width="30"
                    height="30"
                    fill="white"
                    aria-hidden="true"
                >
                    <path d="M16 0C7.164 0 0 7.163 0 16c0 2.822.736 5.476 2.027 7.785L0 32l8.437-2.006A15.94 15.94 0 0016 32c8.836 0 16-7.163 16-16S24.836 0 16 0zm0 29.333a13.27 13.27 0 01-6.77-1.856l-.486-.29-5.008 1.192 1.228-4.87-.318-.5A13.27 13.27 0 012.667 16C2.667 8.636 8.636 2.667 16 2.667S29.333 8.636 29.333 16 23.364 29.333 16 29.333zm7.3-9.9c-.4-.2-2.364-1.167-2.73-1.3-.366-.133-.633-.2-.9.2-.267.4-1.033 1.3-1.267 1.567-.233.267-.467.3-.867.1-.4-.2-1.688-.622-3.215-1.983-1.188-1.06-1.99-2.37-2.224-2.77-.233-.4-.025-.616.175-.816.18-.18.4-.467.6-.7.2-.233.267-.4.4-.666.133-.267.067-.5-.033-.7-.1-.2-.9-2.167-1.233-2.967-.325-.78-.655-.674-.9-.686l-.767-.013c-.267 0-.7.1-1.067.5-.366.4-1.4 1.367-1.4 3.333s1.433 3.867 1.633 4.133c.2.267 2.82 4.306 6.833 6.034.955.412 1.7.658 2.28.842.958.305 1.83.262 2.52.159.768-.115 2.364-.967 2.697-1.9.333-.933.333-1.733.233-1.9-.1-.167-.366-.267-.766-.467z" />
                </svg>
            </Motion.span>
        </a>
    );
};

export default WhatsAppButton;
