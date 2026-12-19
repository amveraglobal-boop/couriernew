import React, { useEffect, useState } from 'react';
import { Menu, X, Phone, Sun, Moon, ArrowUpRight, LogIn } from 'lucide-react';

const links = [
    { label: 'Solutions', href: '#services' },
    { label: 'Cross-Border', href: '#crossborder' },
    { label: 'Rate Calculator', href: '#rate-calculator' },
    { label: 'About', href: '#about' },
    { label: 'Partners', href: '#partners' },
    { label: 'Contact', href: '#contact' },
];

const Navbar = ({ theme, onToggleTheme }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 24);
        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const solidHeader = isScrolled || isOpen;

    return (
        <header
            className={`fixed inset-x-0 top-0 z-50 border-b-2 transition-all duration-300 ${solidHeader
                ? 'border-ink bg-paper/90 py-3 backdrop-blur-md'
                : 'border-transparent bg-paper/0 py-4 md:py-5'
                }`}
        >
            <div className="container flex items-center justify-between gap-4">
                <a
                    href="#home"
                    className="flex items-center gap-3"
                    onClick={(event) => {
                        event.preventDefault();
                        setIsOpen(false);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                        // Keep the address bar clean ("https://tamishlogistics.in/") instead of "/#home".
                        if (window.location.hash && window.history.replaceState) {
                            window.history.replaceState(null, '', window.location.pathname + window.location.search);
                        }
                    }}
                    aria-label="Tamish Logistics home"
                >
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-ink bg-accent font-display text-lg leading-none text-night shadow-hard-sm">
                        T
                    </span>
                    <span className="flex flex-col leading-none">
                        <span className="font-display text-base uppercase tracking-tight sm:text-lg">Tamish Logistics</span>
                        <span className="mt-1 hidden font-mono text-[9px] font-bold uppercase tracking-[0.24em] text-accent sm:block">
                            Ship · Scale · Grow
                        </span>
                    </span>
                </a>

                <nav className="hidden items-center gap-6 xl:flex" aria-label="Primary">
                    {links.map((link) => (
                        <a key={link.label} href={link.href} className="link-nav">
                            {link.label}
                        </a>
                    ))}
                </nav>

                <div className="flex items-center gap-3">
                    <button
                        type="button"
                        onClick={onToggleTheme}
                        aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
                        className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-ink bg-surface text-ink shadow-hard-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent hover:text-night hover:shadow-hard"
                    >
                        {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
                    </button>

                    <a href="#/login" className="btn-primary hidden px-5 py-2.5 text-xs sm:inline-flex">
                        <LogIn size={15} aria-hidden="true" /> Login
                    </a>

                    <button
                        type="button"
                        onClick={() => setIsOpen((prev) => !prev)}
                        aria-label={isOpen ? 'Close menu' : 'Open menu'}
                        aria-expanded={isOpen}
                        className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-ink bg-surface text-ink shadow-hard-sm xl:hidden"
                    >
                        {isOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>
            </div>

            {isOpen && (
                <div className="xl:hidden">
                    <div className="container">
                        <nav className="mt-4 flex flex-col rounded-2xl border-2 border-ink bg-surface p-4 shadow-hard" aria-label="Mobile">
                            {links.map((link) => (
                                <a
                                    key={link.label}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className="flex items-center justify-between border-b border-line px-2 py-3 font-heading text-base font-bold uppercase tracking-wide transition-colors last:border-b-0 hover:text-accent"
                                >
                                    {link.label}
                                    <ArrowUpRight size={16} className="text-accent" />
                                </a>
                            ))}
                            <a href="#/login" onClick={() => setIsOpen(false)} className="btn-outline mt-3 w-full">
                                <LogIn size={16} aria-hidden="true" /> Login
                            </a>
                            <a href="tel:+911169269744" onClick={() => setIsOpen(false)} className="btn-primary mt-3 w-full">
                                <Phone size={16} /> +91-011-69269744
                            </a>
                        </nav>
                    </div>
                </div>
            )}
        </header>
    );
};

export default Navbar;
