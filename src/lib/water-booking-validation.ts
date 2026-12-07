import { z } from "zod";

export const swimmingAbilitySchema = z.enum(["can-swim", "cannot-swim", "unsure"]);

export interface WaterRaftingEligibility {
  participantAgeDetails: string;
  weightRange: string;
  swimmingAbility: z.infer<typeof swimmingAbilitySchema>;
  consent: true;
}

export interface ValidWaterBookingSubmission {
  idempotencyKey: string;
  serviceSlug: string;
  departureDate: string;
  adults: number;
  children: number;
  quantity: number;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  boardingPoint: string;
  preferredTime: string;
  childrenAges: string;
  languagePreference: string;
  specialRequirements: string;
  raftingEligibility?: WaterRaftingEligibility;
}

const cleanString = (maxLength: number, minimum = 0) => z.string()
  .transform((value) => value.replace(/[\u0000-\u001f\u007f]/g, "").trim())
  .pipe(z.string().min(minimum).max(maxLength));

const dateStringSchema = z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine((value) => {
  const parsed = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(parsed.valueOf()) && parsed.toISOString().slice(0, 10) === value;
});

const raftingEligibilitySchema = z.object({
  participantAgeDetails: cleanString(200, 1),
  weightRange: cleanString(100, 1),
  swimmingAbility: swimmingAbilitySchema,
  consent: z.literal(true),
});

const waterBookingSchema = z.object({
  idempotencyKey: z.uuid(),
  serviceSlug: z.string().regex(/^[a-z0-9-]{3,100}$/),
  departureDate: dateStringSchema,
  adults: z.number().int().min(1).max(30),
  children: z.number().int().min(0).max(29),
  quantity: z.number().int().min(1).max(10).optional().default(1),
  customerName: cleanString(100, 2),
  customerEmail: z.email().max(254).transform((value) => value.toLowerCase()),
  customerPhone: z.string().transform((value) => value.replace(/[\s()-]/g, "")).pipe(z.string().regex(/^\+[1-9]\d{7,14}$/)),
  boardingPoint: cleanString(160, 1),
  preferredTime: z.enum(["Sunrise", "Morning", "Afternoon", "Sunset", "Evening", "Flexible"]),
  childrenAges: cleanString(80).optional().default(""),
  languagePreference: cleanString(60).optional().default(""),
  specialRequirements: cleanString(1200).optional().default(""),
  raftingEligibility: raftingEligibilitySchema.optional(),
  eligibilityConsent: z.boolean().optional(),
  website: z.string().max(0).optional(),
  termsAccepted: z.literal(true),
});

export function validateWaterBookingInput(
  input: Record<string, unknown>,
  today = new Date().toISOString().slice(0, 10),
  requiresRaftingEligibility = false,
) {
  const result = waterBookingSchema.safeParse(input);
  if (!result.success) return { valid: false as const };
  const value = result.data;
  if (value.departureDate < today || value.adults + value.children > 30) return { valid: false as const };
  if (requiresRaftingEligibility && (!value.raftingEligibility || value.eligibilityConsent !== true || !value.raftingEligibility.consent)) {
    return { valid: false as const };
  }

  return { valid: true as const, value };
}
