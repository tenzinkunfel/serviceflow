import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { store } from "@/lib/store";
import { checkRateLimit } from "@/lib/security/rate-limit";
import { sanitizeText } from "@/lib/security/sanitize";

const CreateOrderSchema = z.object({
  visit_id: z.string().min(1, "Visit ID is required"),
  spot_id: z.string().min(1, "Spot ID is required"),
  lines: z
    .array(
      z.object({
        offering_id: z.string().min(1),
        quantity: z.number().int().min(1).max(50),
        notes: z.string().max(200).optional(),
      })
    )
    .min(1, "Order must have at least one offering")
    .max(25, "Maximum 25 distinct offerings per order"),
  note: z.string().max(300).optional(),
  idempotency_key: z.string().min(8, "Idempotency key required"),
});

// Cache for idempotency keys to avoid duplicate order insertions on flaky networks
const idempotencyCache = new Map<string, any>();

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get("x-forwarded-for") || "127.0.0.1";
    const rateCheck = checkRateLimit(ip, 10, 1.0); // max 10 requests, 1 token/sec refill
    if (!rateCheck.allowed) {
      return NextResponse.json(
        { error: "Too many requests. Please wait a moment before sending another order." },
        { status: 429 }
      );
    }

    const body = await req.json();
    const parsed = CreateOrderSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid order payload", details: parsed.error.format() },
        { status: 400 }
      );
    }

    const { visit_id, spot_id, lines, note, idempotency_key } = parsed.data;

    // Check Idempotency Key
    if (idempotencyCache.has(idempotency_key)) {
      const cached = idempotencyCache.get(idempotency_key);
      return NextResponse.json({ success: true, order: cached, duplicate: true });
    }

    // Check if Spot is blocked
    const spot = store.getSpotById(spot_id);
    if (spot && spot.is_blocked) {
      return NextResponse.json(
        { error: "This spot is temporarily paused by venue staff." },
        { status: 403 }
      );
    }

    // Sanitize user inputs
    const sanitizedNote = note ? sanitizeText(note) : undefined;
    const sanitizedLines = lines.map((l) => ({
      offering_id: l.offering_id,
      quantity: l.quantity,
      notes: l.notes ? sanitizeText(l.notes) : undefined,
    }));

    // Dispatch order under the visit tab
    const order = store.createOrderForVisit(visit_id, sanitizedLines, sanitizedNote);
    idempotencyCache.set(idempotency_key, order);

    return NextResponse.json({
      success: true,
      order,
    });
  } catch (err: any) {
    console.error("Order creation error:", err);
    return NextResponse.json(
      { error: "Internal server error creating order" },
      { status: 500 }
    );
  }
}
