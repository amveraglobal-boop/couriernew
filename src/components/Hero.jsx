import React from 'react';
import { motion as Motion } from 'framer-motion';
import { ArrowRight, Phone, PackageCheck, Clock, MapPin, Globe2, Headset, Cpu } from 'lucide-react';

const uniqueServices = [
    { icon: PackageCheck, title: '22 Courier Partners', detail: 'Reaching 26,000+ pin codes' },
    { icon: Clock, title: '15 & 30 Days Post-Paid Billing', detail: 'For eligible businesses' },
    { icon: Headset, title: 'Dedicated Relationship Manager', detail: 'Your single point of contact' },
    { icon: Cpu, title: 'Logistics & Technology in One Place', detail: 'Shipping, cross-border, ERP & growth' },
];

const Hero = () => {
    return (
        <section id="home" className="relative overflow-hidden bg-paper">
            {/* Poster-style decorations */}
            <div className="dot-grid pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
            <div className="pointer-events-none absolute -right-24 top-24 h-72 w-72 rounded-full bg-accent/20 blur-3xl md:h-96 md:w-96" aria-hidden="true" />
            <div className="pointer-events-none absolute -left-24 bottom-16 h-56 w-56 rounded-full border-[20px] border-accent/10" aria-hidden="true" />

            <div className="container relative grid items-center gap-14 pb-36 pt-32 md:pb-44 md:pt-40 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8">
                <div>
                    <Motion.span
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="badge-pill"
                    >
                        <span className="h-2 w-2 animate-pulse rounded-full bg-accent" aria-hidden="true" />
                        Pan-India · Cross-Border · Tech · Growth
                    </Motion.span>

                    <Motion.h1
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.08 }}
                        className="mt-6 font-display text-[2.4rem] uppercase leading-[1.03] tracking-tight sm:text-5xl lg:text-[3.5rem] xl:text-[4rem]"
                    >
                        Helping <span className="text-accent">2000 Sellers</span> and{' '}
                        <span className="text-accent">150+ Corporates</span> reach their goals.
                    </Motion.h1>

                    <Motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.16 }}
                        className="mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg"
                    >
                        From 26,000+ pin codes across India to 220+ countries worldwide — Tamish Logistics brings
                        shipping, cross-border, technology and marketing under one roof, so you can focus on growing
                        your business.
                    </Motion.p>

                    <Motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.24 }}
                        className="mt-8 flex flex-col gap-4 sm:flex-row"
                    >
                        <a href="#services" className="btn-primary">
                            Explore Our Solutions <ArrowRight size={18} />
                        </a>
                        <a href="#contact" className="btn-outline">
                            <Phone size={18} /> Talk to Our Team
                        </a>
                    </Motion.div>

                    <Motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.32 }}
                        className="mt-10"
                    >
                        <p className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-muted">
                            <span className="h-2 w-2 bg-accent" aria-hidden="true" />
                            Unique Services
                        </p>
                        <div className="mt-4 grid gap-3 sm:grid-cols-2">
                            {uniqueServices.map(({ icon: Icon, title, detail }, index) => (
                                <Motion.div
                                    key={title}
                                    initial={{ opacity: 0, y: 16 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: 0.38 + index * 0.08 }}
                                    className="group flex items-start gap-3 rounded-xl border-2 border-ink bg-surface px-4 py-3.5 shadow-hard-sm transition-all duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-hard"
                                >
                                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border-2 border-ink bg-accent text-night transition-transform duration-300 group-hover:-rotate-6">
                                        <Icon size={18} aria-hidden="true" />
                                    </span>
                                    <span className="min-w-0">
                                        <span className="block font-heading text-sm font-extrabold uppercase leading-tight tracking-wide">
                                            {title}
                                        </span>
                                        <span className="mt-0.5 block text-[11px] font-medium leading-snug text-muted">
                                            {detail}
                                        </span>
                                    </span>
                                </Motion.div>
                            ))}
                        </div>
                    </Motion.div>
                </div>

                {/* Sticker emblem cluster */}
                <Motion.div
                    initial={{ opacity: 0, scale: 0.92, rotate: 4 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    transition={{ duration: 0.7, delay: 0.15 }}
                    className="relative mx-auto hidden w-full max-w-md lg:block"
                >
                    <div className="relative flex justify-center py-10">
                        {/* Pin codes chip */}
                        <div className="absolute left-0 top-0 z-10 -rotate-6 rounded-xl border-2 border-ink bg-surface px-4 py-3 shadow-hard">
                            <div className="flex items-center gap-2.5">
                                <MapPin size={18} className="text-accent" />
                                <div>
                                    <p className="font-display text-lg leading-none">26,000+</p>
                                    <p className="mt-1 font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-muted">
                                        Pin codes
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Main sticker */}
                        <div className="relative flex aspect-square w-72 items-center justify-center rounded-full border-[3px] border-ink bg-accent text-night shadow-hard xl:w-80">
                            <div className="absolute inset-3 rounded-full border-2 border-dashed border-night/60" aria-hidden="true" />
                            <div className="relative flex flex-col items-center px-8 text-center">
                                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.3em]">
                                    Est. · India
                                </span>
                                <span className="mt-2 font-display text-5xl leading-none xl:text-6xl">TAMISH</span>
                                <span className="mt-1 font-heading text-lg font-black uppercase tracking-[0.28em]">
                                    Logistics
                                </span>
                                <span className="my-3 h-0.5 w-20 bg-night" aria-hidden="true" />
                                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.22em]">
                                    Ship · Scale · Grow
                                </span>
                            </div>
                        </div>

                        {/* Countries chip */}
                        <div className="absolute bottom-0 right-0 z-10 rotate-6 rounded-xl border-2 border-ink bg-night px-4 py-3 text-cream shadow-hard-accent">
                            <div className="flex items-center gap-2.5">
                                <Globe2 size={18} className="text-accent" />
                                <div>
                                    <p className="font-display text-lg leading-none">220+</p>
                                    <p className="mt-1 font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-cream/70">
                                        Countries
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </Motion.div>
            </div>
        </section>
    );
};

export default Hero;
