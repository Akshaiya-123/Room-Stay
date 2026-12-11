"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { BookingStep } from "@/lib/booking-utils";

interface BookingProgressProps {
  currentStep: BookingStep;
  maxReachableStep: BookingStep;
  onSelectStep: (step: BookingStep) => void;
}

const STEPS: Array<{ step: BookingStep; shortLabel: string; label: string }> = [
  { step: 1, shortLabel: "Dates", label: "Stay Details" },
  { step: 2, shortLabel: "Rooms", label: "Select Rooms" },
  { step: 3, shortLabel: "Review", label: "Review Booking" },
  { step: 4, shortLabel: "Guest", label: "Guest Details" },
  { step: 5, shortLabel: "Confirm", label: "Final Review" },
  { step: 6, shortLabel: "WhatsApp", label: "WhatsApp Enquiry" },
];

export function BookingProgress({
  currentStep,
  maxReachableStep,
  onSelectStep,
}: BookingProgressProps) {
  const progressPercent = ((currentStep - 1) / (STEPS.length - 1)) * 100;

  return (
    <div className="border border-forest/15 bg-white p-4 sm:p-6">
      <div className="flex items-center justify-between gap-4 mb-4">
        <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-botanical">
          Booking Enquiry Progress
        </span>
        <span className="text-xs font-semibold text-forest">
          Step {currentStep} of {STEPS.length}
        </span>
      </div>

      {/* Animated progress track */}
      <div className="relative h-1 w-full bg-ivory mb-5 overflow-hidden">
        <motion.div
          className="h-full bg-forest"
          initial={false}
          animate={{ width: `${progressPercent}%` }}
          transition={{ duration: 0.35, ease: "easeOut" }}
        />
      </div>

      <ol className="grid grid-cols-3 sm:grid-cols-6 gap-2 sm:gap-3">
        {STEPS.map((item) => {
          const isCompleted = item.step < currentStep;
          const isActive = item.step === currentStep;
          const isClickable = item.step <= maxReachableStep && item.step !== currentStep;

          return (
            <li key={item.step}>
              <button
                type="button"
                disabled={!isClickable}
                onClick={() => isClickable && onSelectStep(item.step)}
                className={`flex w-full items-center gap-2 border px-2.5 py-2 text-left transition-all ${
                  isActive
                    ? "border-forest bg-forest text-ivory"
                    : isCompleted
                    ? "border-botanical/30 bg-ivory text-forest hover:border-forest cursor-pointer"
                    : isClickable
                    ? "border-forest/15 bg-white text-charcoal/80 hover:border-forest cursor-pointer"
                    : "border-forest/10 bg-white text-charcoal/45 cursor-not-allowed"
                }`}
              >
                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center text-[10px] font-bold ${
                    isActive
                      ? "bg-gold text-forest"
                      : isCompleted
                      ? "bg-botanical text-ivory"
                      : "bg-ivory text-charcoal/60"
                  }`}
                >
                  {isCompleted ? <Check className="h-3 w-3" /> : item.step}
                </span>
                <div className="min-w-0">
                  <span className="block truncate text-[11px] font-semibold sm:hidden">
                    {item.shortLabel}
                  </span>
                  <span className="hidden sm:block truncate text-[11px] font-semibold">
                    {item.label}
                  </span>
                </div>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
