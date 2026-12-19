import React from 'react';
import { Store, Building2, MapPin, Globe2 } from 'lucide-react';
import Reveal from './Reveal';

const stats = [
    { icon: Store, value: '2000+', label: 'Sellers Served', description: 'D2C brands, retailers & social sellers' },
    { icon: Building2, value: '150+', label: 'Corporates', description: 'Enterprise supply chains powered' },
    { icon: MapPin, value: '26,000+', label: 'Pin Codes', description: 'Every nook & corner of India' },
    { icon: Globe2, value: '220+', label: 'Countries', description: 'Cross-border reach with TamishX' },
];

const cellBorders = [
    'border-b-2 border-r-2 border-line lg:border-b-0',
    'border-b-2 border-line lg:border-b-0 lg:border-r-2',
    'border-r-2 border-line',
    '',
];

const Stats = () => {
    return (
        <section className="relative z-20 -mt-24 md:-mt-28" aria-label="Tamish Logistics in numbers">
            <div className="container">
                <Reveal className="overflow-hidden rounded-3xl border-2 border-ink bg-surface shadow-hard">
                    <div className="grid grid-cols-2 lg:grid-cols-4">
                        {stats.map(({ icon: Icon, value, label, description }, index) => (
                            <div key={label} className={`flex flex-col items-start gap-1 p-6 md:p-8 ${cellBorders[index]}`}>
                                <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border-2 border-ink bg-accent text-night shadow-hard-sm">
                                    <Icon size={20} />
                                </span>
                                <p className="font-display text-3xl leading-none tracking-tight md:text-4xl">{value}</p>
                                <p className="mt-1 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-accent md:text-[11px]">
                                    {label}
                                </p>
                                <p className="mt-1 text-xs text-muted md:text-sm">{description}</p>
                            </div>
                        ))}
                    </div>
                </Reveal>
            </div>
        </section>
    );
};

export default Stats;
