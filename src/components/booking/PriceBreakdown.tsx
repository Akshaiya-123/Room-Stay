import { siteConfig } from "@/data/site-config";
import {
  calculateEstimatedTotal,
  formatCurrencyINR,
  getSelectedRoomLineItems,
} from "@/lib/booking-utils";

interface PriceBreakdownProps {
  selectedRooms: Record<string, number>;
  nights: number;
  compact?: boolean;
}

export function PriceBreakdown({
  selectedRooms,
  nights,
  compact = false,
}: PriceBreakdownProps) {
  const effectiveNights = Math.max(1, nights);
  const lineItems = getSelectedRoomLineItems(selectedRooms, effectiveNights);
  const estimatedTotal = calculateEstimatedTotal(selectedRooms, effectiveNights);

  if (lineItems.length === 0) {
    return (
      <div className="border border-dashed border-forest/20 bg-ivory/60 p-4 text-xs text-charcoal/70">
        No rooms selected yet. Choose one or more rooms to view an estimated
        price breakdown.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="divide-y divide-forest/10 border-y border-forest/10">
        {lineItems.map((item) => (
          <div
            key={item.room.id}
            className={`flex items-start justify-between gap-3 ${
              compact ? "py-2.5 text-xs" : "py-3.5 text-sm"
            }`}
          >
            <div className="space-y-0.5">
              <p className="font-medium text-forest">
                {item.room.name}{" "}
                <span className="text-charcoal/70">× {item.quantity}</span>
              </p>
              <p className="text-[11px] text-charcoal/65">
                {item.room.categoryLabel} Collection ·{" "}
                {formatCurrencyINR(item.room.pricePerNight)} × {item.quantity}{" "}
                {item.quantity === 1 ? "room" : "rooms"} × {effectiveNights}{" "}
                {effectiveNights === 1 ? "night" : "nights"}
              </p>
            </div>
            <p className="font-semibold text-forest shrink-0">
              {formatCurrencyINR(item.subtotal)}
            </p>
          </div>
        ))}
      </div>

      <div className="flex items-baseline justify-between gap-4 pt-1">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-botanical">
            Estimated Room Total
          </p>
          <p className="text-[11px] text-charcoal/60">
            For {effectiveNights} {effectiveNights === 1 ? "night" : "nights"}
          </p>
        </div>
        <p
          className={`font-serif text-forest ${
            compact ? "text-2xl" : "text-3xl"
          }`}
        >
          {formatCurrencyINR(estimatedTotal)}
        </p>
      </div>

      <p className="border-l-2 border-gold bg-ivory/80 px-3 py-2 text-[11px] leading-relaxed text-charcoal/75">
        {siteConfig.disclaimers.pricingNotice}
      </p>
    </div>
  );
}
