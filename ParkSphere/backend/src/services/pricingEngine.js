/**
 * Smart Fee Calculation Engine for ParkSphere AI
 */

const BASE_RATES = {
  Bike: 10,
  Car: 20,
  SUV: 30,
  Van: 40,
  Bus: 50,
  EV: 15,
  Truck: 60
};

/**
 * Calculates parking fee based on vehicle type, duration, entry/exit time, EV usage, and overstay rules.
 */
function calculateParkingFee({ vehicleType, entryTime, exitTime = new Date(), isEVCharging = false, maxAllowedHours = 4 }) {
  const start = new Date(entryTime);
  const end = new Date(exitTime);
  const diffMs = end - start;
  const totalMinutes = Math.max(1, Math.ceil(diffMs / (1000 * 60)));
  const totalHours = Math.max(1, Math.ceil(totalMinutes / 60));

  const baseRate = BASE_RATES[vehicleType] || 20;

  // Check weekend
  const day = start.getDay();
  const isWeekend = (day === 0 || day === 6);
  const weekendMultiplier = isWeekend ? 1.15 : 1.0;

  // Check night parking (if entry or stay crosses 10 PM - 6 AM)
  const hour = start.getHours();
  const isNight = (hour >= 22 || hour < 6);
  const nightMultiplier = isNight ? 1.20 : 1.0;

  // First hour flat charge + remaining hours
  let hourlyFee = baseRate * totalHours * weekendMultiplier * nightMultiplier;

  // EV Discount (10% off)
  let discount = 0;
  if (vehicleType === 'EV' || isEVCharging) {
    discount = hourlyFee * 0.10;
  }

  let feeAfterDiscount = Math.max(10, Math.round(hourlyFee - discount));

  // Overstay penalty (> maxAllowedHours)
  let overstayPenalty = 0;
  let isOverstayed = false;
  if (totalHours > maxAllowedHours) {
    isOverstayed = true;
    const extraHours = totalHours - maxAllowedHours;
    overstayPenalty = 50 + (extraHours * 50); // ₹50 flat + ₹50 per extra hour
  }

  const finalTotalFee = Math.round(feeAfterDiscount + overstayPenalty);

  // Format duration
  const hrs = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  const durationFormatted = hrs > 0 ? `${hrs}h ${mins}m` : `${mins} mins`;

  return {
    totalMinutes,
    totalHours,
    durationFormatted,
    baseRate,
    baseFee: Math.round(hourlyFee),
    discount: Math.round(discount),
    overstayPenalty,
    isOverstayed,
    totalFee: finalTotalFee
  };
}

module.exports = {
  BASE_RATES,
  calculateParkingFee
};
