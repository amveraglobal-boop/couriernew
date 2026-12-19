import React, { useState } from 'react';
import {
    Sun,
    Moon,
    User,
    Lock,
    Eye,
    EyeOff,
    ArrowLeft,
    LogIn,
    Phone,
    Info,
    CircleAlert,
    ShieldCheck,
} from 'lucide-react';
import Reveal from '../components/Reveal';

const WHATSAPP_NUMBER = '919891064101';
const WHATSAPP_REGISTER_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Hello Tamish Logistics! I am a new user and want to register, complete KYC and start shipping. Please assist.'
)}`;

const inputClass = (hasError) =>
    `w-full rounded-xl border-2 bg-surface px-4 py-3 text-sm font-semibold text-ink placeholder:font-normal placeholder:text-muted/60 transition-colors focus:outline-none focus:ring-2 focus:ring-accent/40 ${hasError ? 'border-red-600 dark:border-red-400' : 'border-ink focus:border-accent'}`;

const WhatsAppGlyph = ({ size = 22, className = '' }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 32 32"
        width={size}
        height={size}
        fill="currentColor"
        className={className}
        aria-hidden="true"
    >
        <path d="M16 0C7.164 0 0 7.163 0 16c0 2.822.736 5.476 2.027 7.785L0 32l8.437-2.006A15.94 15.94 0 0016 32c8.836 0 16-7.163 16-16S24.836 0 16 0zm0 29.333a13.27 13.27 0 01-6.77-1.856l-.486-.29-5.008 1.192 1.228-4.87-.318-.5A13.27 13.27 0 012.667 16C2.667 8.636 8.636 2.667 16 2.667S29.333 8.636 29.333 16 23.364 29.333 16 29.333zm7.3-9.9c-.4-.2-2.364-1.167-2.73-1.3-.366-.133-.633-.2-.9.2-.267.4-1.033 1.3-1.267 1.567-.233.267-.467.3-.867.1-.4-.2-1.688-.622-3.215-1.983-1.188-1.06-1.99-2.37-2.224-2.77-.233-.4-.025-.616.175-.816.18-.18.4-.467.6-.7.2-.233.267-.4.4-.666.133-.267.067-.5-.033-.7-.1-.2-.9-2.167-1.233-2.967-.325-.78-.655-.674-.9-.686l-.767-.013c-.267 0-.7.1-1.067.5-.366.4-1.4 1.367-1.4 3.333s1.433 3.867 1.633 4.133c.2.267 2.82 4.306 6.833 6.034.955.412 1.7.658 2.28.842.958.305 1.83.262 2.52.159.768-.115 2.364-.967 2.697-1.9.333-.933.333-1.733.233-1.9-.1-.167-.366-.267-.766-.467z" />
    </svg>
);

const Login = ({ theme, onToggleTheme }) => {
    const [userId, setUserId] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [errors, setErrors] = useState({});
    const [notice, setNotice] = useState(null);

    const handleSubmit = (event) => {
        event.preventDefault();
        const nextErrors = {};
        if (!userId.trim()) nextErrors.userId = 'Enter your User ID';
        if (!password) nextErrors.password = 'Enter your password';
        setErrors(nextErrors);
        if (Object.keys(nextErrors).length > 0) {
            setNotice(null);
            return;
        }
        // Authentication backend is not connected yet — direct the user to customer service.
        setNotice('Online login is not activated yet. Please contact customer service to get your User ID and password.');
    };

    return (
        <div className="relative flex min-h-screen flex-col overflow-hidden bg-paper">
            {/* Decorations */}
            <div className="dot-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
            <div className="pointer-events-none absolute -right-24 top-16 h-72 w-72 rounded-full bg-accent/20 blur-3xl" aria-hidden="true" />
            <div className="pointer-events-none absolute -left-24 bottom-10 h-64 w-64 rounded-full border-[22px] border-accent/10" aria-hidden="true" />

            {/* Top bar */}
            <header className="relative z-10 border-b-2 border-ink bg-paper/80 backdrop-blur-md">
                <div className="container flex items-center justify-between gap-4 py-4">
                    <a href="#home" className="flex items-center gap-3" aria-label="Tamish Logistics home">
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

                    <div className="flex items-center gap-3">
                        <button
                            type="button"
                            onClick={onToggleTheme}
                            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
                            className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-ink bg-surface text-ink shadow-hard-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent hover:text-night hover:shadow-hard"
                        >
                            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
                        </button>
                        <a href="#home" className="btn-outline hidden px-5 py-2.5 text-xs sm:inline-flex">
                            <ArrowLeft size={15} aria-hidden="true" /> Back to Website
                        </a>
                    </div>
                </div>
            </header>

            <main className="relative z-10 flex flex-1 items-center py-10 md:py-16">
                <div className="container">
                    <div className="mx-auto grid max-w-5xl items-start gap-8 lg:grid-cols-[1.02fr_0.98fr]">
                        {/* Login card */}
                        <Reveal>
                            <div className="card p-7 md:p-9">
                                <span className="section-tag">
                                    <span className="h-2 w-2 bg-accent" aria-hidden="true" />
                                    [Customer Login]
                                </span>
                                <h1 className="mt-4 font-display text-3xl uppercase leading-[1.05] tracking-tight sm:text-4xl">
                                    TAMISH <span className="text-accent">LOGISTICS</span>
                                </h1>
                                <p className="mt-2 text-sm text-muted">
                                    Powered by <span className="font-bold text-ink">Renisma Global Pvt. Ltd.</span>
                                </p>

                                <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
                                    {/* User ID */}
                                    <div>
                                        <label
                                            htmlFor="userId"
                                            className="mb-2 flex items-center gap-1 font-heading text-xs font-extrabold uppercase tracking-wide md:text-sm"
                                        >
                                            User ID <span className="text-accent" aria-hidden="true">*</span>
                                        </label>
                                        <div className="relative">
                                            <User size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" aria-hidden="true" />
                                            <input
                                                id="userId"
                                                type="text"
                                                autoComplete="username"
                                                value={userId}
                                                onChange={(event) => {
                                                    setUserId(event.target.value);
                                                    if (errors.userId) {
                                                        setErrors((prev) => {
                                                            const next = { ...prev };
                                                            delete next.userId;
                                                            return next;
                                                        });
                                                    }
                                                }}
                                                placeholder="Enter your User ID"
                                                aria-invalid={Boolean(errors.userId)}
                                                className={`${inputClass(errors.userId)} pl-10`}
                                            />
                                        </div>
                                        {errors.userId && (
                                            <p className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-red-600 dark:text-red-400" role="alert">
                                                <CircleAlert size={13} aria-hidden="true" /> {errors.userId}
                                            </p>
                                        )}
                                    </div>

                                    {/* Password */}
                                    <div>
                                        <label
                                            htmlFor="password"
                                            className="mb-2 flex items-center gap-1 font-heading text-xs font-extrabold uppercase tracking-wide md:text-sm"
                                        >
                                            Password <span className="text-accent" aria-hidden="true">*</span>
                                        </label>
                                        <div className="relative">
                                            <Lock size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" aria-hidden="true" />
                                            <input
                                                id="password"
                                                type={showPassword ? 'text' : 'password'}
                                                autoComplete="current-password"
                                                value={password}
                                                onChange={(event) => {
                                                    setPassword(event.target.value);
                                                    if (errors.password) {
                                                        setErrors((prev) => {
                                                            const next = { ...prev };
                                                            delete next.password;
                                                            return next;
                                                        });
                                                    }
                                                }}
                                                placeholder="Enter your password"
                                                aria-invalid={Boolean(errors.password)}
                                                className={`${inputClass(errors.password)} pl-10 pr-12`}
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setShowPassword((prev) => !prev)}
                                                aria-label={showPassword ? 'Hide password' : 'Show password'}
                                                className="absolute right-2.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-muted transition-colors hover:text-accent"
                                            >
                                                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                                            </button>
                                        </div>
                                        {errors.password && (
                                            <p className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-red-600 dark:text-red-400" role="alert">
                                                <CircleAlert size={13} aria-hidden="true" /> {errors.password}
                                            </p>
                                        )}
                                    </div>

                                    <button type="submit" className="btn-primary w-full">
                                        <LogIn size={18} aria-hidden="true" /> Login
                                    </button>

                                    {notice && (
                                        <div
                                            className="flex items-start gap-2.5 rounded-xl border-2 border-ink bg-accent-soft p-4 text-xs font-semibold leading-relaxed md:text-sm"
                                            role="status"
                                        >
                                            <Info size={16} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                                            <p>{notice}</p>
                                        </div>
                                    )}

                                    <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
                                        * All fields are mandatory
                                    </p>
                                </form>
                            </div>
                        </Reveal>

                        {/* New user — WhatsApp CTA */}
                        <Reveal delay={0.1}>
                            <div className="relative overflow-hidden rounded-2xl border-2 border-ink bg-[#25D366] p-7 text-night shadow-hard md:p-9">
                                <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full border-[16px] border-night/10" aria-hidden="true" />
                                <div className="pointer-events-none absolute -bottom-14 -left-10 h-40 w-40 rounded-full border-[14px] border-night/10" aria-hidden="true" />

                                <span className="relative inline-flex items-center gap-2 rounded-full border-2 border-ink bg-cream px-4 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em]">
                                    <span className="h-2 w-2 animate-pulse rounded-full bg-accent" aria-hidden="true" />
                                    For New Users
                                </span>

                                <h2 className="relative mt-5 font-display text-2xl uppercase leading-[1.08] tracking-tight sm:text-3xl">
                                    REGISTER, COMPLETE KYC &amp; START SHIPPING
                                </h2>
                                <p className="relative mt-3 text-sm font-semibold leading-relaxed text-night/80 md:text-base">
                                    Want to start shipping with Tamish Logistics? To register, complete KYC and start
                                    shipping — contact our customer service on WhatsApp.
                                </p>

                                <a
                                    href={WHATSAPP_REGISTER_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group relative mt-6 inline-flex w-full items-center justify-center gap-3 rounded-full border-2 border-ink bg-cream px-6 py-4 font-heading text-base font-extrabold uppercase tracking-wide text-night shadow-hard-cream transition-all duration-200 hover:-translate-y-0.5 hover:bg-night hover:text-cream md:text-lg"
                                >
                                    <WhatsAppGlyph size={24} className="text-[#128C3E] transition-colors group-hover:text-[#25D366]" />
                                    Chat on WhatsApp
                                </a>

                                <a
                                    href="tel:+911169269744"
                                    className="relative mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-night bg-transparent px-6 py-3 font-heading text-sm font-extrabold uppercase tracking-wide text-night transition-all duration-200 hover:-translate-y-0.5 hover:bg-night hover:text-cream"
                                >
                                    <Phone size={16} aria-hidden="true" /> Call Customer Service
                                </a>

                                <p className="relative mt-4 flex items-center justify-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-night/70">
                                    <ShieldCheck size={14} aria-hidden="true" /> Customer Service: +91-011-69269744
                                </p>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </main>

            <footer className="relative z-10 border-t-2 border-ink py-5">
                <div className="container flex flex-col items-center justify-between gap-2 text-center text-xs text-muted sm:flex-row sm:text-left">
                    <p>© {new Date().getFullYear()} Tamish Logistics. All Rights Reserved.</p>
                    <p>
                        Owned &amp; operated by <span className="font-semibold text-ink">Renisma Global Pvt. Ltd.</span>
                    </p>
                </div>
            </footer>
        </div>
    );
};

export default Login;
