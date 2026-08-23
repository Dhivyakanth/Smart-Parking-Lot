/**
 * Smart Slot Allocation Algorithm for ParkSphere AI
 */

function findOptimalSlot(availableSlots, vehicleType) {
  // Filter out maintenance and occupied slots
  const validSlots = availableSlots.filter(slot => slot.status === 'Available');

  if (validSlots.length === 0) {
    return null;
  }

  // 1. If vehicle is EV, prioritize EV Hub slots
  if (vehicleType === 'EV') {
    const evSlot = validSlots.find(slot => slot.type === 'EV' || slot.zone === 'EV Hub');
    if (evSlot) return evSlot;
  }

  // 2. Filter slots compatible with vehicle type
  const typeMatchedSlots = validSlots.filter(slot => {
    if (!slot.vehicleTypeAllowed || slot.vehicleTypeAllowed.length === 0) return true;
    return slot.vehicleTypeAllowed.includes(vehicleType);
  });

  const targetPool = typeMatchedSlots.length > 0 ? typeMatchedSlots : validSlots;

  // 3. Zone priority: Zone A -> Zone B -> Zone C -> Zone D
  const zoneOrder = ['Zone A', 'Zone B', 'Zone C', 'Zone D', 'EV Hub'];

  targetPool.sort((a, b) => {
    const zoneDiff = zoneOrder.indexOf(a.zone) - zoneOrder.indexOf(b.zone);
    if (zoneDiff !== 0) return zoneDiff;
    // Alphabetical & numerical slot order (A1, A2, A3...)
    return a.slotNumber.localeCompare(b.slotNumber, undefined, { numeric: true, sensitivity: 'base' });
  });

  return targetPool[0];
}

module.exports = { findOptimalSlot };
