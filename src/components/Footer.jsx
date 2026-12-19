import React from 'react';
import { Mail, Phone, Instagram, Facebook, Linkedin, Clock, ArrowUpRight, MapPin, Globe2 } from 'lucide-react';
import Reveal from './Reveal';

const quickLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Our Solutions', href: '#services' },
    { label: 'Cross-Border', href: '#crossborder' },
    { label: 'Rate Calculator', href: '#rate-calculator' },
    { label: 'About Tamish', href: '#about' },
    { label: 'Courier Partners', href: '#partners' },
    { label: 'Login', href: '#/login' },
];

const solutionLinks = [
    { label: 'Domestic Shipping', href: '#services' },
    { label: 'Cargo Shipping', href: '#services' },
    { label: 'Quick Metro Shipping', href: '#services' },
    { label: 'Fulfillment', href: '#services' },
    { label: 'TamishX Cross-Border', href: '#crossborder' },
    { label: 'ImportX — China & USA', href: '#crossborder' },
    { label: 'FreightX Air Cargo', href: '#crossborder' },
    { label: 'Tamish Web Boost', href: '#technology' },
    { label: 'Tamish ERP Solutions', href: '#technology' },
    { label: 'TamishGrow', href: '#technology' },
];

const socials = [
    { label: 'Instagram', icon: Instagram, href: '#' },
    { label: 'Facebook', icon: Facebook, href: '#' },
    { label: 'LinkedIn', icon: Linkedin, href: '#' },
];

const contactItems = [
    { icon: Phone, label: 'Call us anytime', value: '+91-011-69269744', href: 'tel:+911169269744' },
    { icon: Mail, label: 'Email us', value: 'care@tamishlogistics.in', href: 'mailto:care@tamishlogistics.in' },
    { icon: Clock, label: 'Support hours', value: '24/7 customer support', href: null },
];

const offices = [
    {
        icon: MapPin,
        label: 'Delhi Office (Head Office)',
        lines: ['Tamish Logistics,', 'Mukherjee Nagar, Delhi - 110009'],
    },
    {
        icon: MapPin,
        label: 'Mumbai Office',
        lines: ['Tamish Logistics,', 'Sakinaka, Mumbai - 400072'],
    },
    {
        icon: Globe2,
        label: 'Overseas Offices',
        lines: ['USA (New York) · UAE', 'China (Yiwu & Shenzhen) · Hong Kong'],
    },
];

const seoLinks = [
    { label: 'Tamish Logistics and Courier in Delhi', href: '#services' },
    { label: 'Tamish Logistics and Courier in Noida', href: '#services' },
    { label: 'Tamish Logistics and Courier in Gurgaon', href: '#services' },
];

const Footer = () => {
    return (
        <>
            {/* Let's Move CTA */}
            <section className="bg-paper px-0 pb-16 pt-4 md:pb-24">
                <div className="container">
                    <Reveal className="relative overflow-hidden rounded-[2rem] border-2 border-ink bg-accent p-8 text-night shadow-hard md:p-14">
                        <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full border-[18px] border-night/10" aria-hidden="true" />
                        <div className="relative grid items-center gap-8 lg:grid-cols-[1.4fr_1fr]">
                            <div>
                                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.22em]">
                                    [Let’s Move]
                                </span>
                                <h2 className="mt-4 font-display text-3xl uppercase leading-[1.05] tracking-tight sm:text-4xl lg:text-5xl">
                                    READY TO SHIP SMARTER AND GROW FASTER?
                                </h2>
                                <p className="mt-4 max-w-xl text-base font-medium text-night/80 md:text-lg">
                                    Join 2000 sellers and 150+ corporates who trust Tamish Logistics to reach their goals
                                    — across India and around the world.
                                </p>
                            </div>
                            <div className="flex flex-col gap-4">
                                <a
                                    href="tel:+911169269744"
                                    className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-night bg-night px-6 py-4 font-heading text-sm font-extrabold uppercase tracking-wide text-cream transition-all duration-200 hover:-translate-y-0.5 hover:shadow-hard-cream"
                                >
                                    <Phone size={18} /> +91-011-69269744
                                </a>
                                <a
                                    href="https://wa.me/919891064101?text=Hello%20Tamish%20Logistics!%20I%20would%20like%20a%20quote."
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-night bg-transparent px-6 py-4 font-heading text-sm font-extrabold uppercase tracking-wide text-night transition-all duration-200 hover:-translate-y-0.5 hover:bg-night hover:text-cream"
                                >
                                    Chat on WhatsApp <ArrowUpRight size={18} />
                                </a>
                            </div>
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* Main footer */}
            <footer id="contact" className="relative overflow-hidden bg-night pb-8 pt-16 text-cream md:pt-20">
                <div className="container">
                    <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.25fr_0.85fr_1fr_1.15fr]">
                        {/* Brand */}
                        <div>
                            <a href="#home" className="flex items-center gap-3" aria-label="Tamish Logistics home">
                                <span className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-cream bg-accent font-display text-lg leading-none text-night">
                                    T
                                </span>
                                <span className="flex flex-col leading-none">
                                    <span className="font-display text-lg uppercase tracking-tight">Tamish Logistics</span>
                                    <span className="mt-1 font-mono text-[9px] font-bold uppercase tracking-[0.24em] text-accent">
                                        Ship · Scale · Grow
                                    </span>
                                </span>
                            </a>
                            <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream/70">
                                Leading logistics company in India, offering end-to-end domestic and international supply
                                chain solutions with a focus on technology and reliability.
                            </p>
                            <div className="mt-6 flex gap-3">
                                {socials.map(({ label, icon: Icon, href }) => (
                                    <a
                                        key={label}
                                        href={href}
                                        aria-label={label}
                                        className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-cream/30 text-cream transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-night"
                                    >
                                        <Icon size={18} />
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Quick links */}
                        <div>
                            <h4 className="font-heading text-sm font-extrabold uppercase tracking-[0.18em] text-accent">
                                Quick Links
                            </h4>
                            <ul className="mt-5 space-y-3">
                                {quickLinks.map((link) => (
                                    <li key={link.label}>
                                        <a
                                            href={link.href}
                                            className="inline-flex items-center gap-1.5 text-sm text-cream/70 transition-colors hover:text-accent"
                                        >
                                            <ArrowUpRight size={13} className="text-accent" aria-hidden="true" />
                                            {link.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Solutions */}
                        <div>
                            <h4 className="font-heading text-sm font-extrabold uppercase tracking-[0.18em] text-accent">
                                Solutions
                            </h4>
                            <ul className="mt-5 space-y-3">
                                {solutionLinks.map((link) => (
                                    <li key={link.label}>
                                        <a
                                            href={link.href}
                                            className="text-sm text-cream/70 transition-colors hover:text-accent"
                                        >
                                            {link.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Contact */}
                        <div>
                            <h4 className="font-heading text-sm font-extrabold uppercase tracking-[0.18em] text-accent">
                                Get In Touch
                            </h4>
                            <ul className="mt-5 space-y-5">
                                {contactItems.map(({ icon: Icon, label, value, href }) => (
                                    <li key={label} className="flex items-start gap-3">
                                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-cream/25 bg-white/5 text-accent">
                                            <Icon size={17} />
                                        </span>
                                        <div>
                                            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-cream/50">
                                                {label}
                                            </p>
                                            {href ? (
                                                <a
                                                    href={href}
                                                    className="text-sm font-bold text-cream transition-colors hover:text-accent"
                                                >
                                                    {value}
                                                </a>
                                            ) : (
                                                <p className="text-sm font-bold text-cream">{value}</p>
                                            )}
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Offices */}
                    <div className="mt-14 grid gap-6 border-t-2 border-cream/20 pt-10 md:grid-cols-2 lg:grid-cols-3">
                        {offices.map(({ icon: Icon, label, lines }) => (
                            <div key={label} className="flex items-start gap-4">
                                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 border-cream/25 bg-white/5 text-accent">
                                    <Icon size={18} />
                                </span>
                                <div>
                                    <h4 className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-accent">
                                        {label}
                                    </h4>
                                    {lines.map((line) => (
                                        <p key={line} className="mt-1 text-sm leading-relaxed text-cream/80">
                                            {line}
                                        </p>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* SEO service-area links */}
                    <nav aria-label="Tamish Logistics service areas" className="mt-10 border-t-2 border-cream/20 pt-8">
                        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-6">
                            <span className="shrink-0 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-cream/50">
                                [Popular Searches]
                            </span>
                            <div className="flex flex-wrap gap-2.5">
                                {seoLinks.map((link) => (
                                    <a
                                        key={link.label}
                                        href={link.href}
                                        className="rounded-full border border-cream/30 px-4 py-2 font-heading text-xs font-bold uppercase tracking-wide text-cream/80 transition-all duration-200 hover:border-accent hover:bg-accent hover:text-night"
                                    >
                                        {link.label}
                                    </a>
                                ))}
                            </div>
                        </div>
                    </nav>

                    <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t-2 border-cream/15 pt-6 text-center md:flex-row md:text-left">
                        <p className="text-xs text-cream/60">
                            © {new Date().getFullYear()} Tamish Logistics. All Rights Reserved.
                        </p>
                        <p className="text-xs text-cream/60">Owned &amp; operated by Renisma Global Pvt. Ltd.</p>
                        <a
                            href="#home"
                            onClick={(event) => {
                                event.preventDefault();
                                window.scrollTo({ top: 0, behavior: 'smooth' });
                                // Keep the address bar clean ("https://tamishlogistics.in/") instead of "/#home".
                                if (window.location.hash && window.history.replaceState) {
                                    window.history.replaceState(null, '', window.location.pathname + window.location.search);
                                }
                            }}
                            className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-accent transition-colors hover:text-cream"
                        >
                            Back to top <ArrowUpRight size={14} />
                        </a>
                    </div>
                </div>
            </footer>
        </>
    );
};

export default Footer;
