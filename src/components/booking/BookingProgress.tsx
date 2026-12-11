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
  { step: 1, shortLabel: "Dates", label: "Dates & Guests" },
  { step: 2, shortLabel: "Rooms", label: "Choose Rooms" },
  { step: 3, shortLabel: "Review", label: "Details & Review" },
  { step: 4, shortLabel: "Send", label: "WhatsApp Enquiry" },
];

export function BookingProgress({
  currentStep,
  maxReachableStep,
  onSelectStep,
}: BookingProgressProps) {
  const progressPercent = ((currentStep - 1) / (STEPS.length - 1)) * 100;
  const activeStepInfo =
    STEPS.find((s) => s.step === currentStep) || STEPS[0];

  return (
    <div className="border border-forest/15 bg-white p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-botanical">
            Simple 4-Step Stay Enquiry
          </span>
          <p className="sm:hidden mt-0.5 font-serif text-lg text-forest">
            {activeStepInfo.label}
          </p>
        </div>
        <span className="text-xs font-semibold text-forest bg-ivory px-3 py-1 border border-forest/15">
          Step {currentStep} of {STEPS.length}
        </span>
      </div>

      {/* Animated progress track */}
      <div className="relative h-1.5 w-full bg-ivory mb-4 overflow-hidden">
        <motion.div
          className="h-full bg-forest"
          initial={false}
          animate={{ width: `${progressPercent}%` }}
          transition={{ duration: 0.35, ease: "easeOut" }}
        />
      </div>

      <ol className="grid grid-cols-4 gap-1.5 sm:gap-3">
        {STEPS.map((item) => {
          const isCompleted = item.step < currentStep;
          const isActive = item.step === currentStep;
          const isClickable =
            item.step <= maxReachableStep && item.step !== currentStep;

          return (
            <li key={item.step}>
              <button
                type="button"
                disabled={!isClickable}
                onClick={() => isClickable && onSelectStep(item.step)}
                title={item.label}
                className={`flex w-full min-h-[48px] flex-col sm:flex-row items-center justify-center sm:justify-start gap-1 sm:gap-2.5 border px-1.5 sm:px-3.5 py-2 text-center sm:text-left transition-all ${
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
                  className={`flex h-6 w-6 shrink-0 items-center justify-center text-[11px] font-bold ${
                    isActive
                      ? "bg-gold text-forest"
                      : isCompleted
                      ? "bg-botanical text-ivory"
                      : "bg-ivory text-charcoal/60"
                  }`}
                >
                  {isCompleted ? <Check className="h-3.5 w-3.5" /> : item.step}
                </span>
                <span className="sm:hidden text-[10px] font-semibold leading-none">
                  {item.shortLabel}
                </span>
                <span className="hidden sm:block truncate text-xs font-semibold">
                  {item.label}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
