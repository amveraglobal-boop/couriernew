import React from 'react';
import { ShoppingBag, Store, Laptop, Share2 } from 'lucide-react';
import SectionHeader from './SectionHeader';
import Reveal from './Reveal';

const businesses = [
    {
        title: 'Large Enterprises',
        icon: ShoppingBag,
        description: 'Brands & sellers having multiple sales channels — website, stores etc.',
        labels: ['High Volume', 'Multi-channel'],
    },
    {
        title: 'Offline Stores',
        icon: Store,
        description: 'Retailers, brand stores needing efficient store-to-customer logistics.',
        labels: ['Local Delivery', 'Retail'],
    },
    {
        title: 'SMB Online Retailers',
        icon: Laptop,
        description: 'D2C brands, traders selling through their own website or marketplaces.',
        labels: ['D2C', 'Scalable'],
    },
    {
        title: 'Social Sellers',
        icon: Share2,
        description: 'Entrepreneurs selling on Instagram, WhatsApp, Facebook etc.',
        labels: ['Ease of Use', 'Reliable'],
    },
];

const TargetBusinesses = () => {
    return (
        <section className="relative overflow-hidden border-y-2 border-ink bg-accent-soft py-20 md:py-28">
            <div className="container">
                <SectionHeader
                    align="center"
                    tag="Who It's For"
                    title={<>WHICH BUSINESSES BENEFIT FROM <span className="text-accent">TAMISH?</span></>}
                    description="If your business resonates with any of the below, the answer is a definite YES!"
                />

                <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {businesses.map(({ title, icon: Icon, description, labels }, index) => (
                        <Reveal key={title} delay={index * 0.08} className="h-full">
                            <article className="card card-hover group flex h-full flex-col p-6 md:p-7">
                                <div className="flex items-start justify-between gap-3">
                                    <span className="flex h-14 w-14 items-center justify-center rounded-xl border-2 border-ink bg-accent text-night shadow-hard-sm transition-transform duration-300 group-hover:-rotate-6">
                                        <Icon size={24} />
                                    </span>
                                    <span className="font-mono text-xs font-bold text-muted">
                                        0{index + 1}
                                    </span>
                                </div>
                                <h3 className="mt-6 font-heading text-xl font-extrabold uppercase leading-tight">
                                    {title}
                                </h3>
                                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{description}</p>
                                <div className="mt-5 flex flex-wrap gap-2">
                                    {labels.map((label) => (
                                        <span
                                            key={label}
                                            className="rounded-full border border-ink/30 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.1em]"
                                        >
                                            {label}
                                        </span>
                                    ))}
                                </div>
                            </article>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TargetBusinesses;
