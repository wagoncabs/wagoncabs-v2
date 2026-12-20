import { getButtonClasses } from '../../lib/buttonStyles';
import { formatRupees } from '../../lib/formatters';
import { buildVehicleBookingMessage, buildWhatsAppLink } from '../../lib/whatsapp';
import type { DrivingOption, Vehicle } from '../../types/fleet';

interface VehicleCardProps {
  vehicle: Vehicle;
  drivingOption: DrivingOption;
}

function VehiclePhoto({ vehicle }: { vehicle: Vehicle }) {
  if (vehicle.photoUrl) {
    return (
      <img
        src={vehicle.photoUrl}
        alt={vehicle.modelName}
        loading="lazy"
        className="aspect-[16/10] w-full object-cover"
      />
    );
  }

  return (
    <div className="flex aspect-[16/10] w-full items-center justify-center bg-placeholder text-sm font-semibold text-muted">
      Vehicle photo
    </div>
  );
}

function AvailabilityLabel({ isAvailable }: { isAvailable: boolean }) {
  const dotColorClass = isAvailable ? 'bg-ink' : 'bg-line-strong';

  return (
    <span className="inline-flex items-center gap-1.5">
      <span className={`size-2 rounded-full ${dotColorClass}`} />
      {isAvailable ? 'Available' : 'Currently booked'}
    </span>
  );
}

export function VehicleCard({ vehicle, drivingOption }: VehicleCardProps) {
  const bookingLink = buildWhatsAppLink(buildVehicleBookingMessage(vehicle, drivingOption));

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-line bg-white">
      <VehiclePhoto vehicle={vehicle} />

      <div className="flex flex-col gap-2.5 p-4">
        <h3 className="text-lg font-bold">{vehicle.modelName}</h3>

        <div className="flex items-center justify-between text-sm text-ink-soft">
          <span>{vehicle.seatCount} seats</span>
          <AvailabilityLabel isAvailable={vehicle.isAvailable} />
        </div>

        <p className="flex items-baseline gap-1.5">
          <span className="text-[22px] font-extrabold">
            {formatRupees(vehicle.pricePer24HoursInRupees)}
          </span>
          <span className="text-sm text-muted">per 24h</span>
        </p>

        {vehicle.isAvailable ? (
          <a
            href={bookingLink}
            target="_blank"
            rel="noopener noreferrer"
            className={`${getButtonClasses('dark')} min-h-11 text-[15px]`}
          >
            Book on WhatsApp
          </a>
        ) : (
          <span className={`${getButtonClasses('outline-soft')} min-h-11 text-[15px] opacity-50`}>
            Not available
          </span>
        )}
      </div>
    </article>
  );
}
