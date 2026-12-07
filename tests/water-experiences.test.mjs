import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { describe, it } from "node:test";
import ts from "typescript";

const source = await readFile(new URL("../src/lib/water-experiences.ts", import.meta.url), "utf8");
const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022 } }).outputText;
const { boatExperiences, getBoatDestinationExperiences, getBoatExperience, getPublicBoatExperiences, raftingExperiences, waterActivities } = await import(`data:text/javascript;base64,${Buffer.from(compiled).toString("base64")}`);
const pricingSource = await readFile(new URL("../src/lib/water-pricing.ts", import.meta.url), "utf8");
const pricingCompiled = ts.transpileModule(pricingSource, { compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022 } }).outputText;
const { formatWaterPrice } = await import(`data:text/javascript;base64,${Buffer.from(pricingCompiled).toString("base64")}`);
const schemaSource = await readFile(new URL("../src/lib/water-experience-schema.ts", import.meta.url), "utf8");
const schemaCompiled = ts.transpileModule(schemaSource, { compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022 } }).outputText
  .replace('from "@/lib/water-destinations"', `from "data:text/javascript;base64,${Buffer.from(ts.transpileModule(await readFile(new URL("../src/lib/water-destinations.ts", import.meta.url), "utf8"), { compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022 } }).outputText).toString("base64")}"`);
const { createWaterExperienceStructuredData } = await import(`data:text/javascript;base64,${Buffer.from(schemaCompiled).toString("base64")}`);
const originSource = await readFile(new URL("../src/lib/site-origin.ts", import.meta.url), "utf8");
const originCompiled = ts.transpileModule(originSource, { compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022 } }).outputText;
const { normalizeSiteOrigin } = await import(`data:text/javascript;base64,${Buffer.from(originCompiled).toString("base64")}`);
const validationSource = await readFile(new URL("../src/lib/water-booking-validation.ts", import.meta.url), "utf8");
const validationCompiled = ts.transpileModule(validationSource, { compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022 } }).outputText;
const { validateWaterBookingInput } = await import(`data:text/javascript;base64,${Buffer.from(validationCompiled).toString("base64")}`);

function validBookingInput(overrides = {}) {
  return {
    idempotencyKey: "123e4567-e89b-42d3-a456-426614174000",
    departureDate: "2026-11-02",
    adults: 2,
    children: 1,
    customerName: "Test Traveller",
    customerEmail: "TEST@example.com",
    customerPhone: "+91 9876543210",
    boardingPoint: "Assi Ghat",
    preferredTime: "Sunrise",
    termsAccepted: true,
    ...overrides,
  };
}

describe("water experience catalogue", () => {
  it("keeps the seven supplied boat experiences with unique stable slugs", () => {
    assert.equal(boatExperiences.length, 7);
    assert.equal(new Set(boatExperiences.map((item) => item.slug)).size, boatExperiences.length);
    assert.deepEqual(boatExperiences.map((item) => item.priceFrom?.amount), [699, 799, 1099, 1599, 899, 1499, 1199]);
    assert.equal(boatExperiences[4].title, "Group Boat Ride");
  });

  it("limits current boat entries to their supplied Varanasi destination", () => {
    assert.deepEqual(getBoatDestinationExperiences("varanasi").map((item) => item.slug), boatExperiences.map((item) => item.slug));
    assert.deepEqual(getBoatDestinationExperiences("rishikesh"), []);
    assert.equal(getBoatExperience("varanasi", "sunrise-boat-ride")?.title, "Sunrise Boat Ride");
    assert.equal(getBoatExperience("prayagraj", "sunrise-boat-ride"), undefined);
  });

  it("does not claim verified price units, operators, or live availability", () => {
    for (const experience of boatExperiences) {
      assert.equal(experience.pricingUnit, "UNCONFIRMED");
      assert.equal(experience.priceVerified, false);
      assert.equal(experience.operatorVerified, false);
      assert.equal(experience.availabilityStatus, "UNCONFIRMED");
      assert.equal(experience.bookingAdvance.status, "UNCONFIGURED");
    }
  });

  it("keeps draft prices hidden until a price unit is verified", () => {
    assert.equal(formatWaterPrice(boatExperiences[0]), "Price on request");
    assert.equal(formatWaterPrice({ priceFrom: { amount: 699, currency: "INR" }, priceVerified: true, pricingUnit: "PER_PERSON" }), "From INR 699 per person");
    assert.ok(getPublicBoatExperiences().every((experience) => experience.priceFrom === undefined));
  });

  it("references existing local artwork and keeps unverified activity catalogues empty", () => {
    for (const experience of boatExperiences) {
      assert.ok(existsSync(new URL(`../public${experience.image}`, import.meta.url)), experience.image);
      assert.ok(experience.altText.length > 0);
      assert.ok(experience.metaDescription.length > 0);
    }
    assert.deepEqual(raftingExperiences, []);
    assert.deepEqual(waterActivities, []);
  });

  it("creates valid truthful service and breadcrumb JSON-LD without fabricated offers or providers", () => {
    const schema = createWaterExperienceStructuredData(boatExperiences[0], "/boat-rides/varanasi/sunrise-boat-ride", "https://tourism.example");
    assert.doesNotThrow(() => JSON.parse(JSON.stringify(schema)));
    const [service, breadcrumb] = schema["@graph"];
    assert.equal(service["@type"], "Service");
    assert.equal(service.areaServed.name, "Varanasi");
    assert.equal(service.url, "https://tourism.example/boat-rides/varanasi/sunrise-boat-ride");
    assert.equal("offers" in service, false);
    assert.equal("provider" in service, false);
    assert.equal(breadcrumb["@type"], "BreadcrumbList");
    assert.equal(breadcrumb.itemListElement.length, 4);
  });

  it("never emits localhost or an insecure origin for production canonicals", () => {
    assert.equal(normalizeSiteOrigin("http://localhost:3000", true), undefined);
    assert.equal(normalizeSiteOrigin("http://tourism.example", true), undefined);
    assert.equal(normalizeSiteOrigin("https://tourism.example/path", true), "https://tourism.example");
    assert.equal(normalizeSiteOrigin(undefined, false), "http://localhost:3000");
  });

  it("validates water booking dates, contacts, consent, and participant totals", () => {
    const accepted = validateWaterBookingInput(validBookingInput(), "2026-10-27");
    assert.equal(accepted.valid, true);
    if (accepted.valid) assert.equal(accepted.value.customerEmail, "test@example.com");
    assert.equal(validateWaterBookingInput(validBookingInput({ departureDate: "2026-02-31" }), "2026-10-27").valid, false);
    assert.equal(validateWaterBookingInput(validBookingInput({ departureDate: "2026-10-26" }), "2026-10-27").valid, false);
    assert.equal(validateWaterBookingInput(validBookingInput({ adults: 30, children: 1 }), "2026-10-27").valid, false);
    assert.equal(validateWaterBookingInput(validBookingInput({ customerPhone: "9876543210" }), "2026-10-27").valid, false);
    assert.equal(validateWaterBookingInput(validBookingInput({ termsAccepted: false }), "2026-10-27").valid, false);
  });
});