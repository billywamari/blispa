// Blispa mobile grooming: zones, areas and the services the quote form and Leo use.
// Edit prices here and every page, the quote popup and Leo update together.

export const WA_NUMBER = "254746200969";
export const PHONE = "+254746200969";
export const PHONE_LABEL = "0746 200 969";

export interface Zone { id: string; name: string; from: number; time: string; note: string; }

export const ZONES: Zone[] = [
  { id: "z1", name: "Zone 1: CBD and close in", from: 5000, time: "about 30 to 45 minutes to reach you", note: "CBD hotels, Upper Hill, Westlands, Parklands, Kilimani, Kileleshwa, Lavington, Hurlingham, Riverside, South B and South C" },
  { id: "z2", name: "Zone 2: leafy suburbs", from: 7000, time: "about 45 to 75 minutes to reach you", note: "Karen, Runda, Muthaiga, Gigiri, Kitisuru, Spring Valley, Loresho, Nyari, Rosslyn, Ridgeways, Garden Estate, Langata, Kasarani, Embakasi, Ruaka" },
  { id: "z3", name: "Zone 3: outer Nairobi", from: 9000, time: "plan for 75 minutes or more", note: "Syokimau, Kitengela, Rongai, Ngong, Ruiru, Juja, Thika Road beyond Kasarani, Kiambu town, Limuru" },
];

export interface Area { slug: string; name: string; zone: string; }

export const AREAS: Area[] = [
  { slug: "cbd", name: "Nairobi CBD", zone: "z1" },
  { slug: "upper-hill", name: "Upper Hill", zone: "z1" },
  { slug: "westlands", name: "Westlands", zone: "z1" },
  { slug: "parklands", name: "Parklands", zone: "z1" },
  { slug: "kilimani", name: "Kilimani", zone: "z1" },
  { slug: "kileleshwa", name: "Kileleshwa", zone: "z1" },
  { slug: "lavington", name: "Lavington", zone: "z1" },
  { slug: "hurlingham", name: "Hurlingham", zone: "z1" },
  { slug: "riverside", name: "Riverside", zone: "z1" },
  { slug: "south-b-and-south-c", name: "South B and South C", zone: "z1" },
  { slug: "karen", name: "Karen", zone: "z2" },
  { slug: "runda", name: "Runda", zone: "z2" },
  { slug: "muthaiga", name: "Muthaiga", zone: "z2" },
  { slug: "gigiri", name: "Gigiri", zone: "z2" },
  { slug: "kitisuru", name: "Kitisuru", zone: "z2" },
  { slug: "spring-valley", name: "Spring Valley", zone: "z2" },
  { slug: "loresho", name: "Loresho", zone: "z2" },
  { slug: "nyari", name: "Nyari", zone: "z2" },
  { slug: "rosslyn", name: "Rosslyn", zone: "z2" },
  { slug: "ridgeways", name: "Ridgeways", zone: "z2" },
  { slug: "garden-estate", name: "Garden Estate", zone: "z2" },
  { slug: "langata", name: "Langata", zone: "z2" },
  { slug: "kasarani", name: "Kasarani", zone: "z2" },
  { slug: "embakasi", name: "Embakasi and JKIA hotels", zone: "z2" },
  { slug: "ruaka", name: "Ruaka", zone: "z2" },
  { slug: "syokimau", name: "Syokimau", zone: "z3" },
  { slug: "kitengela", name: "Kitengela", zone: "z3" },
  { slug: "rongai", name: "Rongai", zone: "z3" },
  { slug: "ngong", name: "Ngong", zone: "z3" },
  { slug: "ruiru", name: "Ruiru", zone: "z3" },
];

// price 0 means Blispa confirms the price on WhatsApp.
// Shop menu prices used by the quote estimate. "barber" items are covered by the home visit fee for the first person.
export interface Svc { id: string; label: string; price: number; barber?: boolean; from?: boolean; }

export const SERVICES: Svc[] = [
  { id: "haircut", label: "Haircut", price: 1000, barber: true },
  { id: "beard", label: "Beard trim or razor", price: 700, barber: true },
  { id: "shave", label: "Razor head shave", price: 1200, barber: true },
  { id: "kids", label: "Kids haircut", price: 0, barber: true },
  { id: "ladies", label: "Ladies cut", price: 1500, barber: true },
  { id: "colour", label: "Hair or beard dye", price: 1000, from: true },
  { id: "locs", label: "Locs retwist", price: 0 },
  { id: "facial", label: "Facial", price: 2500 },
  { id: "massage", label: "Full body massage", price: 3500 },
  { id: "deep", label: "Deep tissue massage", price: 4500 },
  { id: "pedicure", label: "Pedicure", price: 2500 },
  { id: "manicure", label: "Manicure", price: 1500 },
  { id: "waxing", label: "Waxing", price: 1500, from: true },
];

export const zoneById = (id: string) => ZONES.find((z) => z.id === id)!;
export const areaBySlug = (slug: string) => AREAS.find((a) => a.slug === slug);
export const ksh = (n: number) => "KSh " + n.toLocaleString("en-KE");
