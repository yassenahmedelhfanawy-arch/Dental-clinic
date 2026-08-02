import { NextRequest, NextResponse } from "next/server";
import { generateAvailability } from "@/data/availability";
import { doctors } from "@/data/doctors";

// Module-level cache so the same process always returns a consistent
// calendar (mirrors the caching done in services/availabilityService.ts
// for server-component reads).
let cachedSlots: ReturnType<typeof generateAvailability> | null = null;
function allSlots() {
  if (!cachedSlots) cachedSlots = generateAvailability();
  return cachedSlots;
}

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

  const { searchParams } = new URL(request.url);
  const date = searchParams.get("date") ?? undefined;

  const slots = allSlots().filter(
    (s) => s.doctorId === doctor.id && (date ? s.date === date : true)
  );

  return NextResponse.json({ success: true, data: slots });
}
