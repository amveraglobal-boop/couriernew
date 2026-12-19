import React, { useMemo, useState } from 'react';
import {
    Truck,
    Plane,
    Package,
    Scale,
    Ruler,
    IndianRupee,
    MapPin,
    Calculator,
    RotateCcw,
    Info,
    CircleAlert,
} from 'lucide-react';
import SectionHeader from './SectionHeader';
import Reveal from './Reveal';
import { RATE_SLABS, formatKg, formatNumber, getRate, getVolumetricKg, toCm } from '../utils/rates';

const dimensionFields = [
    { id: 'length', label: 'Length' },
    { id: 'breadth', label: 'Breadth' },
    { id: 'height', label: 'Height' },
];

const initialForm = {
    weight: '',
    weightUnit: 'kg',
    length: '',
    breadth: '',
    height: '',
    dimensionUnit: 'cm',
    mode: 'road',
    parcelType: 'prepaid',
    parcelValue: '',
    senderPincode: '',
    receiverPincode: '',
};

const inputClass = (hasError) =>
    `w-full rounded-xl border-2 bg-surface px-4 py-3 text-sm font-semibold text-ink placeholder:font-normal placeholder:text-muted/60 transition-colors focus:outline-none focus:ring-2 focus:ring-accent/40 ${hasError ? 'border-red-600 dark:border-red-400' : 'border-ink focus:border-accent'
    }`;

const FieldLabel = ({ htmlFor, children }) => (
    <label
        htmlFor={htmlFor}
        className="mb-2 flex items-center gap-1 font-heading text-xs font-extrabold uppercase tracking-wide md:text-sm"
    >
        {children}
        <span className="text-accent" aria-hidden="true">*</span>
    </label>
);

const FieldError = ({ message }) => {
    if (!message) return null;
    return (
        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-red-600 dark:text-red-400" role="alert">
            <CircleAlert size={13} aria-hidden="true" /> {message}
        </p>
    );
};

const RateCalculator = () => {
    const [form, setForm] = useState(initialForm);
    const [errors, setErrors] = useState({});
    const [result, setResult] = useState(null);

    const updateField = (field) => (event) => {
        let value = event.target.value;
        if (field === 'senderPincode' || field === 'receiverPincode') {
            value = value.replace(/\D/g, '').slice(0, 6);
        }
        setForm((prev) => ({ ...prev, [field]: value }));
        setErrors((prev) => {
            if (!prev[field]) return prev;
            const next = { ...prev };
            delete next[field];
            return next;
        });
    };

    const actualWeightKg = useMemo(() => {
        const weight = parseFloat(form.weight);
        if (isNaN(weight) || weight <= 0) return null;
        return form.weightUnit === 'g' ? weight / 1000 : weight;
    }, [form.weight, form.weightUnit]);

    const volumetricKg = useMemo(() => {
        const l = parseFloat(form.length);
        const b = parseFloat(form.breadth);
        const h = parseFloat(form.height);
        if (isNaN(l) || isNaN(b) || isNaN(h) || l <= 0 || b <= 0 || h <= 0) return null;
        return getVolumetricKg(
            toCm(l, form.dimensionUnit),
            toCm(b, form.dimensionUnit),
            toCm(h, form.dimensionUnit)
        );
    }, [form.length, form.breadth, form.height, form.dimensionUnit]);

    const validate = () => {
        const next = {};
        if (form.weight === '' || actualWeightKg === null) next.weight = 'Enter a valid parcel weight';
        dimensionFields.forEach(({ id }) => {
            const value = parseFloat(form[id]);
            if (form[id] === '' || isNaN(value) || value <= 0) next[id] = 'Enter a valid value';
        });
        if (form.parcelValue === '' || isNaN(Number(form.parcelValue)) || Number(form.parcelValue) < 0) {
            next.parcelValue = 'Enter the parcel value';
        }
        if (!/^\d{6}$/.test(form.senderPincode)) next.senderPincode = 'Pincode must be 6 digits';
        if (!/^\d{6}$/.test(form.receiverPincode)) next.receiverPincode = 'Pincode must be 6 digits';
        return next;
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        const nextErrors = validate();
        setErrors(nextErrors);
        if (Object.keys(nextErrors).length > 0) {
            setResult(null);
            return;
        }
        const chargeableKg = Math.max(actualWeightKg, volumetricKg);
        setResult({
            actualKg: actualWeightKg,
            volumetricKg,
            chargeableKg,
            higherOf: actualWeightKg >= volumetricKg ? 'actual' : 'volumetric',
            rate: getRate(chargeableKg),
            senderPincode: form.senderPincode,
            receiverPincode: form.receiverPincode,
            parcelValue: Number(form.parcelValue),
        });
    };

    const handleReset = () => {
        setForm(initialForm);
        setErrors({});
        setResult(null);
    };

    return (
        <section id="rate-calculator" className="section-pad relative overflow-hidden border-t-2 border-ink bg-paper">
            <div className="dot-grid pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
            <div className="container relative">
                <SectionHeader
                    align="center"
                    tag="Rate Calculator"
                    title={<>SHIPMENT <span className="text-accent">RATE CALCULATOR</span></>}
                    description="Get a quick, transparent estimate for domestic shipping — enter your parcel details, choose the mode and calculate your rate."
                />

                <div className="mt-12 grid items-start gap-8 lg:grid-cols-[1.55fr_1fr]">
                    {/* Form */}
                    <Reveal>
                        <form onSubmit={handleSubmit} noValidate className="card p-6 md:p-8">
                            <div className="grid gap-5 sm:grid-cols-2">
                                {/* Weight */}
                                <div>
                                    <FieldLabel htmlFor="weight">Weight of Parcel</FieldLabel>
                                    <div className="flex gap-2">
                                        <div className="relative flex-1">
                                            <Scale size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" aria-hidden="true" />
                                            <input
                                                id="weight"
                                                type="number"
                                                inputMode="decimal"
                                                min="0"
                                                step="any"
                                                value={form.weight}
                                                onChange={updateField('weight')}
                                                placeholder="e.g. 2.5"
                                                aria-invalid={Boolean(errors.weight)}
                                                className={`${inputClass(errors.weight)} pl-10`}
                                            />
                                        </div>
                                        <select
                                            aria-label="Weight unit"
                                            value={form.weightUnit}
                                            onChange={updateField('weightUnit')}
                                            className="w-24 rounded-xl border-2 border-ink bg-surface px-3 py-3 font-heading text-sm font-extrabold uppercase text-ink focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/40"
                                        >
                                            <option value="kg">Kg</option>
                                            <option value="g">gms</option>
                                        </select>
                                    </div>
                                    <FieldError message={errors.weight} />
                                </div>

                                {/* Parcel value */}
                                <div>
                                    <FieldLabel htmlFor="parcelValue">Parcel Value (₹)</FieldLabel>
                                    <div className="relative">
                                        <IndianRupee size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" aria-hidden="true" />
                                        <input
                                            id="parcelValue"
                                            type="number"
                                            inputMode="decimal"
                                            min="0"
                                            step="any"
                                            value={form.parcelValue}
                                            onChange={updateField('parcelValue')}
                                            placeholder="e.g. 1500"
                                            aria-invalid={Boolean(errors.parcelValue)}
                                            className={`${inputClass(errors.parcelValue)} pl-10`}
                                        />
                                    </div>
                                    <FieldError message={errors.parcelValue} />
                                </div>

                                {/* Dimensions */}
                                <div className="sm:col-span-2">
                                    <div className="mb-2 flex flex-wrap items-center justify-between gap-3">
                                        <span className="flex items-center gap-1.5 font-heading text-xs font-extrabold uppercase tracking-wide md:text-sm">
                                            <Ruler size={15} className="text-accent" aria-hidden="true" />
                                            Dimensions of Parcel <span className="text-accent" aria-hidden="true">*</span>
                                        </span>
                                        <div
                                            className="flex items-center gap-1 rounded-full border-2 border-ink bg-surface p-1"
                                            role="group"
                                            aria-label="Dimension unit"
                                        >
                                            {['cm', 'inch'].map((unit) => (
                                                <button
                                                    key={unit}
                                                    type="button"
                                                    onClick={() => setForm((prev) => ({ ...prev, dimensionUnit: unit }))}
                                                    aria-pressed={form.dimensionUnit === unit}
                                                    className={`rounded-full px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.12em] transition-all duration-200 ${form.dimensionUnit === unit
                                                        ? 'bg-accent text-night'
                                                        : 'text-ink/70 hover:text-accent'
                                                        }`}
                                                >
                                                    {unit === 'cm' ? 'cm' : 'inch'}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                                        {dimensionFields.map(({ id, label }) => (
                                            <div key={id}>
                                                <label
                                                    htmlFor={id}
                                                    className="mb-1.5 block font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-muted"
                                                >
                                                    {label} ({form.dimensionUnit === 'cm' ? 'cm' : 'in'})
                                                    <span className="text-accent" aria-hidden="true"> *</span>
                                                </label>
                                                <input
                                                    id={id}
                                                    type="number"
                                                    inputMode="decimal"
                                                    min="0"
                                                    step="any"
                                                    value={form[id]}
                                                    onChange={updateField(id)}
                                                    placeholder={form.dimensionUnit === 'cm' ? 'e.g. 30' : 'e.g. 12'}
                                                    aria-invalid={Boolean(errors[id])}
                                                    className={inputClass(errors[id])}
                                                />
                                                <FieldError message={errors[id]} />
                                            </div>
                                        ))}
                                    </div>

                                    {/* Live volumetric weight */}
                                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border-2 border-dashed border-ink/50 bg-accent-soft px-4 py-3">
                                        <div>
                                            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
                                                Volumetric Weight (L × B × H ÷ 5000)
                                            </p>
                                            <p className="mt-0.5 text-xs text-muted">
                                                Auto-calculated — the higher of actual or volumetric weight is used.
                                            </p>
                                        </div>
                                        <p className="font-display text-xl leading-none tracking-tight">
                                            {volumetricKg !== null ? formatKg(volumetricKg) : '—'}
                                        </p>
                                    </div>
                                </div>
                                {/* Shipment mode */}
                                <fieldset>
                                    <legend className="mb-2 flex items-center gap-1.5 font-heading text-xs font-extrabold uppercase tracking-wide md:text-sm">
                                        <Truck size={15} className="text-accent" aria-hidden="true" />
                                        Shipment Mode <span className="text-accent" aria-hidden="true">*</span>
                                    </legend>
                                    <div className="grid grid-cols-2 gap-3">
                                        <label
                                            className={`flex cursor-pointer flex-col gap-0.5 rounded-xl border-2 border-ink px-4 py-3 transition-all duration-200 ${form.mode === 'road' ? 'bg-accent text-night shadow-hard-sm' : 'bg-surface text-ink hover:-translate-y-0.5'}`}
                                        >
                                            <span className="flex items-center gap-2 font-heading text-xs font-extrabold uppercase tracking-wide">
                                                <Truck size={16} aria-hidden="true" /> Road
                                            </span>
                                            <span className="font-mono text-[9px] font-bold uppercase tracking-[0.1em] opacity-70">
                                                Surface shipping
                                            </span>
                                            <input
                                                type="radio"
                                                name="shipmentMode"
                                                value="road"
                                                checked={form.mode === 'road'}
                                                onChange={updateField('mode')}
                                                className="sr-only"
                                            />
                                        </label>
                                        <label
                                            title="Air shipments: contact customer service"
                                            className="flex cursor-not-allowed flex-col gap-0.5 rounded-xl border-2 border-line bg-line/40 px-4 py-3 text-muted"
                                        >
                                            <span className="flex items-center gap-2 font-heading text-xs font-extrabold uppercase tracking-wide">
                                                <Plane size={16} aria-hidden="true" /> Air
                                            </span>
                                            <span className="font-mono text-[9px] font-bold uppercase tracking-[0.1em]">
                                                Contact customer service
                                            </span>
                                            <input type="radio" name="shipmentMode" value="air" disabled className="sr-only" />
                                        </label>
                                    </div>
                                    <p className="mt-2 flex items-start gap-1.5 text-xs text-muted">
                                        <Info size={13} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                                        For Shipment Mode as “Air”, contact customer service.
                                    </p>
                                </fieldset>

                                {/* Parcel type */}
                                <fieldset>
                                    <legend className="mb-2 flex items-center gap-1.5 font-heading text-xs font-extrabold uppercase tracking-wide md:text-sm">
                                        <Package size={15} className="text-accent" aria-hidden="true" />
                                        Parcel Type <span className="text-accent" aria-hidden="true">*</span>
                                    </legend>
                                    <div className="grid grid-cols-2 gap-3">
                                        <label
                                            className={`flex cursor-pointer flex-col gap-0.5 rounded-xl border-2 border-ink px-4 py-3 transition-all duration-200 ${form.parcelType === 'prepaid' ? 'bg-accent text-night shadow-hard-sm' : 'bg-surface text-ink hover:-translate-y-0.5'}`}
                                        >
                                            <span className="flex items-center gap-2 font-heading text-xs font-extrabold uppercase tracking-wide">
                                                <IndianRupee size={16} aria-hidden="true" /> Prepaid
                                            </span>
                                            <span className="font-mono text-[9px] font-bold uppercase tracking-[0.1em] opacity-70">
                                                Pay before dispatch
                                            </span>
                                            <input
                                                type="radio"
                                                name="parcelType"
                                                value="prepaid"
                                                checked={form.parcelType === 'prepaid'}
                                                onChange={updateField('parcelType')}
                                                className="sr-only"
                                            />
                                        </label>
                                        <label
                                            title="COD parcels: contact customer service"
                                            className="flex cursor-not-allowed flex-col gap-0.5 rounded-xl border-2 border-line bg-line/40 px-4 py-3 text-muted"
                                        >
                                            <span className="flex items-center gap-2 font-heading text-xs font-extrabold uppercase tracking-wide">
                                                <Package size={16} aria-hidden="true" /> COD
                                            </span>
                                            <span className="font-mono text-[9px] font-bold uppercase tracking-[0.1em]">
                                                Contact customer service
                                            </span>
                                            <input type="radio" name="parcelType" value="cod" disabled className="sr-only" />
                                        </label>
                                    </div>
                                    <p className="mt-2 flex items-start gap-1.5 text-xs text-muted">
                                        <Info size={13} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                                        For Parcel Type as “COD”, contact customer service.
                                    </p>
                                </fieldset>

                                {/* Sender pincode */}
                                <div>
                                    <FieldLabel htmlFor="senderPincode">Pincode of Sender</FieldLabel>
                                    <div className="relative">
                                        <MapPin size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" aria-hidden="true" />
                                        <input
                                            id="senderPincode"
                                            type="text"
                                            inputMode="numeric"
                                            autoComplete="postal-code"
                                            maxLength={6}
                                            value={form.senderPincode}
                                            onChange={updateField('senderPincode')}
                                            placeholder="6-digit pincode"
                                            aria-invalid={Boolean(errors.senderPincode)}
                                            className={`${inputClass(errors.senderPincode)} pl-10 tracking-[0.25em]`}
                                        />
                                    </div>
                                    <FieldError message={errors.senderPincode} />
                                </div>

                                {/* Receiver pincode */}
                                <div>
                                    <FieldLabel htmlFor="receiverPincode">Pincode of Receiver</FieldLabel>
                                    <div className="relative">
                                        <MapPin size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" aria-hidden="true" />
                                        <input
                                            id="receiverPincode"
                                            type="text"
                                            inputMode="numeric"
                                            autoComplete="postal-code"
                                            maxLength={6}
                                            value={form.receiverPincode}
                                            onChange={updateField('receiverPincode')}
                                            placeholder="6-digit pincode"
                                            aria-invalid={Boolean(errors.receiverPincode)}
                                            className={`${inputClass(errors.receiverPincode)} pl-10 tracking-[0.25em]`}
                                        />
                                    </div>
                                    <FieldError message={errors.receiverPincode} />
                                </div>

                                {/* Actions */}
                                <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                                    <div className="flex flex-col gap-3 sm:flex-row">
                                        <button type="submit" className="btn-primary">
                                            <Calculator size={18} aria-hidden="true" /> Calculate Rate
                                        </button>
                                        <button type="button" onClick={handleReset} className="btn-outline">
                                            <RotateCcw size={16} aria-hidden="true" /> Reset
                                        </button>
                                    </div>
                                    <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
                                        * All fields are mandatory
                                    </p>
                                </div>
                            </div>
                        </form>
                    </Reveal>

                    {/* Result */}
                    <Reveal delay={0.1} className="lg:sticky lg:top-28">
                        <div className="card overflow-hidden">
                            <div className="border-b-2 border-ink bg-night px-6 py-5 text-cream">
                                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-accent">
                                    [Estimate]
                                </span>
                                <h3 className="mt-1 font-display text-2xl uppercase leading-tight">
                                    Your Shipping Cost
                                </h3>
                            </div>

                            <div className="p-6 md:p-7" aria-live="polite">
                                {!result && (
                                    <>
                                        <p className="text-sm leading-relaxed text-muted">
                                            Fill in the parcel details and press{' '}
                                            <span className="font-bold text-ink">Calculate Rate</span> to see your
                                            estimated shipping cost.
                                        </p>
                                        <ul className="mt-5 space-y-2.5 text-sm text-muted">
                                            <li className="flex items-start gap-2">
                                                <span className="mt-0.5 text-accent" aria-hidden="true">▸</span>
                                                Chargeable weight is the higher of actual weight or volumetric weight.
                                            </li>
                                            <li className="flex items-start gap-2">
                                                <span className="mt-0.5 text-accent" aria-hidden="true">▸</span>
                                                Rates shown are for Road + Prepaid shipments only.
                                            </li>
                                        </ul>
                                    </>
                                )}

                                {result && result.rate === null && (
                                    <>
                                        <div className="flex items-start gap-3 rounded-xl border-2 border-ink bg-accent-soft p-4">
                                            <CircleAlert size={18} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                                            <div>
                                                <p className="font-heading text-sm font-extrabold uppercase tracking-wide">
                                                    Shipment above 70 kg
                                                </p>
                                                <p className="mt-1 text-sm text-muted">
                                                    This parcel is above our online rate slabs — please contact customer
                                                    service for a custom quote.
                                                </p>
                                            </div>
                                        </div>
                                        <dl className="mt-5 space-y-3 border-t-2 border-line pt-5 text-sm">
                                            <div className="flex justify-between gap-3">
                                                <dt className="text-muted">Actual weight</dt>
                                                <dd className="font-bold">{formatKg(result.actualKg)}</dd>
                                            </div>
                                            <div className="flex justify-between gap-3">
                                                <dt className="text-muted">Volumetric weight</dt>
                                                <dd className="font-bold">{formatKg(result.volumetricKg)}</dd>
                                            </div>
                                            <div className="flex justify-between gap-3">
                                                <dt className="text-muted">Chargeable weight</dt>
                                                <dd className="font-bold text-accent">{formatKg(result.chargeableKg)}</dd>
                                            </div>
                                        </dl>
                                    </>
                                )}

                                {result && result.rate && (
                                    <>
                                        <div className="flex flex-wrap items-end justify-between gap-3">
                                            <div>
                                                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
                                                    Estimated Cost
                                                </p>
                                                <p className="mt-1 font-display text-4xl leading-none tracking-tight text-accent xl:text-5xl">
                                                    ₹{formatNumber(Number(result.rate.cost.toFixed(2)))}
                                                </p>
                                                <p className="mt-2 text-xs font-semibold text-muted">
                                                    {result.rate.basis}
                                                </p>
                                            </div>
                                            <span className="rounded-full border-2 border-ink bg-accent-soft px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.1em]">
                                                {RATE_SLABS.find((slab) => slab.key === result.rate.slabKey)?.range}
                                            </span>
                                        </div>

                                        <dl className="mt-6 space-y-3 border-t-2 border-line pt-5 text-sm">
                                            <div className="flex justify-between gap-3">
                                                <dt className="text-muted">Actual weight</dt>
                                                <dd className="font-bold">{formatKg(result.actualKg)}</dd>
                                            </div>
                                            <div className="flex justify-between gap-3">
                                                <dt className="text-muted">Volumetric weight</dt>
                                                <dd className="font-bold">{formatKg(result.volumetricKg)}</dd>
                                            </div>
                                            <div className="flex justify-between gap-3">
                                                <dt className="text-muted">
                                                    Chargeable weight
                                                    <span className="ml-1.5 font-mono text-[9px] uppercase tracking-[0.1em] text-accent">
                                                        ({result.higherOf === 'actual' ? 'actual is higher' : 'volumetric is higher'})
                                                    </span>
                                                </dt>
                                                <dd className="font-bold text-accent">{formatKg(result.chargeableKg)}</dd>
                                            </div>
                                            <div className="flex justify-between gap-3">
                                                <dt className="text-muted">Route</dt>
                                                <dd className="font-bold">
                                                    {result.senderPincode} → {result.receiverPincode}
                                                </dd>
                                            </div>
                                            <div className="flex justify-between gap-3">
                                                <dt className="text-muted">Parcel value</dt>
                                                <dd className="font-bold">₹{formatNumber(result.parcelValue)}</dd>
                                            </div>
                                        </dl>

                                        {result.chargeableKg > 2 && (
                                            <div className="mt-5 flex items-start gap-2.5 rounded-xl border-2 border-ink bg-accent-soft p-4">
                                                <Info size={16} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                                                <div className="space-y-2.5 text-xs font-semibold leading-relaxed md:text-sm">
                                                    <p>
                                                        Monthly volume of 7500 kg or more? You get a{' '}
                                                        <span className="font-extrabold">50% discount</span> on the above rates —
                                                        mention it when you contact us.
                                                    </p>
                                                    <p className="border-t border-ink/20 pt-2.5">
                                                        Multi Box <span className="font-extrabold">100 kg or more</span> shipment to a
                                                        single pincode — now send at{' '}
                                                        <span className="font-extrabold">₹14 per kg only</span>.
                                                    </p>
                                                </div>
                                            </div>
                                        )}
                                    </>
                                )}
                            </div>
                        </div>
                    </Reveal>
                </div>

            </div>
        </section>
    );
};

export default RateCalculator;

