import { afterEach, describe, expect, it, vi } from "vitest";
import { inOfficeHours, marketOf, zoneFor } from "@/lib/markets";
import { currentCountry, withCountry } from "@/lib/marketContext";
import { serperSearch } from "@/lib/enrich/searchProviders";
import { runSearch, type Deps } from "@/lib/pipeline";
import { emptyAudit } from "@/lib/enrich/crawl";
import { noStore } from "@/lib/prefill";
import type { SearchParams } from "@/lib/types";

afterEach(() => vi.unstubAllGlobals());

describe("countries", () => {
  it("knows each country's time zones and working week", () => {
    expect(zoneFor("US", -95.37)).toBe("America/Chicago"); // Houston
    expect(zoneFor("US", -118.24)).toBe("America/Los_Angeles");
    expect(zoneFor("AU", 115.86)).toBe("Australia/Perth");
    expect(zoneFor("AE")).toBe("Asia/Dubai");
    // Monday 10:00 in Houston is office hours there; the same moment is 20:30 in India
    const houstonMon10 = new Date("2026-10-05T15:00:00Z");
    expect(inOfficeHours(houstonMon10, "US", -95.37)).toBe(true);
    expect(inOfficeHours(houstonMon10, "IN")).toBe(false);
    // Sunday is a working day in Saudi Arabia, Friday isn't
    expect(inOfficeHours(new Date("2026-10-04T07:00:00Z"), "SA")).toBe(true);
    expect(inOfficeHours(new Date("2026-10-09T07:00:00Z"), "SA")).toBe(false);
    expect(marketOf("xx").code).toBe("IN");
  });

  it("covers Europe, Africa and more of Asia", async () => {
    const { MARKETS, mobileIn } = await import("@/lib/markets");
    const { normalizePhone } = await import("@/lib/util");
    const { inCountry } = await import("@/lib/sources/webSearch");
    for (const c of ["GB", "DE", "FR", "ZA", "NG", "KE", "SG", "PK"]) expect(MARKETS[c as keyof typeof MARKETS]).toBeDefined();
    // every country's time zone is real
    for (const m of Object.values(MARKETS)) expect(() => new Intl.DateTimeFormat("en", { timeZone: m.tz })).not.toThrow();
    // phones read in their own country, and mobiles are told apart
    expect(normalizePhone("082 555 1234", "ZA")).toBe("+27825551234");
    expect(mobileIn("+27825551234")).toBe(true);
    expect(mobileIn("+27215551234")).toBe(false); // Cape Town landline
    expect(normalizePhone("07911 123456", "GB")).toBe("+447911123456");
    expect(mobileIn("+447911123456")).toBe(true);
    // Monday 10:00 in Johannesburg is office hours; Friday in Cairo isn't
    expect(inOfficeHours(new Date("2026-10-05T08:00:00Z"), "ZA")).toBe(true);
    expect(inOfficeHours(new Date("2026-10-09T08:00:00Z"), "EG")).toBe(false);
    // Mexico, Brazil, Turkey, Indonesia
    expect(zoneFor("MX", -117.04)).toBe("America/Tijuana");
    expect(zoneFor("MX", -86.85)).toBe("America/Cancun");
    expect(zoneFor("BR", -60.02)).toBe("America/Manaus"); // Manaus
    expect(zoneFor("BR", -46.63)).toBe("America/Sao_Paulo");
    expect(zoneFor("ID", 115.22)).toBe("Asia/Makassar"); // Bali
    expect(normalizePhone("(11) 91234-5678", "BR")).toBe("+5511912345678");
    expect(mobileIn("+5511912345678")).toBe(true);
    expect(normalizePhone("0532 123 45 67", "TR")).toBe("+905321234567");
    expect(mobileIn("+905321234567")).toBe(true);
    expect(normalizePhone("0812-3456-7890", "ID")).toBe("+6281234567890");
    await withCountry("BR", async () => expect(inCountry("example.com", "Entregamos em todo o Brasil", "Curitiba")).toBe(true));
    // a page names the country, or another name for it
    await withCountry("DE", async () => expect(inCountry("example.com", "Wir sind in Deutschland", "Berlin")).toBe(true));
    await withCountry("GB", async () => expect(inCountry("shop.co.uk", "", "Leeds")).toBe(true));
    await withCountry("ZA", async () => expect(inCountry("example.com", "Proudly South African, based in South Africa", "Durban")).toBe(true));
  });

  it("search engines are asked for results in the search's country", async () => {
    let body = "";
    vi.stubGlobal("fetch", async (_u: string, init: RequestInit) => ((body = String(init.body)), new Response(JSON.stringify({ organic: [] }))));
    await withCountry("AE", () => serperSearch("logistics company Dubai", "k"));
    expect(JSON.parse(body).gl).toBe("ae");
    await serperSearch("x", "k");
    expect(JSON.parse(body).gl).toBe("in"); // outside a search: India, as before
  });

  it("a US search reads US numbers, tags leads with the country, and each lookup sees it", async () => {
    const seen: string[] = [];
    const deps: Deps = {
      keys: { google: "k" }, store: noStore, revealMs: 0, previewMs: 0,
      google: async ({ category, city }) => (seen.push(currentCountry()), { requests: 1, places: [{ source: "google", sourceId: "g1", name: "Lone Star Freight", category, city, phone: "(713) 555-0100", website: "https://lonestarfreight.com" }] }),
      geocode: async () => (seen.push(currentCountry()), { box: { south: 29.6, west: -95.5, north: 29.9, east: -95.2 }, via: "test" }),
      osm: async () => [],
      discover: async () => ({ tried: [] }),
      audit: async () => (seen.push(currentCountry()), { ...emptyAudit("ok"), https: true, mobileViewport: true }),
      pageSpeed: async () => ({ score: 90 }), apollo: async () => null, social: async () => [], web: async () => ({ places: [], queries: 0, rejected: [] }), gmaps: async () => [], igLookup: async () => null, fbSearch: async () => [], checkCandidate: async () => ({ ok: false, evidence: "" }),
    };
    const params: SearchParams = { sells: "website_development", categories: ["dentist"], city: "Houston", perCategory: 20, country: "US", sources: { google: true, osm: false, apollo: false, instagram: false, facebook: false, web: false, gmaps: false }, pageSpeed: false, verifyWebsites: false, webSearch: false };
    const r = await runSearch(params, deps, () => {});
    expect(seen.every((c) => c === "US")).toBe(true);
    expect(r.leads[0]).toMatchObject({ country: "US", phone: "+17135550100" });
    expect(currentCountry()).toBe("IN");
  });
});
