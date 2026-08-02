import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const contactSchema = z.object({
  fullName: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(7),
  message: z.string().min(10),
});

export async function POST(request: NextRequest) {
  const body = await request.json();
  const parsed = contactSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      {
        success: false,
        error: {
          message: parsed.error.errors[0]?.message ?? "Invalid form data",
          code: "VALIDATION_ERROR",
        },
      },
      { status: 400 }
    );
  }

  // In production this would enqueue an email/CRM lead. For the prototype
  // we simply acknowledge receipt.
  return NextResponse.json({
    success: true,
    data: { received: true, receivedAt: new Date().toISOString() },
  });
}
