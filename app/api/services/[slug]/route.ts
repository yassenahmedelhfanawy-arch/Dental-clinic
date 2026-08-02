import { NextRequest, NextResponse } from "next/server";
import { services } from "@/data/services";

export async function GET(
  request: NextRequest,
  { params }: { params: { slug: string } }
) {
  const service = services.find((s) => s.slug === params.slug);

  if (!service) {
    return NextResponse.json(
      { success: false, error: { message: "Service not found", code: "NOT_FOUND" } },
      { status: 404 }
    );
  }

  return NextResponse.json({ success: true, data: service });
}
