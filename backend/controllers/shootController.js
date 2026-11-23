import { ShootBooking } from '../models/ShootBooking.js';
import { getDbStatus } from '../config/db.js';
import { memoryStore } from '../store/memoryStore.js';

const BASE_RATES = {
  cinematic: 35000,
  podcast: 28000,
  brand: 45000,
  vlog: 22000
};

const CREW_DETAILS = {
  cinematic: '🎥 4-Person Cinema Crew: Director of Photography + Gaffer + Sound + Assistant',
  podcast: '🎙 3-Person Crew: Multi-Cam DP + Audio Engineer + Light Tech',
  brand: '⭐ 5-Person Elite Crew: Director + Lead DP + Gaffer + Sound + Stylist',
  vlog: '🎬 2-Person Stealth Unit: Lead Shooter + Audio / Lighting Tech'
};

export const calculateShootCost = (req, res) => {
  const { shootType = 'cinematic', days = 1, gearAddons = [] } = req.body;

  const baseRate = BASE_RATES[shootType] || 35000;
  const numDays = Math.max(1, Math.min(30, parseInt(days, 10) || 1));

  let addonsTotalPerDay = 0;
  if (Array.isArray(gearAddons)) {
    addonsTotalPerDay = gearAddons.reduce((sum, item) => sum + (Number(item.pricePerDay) || 0), 0);
  }

  const dayTotal = baseRate + addonsTotalPerDay;
  const grandTotal = dayTotal * numDays;
  const crew = CREW_DETAILS[shootType] || CREW_DETAILS.cinematic;

  return res.json({
    success: true,
    data: {
      shootType,
      days: numDays,
      baseDayRate: baseRate,
      addonsDayRate: addonsTotalPerDay,
      dayTotal,
      estimatedCost: grandTotal,
      formattedCost: `₹${grandTotal.toLocaleString('en-IN')}`,
      crewDetails: crew
    }
  });
};

export const createShootBooking = async (req, res) => {
  try {
    const { city, shootType, days, gearAddons, estimatedCost, clientName, clientHandle, clientPhone, notes } = req.body;

    const crew = CREW_DETAILS[shootType] || CREW_DETAILS.cinematic;

    const bookingData = {
      city: city || 'mumbai',
      shootType: shootType || 'cinematic',
      days: Number(days) || 1,
      gearAddons: gearAddons || [],
      estimatedCost: Number(estimatedCost) || 35000,
      crewDetails: crew,
      clientName: clientName || '',
      clientHandle: clientHandle || '',
      clientPhone: clientPhone || '',
      notes: notes || '',
      status: 'reserved'
    };

    const { connected } = getDbStatus();

    if (connected) {
      const saved = await ShootBooking.create(bookingData);
      return res.status(201).json({
        success: true,
        message: 'Shoot slot reserved! Production coordinator will verify dates.',
        data: saved
      });
    } else {
      const saved = {
        _id: 'shoot-' + Date.now(),
        ...bookingData,
        createdAt: new Date().toISOString()
      };
      memoryStore.shootBookings.unshift(saved);
      return res.status(201).json({
        success: true,
        message: 'Shoot slot reserved! (Saved in offline fallback)',
        data: saved
      });
    }
  } catch (error) {
    console.error('Error creating shoot booking:', error);
    return res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

export const getShootBookings = async (req, res) => {
  try {
    const { connected } = getDbStatus();
    if (connected) {
      const shoots = await ShootBooking.find({}).sort({ createdAt: -1 });
      return res.json({ success: true, count: shoots.length, data: shoots });
    } else {
      return res.json({ success: true, count: memoryStore.shootBookings.length, data: memoryStore.shootBookings });
    }
  } catch (error) {
    console.error('Error fetching shoot bookings:', error);
    return res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};
