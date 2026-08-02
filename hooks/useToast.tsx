"use client";

import { createContext, useCallback, useContext, useState } from "react";
import { CheckCircle2, XCircle, Info, X } from "lucide-react";
import { cn } from "@/lib/utils";

type ToastVariant = "success" | "error" | "info";

interface ToastItem {
  id: number;
  title: string;
  description?: string;
  variant: ToastVariant;
}

interface ToastInput {
  title: string;
  description?: string;
  variant?: ToastVariant;
}

interface ToastContextValue {
  toast: (input: ToastInput) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const toast = useCallback((input: ToastInput) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [
      ...prev,
      { id, title: input.title, description: input.description, variant: input.variant ?? "success" },
    ]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4500);
  }, []);

  const dismiss = (id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      <div className="fixed bottom-4 right-4 z-[100] flex w-[calc(100%-2rem)] max-w-sm flex-col gap-2 sm:bottom-6 sm:right-6">
        {toasts.map((t) => (
          <div
            key={t.id}
            role="status"
            className={cn(
              "animate-fade-up flex items-start gap-3 rounded-xl border bg-white p-4 shadow-soft",
              t.variant === "success" && "border-clinic-light",
              t.variant === "error" && "border-clay-light",
              t.variant === "info" && "border-sunrise-light"
            )}
          >
            {t.variant === "success" && <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-clinic" />}
            {t.variant === "error" && <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-clay" />}
            {t.variant === "info" && <Info className="mt-0.5 h-5 w-5 shrink-0 text-sunrise-dark" />}
            <div className="flex-1">
              <p className="font-body text-sm font-semibold text-ink">{t.title}</p>
              {t.description && (
                <p className="mt-0.5 font-body text-sm text-ink-soft">{t.description}</p>
              )}
            </div>
            <button
              aria-label="Dismiss notification"
              onClick={() => dismiss(t.id)}
              className="text-ink-soft/60 transition hover:text-ink"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within a ToastProvider");
  return ctx;
}
