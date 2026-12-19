import React from 'react';
import { Building2, BookOpen, Shirt, Factory } from 'lucide-react';
import SectionHeader from './SectionHeader';
import Reveal from './Reveal';

const partners = [
    'BlueDart',
    'Delhivery',
    'Ecom Express',
    'XpressBees',
    'Shadowfax',
    'DHL',
    'DTDC',
    'JBL Express',
    'Gati',
    'RenLife Logistics',
    'LTL (Less Than Truck Load)',
    'Air India Cargo',
];

const partnerCategories = [
    { name: 'Pharma Companies', icon: Building2 },
    { name: 'Publishers', icon: BookOpen },
    { name: 'Fashion Stores', icon: Shirt },
    { name: 'Manufacturing Companies', icon: Factory },
];

const Partners = () => {
    return (
        <section id="partners" className="section-pad relative overflow-hidden bg-paper">
            <div className="container">
                <SectionHeader
                    tag="Our Network"
                    title={<>22 COURIER PARTNERS. <span className="text-accent">ONE LOGISTICS BACKBONE.</span></>}
                    description="We partner with industry leaders so your shipments reach every pin code — and every corner of the globe."
                />

                <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {partners.map((partner, index) => (
                        <Reveal key={partner} delay={index * 0.03} className="h-full">
                            <div className="group flex h-full items-center gap-3 rounded-xl border-2 border-ink bg-surface px-5 py-4 shadow-hard-sm transition-all duration-200 hover:-translate-y-1 hover:bg-accent hover:shadow-hard">
                                <span className="h-2 w-2 shrink-0 rotate-45 bg-accent transition-colors group-hover:bg-night" aria-hidden="true" />
                                <span className="font-heading text-base font-extrabold uppercase tracking-tight md:text-lg">
                                    {partner}
                                </span>
                            </div>
                        </Reveal>
                    ))}
                </div>

                <Reveal className="mt-16">
                    <div className="rounded-3xl border-2 border-ink bg-night p-8 text-cream shadow-hard md:p-12">
                        <div className="flex flex-col items-center gap-3 text-center">
                            <span className="section-tag">
                                <span className="h-2 w-2 bg-accent" aria-hidden="true" />
                                [Proud Logistics Partner For]
                            </span>
                            <h3 className="font-display text-2xl uppercase tracking-tight md:text-3xl">
                                TRUSTED ACROSS INDUSTRIES
                            </h3>
                        </div>

                        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                            {partnerCategories.map(({ name, icon: Icon }) => (
                                <div
                                    key={name}
                                    className="flex items-center gap-4 rounded-2xl border-2 border-cream/25 bg-white/5 p-5 transition-colors duration-200 hover:border-accent"
                                >
                                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent text-night">
                                        <Icon size={22} />
                                    </span>
                                    <p className="font-heading text-base font-extrabold uppercase leading-tight">
                                        {name}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </Reveal>
            </div>
        </section>
    );
};

export default Partners;
