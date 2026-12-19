import React from 'react';
import Reveal from './Reveal';

const SectionHeader = ({ tag, number, title, description, align = 'left', light = false, className = '' }) => {
    const alignment = align === 'center' ? 'items-center text-center mx-auto' : 'items-start text-left';
    const mutedText = light ? 'text-cream/70' : 'text-muted';
    const numberColor = light ? 'text-cream/50' : 'text-muted';

    return (
        <Reveal className={`flex flex-col gap-4 ${alignment} ${className}`}>
            <div className="flex items-center gap-3">
                {number && (
                    <span className={`font-mono text-xs font-bold md:text-sm ${numberColor}`}>{number}</span>
                )}
                <span className="section-tag">
                    <span className="h-2 w-2 bg-accent" aria-hidden="true" />
                    [{tag}]
                </span>
            </div>
            <h2 className={`max-w-4xl font-display text-3xl uppercase leading-[1.08] tracking-tight sm:text-4xl lg:text-5xl ${light ? 'text-cream' : ''}`}>
                {title}
            </h2>
            {description && (
                <p className={`max-w-2xl text-base leading-relaxed md:text-lg ${mutedText} ${align === 'center' ? 'mx-auto' : ''}`}>
                    {description}
                </p>
            )}
        </Reveal>
    );
};

export default SectionHeader;
