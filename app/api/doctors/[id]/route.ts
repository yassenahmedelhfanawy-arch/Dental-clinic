import { NextRequest, NextResponse } from "next/server";
import { doctors } from "@/data/doctors";

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const doctor = doctors.find(
    (d) => d.id === params.id || d.slug === params.id
  );

  if (!doctor) {
    return NextResponse.json(
      { success: false, error: { message: "Doctor not found", code: "NOT_FOUND" } },
      { status: 404 }
    );
  }

  return NextResponse.json({ success: true, data: doctor });
}
