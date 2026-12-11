"use client";

import React, {
  createContext,
  useContext,
  useState,
  useSyncExternalStore,
} from "react";
import {
  BookingState,
  BookingStep,
  GuestDetails,
  calculateCapacityStatus,
  getLocalDateString,
  parseLocalDate,
  validateStayDetails,
} from "@/lib/booking-utils";

const STORAGE_KEY = "mist_moss_booking_progress_v2";
const STORAGE_EVENT = "mist-moss-booking-storage";

interface PersistedTripState {
  hasConfirmedDates: boolean;
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  selectedRooms: Record<string, number>;
}

const DEFAULT_PERSISTED: PersistedTripState = {
  hasConfirmedDates: false,
  checkIn: getLocalDateString(1),
  checkOut: getLocalDateString(3),
  adults: 2,
  children: 0,
  selectedRooms: {},
};

const DEFAULT_GUEST: GuestDetails = {
  fullName: "",
  mobile: "",
  email: "",
  specialRequests: "",
};

let cachedRaw: string | null = null;
let cachedParsed: PersistedTripState = DEFAULT_PERSISTED;

function parseSnapshot(raw: string | null): PersistedTripState {
  if (!raw) return DEFAULT_PERSISTED;
  try {
    const parsed = JSON.parse(raw) as Partial<PersistedTripState>;
    const today = parseLocalDate(getLocalDateString(0))!;
    const parsedIn = parsed.checkIn ? parseLocalDate(parsed.checkIn) : null;
    const parsedOut = parsed.checkOut ? parseLocalDate(parsed.checkOut) : null;

    const validDates =
      parsedIn &&
      parsedOut &&
      parsedIn.getTime() >= today.getTime() &&
      parsedOut.getTime() > parsedIn.getTime();

    return {
      hasConfirmedDates: Boolean(parsed.hasConfirmedDates),
      checkIn: validDates ? parsed.checkIn! : DEFAULT_PERSISTED.checkIn,
      checkOut: validDates ? parsed.checkOut! : DEFAULT_PERSISTED.checkOut,
      adults:
        typeof parsed.adults === "number" && parsed.adults >= 1
          ? parsed.adults
          : DEFAULT_PERSISTED.adults,
      children:
        typeof parsed.children === "number" && parsed.children >= 0
          ? parsed.children
          : DEFAULT_PERSISTED.children,
      selectedRooms:
        parsed.selectedRooms && typeof parsed.selectedRooms === "object"
          ? parsed.selectedRooms
          : DEFAULT_PERSISTED.selectedRooms,
    };
  } catch {
    return DEFAULT_PERSISTED;
  }
}

function subscribeStorage(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(STORAGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(STORAGE_EVENT, callback);
  };
}

function getStorageSnapshot(): PersistedTripState {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (raw !== cachedRaw) {
      cachedRaw = raw;
      cachedParsed = parseSnapshot(raw);
    }
    return cachedParsed;
  } catch {
    return DEFAULT_PERSISTED;
  }
}

function getServerSnapshot(): PersistedTripState {
  return DEFAULT_PERSISTED;
}

function writeStorageSnapshot(next: PersistedTripState) {
  try {
    const serialized = JSON.stringify(next);
    cachedRaw = serialized;
    cachedParsed = next;
    window.sessionStorage.setItem(STORAGE_KEY, serialized);
    window.dispatchEvent(new Event(STORAGE_EVENT));
  } catch {
    // Ignore storage quota errors
  }
}

interface BookingContextValue {
  state: BookingState;
  isHydrated: boolean;
  setCurrentStep: (step: BookingStep) => void;
  updateStayDetails: (patch: {
    checkIn?: string;
    checkOut?: string;
    adults?: number;
    children?: number;
    hasConfirmedDates?: boolean;
  }) => void;
  setRoomQuantity: (roomId: string, quantity: number) => void;
  bookRoomDirectly: (roomId: string, quantity?: number) => BookingStep;
  updateGuestDetails: (patch: Partial<GuestDetails>) => void;
  setHasReviewedEnquiry: (checked: boolean) => void;
  resetBooking: () => void;
}

const BookingContext = createContext<BookingContextValue | undefined>(
  undefined
);

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const tripState = useSyncExternalStore(
    subscribeStorage,
    getStorageSnapshot,
    getServerSnapshot
  );

  const isHydrated = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  const [currentStep, setCurrentStep] = useState<BookingStep>(1);
  const [guestDetails, setGuestDetails] = useState<GuestDetails>(DEFAULT_GUEST);
  const [hasReviewedEnquiry, setHasReviewedEnquiry] = useState(false);

  const state: BookingState = {
    currentStep,
    hasConfirmedDates: tripState.hasConfirmedDates,
    checkIn: tripState.checkIn,
    checkOut: tripState.checkOut,
    adults: tripState.adults,
    children: tripState.children,
    selectedRooms: tripState.selectedRooms,
    guestDetails,
    hasReviewedEnquiry,
  };

  const updateStayDetails = (patch: {
    checkIn?: string;
    checkOut?: string;
    adults?: number;
    children?: number;
    hasConfirmedDates?: boolean;
  }) => {
    const current = getStorageSnapshot();
    writeStorageSnapshot({
      ...current,
      ...patch,
    });
  };

  const setRoomQuantity = (roomId: string, quantity: number) => {
    const current = getStorageSnapshot();
    const safeQty = Math.max(0, Math.min(10, quantity));
    const nextRooms = { ...current.selectedRooms };
    if (safeQty === 0) {
      delete nextRooms[roomId];
    } else {
      nextRooms[roomId] = safeQty;
    }
    writeStorageSnapshot({
      ...current,
      selectedRooms: nextRooms,
    });
  };

  // Selects room and routes to the smartest next step for the user
  const bookRoomDirectly = (roomId: string, quantity = 1): BookingStep => {
    const current = getStorageSnapshot();
    const existingQty = current.selectedRooms[roomId] || 0;
    const nextQty = existingQty > 0 ? existingQty : Math.max(1, quantity);
    const nextRooms = {
      ...current.selectedRooms,
      [roomId]: nextQty,
    };

    writeStorageSnapshot({
      ...current,
      selectedRooms: nextRooms,
    });

    const stayValid = validateStayDetails(
      current.checkIn,
      current.checkOut,
      current.adults,
      current.children
    ).valid;
    const capacityValid = calculateCapacityStatus(
      nextRooms,
      current.adults,
      current.children
    ).isValid;

    let targetStep: BookingStep = 1;
    if (!current.hasConfirmedDates || !stayValid) {
      targetStep = 1;
    } else if (!capacityValid) {
      targetStep = 2;
    } else {
      targetStep = 3;
    }

    setCurrentStep(targetStep);
    return targetStep;
  };

  const updateGuestDetails = (patch: Partial<GuestDetails>) => {
    setGuestDetails((prev) => ({
      ...prev,
      ...patch,
    }));
  };

  const resetBooking = () => {
    try {
      cachedRaw = null;
      cachedParsed = DEFAULT_PERSISTED;
      window.sessionStorage.removeItem(STORAGE_KEY);
      window.dispatchEvent(new Event(STORAGE_EVENT));
    } catch {
      // Ignore
    }
    setGuestDetails(DEFAULT_GUEST);
    setHasReviewedEnquiry(false);
    setCurrentStep(1);
  };

  return (
    <BookingContext.Provider
      value={{
        state,
        isHydrated,
        setCurrentStep,
        updateStayDetails,
        setRoomQuantity,
        bookRoomDirectly,
        updateGuestDetails,
        setHasReviewedEnquiry,
        resetBooking,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking(): BookingContextValue {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error("useBooking must be used within a BookingProvider");
  }
  return context;
}
