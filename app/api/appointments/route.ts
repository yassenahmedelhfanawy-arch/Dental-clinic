import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { addAppointment, appointmentStore } from "@/data/appointments";
import { doctors } from "@/data/doctors";
import { services } from "@/data/services";

const createAppointmentSchema = z.object({
  serviceId: z.string().min(1, "Service is required"),
  doctorId: z.string().min(1, "Doctor is required"),
  date: z.string().min(1, "Date is required"),
  time: z.string().min(1, "Time is required"),
  patient: z.object({
    fullName: z.string().min(2, "Full name is required"),
    email: z.string().email("Enter a valid email address"),
    phone: z.string().min(6, "Enter a valid phone number"),
    notes: z.string().optional(),
  }),
});

export async function GET() {
  return NextResponse.json({ success: true, data: appointmentStore });
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const parsed = createAppointmentSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      {
        success: false,
        error: {
          message: parsed.error.errors[0]?.message ?? "Invalid appointment data",
          code: "VALIDATION_ERROR",
        },
      },
      { status: 400 }
    );
  }

  const { doctorId, serviceId } = parsed.data;

  if (!doctors.find((d) => d.id === doctorId)) {
    return NextResponse.json(
      { success: false, error: { message: "Doctor not found", code: "NOT_FOUND" } },
      { status: 404 }
    );
  }

  if (!services.find((s) => s.id === serviceId)) {
    return NextResponse.json(
      { success: false, error: { message: "Service not found", code: "NOT_FOUND" } },
      { status: 404 }
    );
  }

  const appointment = addAppointment(parsed.data);

  return NextResponse.json({ success: true, data: appointment }, { status: 201 });
}
