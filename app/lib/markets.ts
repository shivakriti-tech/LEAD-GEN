/**
 * Countries the app searches in. Each one says how to look things up there (map, Google region,
 * search engines, web addresses), how phone numbers look, and when people are at work (for email).
 * India stays the default, so existing searches behave as before.
 */

export type CountryCode =
  | "IN" | "US" | "CA" | "AE" | "SA" | "QA" | "KW" | "OM" | "BH" | "AU" | "NZ"
  | "GB" | "IE" | "DE" | "FR" | "NL" | "BE" | "ES" | "PT" | "IT" | "CH" | "AT" | "SE" | "NO" | "DK" | "FI" | "PL"
  | "ZA" | "NG" | "KE" | "EG"
  | "SG" | "MY" | "PH" | "PK" | "BD" | "LK" | "ID"
  | "TR" | "MX" | "BR";

export interface Market {
  code: CountryCode;
  name: string;
  /** Lower-case ISO code for Nominatim / search engines. */
  cc: string;
  /** Web addresses businesses there use, most common first (for guessing a missing website). */
  tlds: string[];
  currency: { code: string; symbol: string };
  /** Main time zone; big countries pick by longitude (zoneFor). */
  tz: string;
  /** Working days, 0 = Sunday … 6 = Saturday. */
  workDays: number[];
  /** Mobile number prefixes in E.164 (WhatsApp-able), when they can be told apart. */
  mobile?: RegExp;
  /** Cities offered in the search form (anything else can be typed). */
  cities: string[];
  /** Other names a web page may call the country by (lower case, letters and spaces only). */
  aliases?: string[];
  group: "India" | "North America" | "Gulf" | "Australia & NZ" | "Latin America" | "Europe" | "Africa" | "Asia";
}

const MON_FRI = [1, 2, 3, 4, 5];
const SUN_THU = [0, 1, 2, 3, 4];
const SUN_THU_SAT = [0, 1, 2, 3, 4, 6];

export const MARKETS: Record<CountryCode, Market> = {
  IN: { code: "IN", name: "India", cc: "in", tlds: ["com", "in", "co.in"], currency: { code: "INR", symbol: "₹" }, tz: "Asia/Kolkata", workDays: [1, 2, 3, 4, 5, 6], mobile: /^\+91[6-9]\d{9}$/, cities: ["Vadodara", "Ahmedabad", "Surat", "Mumbai", "Pune", "Delhi", "Bengaluru"], group: "India" },
  US: { code: "US", name: "United States", cc: "us", tlds: ["com", "us", "co", "net"], currency: { code: "USD", symbol: "$" }, tz: "America/New_York", workDays: MON_FRI, cities: ["Houston", "Dallas", "Los Angeles", "Chicago", "Atlanta", "Miami", "New York", "Denver", "Phoenix", "Seattle"], aliases: ["usa", "u s a"], group: "North America" },
  CA: { code: "CA", name: "Canada", cc: "ca", tlds: ["ca", "com"], currency: { code: "CAD", symbol: "C$" }, tz: "America/Toronto", workDays: MON_FRI, cities: ["Toronto", "Calgary", "Vancouver", "Montreal", "Edmonton", "Mississauga"], group: "North America" },
  AE: { code: "AE", name: "United Arab Emirates", cc: "ae", tlds: ["ae", "com"], currency: { code: "AED", symbol: "AED " }, tz: "Asia/Dubai", workDays: MON_FRI, mobile: /^\+9715\d{8}$/, cities: ["Dubai", "Abu Dhabi", "Sharjah", "Ajman", "Ras Al Khaimah"], aliases: ["uae", "dubai"], group: "Gulf" },
  SA: { code: "SA", name: "Saudi Arabia", cc: "sa", tlds: ["com.sa", "sa", "com"], currency: { code: "SAR", symbol: "SAR " }, tz: "Asia/Riyadh", workDays: SUN_THU, mobile: /^\+9665\d{8}$/, cities: ["Riyadh", "Jeddah", "Dammam", "Al Khobar", "Jubail"], aliases: ["ksa"], group: "Gulf" },
  QA: { code: "QA", name: "Qatar", cc: "qa", tlds: ["com.qa", "qa", "com"], currency: { code: "QAR", symbol: "QAR " }, tz: "Asia/Qatar", workDays: SUN_THU, mobile: /^\+974[3567]\d{7}$/, cities: ["Doha"], group: "Gulf" },
  KW: { code: "KW", name: "Kuwait", cc: "kw", tlds: ["com.kw", "com"], currency: { code: "KWD", symbol: "KWD " }, tz: "Asia/Kuwait", workDays: SUN_THU, mobile: /^\+965[569]\d{7}$/, cities: ["Kuwait City"], group: "Gulf" },
  OM: { code: "OM", name: "Oman", cc: "om", tlds: ["com.om", "om", "com"], currency: { code: "OMR", symbol: "OMR " }, tz: "Asia/Muscat", workDays: SUN_THU, mobile: /^\+968[79]\d{7}$/, cities: ["Muscat", "Sohar", "Salalah"], group: "Gulf" },
  BH: { code: "BH", name: "Bahrain", cc: "bh", tlds: ["com.bh", "bh", "com"], currency: { code: "BHD", symbol: "BHD " }, tz: "Asia/Bahrain", workDays: SUN_THU, mobile: /^\+973[36]\d{7}$/, cities: ["Manama"], group: "Gulf" },
  AU: { code: "AU", name: "Australia", cc: "au", tlds: ["com.au", "au", "com"], currency: { code: "AUD", symbol: "A$" }, tz: "Australia/Sydney", workDays: MON_FRI, mobile: /^\+614\d{8}$/, cities: ["Sydney", "Melbourne", "Brisbane", "Perth", "Adelaide"], group: "Australia & NZ" },
  NZ: { code: "NZ", name: "New Zealand", cc: "nz", tlds: ["co.nz", "nz", "com"], currency: { code: "NZD", symbol: "NZ$" }, tz: "Pacific/Auckland", workDays: MON_FRI, mobile: /^\+642\d{7,9}$/, cities: ["Auckland", "Wellington", "Christchurch"], group: "Australia & NZ" },
  GB: { code: "GB", name: "United Kingdom", cc: "gb", tlds: ["co.uk", "uk", "com"], currency: { code: "GBP", symbol: "£" }, tz: "Europe/London", workDays: MON_FRI, mobile: /^\+447\d{9}$/, cities: ["London", "Manchester", "Birmingham", "Leeds", "Glasgow", "Liverpool", "Bristol", "Edinburgh"], aliases: ["uk", "england", "scotland", "wales", "great britain"], group: "Europe" },
  IE: { code: "IE", name: "Ireland", cc: "ie", tlds: ["ie", "com"], currency: { code: "EUR", symbol: "€" }, tz: "Europe/Dublin", workDays: MON_FRI, mobile: /^\+3538[3-9]\d{7}$/, cities: ["Dublin", "Cork", "Galway", "Limerick"], group: "Europe" },
  DE: { code: "DE", name: "Germany", cc: "de", tlds: ["de", "com"], currency: { code: "EUR", symbol: "€" }, tz: "Europe/Berlin", workDays: MON_FRI, mobile: /^\+491[5-7]\d{8,9}$/, cities: ["Berlin", "Munich", "Hamburg", "Frankfurt", "Cologne", "Stuttgart", "Düsseldorf"], aliases: ["deutschland"], group: "Europe" },
  FR: { code: "FR", name: "France", cc: "fr", tlds: ["fr", "com"], currency: { code: "EUR", symbol: "€" }, tz: "Europe/Paris", workDays: MON_FRI, mobile: /^\+33[67]\d{8}$/, cities: ["Paris", "Lyon", "Marseille", "Toulouse", "Nice", "Lille", "Bordeaux"], group: "Europe" },
  NL: { code: "NL", name: "Netherlands", cc: "nl", tlds: ["nl", "com"], currency: { code: "EUR", symbol: "€" }, tz: "Europe/Amsterdam", workDays: MON_FRI, mobile: /^\+316\d{8}$/, cities: ["Amsterdam", "Rotterdam", "The Hague", "Utrecht", "Eindhoven"], aliases: ["holland", "nederland", "the netherlands"], group: "Europe" },
  BE: { code: "BE", name: "Belgium", cc: "be", tlds: ["be", "com"], currency: { code: "EUR", symbol: "€" }, tz: "Europe/Brussels", workDays: MON_FRI, mobile: /^\+324[5-9]\d{7}$/, cities: ["Brussels", "Antwerp", "Ghent", "Liège"], aliases: ["belgique", "belgie", "belgië"], group: "Europe" },
  ES: { code: "ES", name: "Spain", cc: "es", tlds: ["es", "com"], currency: { code: "EUR", symbol: "€" }, tz: "Europe/Madrid", workDays: MON_FRI, mobile: /^\+34[67]\d{8}$/, cities: ["Madrid", "Barcelona", "Valencia", "Seville", "Málaga", "Bilbao"], aliases: ["espana", "españa"], group: "Europe" },
  PT: { code: "PT", name: "Portugal", cc: "pt", tlds: ["pt", "com"], currency: { code: "EUR", symbol: "€" }, tz: "Europe/Lisbon", workDays: MON_FRI, mobile: /^\+3519[1236]\d{7}$/, cities: ["Lisbon", "Porto", "Braga", "Faro"], group: "Europe" },
  IT: { code: "IT", name: "Italy", cc: "it", tlds: ["it", "com"], currency: { code: "EUR", symbol: "€" }, tz: "Europe/Rome", workDays: MON_FRI, mobile: /^\+393\d{8,9}$/, cities: ["Milan", "Rome", "Turin", "Naples", "Bologna", "Florence"], aliases: ["italia"], group: "Europe" },
  CH: { code: "CH", name: "Switzerland", cc: "ch", tlds: ["ch", "com"], currency: { code: "CHF", symbol: "CHF " }, tz: "Europe/Zurich", workDays: MON_FRI, mobile: /^\+417[5-9]\d{7}$/, cities: ["Zurich", "Geneva", "Basel", "Bern", "Lausanne"], aliases: ["schweiz", "suisse", "svizzera"], group: "Europe" },
  AT: { code: "AT", name: "Austria", cc: "at", tlds: ["at", "com"], currency: { code: "EUR", symbol: "€" }, tz: "Europe/Vienna", workDays: MON_FRI, mobile: /^\+436[5-9]\d{6,10}$/, cities: ["Vienna", "Graz", "Linz", "Salzburg"], aliases: ["osterreich", "österreich"], group: "Europe" },
  SE: { code: "SE", name: "Sweden", cc: "se", tlds: ["se", "com"], currency: { code: "SEK", symbol: "SEK " }, tz: "Europe/Stockholm", workDays: MON_FRI, mobile: /^\+467[02369]\d{7}$/, cities: ["Stockholm", "Gothenburg", "Malmö", "Uppsala"], aliases: ["sverige"], group: "Europe" },
  NO: { code: "NO", name: "Norway", cc: "no", tlds: ["no", "com"], currency: { code: "NOK", symbol: "NOK " }, tz: "Europe/Oslo", workDays: MON_FRI, mobile: /^\+47[49]\d{7}$/, cities: ["Oslo", "Bergen", "Trondheim", "Stavanger"], aliases: ["norge"], group: "Europe" },
  DK: { code: "DK", name: "Denmark", cc: "dk", tlds: ["dk", "com"], currency: { code: "DKK", symbol: "DKK " }, tz: "Europe/Copenhagen", workDays: MON_FRI, cities: ["Copenhagen", "Aarhus", "Odense", "Aalborg"], aliases: ["danmark"], group: "Europe" },
  FI: { code: "FI", name: "Finland", cc: "fi", tlds: ["fi", "com"], currency: { code: "EUR", symbol: "€" }, tz: "Europe/Helsinki", workDays: MON_FRI, mobile: /^\+358(4\d|50)\d{5,8}$/, cities: ["Helsinki", "Espoo", "Tampere", "Turku"], aliases: ["suomi"], group: "Europe" },
  PL: { code: "PL", name: "Poland", cc: "pl", tlds: ["pl", "com"], currency: { code: "PLN", symbol: "zł " }, tz: "Europe/Warsaw", workDays: MON_FRI, cities: ["Warsaw", "Kraków", "Wrocław", "Gdańsk", "Poznań", "Łódź"], aliases: ["polska"], group: "Europe" },
  ZA: { code: "ZA", name: "South Africa", cc: "za", tlds: ["co.za", "za", "com"], currency: { code: "ZAR", symbol: "R " }, tz: "Africa/Johannesburg", workDays: MON_FRI, mobile: /^\+27(6\d|7[0-46-9]|8[1-4])\d{7}$/, cities: ["Johannesburg", "Cape Town", "Durban", "Pretoria", "Port Elizabeth", "Bloemfontein"], aliases: ["rsa"], group: "Africa" },
  NG: { code: "NG", name: "Nigeria", cc: "ng", tlds: ["com.ng", "ng", "com"], currency: { code: "NGN", symbol: "₦" }, tz: "Africa/Lagos", workDays: MON_FRI, mobile: /^\+234[789][01]\d{8}$/, cities: ["Lagos", "Abuja", "Port Harcourt", "Ibadan", "Kano"], group: "Africa" },
  KE: { code: "KE", name: "Kenya", cc: "ke", tlds: ["co.ke", "ke", "com"], currency: { code: "KES", symbol: "KSh " }, tz: "Africa/Nairobi", workDays: MON_FRI, mobile: /^\+254(7\d|1[01])\d{7}$/, cities: ["Nairobi", "Mombasa", "Kisumu", "Nakuru"], group: "Africa" },
  EG: { code: "EG", name: "Egypt", cc: "eg", tlds: ["com.eg", "eg", "com"], currency: { code: "EGP", symbol: "EGP " }, tz: "Africa/Cairo", workDays: SUN_THU, mobile: /^\+201[0125]\d{8}$/, cities: ["Cairo", "Alexandria", "Giza", "New Cairo"], group: "Africa" },
  SG: { code: "SG", name: "Singapore", cc: "sg", tlds: ["com.sg", "sg", "com"], currency: { code: "SGD", symbol: "S$" }, tz: "Asia/Singapore", workDays: MON_FRI, mobile: /^\+65[89]\d{7}$/, cities: ["Singapore"], group: "Asia" },
  MY: { code: "MY", name: "Malaysia", cc: "my", tlds: ["com.my", "my", "com"], currency: { code: "MYR", symbol: "RM " }, tz: "Asia/Kuala_Lumpur", workDays: MON_FRI, mobile: /^\+601\d{8,9}$/, cities: ["Kuala Lumpur", "Petaling Jaya", "Penang", "Johor Bahru", "Shah Alam"], group: "Asia" },
  PH: { code: "PH", name: "Philippines", cc: "ph", tlds: ["com.ph", "ph", "com"], currency: { code: "PHP", symbol: "₱" }, tz: "Asia/Manila", workDays: MON_FRI, mobile: /^\+639\d{9}$/, cities: ["Manila", "Quezon City", "Makati", "Cebu City", "Davao City"], group: "Asia" },
  PK: { code: "PK", name: "Pakistan", cc: "pk", tlds: ["com.pk", "pk", "com"], currency: { code: "PKR", symbol: "Rs " }, tz: "Asia/Karachi", workDays: MON_FRI, mobile: /^\+923\d{9}$/, cities: ["Karachi", "Lahore", "Islamabad", "Rawalpindi", "Faisalabad"], group: "Asia" },
  BD: { code: "BD", name: "Bangladesh", cc: "bd", tlds: ["com.bd", "bd", "com"], currency: { code: "BDT", symbol: "৳" }, tz: "Asia/Dhaka", workDays: SUN_THU_SAT, mobile: /^\+8801[3-9]\d{8}$/, cities: ["Dhaka", "Chittagong", "Sylhet", "Khulna"], group: "Asia" },
  LK: { code: "LK", name: "Sri Lanka", cc: "lk", tlds: ["lk", "com"], currency: { code: "LKR", symbol: "Rs " }, tz: "Asia/Colombo", workDays: MON_FRI, mobile: /^\+947\d{8}$/, cities: ["Colombo", "Kandy", "Galle", "Negombo"], group: "Asia" },
  ID: { code: "ID", name: "Indonesia", cc: "id", tlds: ["co.id", "id", "com"], currency: { code: "IDR", symbol: "Rp " }, tz: "Asia/Jakarta", workDays: MON_FRI, mobile: /^\+628\d{8,11}$/, cities: ["Jakarta", "Surabaya", "Bandung", "Medan", "Bali", "Semarang", "Makassar"], group: "Asia" },
  TR: { code: "TR", name: "Turkey", cc: "tr", tlds: ["com.tr", "tr", "com"], currency: { code: "TRY", symbol: "₺" }, tz: "Europe/Istanbul", workDays: MON_FRI, mobile: /^\+905\d{9}$/, cities: ["Istanbul", "Ankara", "Izmir", "Bursa", "Antalya"], aliases: ["turkiye", "türkiye"], group: "Europe" },
  MX: { code: "MX", name: "Mexico", cc: "mx", tlds: ["com.mx", "mx", "com"], currency: { code: "MXN", symbol: "MX$" }, tz: "America/Mexico_City", workDays: MON_FRI, cities: ["Mexico City", "Guadalajara", "Monterrey", "Puebla", "Tijuana", "Querétaro", "Cancún"], aliases: ["méxico"], group: "Latin America" },
  BR: { code: "BR", name: "Brazil", cc: "br", tlds: ["com.br", "br", "com"], currency: { code: "BRL", symbol: "R$" }, tz: "America/Sao_Paulo", workDays: MON_FRI, mobile: /^\+55[1-9]{2}9\d{8}$/, cities: ["São Paulo", "Rio de Janeiro", "Belo Horizonte", "Brasília", "Curitiba", "Porto Alegre", "Salvador"], aliases: ["brasil"], group: "Latin America" },
};

export const marketOf = (code?: string): Market => MARKETS[(code?.toUpperCase() as CountryCode) ?? "IN"] ?? MARKETS.IN;
export const isCountry = (c: unknown): c is CountryCode => typeof c === "string" && c.toUpperCase() in MARKETS;

/** Time zone for a place: by longitude in the countries that span several. */
export function zoneFor(country: string | undefined, lng?: number): string {
  const m = marketOf(country);
  if (lng == null || !Number.isFinite(lng)) return m.tz;
  if (m.code === "US") return lng > -87.5 ? "America/New_York" : lng > -101 ? "America/Chicago" : lng > -115 ? (lng > -114 ? "America/Denver" : "America/Phoenix") : "America/Los_Angeles";
  if (m.code === "CA") return lng > -67 ? "America/Halifax" : lng > -90 ? "America/Toronto" : lng > -102 ? "America/Winnipeg" : lng > -120 ? "America/Edmonton" : "America/Vancouver";
  if (m.code === "MX") return lng < -114.5 ? "America/Tijuana" : lng < -106 ? "America/Mazatlan" : lng > -88.2 ? "America/Cancun" : "America/Mexico_City";
  if (m.code === "BR") return lng < -54 ? "America/Manaus" : "America/Sao_Paulo";
  if (m.code === "ID") return lng > 127 ? "Asia/Jayapura" : lng > 114.5 ? "Asia/Makassar" : "Asia/Jakarta";
  if (m.code === "AU") return lng > 141 ? "Australia/Sydney" : lng > 129 ? "Australia/Adelaide" : "Australia/Perth";
  return m.tz;
}

/** Local weekday (0–6), date and minutes after midnight in a time zone. */
export function localParts(now: Date, tz: string): { date: string; weekday: number; minutes: number } {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-GB", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", weekday: "short", hour12: false }).formatToParts(now).map((x) => [x.type, x.value]));
  return { date: `${p.year}-${p.month}-${p.day}`, weekday: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(p.weekday), minutes: (Number(p.hour) % 24) * 60 + Number(p.minute) };
}

/** Office hours where the lead is: their working days, 9:30–17:30 local time. */
export function inOfficeHours(now: Date, country: string | undefined, lng?: number): boolean {
  const m = marketOf(country);
  const t = localParts(now, zoneFor(country, lng));
  return m.workDays.includes(t.weekday) && t.minutes >= 9 * 60 + 30 && t.minutes < 17 * 60 + 30;
}

/** A mobile (WhatsApp-able) number in its country, when that can be told from the number. */
export function mobileIn(phone?: string): boolean {
  if (!phone) return false;
  return Object.values(MARKETS).some((m) => m.mobile?.test(phone));
}
