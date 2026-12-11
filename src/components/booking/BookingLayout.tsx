"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { useBooking } from "@/context/BookingContext";
import {
  BookingStep,
  calculateCapacityStatus,
  validateGuestDetails,
  validateStayDetails,
} from "@/lib/booking-utils";
import { BookingProgress } from "@/components/booking/BookingProgress";
import { BookingSummary } from "@/components/booking/BookingSummary";
import { StayDetailsStep } from "@/components/booking/StayDetailsStep";
import { RoomSelectionStep } from "@/components/booking/RoomSelectionStep";
import { BookingReviewStep } from "@/components/booking/BookingReviewStep";
import { GuestDetailsStep } from "@/components/booking/GuestDetailsStep";
import { FinalConfirmationStep } from "@/components/booking/FinalConfirmationStep";
import { WhatsAppSubmission } from "@/components/booking/WhatsAppSubmission";

export function BookingLayout() {
  const searchParams = useSearchParams();
  const { state, isHydrated, setCurrentStep } = useBooking();
  const appliedQueryRef = useRef(false);

  const stayValidation = validateStayDetails(
    state.checkIn,
    state.checkOut,
    state.adults,
    state.children,
    state.requestedRooms
  );
  const capacityStatus = calculateCapacityStatus(
    state.selectedRooms,
    state.adults,
    state.children
  );
  const guestValidation = validateGuestDetails(state.guestDetails);

  // Determine highest step legitimately reachable from current state
  let maxReachableStep: BookingStep = 1;
  if (stayValidation.valid) {
    maxReachableStep = 2;
    if (capacityStatus.isValid) {
      maxReachableStep = 3;
      maxReachableStep = 4;
      if (guestValidation.valid) {
        maxReachableStep = 5;
        if (state.hasReviewedEnquiry && state.currentStep === 6) {
          maxReachableStep = 6;
        }
      }
    }
  }

  // Sync optional ?step= query parameter on initial arrival
  useEffect(() => {
    if (!isHydrated || appliedQueryRef.current) return;
    appliedQueryRef.current = true;
    const stepParam = Number(searchParams.get("step"));
    if (stepParam >= 1 && stepParam <= 5) {
      const requested = stepParam as BookingStep;
      if (requested <= maxReachableStep) {
        setCurrentStep(requested);
      } else {
        setCurrentStep(maxReachableStep);
      }
    }
  }, [isHydrated, searchParams, maxReachableStep, setCurrentStep]);

  const goToStep = (step: BookingStep) => {
    setCurrentStep(step);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className="bg-ivory min-h-screen pt-24 pb-20 sm:pt-28 sm:pb-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-10 space-y-8">
        {/* Top Context Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-forest/15 pb-5">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-botanical">
              MIST &amp; MOSS · Munnar Stay Enquiry
            </p>
            <h1 className="mt-1 font-serif text-3xl sm:text-4xl font-normal text-forest">
              Plan &amp; Enquire About Your Stay
            </h1>
          </div>

          <Link
            href="/#stays"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-forest hover:text-botanical transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Explore Rooms</span>
          </Link>
        </div>

        {/* 6-Step Progress Bar */}
        <BookingProgress
          currentStep={state.currentStep}
          maxReachableStep={maxReachableStep}
          onSelectStep={goToStep}
        />

        {/* Two-column Booking Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 lg:order-2">
            <BookingSummary />
          </div>

          <div className="lg:col-span-8 lg:order-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={state.currentStep}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
              >
                {state.currentStep === 1 && (
                  <StayDetailsStep onNext={() => goToStep(2)} />
                )}
                {state.currentStep === 2 && (
                  <RoomSelectionStep
                    onBack={() => goToStep(1)}
                    onNext={() => goToStep(3)}
                  />
                )}
                {state.currentStep === 3 && (
                  <BookingReviewStep
                    onBack={() => goToStep(2)}
                    onNext={() => goToStep(4)}
                    onEditStep={goToStep}
                  />
                )}
                {state.currentStep === 4 && (
                  <GuestDetailsStep
                    onBack={() => goToStep(3)}
                    onNext={() => goToStep(5)}
                  />
                )}
                {state.currentStep === 5 && (
                  <FinalConfirmationStep
                    onBack={() => goToStep(4)}
                    onEditStep={goToStep}
                    onProceedToWhatsApp={() => goToStep(6)}
                  />
                )}
                {state.currentStep === 6 && (
                  <WhatsAppSubmission onBack={() => goToStep(5)} />
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
