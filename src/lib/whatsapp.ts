export const SITE_CONTACT = {
  brandName: "Kronos Autohaus",
  brandShort: "KRONOS",
  tagline: "Precision Automotive Atelier",
  city: "Colombo 05, Sri Lanka",
  address: "No. 88, Parkland Boulevard, Nawala, Colombo 05",
  phoneLocal: "076 777 3029",
  phoneRaw: "0767773029",
  phoneIntl: "+94 76 777 3029",
  whatsappNumber: "94767773029",
  email: "concierge@kronosautohaus.lk",
  hoursWeekday: "Mon – Sat: 8:00 AM – 7:00 PM",
  hoursSunday: "Sunday: By Private Appointment",
  recoveryLabel: "24/7 Flatbed Recovery Active",
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE_CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export interface BookingPayload {
  name?: string;
  phone?: string;
  vehicleBrand?: string;
  vehicleModel?: string;
  service?: string;
  preferredDate?: string;
  timeSlot?: string;
  pickupRequested?: boolean;
  emergency?: boolean;
  notes?: string;
}

export function formatBookingMessage(payload: BookingPayload): string {
  const header = payload.emergency
    ? "🚨 *24/7 EMERGENCY RECOVERY REQUEST — Kronos Autohaus*"
    : "Hello *Kronos Autohaus*, I would like to book a service appointment:";

  const lines = [
    header,
    "",
    payload.service ? `• *Service:* ${payload.service}` : null,
    payload.vehicleBrand || payload.vehicleModel
      ? `• *Vehicle:* ${[payload.vehicleBrand, payload.vehicleModel].filter(Boolean).join(" ")}`
      : null,
    payload.preferredDate ? `• *Preferred Date:* ${payload.preferredDate}` : null,
    payload.timeSlot ? `• *Time Slot:* ${payload.timeSlot}` : null,
    payload.pickupRequested ? `• *Concierge Pickup:* Yes, please arrange pickup & drop-off` : null,
    payload.name ? `• *Name:* ${payload.name}` : null,
    payload.phone ? `• *Callback No:* ${payload.phone}` : null,
    payload.notes ? `• *Notes:* ${payload.notes}` : null,
    "",
    "Please confirm availability and estimated cost. Thank you!",
  ].filter((line): line is string => line !== null);

  return lines.join("\n");
}

export function formatQuoteMessage(params: {
  vehicleClass: string;
  baseTier: string;
  addons: string[];
  estimatedTotalLkr: number;
  estimatedHours: string;
}): string {
  const lines = [
    "Hello *Kronos Autohaus*, I built an instant estimate on your website:",
    "",
    `• *Vehicle Class:* ${params.vehicleClass}`,
    `• *Base Package:* ${params.baseTier}`,
    params.addons.length > 0
      ? `• *Selected Add-ons:* ${params.addons.join(", ")}`
      : "• *Selected Add-ons:* None",
    `• *Estimated Total:* LKR ${params.estimatedTotalLkr.toLocaleString("en-US")}`,
    `• *Estimated Bay Time:* ${params.estimatedHours}`,
    "",
    "Could you confirm the exact quote and next open bay slot?",
  ];
  return lines.join("\n");
}
