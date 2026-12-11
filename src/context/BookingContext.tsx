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
  getLocalDateString,
  parseLocalDate,
} from "@/lib/booking-utils";

const STORAGE_KEY = "mist_moss_booking_progress_v1";
const STORAGE_EVENT = "mist-moss-booking-storage";

interface PersistedTripState {
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  requestedRooms: number;
  selectedRooms: Record<string, number>;
}

const DEFAULT_PERSISTED: PersistedTripState = {
  checkIn: getLocalDateString(1),
  checkOut: getLocalDateString(3),
  adults: 2,
  children: 0,
  requestedRooms: 1,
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
      requestedRooms:
        typeof parsed.requestedRooms === "number" && parsed.requestedRooms >= 1
          ? parsed.requestedRooms
          : DEFAULT_PERSISTED.requestedRooms,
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
    requestedRooms?: number;
  }) => void;
  setRoomQuantity: (roomId: string, quantity: number) => void;
  selectRoomForBooking: (roomId: string, quantity?: number) => void;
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
    checkIn: tripState.checkIn,
    checkOut: tripState.checkOut,
    adults: tripState.adults,
    children: tripState.children,
    requestedRooms: tripState.requestedRooms,
    selectedRooms: tripState.selectedRooms,
    guestDetails,
    hasReviewedEnquiry,
  };

  const updateStayDetails = (patch: {
    checkIn?: string;
    checkOut?: string;
    adults?: number;
    children?: number;
    requestedRooms?: number;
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
    const totalRoomsCount = Object.values(nextRooms).reduce(
      (acc, val) => acc + val,
      0
    );
    writeStorageSnapshot({
      ...current,
      selectedRooms: nextRooms,
      requestedRooms: Math.max(1, totalRoomsCount || current.requestedRooms),
    });
  };

  const selectRoomForBooking = (roomId: string, quantity = 1) => {
    const current = getStorageSnapshot();
    const existingQty = current.selectedRooms[roomId] || 0;
    const nextQty = existingQty > 0 ? existingQty : Math.max(1, quantity);
    const nextRooms = {
      ...current.selectedRooms,
      [roomId]: nextQty,
    };
    const totalRoomsCount = Object.values(nextRooms).reduce(
      (acc, val) => acc + val,
      0
    );
    writeStorageSnapshot({
      ...current,
      selectedRooms: nextRooms,
      requestedRooms: Math.max(1, totalRoomsCount),
    });
    setCurrentStep(2);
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
        selectRoomForBooking,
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
