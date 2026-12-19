import React from 'react';
import { ShieldCheck, Zap, TrendingUp, Building2 } from 'lucide-react';
import SectionHeader from './SectionHeader';
import Reveal from './Reveal';

const features = [
    { title: 'Unified Domestic Shipping', description: 'Parcels, cargo, metro and fulfilment — one window for it all.', icon: Zap },
    { title: 'Tech-Driven Efficiency', description: 'Real-time visibility and automated processes reduce errors and delays.', icon: TrendingUp },
    { title: 'Scalable Infrastructure', description: '22 courier partners and a robust network ready for your volume.', icon: ShieldCheck },
];

const WhyChooseUs = () => {
    return (
        <section id="about" className="section-pad relative overflow-hidden bg-paper">
            <div className="container">
                <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
                    <Reveal className="relative mb-6 lg:mb-0">
                        <div className="absolute -left-4 -top-4 h-full w-full rounded-2xl border-2 border-ink bg-accent" aria-hidden="true" />
                        <div className="relative overflow-hidden rounded-2xl border-2 border-ink bg-surface shadow-hard">
                            <img
                                src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=1600&auto=format&fit=crop"
                                alt="Tamish Logistics operations"
                                loading="lazy"
                                className="h-[320px] w-full object-cover md:h-[460px]"
                            />
                        </div>
                        <div className="absolute -bottom-6 left-1/2 z-10 flex w-[88%] max-w-[290px] -translate-x-1/2 items-center gap-3 rounded-xl border-2 border-ink bg-night px-5 py-4 text-cream shadow-hard-accent">
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent text-night">
                                <ShieldCheck size={20} />
                            </span>
                            <div>
                                <p className="font-heading text-sm font-extrabold uppercase tracking-wide">Trusted Partner</p>
                                <p className="text-xs text-cream/70">2000+ sellers · 150+ corporates</p>
                            </div>
                        </div>
                    </Reveal>

                    <div>
                        <SectionHeader
                            tag="Why Tamish"
                            title={<>THE TRUSTED PARTNER FOR <span className="text-accent">PAN-INDIA</span> LOGISTICS</>}
                        />

                        <div className="mt-6 inline-flex flex-wrap items-center gap-2.5 rounded-xl border-2 border-ink bg-surface px-4 py-3 shadow-hard-sm">
                            <Building2 size={18} className="shrink-0 text-accent" />
                            <p className="text-sm font-bold">
                                Owned &amp; operated by <span className="text-accent">Renisma Global Pvt. Ltd.</span>
                            </p>
                        </div>

                        <p className="mt-6 text-base leading-relaxed text-muted md:text-lg">
                            We’re more than a shipping partner. While we excel at simplifying logistics for our
                            partners, our tech solutions drive comprehensive growth — streamlining operations.
                        </p>

                        <blockquote className="mt-6 border-l-4 border-accent pl-5 font-heading text-lg font-bold italic md:text-xl">
                            “We empower your business while you pursue bigger goals.”
                        </blockquote>

                        <div className="mt-8 space-y-5">
                            {features.map(({ title, description, icon: Icon }) => (
                                <div key={title} className="flex items-start gap-4">
                                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-ink bg-accent-soft text-accent">
                                        <Icon size={18} />
                                    </span>
                                    <div>
                                        <p className="font-heading font-extrabold uppercase tracking-wide">{title}</p>
                                        <p className="text-sm text-muted">{description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
