import React from 'react';
import {
    Truck,
    Boxes,
    Zap,
    Warehouse,
    Globe2,
    Import,
    PlaneTakeoff,
    MonitorSmartphone,
    Cpu,
    Megaphone,
    ArrowUpRight,
} from 'lucide-react';
import SectionHeader from './SectionHeader';
import Reveal from './Reveal';

const shippingSolutions = [
    {
        icon: Truck,
        title: 'Domestic Shipping',
        description: 'Shipping to 26,000+ unique pin codes. With 22 courier partners on board, we assist you in reaching every nook and corner of India.',
        tags: ['26,000+ Pin Codes', '22 Courier Partners'],
    },
    {
        icon: Boxes,
        title: 'Cargo Shipping',
        description: 'Nationwide B2B & bulk shipping for businesses that move volume across India.',
        tags: ['Nationwide B2B', 'Bulk Shipping'],
    },
    {
        icon: Zap,
        title: 'Quick Metro Shipping',
        description: 'Speedy local deliveries at low costs — available in Delhi, NCR and Mumbai only.',
        tags: ['Delhi', 'NCR', 'Mumbai'],
    },
    {
        icon: Warehouse,
        title: 'Fulfillment',
        description: 'Warehousing, packaging & shipping services — your orders stored, packed and dispatched under one roof.',
        tags: ['Warehousing', 'Packaging', 'Shipping'],
    },
];

const crossBorderSolutions = [
    {
        icon: Globe2,
        title: 'TamishX',
        description: 'Shipping to 220+ countries from India. Your one partner for global reach.',
        tags: ['220+ Countries', 'Exports from India'],
    },
    {
        icon: Import,
        title: 'ImportX — China',
        description: 'Express imports from China — no IEC needed. Get fast sample shipments.',
        tags: ['No IEC Needed', 'Fast Sample Shipments'],
    },
    {
        icon: Import,
        title: 'ImportX — USA',
        description: 'Express imports from USA — no IEC needed. Get fast sample shipments.',
        tags: ['No IEC Needed', 'Fast Sample Shipments'],
    },
    {
        icon: PlaneTakeoff,
        title: 'FreightX',
        description: 'Seamless air cargo. Bulk freight from China, USA and Europe.',
        tags: ['Air Cargo', 'Bulk Freight'],
    },
];

const techSolutions = [
    {
        icon: MonitorSmartphone,
        title: 'Tamish Web Boost',
        description: 'Get a website, online store or app designed for your business — built to look sharp and sell better.',
        tags: ['Websites', 'Online Stores', 'Apps'],
    },
    {
        icon: Cpu,
        title: 'Tamish ERP Solutions',
        description: 'Get your business processes such as logistics, warehousing, voice AI, accounting, inventory and more automated by our tech developers.',
        tags: ['Logistics', 'Warehousing', 'Voice AI', 'Accounting', 'Inventory'],
    },
];

const lanes = [
    'India → 220+ Countries',
    'China → India · Express',
    'USA → India · Express',
    'China / USA / Europe → Air Cargo',
];

const GroupHeading = ({ number, title, note, light = false, stacked = false }) => (
    <div
        className={`flex flex-col gap-2 border-b-2 pb-5 ${stacked ? '' : 'sm:flex-row sm:items-end sm:justify-between sm:gap-x-6'} ${light ? 'border-cream/25' : 'border-ink'
            }`}
    >
        <div className="flex items-center gap-4">
            <span className={`font-mono text-sm font-bold ${light ? 'text-cream/50' : 'text-muted'}`}>{number}</span>
            <h3 className={`font-display text-2xl uppercase tracking-tight sm:text-3xl ${light ? 'text-cream' : ''}`}>
                {title}
            </h3>
        </div>
        {note && (
            <p className={`font-mono text-[11px] font-bold uppercase tracking-[0.18em] ${light ? 'text-accent' : 'text-muted'}`}>
                {note}
            </p>
        )}
    </div>
);

const SolutionCard = ({ item, index = 0, dark = false }) => {
    const Icon = item.icon;
    const cardShadow = dark
        ? 'shadow-hard-accent hover:shadow-[10px_10px_0_0_#FF5A1F]'
        : 'shadow-hard hover:shadow-hard-lg';

    return (
        <Reveal delay={index * 0.08} className="h-full">
            <article
                className={`group flex h-full flex-col rounded-2xl border-2 border-ink bg-surface p-6 text-ink transition-all duration-300 hover:-translate-y-1.5 md:p-7 ${cardShadow}`}
            >
                <div className="flex items-start justify-between gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl border-2 border-ink bg-accent text-night shadow-hard-sm transition-transform duration-300 group-hover:-rotate-6">
                        <Icon size={22} />
                    </span>
                    <span className="font-mono text-xs font-bold text-muted">
                        {String(index + 1).padStart(2, '0')}
                    </span>
                </div>
                <h4 className="mt-5 font-heading text-xl font-extrabold uppercase leading-tight tracking-tight md:text-2xl">
                    {item.title}
                </h4>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted md:text-base">{item.description}</p>
                {item.tags && (
                    <div className="mt-5 flex flex-wrap gap-2">
                        {item.tags.map((tag) => (
                            <span
                                key={tag}
                                className="rounded-full border border-ink/30 bg-accent-soft px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.1em]"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                )}
            </article>
        </Reveal>
    );
};

const Services = () => {
    return (
        <>
            {/* 01 — SHIPPING */}
            <section id="services" className="relative overflow-hidden bg-paper pb-14 pt-20 md:pb-20 md:pt-28">
                <div className="pointer-events-none absolute -right-28 top-10 h-64 w-64 rounded-full border-[22px] border-accent/10" aria-hidden="true" />
                <div className="container relative">
                    <SectionHeader
                        tag="Our Solutions"
                        title={<>ONE PARTNER. <span className="text-accent">EVERYTHING</span> YOUR BUSINESS NEEDS TO MOVE &amp; GROW.</>}
                        description="Shipping, cross-border, technology and marketing — built for sellers and corporates who want to scale without the runaround."
                    />

                    <div className="mt-14 md:mt-20">
                        <GroupHeading number="01" title="Shipping" note="Domestic · Cargo · Metro · Fulfillment" />
                        <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
                            {shippingSolutions.map((item, index) => (
                                <SolutionCard key={item.title} item={item} index={index} />
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* 02 — CROSS-BORDER */}
            <section id="crossborder" className="relative overflow-hidden border-y-2 border-ink bg-night py-20 text-cream md:py-28">
                <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border-[24px] border-accent/20" aria-hidden="true" />
                <div className="container relative">
                    <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
                        <SectionHeader
                            light
                            number="02"
                            tag="Cross-Border"
                            title={<>TAMISHX — SHIPPING TO <span className="text-accent">220+ COUNTRIES</span> FROM INDIA.</>}
                            description="Go global with exports from India, express import lanes from China and the USA with no IEC needed, and seamless air cargo bulk freight."
                        />
                        <a href="#contact" className="btn-primary w-fit shrink-0">
                            Start Cross-Border <ArrowUpRight size={16} />
                        </a>
                    </div>

                    <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
                        {crossBorderSolutions.map((item, index) => (
                            <SolutionCard key={item.title} item={item} index={index} dark />
                        ))}
                    </div>

                    <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 border-t-2 border-cream/20 pt-6 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-cream/70">
                        {lanes.map((lane) => (
                            <span key={lane} className="flex items-center gap-2">
                                <span className="h-2 w-2 animate-pulse rounded-full bg-accent" aria-hidden="true" />
                                {lane}
                            </span>
                        ))}
                    </div>
                </div>
            </section>

            {/* 03 & 04 — BUSINESS TECHNOLOGY SUPPORT + GROWTH & MARKETING */}
            <section id="technology" className="section-pad relative overflow-hidden bg-paper">
                <div className="pointer-events-none absolute -left-24 top-24 h-64 w-64 rounded-full bg-accent/10 blur-3xl" aria-hidden="true" />
                <div className="container relative">
                    <SectionHeader
                        tag="Beyond Logistics"
                        title={<>MORE THAN SHIPPING — <span className="text-accent">TECH &amp; MARKETING</span> BUILT IN.</>}
                        description="From getting your business online to automating operations and growing your social presence, our in-house team does it all."
                    />

                    <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-6">
                        <div className="flex flex-col lg:col-span-7 xl:col-span-8">
                            <GroupHeading number="03" title="Business Technology Support" note="Web · App · ERP" />
                            <div className="mt-8 grid flex-1 gap-6 md:grid-cols-2">
                                {techSolutions.map((item, index) => (
                                    <SolutionCard key={item.title} item={item} index={index} />
                                ))}
                            </div>
                        </div>

                        <div className="flex flex-col lg:col-span-5 xl:col-span-4">
                            <GroupHeading number="04" title="Growth & Marketing" note="Social · Digital" stacked />
                            <Reveal delay={0.1} className="mt-8 flex-1">
                                <div className="flex h-full flex-col rounded-2xl border-2 border-ink bg-accent p-7 text-night shadow-hard transition-all duration-300 hover:-translate-y-1.5 hover:shadow-hard-lg">
                                    <div className="flex items-start justify-between gap-3">
                                        <span className="flex h-12 w-12 items-center justify-center rounded-xl border-2 border-night bg-night text-accent">
                                            <Megaphone size={22} />
                                        </span>
                                        <span className="font-mono text-xs font-bold text-night/60">TAMISHGROW</span>
                                    </div>
                                    <h4 className="mt-5 font-heading text-2xl font-extrabold uppercase leading-tight">
                                        TamishGrow
                                    </h4>
                                    <p className="mt-3 text-sm font-medium leading-relaxed text-night/80 md:text-base">
                                        Get your social media managed by our team — LinkedIn, Instagram and Facebook pages.
                                    </p>
                                    <div className="mt-5 rounded-xl border-2 border-night/80 bg-night/10 p-4">
                                        <p className="font-heading text-sm font-extrabold uppercase tracking-wide">
                                            Need help in digital marketing?
                                        </p>
                                        <p className="mt-1 text-sm text-night/80">We offer free consultation.</p>
                                    </div>
                                    <div className="mt-auto pt-6">
                                        <a
                                            href="#contact"
                                            className="inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-night bg-night px-5 py-3 font-heading text-xs font-extrabold uppercase tracking-wide text-cream transition-transform duration-200 hover:-translate-y-0.5"
                                        >
                                            Get Free Consultation <ArrowUpRight size={16} />
                                        </a>
                                    </div>
                                </div>
                            </Reveal>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Services;

