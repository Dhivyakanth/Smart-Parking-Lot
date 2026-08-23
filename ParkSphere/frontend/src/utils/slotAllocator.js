/**
 * Client-Side Smart Slot Allocation Engine for ParkSphere AI
 */

export const allocateSmartSlot = (slots, vehicleType) => {
  // 1. Exclude Occupied, Reserved, Maintenance slots
  const availableSlots = slots.filter(slot => slot.status === 'Available');

  if (availableSlots.length === 0) {
    return { slot: null, message: 'Parking Lot Full! No available slots found.' };
  }

  // 2. EV Rule: If EV, prioritize dedicated EV Hub slots
  if (vehicleType === 'EV') {
    const evSlot = availableSlots.find(s => s.type === 'EV' || s.zone.includes('EV'));
    if (evSlot) {
      return { slot: evSlot, message: `Allocated dedicated EV Charging slot ${evSlot.slotNumber}` };
    }
  }

  // 3. Vehicle type match filter
  const compatibleSlots = availableSlots.filter(s => {
    if (!s.vehicleTypeAllowed || s.vehicleTypeAllowed.length === 0) return true;
    return s.vehicleTypeAllowed.includes(vehicleType);
  });

  const pool = compatibleSlots.length > 0 ? compatibleSlots : availableSlots;

  // 4. Zone Priority Order (Zone A -> Zone B -> Zone C -> Zone D)
  const zonePriority = ['Zone A', 'Zone B', 'Zone C', 'Zone D', 'EV Hub'];

  pool.sort((a, b) => {
    const indexA = zonePriority.findIndex(z => a.zone.includes(z));
    const indexB = zonePriority.findIndex(z => b.zone.includes(z));

    if (indexA !== indexB) {
      return (indexA === -1 ? 99 : indexA) - (indexB === -1 ? 99 : indexB);
    }
    // Alphabetical / numeric slot code sort
    return a.slotNumber.localeCompare(b.slotNumber, undefined, { numeric: true });
  });

  const allocatedSlot = pool[0];
  return { 
    slot: allocatedSlot, 
    message: `Smart Auto-Allocated nearest slot ${allocatedSlot.slotNumber} (${allocatedSlot.zone})` 
  };
};
