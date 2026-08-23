/**
 * AI Prediction & Analytics Engine for ParkSphere AI
 */

function generate24HourOccupancyForecast() {
  const hours = [];
  const currentHour = new Date().getHours();

  for (let i = 0; i < 24; i++) {
    const targetHour = (currentHour + i) % 24;
    const hourLabel = `${targetHour.toString().padStart(2, '0')}:00`;
    
    // Simulate real-world parking curve (morning peak 8-11, evening peak 17-20)
    let baseRate = 35; // base percentage
    if (targetHour >= 8 && targetHour <= 11) {
      baseRate = 78 + Math.floor(Math.random() * 15);
    } else if (targetHour >= 12 && targetHour <= 16) {
      baseRate = 60 + Math.floor(Math.random() * 12);
    } else if (targetHour >= 17 && targetHour <= 20) {
      baseRate = 85 + Math.floor(Math.random() * 12);
    } else if (targetHour >= 21 || targetHour <= 5) {
      baseRate = 15 + Math.floor(Math.random() * 15);
    } else {
      baseRate = 45 + Math.floor(Math.random() * 15);
    }

    const predictedRevenue = Math.round(baseRate * 145);

    hours.push({
      hour: hourLabel,
      occupancyPercentage: baseRate,
      predictedVehicles: Math.round((baseRate / 100) * 60), // out of 60 total slots
      predictedRevenue,
      trafficLevel: baseRate > 75 ? 'Peak High' : baseRate > 45 ? 'Moderate' : 'Low'
    });
  }

  return hours;
}

function calculateDynamicPricingRecommendation(occupancyRate) {
  if (occupancyRate >= 85) {
    return {
      recommendation: 'High Demand Surge (+20%)',
      suggestedMultiplier: 1.2,
      reason: 'Parking facility is >85% capacity. Increase rates to optimize space rotation.',
      badgeColor: '#B48767'
    };
  } else if (occupancyRate <= 30) {
    return {
      recommendation: 'Off-Peak Discount (-15%)',
      suggestedMultiplier: 0.85,
      reason: 'Occupancy is low (<30%). Apply off-peak discount to attract local commuters.',
      badgeColor: '#6E8E99'
    };
  }
  return {
    recommendation: 'Standard Rate Active',
    suggestedMultiplier: 1.0,
    reason: 'Normal traffic volume detected. Optimal equilibrium pricing maintained.',
    badgeColor: '#B7C8D1'
  };
}

function generateHeatmapAnalytics(slots) {
  const zones = ['Zone A', 'Zone B', 'Zone C', 'EV Hub'];
  const result = zones.map(zone => {
    const zoneSlots = slots.filter(s => s.zone === zone);
    const total = zoneSlots.length || 1;
    const occupied = zoneSlots.filter(s => s.status === 'Occupied').length;
    const reserved = zoneSlots.filter(s => s.status === 'Reserved').length;
    const utilization = Math.round(((occupied + reserved) / total) * 100);

    let intensity = 'Low';
    let color = '#6E8E99';
    if (utilization > 75) {
      intensity = 'Very High';
      color = '#B48767';
    } else if (utilization > 50) {
      intensity = 'High';
      color = '#C2A392';
    } else if (utilization > 25) {
      intensity = 'Moderate';
      color = '#B7C8D1';
    }

    return {
      zone,
      totalSlots: total,
      occupiedSlots: occupied,
      reservedSlots: reserved,
      utilizationPercentage: utilization,
      intensity,
      colorToken: color
    };
  });

  return result;
}

module.exports = {
  generate24HourOccupancyForecast,
  calculateDynamicPricingRecommendation,
  generateHeatmapAnalytics
};
