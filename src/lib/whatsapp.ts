import { siteInfo } from '../data/siteInfo';
import type { DrivingOption, Vehicle } from '../types/fleet';
import { formatRupees } from './formatters';

export function buildWhatsAppLink(message?: string): string {
  const baseLink = `https://wa.me/${siteInfo.whatsappNumber}`;
  return message ? `${baseLink}?text=${encodeURIComponent(message)}` : baseLink;
}

/** The message that opens in WhatsApp when someone taps "Book" on a vehicle card. */
export function buildVehicleBookingMessage(vehicle: Vehicle, drivingOption: DrivingOption): string {
  const drivingText = drivingOption === 'with-driver' ? 'with a driver' : 'self-drive';
  const price = formatRupees(vehicle.pricePer24HoursInRupees);

  return (
    `Hi WagonCabs, I would like to book the ${vehicle.modelName} ` +
    `(${vehicle.seatCount} seats, ${price} per 24 hours), ${drivingText}. Is it available?`
  );
}
