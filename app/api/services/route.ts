import { NextRequest, NextResponse } from "next/server";
import { services } from "@/data/services";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  const search = searchParams.get("search")?.toLowerCase();

  let results = [...services];

  if (category && category !== "all") {
    results = results.filter((s) => s.category === category);
  }

  if (search) {
    results = results.filter(
      (s) =>
        s.name.toLowerCase().includes(search) ||
        s.shortDescription.toLowerCase().includes(search)
    );
  }

  return NextResponse.json({ success: true, data: results });
}
