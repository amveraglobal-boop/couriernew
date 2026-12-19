import React from 'react';

const items = [
    '22 Courier Partners',
    '26,000+ Pin Codes',
    '220+ Countries',
    'TamishX Cross-Border',
    'ImportX China & USA',
    'FreightX Air Cargo',
    'Quick Metro Shipping',
    'Warehousing & Fulfillment',
    'Tamish Web Boost',
    'Tamish ERP Solutions',
    'TamishGrow',
];

const Ticker = () => {
    return (
        <div className="ticker mt-20 md:mt-24" role="marquee" aria-label="Tamish Logistics highlights">
            <div className="ticker-track">
                {[...items, ...items].map((item, index) => (
                    <div key={`${item}-${index}`} className="flex items-center gap-6 px-6 py-4 md:gap-8 md:px-8" aria-hidden={index >= items.length}>
                        <span className="whitespace-nowrap font-heading text-sm font-extrabold uppercase tracking-[0.14em] md:text-base">
                            {item}
                        </span>
                        <span className="h-2.5 w-2.5 shrink-0 rotate-45 bg-accent" aria-hidden="true" />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Ticker;
