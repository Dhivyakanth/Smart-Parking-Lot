/**
 * Client-Side Smart Fee Calculator for ParkSphere AI
 */

export const VEHICLE_RATES = {
  Bike: { name: 'Bike / Scooter', rate: 10, icon: 'Bike' },
  Car: { name: 'Sedan / Hatchback', rate: 20, icon: 'Car' },
  SUV: { name: 'SUV / Crossover', rate: 30, icon: 'CarFront' },
  Van: { name: 'Minivan / Van', rate: 40, icon: 'Truck' },
  Bus: { name: 'Bus / Coach', rate: 50, icon: 'Bus' },
  EV: { name: 'Electric Vehicle (EV)', rate: 15, icon: 'Zap' },
  Truck: { name: 'Heavy Truck', rate: 60, icon: 'Truck' }
};

export const calculateFee = ({ vehicleType, entryTime, exitTime = new Date(), isEVCharging = false, maxHours = 4 }) => {
  const start = new Date(entryTime);
  const end = new Date(exitTime);
  const diffMs = Math.max(0, end.getTime() - start.getTime());
  
  const totalSeconds = Math.floor(diffMs / 1000);
  const totalMinutes = Math.max(1, Math.ceil(totalSeconds / 60));
  const totalHours = Math.max(1, Math.ceil(totalMinutes / 60));

  const baseHourlyRate = VEHICLE_RATES[vehicleType]?.rate || 20;

  // Weekend rate (Sat/Sun) +15%
  const day = start.getDay();
  const isWeekend = (day === 0 || day === 6);
  const weekendMultiplier = isWeekend ? 1.15 : 1.0;

  // Night Surcharge (10 PM to 6 AM) +20%
  const hour = start.getHours();
  const isNight = (hour >= 22 || hour < 6);
  const nightMultiplier = isNight ? 1.20 : 1.0;

  // Compute raw hourly fee
  let rawFee = baseHourlyRate * totalHours * weekendMultiplier * nightMultiplier;

  // EV Discount (10%)
  let discount = 0;
  if (vehicleType === 'EV' || isEVCharging) {
    discount = rawFee * 0.10;
  }

  const feeAfterDiscount = Math.max(10, Math.round(rawFee - discount));

  // Overstay Penalty (> maxHours)
  let overstayPenalty = 0;
  let isOverstayed = false;
  if (totalHours > maxHours) {
    isOverstayed = true;
    const extraHours = totalHours - maxHours;
    overstayPenalty = 50 + (extraHours * 50); // ₹50 base + ₹50 per extra hour
  }

  const totalFee = Math.round(feeAfterDiscount + overstayPenalty);

  // Formatted duration string
  const hrs = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  const secs = totalSeconds % 60;

  const durationFormatted = hrs > 0 
    ? `${hrs}h ${mins}m ${secs}s` 
    : `${mins}m ${secs}s`;

  return {
    totalSeconds,
    totalMinutes,
    totalHours,
    durationFormatted,
    baseHourlyRate,
    rawFee: Math.round(rawFee),
    discount: Math.round(discount),
    overstayPenalty,
    isOverstayed,
    totalFee,
    isWeekend,
    isNight
  };
};
