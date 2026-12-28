import { NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  mobile: z.string().regex(/^[6-9][0-9]{9}$/, "Enter a valid 10-digit Indian mobile number."),
  operator: z.enum(["Jio", "Airtel", "Vi", "BSNL"]),
  amount: z.number().int().min(10).max(10000)
});

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid recharge details.", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  // Credentials alone do not make an integration safe. Until a provider-specific
  // adapter, signature verification, idempotency and reconciliation are implemented,
  // never accept or queue a transaction that could be mistaken for a live recharge.
  return NextResponse.json(
    { error: "Live recharge is not activated. Authorized provider integration and testing are still required." },
    { status: 503 }
  );
}
