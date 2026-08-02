"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, CalendarCheck } from "lucide-react";
import {
  AvailabilitySlot,
  BookingDraft,
  Doctor,
  PatientInfoInput,
  Service,
  Appointment,
} from "@/types";
import { StepIndicator, WizardStep } from "./StepIndicator";
import { ServiceStep } from "./ServiceStep";
import { DoctorStep } from "./DoctorStep";
import { DateStep } from "./DateStep";
import { TimeStep } from "./TimeStep";
import { PatientInfoStep } from "./PatientInfoStep";
import { ReviewStep } from "./ReviewStep";
import { BookingSuccess } from "./BookingSuccess";
import { Button } from "@/components/ui/Button";
import { createAppointment } from "@/services/appointmentService";
import { PatientInfoValues } from "@/lib/validation";
import { useToast } from "@/hooks/useToast";
import { cn } from "@/lib/utils";

const STEPS: WizardStep[] = [
  { key: "service", label: "Service" },
  { key: "doctor", label: "Doctor" },
  { key: "date", label: "Date" },
  { key: "time", label: "Time" },
  { key: "info", label: "Your Info" },
  { key: "review", label: "Review" },
];

const PATIENT_INFO_FORM_ID = "patient-info-form";

export function BookingWizard({
  services,
  doctors,
  initialDraft,
}: {
  services: Service[];
  doctors: Doctor[];
  initialDraft: BookingDraft;
}) {
  const { toast } = useToast();

  const firstIncompleteStep = useMemo(() => {
    if (!initialDraft.serviceId) return 0;
    if (!initialDraft.doctorId) return 1;
    if (!initialDraft.date) return 2;
    if (!initialDraft.time) return 3;
    return 4;
  }, [initialDraft]);

  const [step, setStep] = useState(firstIncompleteStep);
  const [draft, setDraft] = useState<BookingDraft>(initialDraft);
  const [slots, setSlots] = useState<AvailabilitySlot[]>([]);
  const [slotsLoading, setSlotsLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [confirmedAppointment, setConfirmedAppointment] = useState<Appointment | null>(null);

  const selectedService = services.find((s) => s.id === draft.serviceId);
  const selectedDoctor = doctors.find((d) => d.id === draft.doctorId);

  useEffect(() => {
    if (!draft.doctorId) return;
    let cancelled = false;
    setSlotsLoading(true);
    fetch(`/api/doctors/${draft.doctorId}/availability`)
      .then((res) => res.json())
      .then((json) => {
        if (!cancelled && json.success) setSlots(json.data);
      })
      .finally(() => {
        if (!cancelled) setSlotsLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [draft.doctorId]);

  function updateDraft(patch: Partial<BookingDraft>) {
    setDraft((prev) => ({ ...prev, ...patch }));
  }

  function goNext() {
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
  }

  function goBack() {
    setStep((s) => Math.max(s - 1, 0));
  }

  function handlePatientInfoSubmit(values: PatientInfoValues) {
    updateDraft({ patient: values as PatientInfoInput });
    goNext();
  }

  async function handleConfirm() {
    if (!selectedDoctor || !selectedService || !draft.date || !draft.time || !draft.patient) return;
    setSubmitting(true);
    try {
      const result = await createAppointment({
        doctorId: selectedDoctor.id,
        serviceId: selectedService.id,
        date: draft.date,
        time: draft.time,
        patient: draft.patient,
      });
      if (result.success) {
        setConfirmedAppointment(result.data);
        toast({
          title: "Appointment booked successfully",
          description: `${result.data.reference} · ${selectedDoctor.fullName}`,
          variant: "success",
        });
      } else {
        toast({
          title: "Booking failed",
          description: result.error.message,
          variant: "error",
        });
      }
    } catch {
      toast({
        title: "Something went wrong",
        description: "Please check your connection and try again.",
        variant: "error",
      });
    } finally {
      setSubmitting(false);
    }
  }

  if (confirmedAppointment && selectedDoctor && selectedService) {
    return (
      <BookingSuccess
        appointment={confirmedAppointment}
        doctor={selectedDoctor}
        service={selectedService}
      />
    );
  }

  const currentKey = STEPS[step].key;

  const canContinue =
    (currentKey === "service" && !!draft.serviceId) ||
    (currentKey === "doctor" && !!draft.doctorId) ||
    (currentKey === "date" && !!draft.date) ||
    (currentKey === "time" && !!draft.time);

  return (
    <div className="pb-28 sm:pb-8">
      <div className="mb-8 sm:mb-10">
        <StepIndicator steps={STEPS} currentIndex={step} />
      </div>

      <div className="mx-auto max-w-3xl">
        {currentKey === "service" && (
          <ServiceStep
            services={services}
            selectedId={draft.serviceId}
            onSelect={(serviceId) => updateDraft({ serviceId })}
          />
        )}

        {currentKey === "doctor" && (
          <DoctorStep
            doctors={doctors}
            recommendedIds={selectedService?.recommendedDoctorIds}
            selectedId={draft.doctorId}
            onSelect={(doctorId) => updateDraft({ doctorId, date: undefined, time: undefined })}
          />
        )}

        {currentKey === "date" && (
          <DateStep
            slots={slots}
            loading={slotsLoading}
            selectedDate={draft.date}
            onSelect={(date, day) => updateDraft({ date, day: day as BookingDraft["day"], time: undefined })}
          />
        )}

        {currentKey === "time" && (
          <TimeStep
            slots={slots}
            selectedDate={draft.date}
            selectedTime={draft.time}
            onSelect={(time) => updateDraft({ time })}
          />
        )}

        {currentKey === "info" && (
          <PatientInfoStep
            formId={PATIENT_INFO_FORM_ID}
            defaultValues={draft.patient}
            onValidSubmit={handlePatientInfoSubmit}
          />
        )}

        {currentKey === "review" && selectedDoctor && selectedService && draft.date && draft.time && draft.patient && (
          <ReviewStep
            doctor={selectedDoctor}
            service={selectedService}
            date={draft.date}
            time={draft.time}
            patient={draft.patient}
          />
        )}
      </div>

      <div
        className={cn(
          "fixed inset-x-0 bottom-0 z-40 border-t border-ink/10 bg-porcelain/95 px-4 py-3 backdrop-blur-md sm:static sm:mt-10 sm:border-none sm:bg-transparent sm:px-0 sm:py-0"
        )}
      >
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-3">
          <Button
            variant="ghost"
            onClick={goBack}
            disabled={step === 0}
            className={step === 0 ? "invisible" : ""}
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </Button>

          <p className="hidden font-mono text-xs text-ink-soft sm:block">
            Step {step + 1} of {STEPS.length}
          </p>

          {currentKey === "info" && (
            <Button type="submit" form={PATIENT_INFO_FORM_ID} size="lg" className="flex-1 sm:flex-none">
              Continue to Review
              <ArrowRight className="h-4 w-4" />
            </Button>
          )}

          {currentKey === "review" && (
            <Button size="lg" onClick={handleConfirm} loading={submitting} className="flex-1 sm:flex-none">
              <CalendarCheck className="h-4 w-4" />
              Confirm Appointment
            </Button>
          )}

          {currentKey !== "info" && currentKey !== "review" && (
            <Button
              size="lg"
              onClick={goNext}
              disabled={!canContinue}
              className="flex-1 sm:flex-none"
            >
              Continue
              <ArrowRight className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
