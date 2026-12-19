import React from 'react';
import { motion as Motion } from 'framer-motion';

const Reveal = ({ children, delay = 0, y = 24, className = '' }) => (
    <Motion.div
        initial={{ opacity: 0, y }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
        className={className}
    >
        {children}
    </Motion.div>
);

export default Reveal;
