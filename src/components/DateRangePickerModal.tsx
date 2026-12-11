"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X, CalendarDays } from "lucide-react";
import {
  addDaysToDateString,
  calculateNights,
  formatDisplayDate,
  getLocalDateString,
  parseLocalDate,
} from "@/lib/booking-utils";

interface DateRangePickerModalProps {
  isOpen: boolean;
  initialCheckIn: string;
  initialCheckOut: string;
  onClose: () => void;
  onApply: (checkIn: string, checkOut: string) => void;
}

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const QUICK_NIGHTS = [1, 2, 3, 5];

function toDateStr(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function DateRangePickerModal({
  isOpen,
  initialCheckIn,
  initialCheckOut,
  onClose,
  onApply,
}: DateRangePickerModalProps) {
  const todayStr = getLocalDateString(0);
  const [draftIn, setDraftIn] = useState(initialCheckIn || getLocalDateString(1));
  const [draftOut, setDraftOut] = useState(
    initialCheckOut || getLocalDateString(3)
  );
  const [selectingPhase, setSelectingPhase] = useState<"checkIn" | "checkOut">(
    "checkIn"
  );

  const initialMonthBase = useMemo(() => {
    const parsed = parseLocalDate(initialCheckIn) || new Date();
    return new Date(parsed.getFullYear(), parsed.getMonth(), 1);
  }, [initialCheckIn]);

  const [viewMonth, setViewMonth] = useState<Date>(initialMonthBase);

  const openSession = (checkInVal: string, checkOutVal: string) => {
    setDraftIn(checkInVal || getLocalDateString(1));
    setDraftOut(checkOutVal || getLocalDateString(3));
    setSelectingPhase("checkIn");
    const parsed = parseLocalDate(checkInVal) || new Date();
    setViewMonth(new Date(parsed.getFullYear(), parsed.getMonth(), 1));
  };

  useEffect(() => {
    if (!isOpen) return;
    const id = window.setTimeout(() => {
      openSession(initialCheckIn, initialCheckOut);
    }, 0);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(id);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, initialCheckIn, initialCheckOut, onClose]);

  const monthLabel = viewMonth.toLocaleDateString("en-IN", {
    month: "long",
    year: "numeric",
  });

  const calendarCells = useMemo(() => {
    const year = viewMonth.getFullYear();
    const month = viewMonth.getMonth();
    const firstDayIdx = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const cells: Array<{ dateStr: string; dayNum: number } | null> = [];
    for (let i = 0; i < firstDayIdx; i++) {
      cells.push(null);
    }
    for (let d = 1; d <= daysInMonth; d++) {
      cells.push({
        dateStr: toDateStr(new Date(year, month, d)),
        dayNum: d,
      });
    }
    return cells;
  }, [viewMonth]);

  const nights = calculateNights(draftIn, draftOut);

  const handleDayClick = (dateStr: string) => {
    if (dateStr < todayStr) return;

    if (selectingPhase === "checkIn") {
      setDraftIn(dateStr);
      if (draftOut <= dateStr) {
        setDraftOut(addDaysToDateString(dateStr, 2));
      }
      setSelectingPhase("checkOut");
    } else {
      if (dateStr <= draftIn) {
        setDraftIn(dateStr);
        setDraftOut(addDaysToDateString(dateStr, 1));
        setSelectingPhase("checkOut");
      } else {
        setDraftOut(dateStr);
        setSelectingPhase("checkIn");
      }
    }
  };

  const applyPresetNights = (count: number) => {
    const base = draftIn >= todayStr ? draftIn : getLocalDateString(1);
    setDraftIn(base);
    setDraftOut(addDaysToDateString(base, count));
    setSelectingPhase("checkIn");
  };

  const canPrevMonth = useMemo(() => {
    const todayDate = parseLocalDate(todayStr)!;
    return (
      viewMonth.getFullYear() > todayDate.getFullYear() ||
      viewMonth.getMonth() > todayDate.getMonth()
    );
  }, [viewMonth, todayStr]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          role="dialog"
          aria-modal="true"
          aria-label="Select check-in and check-out dates"
          className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-forest/75 backdrop-blur-xs sm:p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: 32, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 32, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full sm:max-w-md bg-white border-t sm:border border-forest/20 shadow-[0_-16px_50px_rgba(24,61,50,0.28)] sm:shadow-[0_24px_60px_rgba(24,61,50,0.28)] max-h-[92dvh] sm:max-h-[calc(100dvh-2rem)] flex flex-col"
          >
            <div className="sm:hidden flex justify-center pt-2 pb-0.5 shrink-0">
              <span className="h-1 w-10 bg-forest/20 rounded-full" />
            </div>

            <div className="flex items-center justify-between border-b border-forest/15 px-4 sm:px-5 py-3 shrink-0">
              <div className="flex items-center gap-2">
                <CalendarDays className="h-4 w-4 text-gold shrink-0" />
                <div>
                  <h3 className="font-serif text-lg sm:text-xl text-forest leading-tight">
                    Select Stay Dates
                  </h3>
                  <p className="text-[11px] text-charcoal/65">
                    {selectingPhase === "checkIn"
                      ? "Step 1: Tap your check-in date"
                      : "Step 2: Tap your check-out date"}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close date selector"
                className="flex h-11 w-11 items-center justify-center border border-forest/15 text-forest hover:bg-ivory cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 divide-x divide-forest/15 border-b border-forest/15 bg-ivory/70 shrink-0">
              <button
                type="button"
                onClick={() => setSelectingPhase("checkIn")}
                className={`px-4 py-2.5 text-left transition-colors cursor-pointer ${
                  selectingPhase === "checkIn"
                    ? "bg-white ring-1 ring-inset ring-forest"
                    : ""
                }`}
              >
                <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-botanical">
                  Check-in
                </span>
                <span className="mt-0.5 block text-xs sm:text-sm font-semibold text-forest">
                  {formatDisplayDate(draftIn)}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setSelectingPhase("checkOut")}
                className={`px-4 py-2.5 text-left transition-colors cursor-pointer ${
                  selectingPhase === "checkOut"
                    ? "bg-white ring-1 ring-inset ring-forest"
                    : ""
                }`}
              >
                <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-botanical">
                  Check-out
                </span>
                <span className="mt-0.5 block text-xs sm:text-sm font-semibold text-forest">
                  {formatDisplayDate(draftOut)}
                </span>
              </button>
            </div>

            <div className="p-4 sm:px-5 sm:py-4 overflow-y-auto space-y-3">
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  disabled={!canPrevMonth}
                  onClick={() =>
                    setViewMonth(
                      new Date(
                        viewMonth.getFullYear(),
                        viewMonth.getMonth() - 1,
                        1
                      )
                    )
                  }
                  aria-label="Previous month"
                  className="flex h-11 w-11 items-center justify-center border border-forest/15 text-forest hover:bg-ivory disabled:opacity-30 cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <span className="font-serif text-base sm:text-lg text-forest">
                  {monthLabel}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setViewMonth(
                      new Date(
                        viewMonth.getFullYear(),
                        viewMonth.getMonth() + 1,
                        1
                      )
                    )
                  }
                  aria-label="Next month"
                  className="flex h-11 w-11 items-center justify-center border border-forest/15 text-forest hover:bg-ivory cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-semibold uppercase tracking-wider text-charcoal/55">
                {WEEKDAYS.map((day) => (
                  <div key={day} className="py-0.5">
                    {day}
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-1">
                {calendarCells.map((cell, idx) => {
                  if (!cell) {
                    return <div key={`empty-${idx}`} className="h-10 sm:h-11" />;
                  }
                  const isPast = cell.dateStr < todayStr;
                  const isStart = cell.dateStr === draftIn;
                  const isEnd = cell.dateStr === draftOut;
                  const isInRange =
                    cell.dateStr > draftIn && cell.dateStr < draftOut;

                  return (
                    <button
                      key={cell.dateStr}
                      type="button"
                      disabled={isPast}
                      onClick={() => handleDayClick(cell.dateStr)}
                      aria-label={formatDisplayDate(cell.dateStr)}
                      aria-pressed={isStart || isEnd}
                      className={`h-10 sm:h-11 w-full flex items-center justify-center text-xs sm:text-sm font-medium transition-colors ${
                        isPast
                          ? "text-charcoal/25 cursor-not-allowed"
                          : isStart || isEnd
                          ? "bg-forest text-ivory font-semibold cursor-pointer"
                          : isInRange
                          ? "bg-sage/30 text-forest cursor-pointer"
                          : "text-charcoal hover:bg-ivory cursor-pointer"
                      }`}
                    >
                      {cell.dayNum}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-2 border-t border-forest/10 pt-3">
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-charcoal/60 mr-1">
                  Quick:
                </span>
                {QUICK_NIGHTS.map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => applyPresetNights(n)}
                    className={`min-h-[38px] px-3 py-1 text-xs font-semibold border transition-colors cursor-pointer ${
                      nights === n
                        ? "border-forest bg-forest text-ivory"
                        : "border-forest/20 bg-ivory/60 text-forest hover:border-forest"
                    }`}
                  >
                    {n} {n === 1 ? "Night" : "Nights"}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 border-t border-forest/15 bg-ivory/50 px-4 sm:px-5 py-3 shrink-0">
              <div className="text-xs">
                <span className="font-semibold text-forest">
                  {nights > 0
                    ? `${nights} ${nights === 1 ? "Night" : "Nights"}`
                    : "Select dates"}
                </span>
                <span className="block text-[11px] text-charcoal/65">
                  Tap Apply to update stay
                </span>
              </div>

              <button
                type="button"
                disabled={nights <= 0}
                onClick={() => {
                  onApply(draftIn, draftOut);
                  onClose();
                }}
                className="min-h-[44px] bg-forest px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-ivory transition-colors hover:bg-botanical disabled:opacity-45 cursor-pointer"
              >
                Apply Dates
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
