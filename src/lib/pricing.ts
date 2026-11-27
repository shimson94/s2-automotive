/**
 * Trade pricing. Edit the figures here; the dealerships page, FAQs and chatbot read from this file.
 *
 * BCA prices are for a collection from that site, delivered to a West Midlands dealership.
 * They were worked out as one-way miles from base × £1.65 (£1.30 loaded + 35p empty return),
 * rounded to the nearest £5, with £50–£60 minimums for short runs. Distances are estimates;
 * update a price if the real mileage differs.
 */
export const tradePricing = {
  perLoadedMile: 1.3,
  minimumCharge: 50,
  bcaSites: [
    { site: "Perry Barr", price: 50 },
    { site: "Walsall", price: 50 },
    { site: "Wolverhampton", price: 60 },
    { site: "Measham", price: 60 },
    { site: "Nottingham", price: 90 },
    { site: "Bedford", price: 140 },
    { site: "Thurleigh", price: 145 },
    { site: "Bristol", price: 145 },
    { site: "Manchester", price: 145 },
    { site: "Brighouse", price: 170 },
    { site: "Leeds", price: 190 },
    { site: "Enfield", price: 195 },
    { site: "Blackbushe", price: 195 },
    { site: "Bridgwater", price: 215 },
    { site: "Crawley", price: 265 },
    { site: "Paddock Wood", price: 290 }
  ]
};

export const formatGBP = (n: number) =>
  `£${n.toLocaleString("en-GB", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 })}`;

export const tradeRateText = `${formatGBP(tradePricing.perLoadedMile)} per loaded mile`;
