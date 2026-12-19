// Rate slabs for the Shipment Rate Calculator (Road + Prepaid only).
// Up to 2 kg -> flat Rs.200 (Rs.100 per kg)
// 2.1 - 20 kg -> Rs.25/kg x chargeable weight
// Above 20 - 50 kg -> Rs.17/kg x chargeable weight
// Above 50 - 70 kg -> Rs.14/kg x chargeable weight
// Above 70 kg -> contact customer service (handled as null)
export const RATE_SLABS = [
    { key: '0-2', range: 'Up to 2 kg', rate: '₹200 flat', detail: '₹100 per kg' },
    { key: '2.1-20', range: '2.1 kg – 20 kg', rate: '₹25 / kg', detail: '× total weight' },
    { key: '20-50', range: 'Above 20 kg – 50 kg', rate: '₹17 / kg', detail: '× total weight' },
    { key: '50-70', range: 'Above 50 kg – 70 kg', rate: '₹14 / kg', detail: '× total weight' },
];

export const formatNumber = (value, maxDigits = 2) =>
    new Intl.NumberFormat('en-IN', { maximumFractionDigits: maxDigits }).format(value);

export const formatKg = (kg) => `${formatNumber(Number(kg.toFixed(3)), 3)} kg`;

export const toCm = (value, unit) => (unit === 'inch' ? value * 2.54 : value);

export const getVolumetricKg = (lengthCm, breadthCm, heightCm) =>
    (lengthCm * breadthCm * heightCm) / 5000;

export const getRate = (kg) => {
    if (kg <= 2) {
        return { slabKey: '0-2', cost: 200, basis: 'Flat ₹200 for up to 2 kg (₹100 per kg)' };
    }
    if (kg <= 20) {
        return { slabKey: '2.1-20', cost: kg * 25, basis: `₹25/kg × ${formatKg(kg)}` };
    }
    if (kg <= 50) {
        return { slabKey: '20-50', cost: kg * 17, basis: `₹17/kg × ${formatKg(kg)}` };
    }
    if (kg <= 70) {
        return { slabKey: '50-70', cost: kg * 14, basis: `₹14/kg × ${formatKg(kg)}` };
    }
    return null;
};
