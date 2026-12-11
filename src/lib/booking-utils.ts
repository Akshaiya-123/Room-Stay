import { RoomOption, roomsData } from "@/data/rooms";
import { WHATSAPP_NUMBER } from "@/data/site-config";

export interface GuestDetails {
  fullName: string;
  mobile: string;
  email: string;
  specialRequests: string;
}

export type BookingStep = 1 | 2 | 3 | 4 | 5 | 6;

export interface BookingState {
  currentStep: BookingStep;
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  requestedRooms: number;
  selectedRooms: Record<string, number>;
  guestDetails: GuestDetails;
  hasReviewedEnquiry: boolean;
}

export interface StayValidationResult {
  valid: boolean;
  nights: number;
  errors: {
    checkIn?: string;
    checkOut?: string;
    adults?: string;
    children?: string;
    requestedRooms?: string;
  };
}

export interface RoomLineItem {
  room: RoomOption;
  quantity: number;
  subtotal: number;
}

export interface CapacityStatus {
  totalSelectedRooms: number;
  totalCapacity: number;
  totalGuests: number;
  isValid: boolean;
  message: string;
}

export interface GuestValidationResult {
  valid: boolean;
  errors: {
    fullName?: string;
    mobile?: string;
    email?: string;
  };
}

export function getLocalDateString(offsetDays = 0): string {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  date.setDate(date.getDate() + offsetDays);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function parseLocalDate(dateStr: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return null;
  const [y, m, d] = dateStr.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  date.setHours(0, 0, 0, 0);
  if (
    date.getFullYear() !== y ||
    date.getMonth() !== m - 1 ||
    date.getDate() !== d
  ) {
    return null;
  }
  return date;
}

export function formatDisplayDate(dateStr: string): string {
  const date = parseLocalDate(dateStr);
  if (!date) return dateStr || "Select date";
  return date.toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function formatCurrencyINR(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function calculateNights(checkIn: string, checkOut: string): number {
  const start = parseLocalDate(checkIn);
  const end = parseLocalDate(checkOut);
  if (!start || !end) return 0;
  const diffMs = end.getTime() - start.getTime();
  const nights = Math.round(diffMs / (1000 * 60 * 60 * 24));
  return nights > 0 ? nights : 0;
}

export function validateStayDetails(
  checkIn: string,
  checkOut: string,
  adults: number,
  children: number,
  requestedRooms: number
): StayValidationResult {
  const errors: StayValidationResult["errors"] = {};
  const todayStr = getLocalDateString(0);
  const today = parseLocalDate(todayStr)!;
  const start = parseLocalDate(checkIn);
  const end = parseLocalDate(checkOut);

  if (!start) {
    errors.checkIn = "Please select a valid check-in date.";
  } else if (start.getTime() < today.getTime()) {
    errors.checkIn = "Check-in date cannot be in the past.";
  }

  if (!end) {
    errors.checkOut = "Please select a valid check-out date.";
  } else if (start && end.getTime() <= start.getTime()) {
    errors.checkOut = "Check-out date must be after your check-in date.";
  }

  if (!Number.isInteger(adults) || adults < 1) {
    errors.adults = "At least 1 adult guest is required.";
  }

  if (!Number.isInteger(children) || children < 0) {
    errors.children = "Children count cannot be negative.";
  }

  if (!Number.isInteger(requestedRooms) || requestedRooms < 1) {
    errors.requestedRooms = "Please select at least 1 room.";
  }

  const nights = calculateNights(checkIn, checkOut);

  return {
    valid: Object.keys(errors).length === 0 && nights > 0,
    nights,
    errors,
  };
}

export function getSelectedRoomLineItems(
  selectedRooms: Record<string, number>,
  nights: number
): RoomLineItem[] {
  const effectiveNights = Math.max(1, nights);
  return roomsData
    .filter((room) => (selectedRooms[room.id] || 0) > 0)
    .map((room) => {
      const quantity = selectedRooms[room.id] || 0;
      return {
        room,
        quantity,
        subtotal: quantity * room.pricePerNight * effectiveNights,
      };
    });
}

export function calculateEstimatedTotal(
  selectedRooms: Record<string, number>,
  nights: number
): number {
  return getSelectedRoomLineItems(selectedRooms, nights).reduce(
    (sum, item) => sum + item.subtotal,
    0
  );
}

export function calculateCapacityStatus(
  selectedRooms: Record<string, number>,
  adults: number,
  children: number
): CapacityStatus {
  const totalGuests = adults + children;
  let totalSelectedRooms = 0;
  let totalCapacity = 0;

  for (const room of roomsData) {
    const qty = selectedRooms[room.id] || 0;
    if (qty > 0) {
      totalSelectedRooms += qty;
      totalCapacity += qty * room.maxOccupancy;
    }
  }

  if (totalSelectedRooms === 0) {
    return {
      totalSelectedRooms: 0,
      totalCapacity: 0,
      totalGuests,
      isValid: false,
      message: `Please select at least 1 preferred room to accommodate ${totalGuests} ${
        totalGuests === 1 ? "guest" : "guests"
      }.`,
    };
  }

  if (totalCapacity < totalGuests) {
    const shortfall = totalGuests - totalCapacity;
    return {
      totalSelectedRooms,
      totalCapacity,
      totalGuests,
      isValid: false,
      message: `Your selected rooms accommodate up to ${totalCapacity} ${
        totalCapacity === 1 ? "guest" : "guests"
      }, which is ${shortfall} short for your group of ${totalGuests}. Please add another room or adjust your guest count.`,
    };
  }

  return {
    totalSelectedRooms,
    totalCapacity,
    totalGuests,
    isValid: true,
    message: `Selected ${totalSelectedRooms} ${
      totalSelectedRooms === 1 ? "room" : "rooms"
    } can comfortably accommodate up to ${totalCapacity} guests (${totalGuests} in your party).`,
  };
}

export function validateGuestDetails(
  guest: GuestDetails
): GuestValidationResult {
  const errors: GuestValidationResult["errors"] = {};
  const trimmedName = guest.fullName.trim();
  const trimmedMobile = guest.mobile.trim();
  const trimmedEmail = guest.email.trim();

  if (!trimmedName) {
    errors.fullName = "Please enter your full name.";
  } else if (trimmedName.length < 2) {
    errors.fullName = "Full name should be at least 2 characters.";
  }

  const digitsOnly = trimmedMobile.replace(/[\s\-()+]/g, "");
  if (!trimmedMobile) {
    errors.mobile = "Please enter your mobile number.";
  } else if (!/^\d{10,15}$/.test(digitsOnly)) {
    errors.mobile =
      "Please enter a valid 10 to 15 digit mobile number (e.g. +91 98765 43210).";
  }

  if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    errors.email = "Please enter a valid email address or leave it blank.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildWhatsAppMessage(state: BookingState): string {
  const nights = calculateNights(state.checkIn, state.checkOut);
  const lineItems = getSelectedRoomLineItems(state.selectedRooms, nights);
  const total = calculateEstimatedTotal(state.selectedRooms, nights);

  const roomLines = lineItems
    .map(
      (item) =>
        `${item.room.name}\nCategory: ${item.room.categoryLabel}\nQuantity: ${item.quantity}\nPrice per night: ${formatCurrencyINR(
          item.room.pricePerNight
        )}\nSubtotal: ${formatCurrencyINR(item.subtotal)}`
    )
    .join("\n\n");

  const emailValue = state.guestDetails.email.trim() || "Not provided";
  const requestsValue =
    state.guestDetails.specialRequests.trim() || "None specified";

  return [
    "Hello MIST & MOSS!",
    "",
    "I would like to enquire about a room stay in Munnar.",
    "",
    "GUEST DETAILS",
    "",
    `Name: ${state.guestDetails.fullName.trim()}`,
    `Mobile: ${state.guestDetails.mobile.trim()}`,
    `Email: ${emailValue}`,
    "",
    "TRAVEL DETAILS",
    "",
    `Check-in: ${formatDisplayDate(state.checkIn)} (${state.checkIn})`,
    `Check-out: ${formatDisplayDate(state.checkOut)} (${state.checkOut})`,
    `Total Nights: ${nights}`,
    `Adults: ${state.adults}`,
    `Children: ${state.children}`,
    "",
    "ROOM SELECTION",
    "",
    roomLines,
    "",
    `ESTIMATED TOTAL: ${formatCurrencyINR(total)}`,
    "",
    "SPECIAL REQUESTS:",
    requestsValue,
    "",
    "Please confirm the availability and final pricing for my selected rooms.",
    "",
    "Thank you!",
  ].join("\n");
}

export function buildWhatsAppUrl(
  message: string,
  whatsappNumber: string = WHATSAPP_NUMBER
): string {
  const cleanNumber = whatsappNumber.replace(/[^\d]/g, "");
  const target = cleanNumber || whatsappNumber;
  return `https://wa.me/${target}?text=${encodeURIComponent(message)}`;
}
