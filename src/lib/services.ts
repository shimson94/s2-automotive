export type Audience = "trade" | "recovery" | "private";

export type Service = {
  slug: string;
  name: string;
  icon: string; // key used by ServiceIcon
  audience: Audience;
  short: string;
  description: string;
  idealFor: string[];
  process: string[];
  included: string[];
  faqs: { q: string; a: string }[];
  related: string[];
};

export const audienceLabels: Record<Audience, string> = {
  trade: "Dealers & trade",
  recovery: "Recovery",
  private: "Private customers"
};

export const services: Service[] = [
  {
    slug: "dealer-transport",
    name: "Dealer & Trade Transport",
    icon: "truck",
    audience: "trade",
    short: "Dealer-to-dealer, site-to-site and stock moves, anywhere in the UK.",
    description:
      "Reliable vehicle movements for franchised and independent dealerships, car supermarkets, leasing companies and traders. Single cars or regular runs — collected on time, moved on a covered transporter, and delivered with a photo condition report at both ends.",
    idealFor: ["Moving stock between branches", "Dealer-to-dealer sales and swaps", "Prep centre, bodyshop and smart repair runs", "Leasing and fleet movements"],
    process: ["Send the job — collection, delivery and vehicle details", "Agreed price and collection slot confirmed", "Vehicle photographed and loaded at collection", "Delivered and signed off, with photos sent to you"],
    included: ["Photo condition report at collection & delivery", "Goods-in-transit cover while it's with us", "Updates by phone, text or WhatsApp", "Trade rate from £1.30 per loaded mile"],
    faqs: [
      { q: "Do you move vehicles on a trailer or drive them?", a: "Vehicles are moved on our transporter, so no miles are added and there's no wear on the car." },
      { q: "Can you do regular runs?", a: "Yes. Plenty of our work is repeat runs for the same dealers, all at our trade rate. Get in touch with your schedule and we'll plan around it." }
    ],
    related: ["auction-collections", "customer-deliveries"]
  },
  {
    slug: "auction-collections",
    name: "Auction Collections",
    icon: "gavel",
    audience: "trade",
    short: "Collections from all major UK auction sites, straight to your forecourt.",
    description:
      "Bought at auction? We'll collect from any of the major UK auction centres, deal with the release paperwork at the gate, and deliver to your site or prep centre. Non-runners and cars with no keys are no problem.",
    idealFor: ["Physical and online auction purchases", "Multi-car collections", "Non-runners and damaged stock", "Direct delivery to prep or bodyshop"],
    process: ["Send the release details and lot numbers", "Collected from the auction site", "Checked and photographed before loading", "Delivered to your forecourt or prep centre"],
    included: ["Gate release handled for you", "Condition photos at collection", "Non-runners winched on", "Same or next-day collection where possible"],
    faqs: [
      { q: "Which auctions do you collect from?", a: "All the major UK auction sites, plus independent auctions. Tell us where the car is and we'll quote." },
      { q: "How much is an auction collection?", a: "We have fixed prices from BCA sites to West Midlands dealerships, from £50. See the trade prices on our Dealerships page. Other auctions and destinations are quoted individually." },
      { q: "What if the car doesn't start?", a: "Not a problem. Our transporter has a winch, so non-runners can be loaded safely." }
    ],
    related: ["dealer-transport", "non-runner-transport"]
  },
  {
    slug: "customer-deliveries",
    name: "Customer Home Deliveries",
    icon: "key",
    audience: "trade",
    short: "Hand sold cars to your customers at their door, presented properly.",
    description:
      "Sold a car to a customer who lives miles away? We'll deliver it to their door on your behalf, clean, on time and handed over professionally. Part-exchange vehicles can come back on the same trip.",
    idealFor: ["Distance and online sales", "Part-exchange collections on the same trip", "Returns and swaps", "Premium handovers"],
    process: ["Send the customer and vehicle details", "Delivery time agreed with your customer", "Vehicle delivered and handed over", "Signed delivery note and photos sent back to you"],
    included: ["Delivery slot arranged with the customer", "Photo and signature proof of delivery", "Part-exchange collected on the return leg", "Friendly, professional handover"],
    faqs: [
      { q: "Can you bring back the part-exchange?", a: "Yes. We can collect the part-ex at the same handover and bring it back to your site." },
      { q: "Will my customer get updates?", a: "We'll contact your customer directly to arrange the time, and keep you updated throughout." }
    ],
    related: ["dealer-transport", "auction-collections"]
  },
  {
    slug: "breakdown-recovery",
    name: "Breakdown Recovery",
    icon: "siren",
    audience: "recovery",
    short: "Broken down? We'll get you and your car somewhere safe.",
    description:
      "Broken down at home, at work or at the roadside around Birmingham and the West Midlands? Call us and we'll recover your vehicle to your garage, your home or wherever you need it, at a price agreed on the phone.",
    idealFor: ["Roadside breakdowns", "Cars that won't start at home", "Getting a car to a garage or MOT centre", "Flat batteries, clutch and gearbox failures"],
    process: ["Call us and tell us where you are", "Price and arrival estimate agreed on the phone", "We arrive and load your car safely", "Dropped where you need it, with you along for the ride if needed"],
    included: ["Price agreed before we set off", "Non-runners winched on", "Taken to any garage or address", "Card, cash or bank transfer accepted"],
    faqs: [
      { q: "How quickly can you get to me?", a: "It depends where you are and what we're already booked on. Call us and we'll give you an honest arrival estimate before you commit." },
      { q: "Can I travel with my car?", a: "Usually, yes. Let us know when you call how many people need a lift." }
    ],
    related: ["accident-recovery", "non-runner-transport"]
  },
  {
    slug: "accident-recovery",
    name: "Accident Recovery",
    icon: "car",
    audience: "recovery",
    short: "Careful recovery of accident-damaged vehicles to a bodyshop, storage or home.",
    description:
      "After an accident the last thing you need is more hassle. We recover damaged vehicles from the scene or from a holding yard to your bodyshop, home or chosen storage, and handle them with care.",
    idealFor: ["Recovery after a collision", "Moving from police or holding yards", "Delivery to your insurer's bodyshop", "Damaged vehicles that can't be driven"],
    process: ["Call us with the location and vehicle details", "Price agreed and recovery arranged", "Vehicle photographed and loaded safely", "Delivered to the bodyshop, home or storage"],
    included: ["Photos of the vehicle's condition for your records", "Winch loading for non-rolling vehicles", "Delivery to any bodyshop or address", "Clear paperwork for insurers"],
    faqs: [
      { q: "Can you take my car to my insurer's repairer?", a: "Yes. Give us the address and any reference number and we'll deliver it there." },
      { q: "Will you send photos?", a: "Yes. We photograph the vehicle before loading so you have a record for your insurer." }
    ],
    related: ["breakdown-recovery", "non-runner-transport"]
  },
  {
    slug: "non-runner-transport",
    name: "Non-Runner & Private Car Transport",
    icon: "wrench",
    audience: "private",
    short: "Project cars, SORN vehicles, private sales and house moves, door to door.",
    description:
      "Bought a car privately miles away, moving house, or need a project car or SORN vehicle moved? We'll collect and deliver anywhere in the UK, running or not.",
    idealFor: ["Private and eBay purchases", "Project, classic and SORN vehicles", "Moving house or relocating", "Cars without tax or MOT"],
    process: ["Tell us the collection and delivery addresses", "Agreed price and date confirmed", "Collected, photographed and loaded", "Delivered to your door"],
    included: ["Runners and non-runners", "No mileage added", "Photo condition report", "Nationwide coverage"],
    faqs: [
      { q: "Can you move a car with no tax or MOT?", a: "Yes. Because it's on our transporter, it doesn't need to be taxed or MOT'd to be moved." },
      { q: "Do I need to be there at both ends?", a: "Someone needs to hand the keys over and receive the car, but it doesn't have to be you." }
    ],
    related: ["breakdown-recovery", "dealer-transport"]
  }
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
