import { NextRequest, NextResponse } from "next/server";
import { doctors } from "@/data/doctors";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const specialization = searchParams.get("specialization");
  const search = searchParams.get("search")?.toLowerCase();

  let results = [...doctors];

  if (specialization && specialization !== "all") {
    results = results.filter((d) => d.specializationSlug === specialization);
  }

  if (search) {
    results = results.filter(
      (d) =>
        d.fullName.toLowerCase().includes(search) ||
        d.specialization.toLowerCase().includes(search)
    );
  }

  return NextResponse.json({ success: true, data: results });
}
