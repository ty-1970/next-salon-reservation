import type { Booking } from "@/data/salon";

const STORAGE_KEY = "salon-bookings";

export function loadBookings(): Booking[] | null {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === null) {
      return null;
    }
    return JSON.parse(saved) as Booking[];
  } catch {
    return null;
  }
}

export function saveBookings(bookings: Booking[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
}
