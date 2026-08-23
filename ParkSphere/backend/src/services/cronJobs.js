const cron = require('node-cron');
const Vehicle = require('../models/Vehicle');
const Reservation = require('../models/Reservation');
const ParkingSlot = require('../models/ParkingSlot');
const Notification = require('../models/Notification');

function startCronJobs() {
  console.log('⚡ Initializing ParkSphere AI Cron Services...');

  // 1. Overstay Monitoring Job (Runs every 2 minutes)
  cron.schedule('*/2 * * * *', async () => {
    try {
      const now = Date.now();
      const activeVehicles = await Vehicle.find({ status: 'Active' });

      for (const vehicle of activeVehicles) {
        const durationHours = (now - new Date(vehicle.entryTime).getTime()) / (1000 * 60 * 60);

        if (durationHours > 4 && !vehicle.isOverstayed) {
          vehicle.isOverstayed = true;
          vehicle.status = 'Overstayed';
          await vehicle.save();

          await Notification.create({
            title: '🚨 Overstay Limit Warning',
            message: `Vehicle ${vehicle.vehicleNumber} at Slot ${vehicle.slotNumber} exceeded 4-hour limit.`,
            type: 'OVERSTAY',
            vehicleNumber: vehicle.vehicleNumber,
            slotNumber: vehicle.slotNumber
          });
        }
      }
    } catch (e) {
      console.error('Overstay Cron Error:', e.message);
    }
  });

  // 2. Reservation Auto-Release Job (Runs every 1 minute)
  cron.schedule('* * * * *', async () => {
    try {
      const now = new Date();
      const expiredReservations = await Reservation.find({
        status: 'Active',
        expiryTime: { $lt: now }
      });

      for (const resItem of expiredReservations) {
        resItem.status = 'Expired';
        await resItem.save();

        await ParkingSlot.findOneAndUpdate(
          { slotNumber: resItem.slotNumber, status: 'Reserved' },
          { status: 'Available' }
        );

        await Notification.create({
          title: '📅 Reservation Expired',
          message: `Slot ${resItem.slotNumber} reservation for ${resItem.vehicleNumber} expired and auto-freed.`,
          type: 'RESERVATION',
          slotNumber: resItem.slotNumber
        });
      }
    } catch (e) {
      console.error('Reservation Cron Error:', e.message);
    }
  });
}

module.exports = startCronJobs;
