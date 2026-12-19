import React from 'react';
import { Quote, Star } from 'lucide-react';
import SectionHeader from './SectionHeader';
import Reveal from './Reveal';

const testimonials = [
    {
        name: 'Rahul Sharma',
        role: 'D2C Brand Owner',
        text: 'Tamish Logistics has completely transformed our delivery process. Their tech platform is intuitive and tracking is spot on.',
        rating: 5,
    },
    {
        name: 'Priya Singh',
        role: 'E-commerce Manager',
        text: 'The 24/7 support is what sets them apart. Any issue we face, the team is always ready to resolve it instantly.',
        rating: 5,
    },
    {
        name: 'Vikram Mehta',
        role: 'Retail Chain Owner',
        text: 'Seamless pan-India shipping. We have seen a significant reduction in RTO since we switched to Tamish.',
        rating: 5,
    },
];

const Testimonials = () => {
    return (
        <section className="section-pad relative overflow-hidden bg-paper">
            <div className="container">
                <SectionHeader
                    align="center"
                    tag="In Their Words"
                    title={<>WORDS FROM OUR VALUABLE <span className="text-accent">BUSINESS PARTNERS</span></>}
                    description="Testimonials that speak for our commitment."
                />

                <div className="mt-12 grid gap-6 md:grid-cols-3">
                    {testimonials.map((testimonial, index) => (
                        <Reveal key={testimonial.name} delay={index * 0.1} className="h-full">
                            <figure className={`card flex h-full flex-col p-7 ${index === 1 ? 'md:-translate-y-3' : ''}`}>
                                <div className="flex items-center justify-between">
                                    <div className="flex gap-1" aria-label={`${testimonial.rating} out of 5 stars`}>
                                        {[...Array(testimonial.rating)].map((_, starIndex) => (
                                            <Star key={starIndex} size={16} className="fill-accent text-accent" />
                                        ))}
                                    </div>
                                    <Quote size={30} className="text-accent" aria-hidden="true" />
                                </div>

                                <blockquote className="mt-5 flex-1 text-base leading-relaxed">
                                    “{testimonial.text}”
                                </blockquote>

                                <figcaption className="mt-6 flex items-center gap-3 border-t-2 border-line pt-5">
                                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border-2 border-ink bg-accent font-display text-base text-night">
                                        {testimonial.name.charAt(0)}
                                    </span>
                                    <div>
                                        <p className="font-heading text-sm font-extrabold uppercase tracking-wide">
                                            {testimonial.name}
                                        </p>
                                        <p className="text-xs text-muted">{testimonial.role}</p>
                                    </div>
                                </figcaption>
                            </figure>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
