import { quoteFormOptions } from "@/content/quote-form-options";
import {
  preferredContactValues,
  type QuoteFormValues,
  validateQuoteForm,
} from "@/lib/quote-form";

/**
 * Demo quote form handler (Roadmap Phase 10, FR-FORM-032, FR-FORM-059, FR-FORM-070 to FR-FORM-072).
 * It only validates the request and answers. It does not store, log, email, or forward any value,
 * and no response echoes a submitted value. Other methods get the default 405 response.
 */

export const dynamic = "force-dynamic";

/** Upper bound for the raw request body. Far above a valid form; blocks oversized requests. */
const maxBodyBytes = 16 * 1024;

const stringFields = [
  "fullName",
  "email",
  "phone",
  "service",
  "location",
  "cityOrZip",
  "vehicleMake",
  "vehicleModel",
  "vehicleYear",
  "description",
  "preferredContact",
] as const;

const noStore = { "Cache-Control": "no-store" };

function respond(status: number, body: object) {
  return Response.json(body, { status, headers: noStore });
}

const invalidRequest = () => respond(400, { ok: false, error: "invalid_request" });

/** Checks the body shape. Returns null for anything that is not the expected object. */
function parseValues(body: unknown): QuoteFormValues | null {
  if (typeof body !== "object" || body === null || Array.isArray(body)) return null;
  const record = body as Record<string, unknown>;
  for (const field of stringFields) {
    if (typeof record[field] !== "string") return null;
  }
  if (typeof record.privacy !== "boolean") return null;
  if (!preferredContactValues.includes(record.preferredContact as string)) return null;
  const values = {} as QuoteFormValues;
  for (const field of stringFields) values[field] = record[field] as string;
  values.privacy = record.privacy;
  return values;
}

export async function POST(request: Request) {
  try {
    if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
      return respond(415, { ok: false, error: "unsupported_media_type" });
    }
    const text = await request.text();
    if (new TextEncoder().encode(text).length > maxBodyBytes) {
      return respond(413, { ok: false, error: "payload_too_large" });
    }
    let body: unknown;
    try {
      body = JSON.parse(text);
    } catch {
      return invalidRequest();
    }
    const values = parseValues(body);
    if (!values) return invalidRequest();

    const errors = validateQuoteForm(values, quoteFormOptions);
    if (Object.keys(errors).length > 0) {
      // Messages are fixed texts. No submitted value is returned.
      return respond(422, { ok: false, errors });
    }
    // Demonstration only: nothing is stored, logged, emailed, or forwarded.
    return respond(200, { ok: true });
  } catch {
    // Deliberately no logging: the request may hold personal data.
    return respond(500, { ok: false, error: "server_error" });
  }
}
