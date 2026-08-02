import { NextRequest, NextResponse } from "next/server";
import {
  findAppointmentById,
  cancelAppointment,
  rescheduleAppointment,
} from "@/data/appointments";

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const appointment = findAppointmentById(params.id);

  if (!appointment) {
    return NextResponse.json(
      { success: false, error: { message: "Appointment not found", code: "NOT_FOUND" } },
      { status: 404 }
    );
  }

  return NextResponse.json({ success: true, data: appointment });
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const body = await request.json();
  const appointment = findAppointmentById(params.id);

  if (!appointment) {
    return NextResponse.json(
      { success: false, error: { message: "Appointment not found", code: "NOT_FOUND" } },
      { status: 404 }
    );
  }

  if (body.action === "cancel") {
    const updated = cancelAppointment(params.id);
    return NextResponse.json({ success: true, data: updated });
  }

  if (body.action === "reschedule") {
    if (!body.date || !body.time) {
      return NextResponse.json(
        {
          success: false,
          error: { message: "Date and time are required to reschedule", code: "VALIDATION_ERROR" },
        },
        { status: 400 }
      );
    }
    const updated = rescheduleAppointment(params.id, body.date, body.time);
    return NextResponse.json({ success: true, data: updated });
  }

  return NextResponse.json(
    { success: false, error: { message: "Unsupported action", code: "BAD_REQUEST" } },
    { status: 400 }
  );
}
