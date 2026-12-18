import { useState, useEffect } from "react";
import { BookingModal, type BookingModalProps } from "./BookingModal";

type BookingPreset = Omit<BookingModalProps, "open" | "onClose">;

export function GlobalBookingModal() {
  const [preset, setPreset] = useState<BookingPreset | null>(null);

  useEffect(() => {
    const handler = (event: Event) => {
      setPreset((event as CustomEvent<BookingPreset>).detail ?? {});
    };
    window.addEventListener("open-booking-modal", handler);
    return () => window.removeEventListener("open-booking-modal", handler);
  }, []);

  return <BookingModal {...preset} open={preset !== null} onClose={() => setPreset(null)} />;
}
