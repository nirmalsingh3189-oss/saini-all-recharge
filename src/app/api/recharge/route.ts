import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

const schema = z.object({
  mobile: z.string().regex(/^[6-9][0-9]{9}$/, "Enter a valid 10-digit Indian mobile number."),
  operator: z.string().min(2).max(40),
  amount: z.number().int().min(10).max(10000)
});

export async function POST(request: Request) {
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid recharge details.", details: parsed.error.flatten() }, { status: 400 });
  // Fail closed: no live transaction is attempted until an approved provider adapter is configured.
  if (!process.env.RECHARGE_PROVIDER_BASE_URL || !process.env.RECHARGE_PROVIDER_API_KEY) {
    return NextResponse.json({ error: "Recharge service is not activated. Provider onboarding and credentials are required." }, { status: 503 });
  }
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Sign in required." }, { status: 401 });
  const { error } = await supabase.from("recharge_requests").insert({
    user_id: user.id, mobile: parsed.data.mobile, operator: parsed.data.operator,
    amount: parsed.data.amount, status: "pending"
  });
  if (error) return NextResponse.json({ error: "Could not create request." }, { status: 500 });
  return NextResponse.json({ message: "Request recorded. Provider transaction adapter still needs to be implemented." }, { status: 202 });
}