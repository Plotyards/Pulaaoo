import { Booking } from '../models/Booking.js';
import { getDbStatus } from '../config/db.js';
import { memoryStore } from '../store/memoryStore.js';

export const createBooking = async (req, res) => {
  try {
    const { name, handle, service, followerBracket, message, phone, email, estimatedBudget } = req.body;

    if (!name || !handle) {
      return res.status(400).json({
        success: false,
        message: 'Name and handle/channel URL are required'
      });
    }

    const bookingData = {
      name,
      handle,
      service: service || 'all',
      followerBracket: followerBracket || 'mid',
      message: message || '',
      phone: phone || '',
      email: email || '',
      estimatedBudget: Number(estimatedBudget) || 0,
      status: 'new',
      source: req.body.source || 'web_modal'
    };

    const { connected } = getDbStatus();

    if (connected) {
      const newBooking = await Booking.create(bookingData);
      return res.status(201).json({
        success: true,
        message: 'Booking brief submitted successfully! Creative Director will connect within 12 minutes.',
        data: newBooking
      });
    } else {
      // Memory store fallback
      const newBooking = {
        _id: 'lead-' + Date.now(),
        ...bookingData,
        createdAt: new Date().toISOString()
      };
      memoryStore.bookings.unshift(newBooking);
      return res.status(201).json({
        success: true,
        message: 'Booking brief submitted successfully! (Saved to memory store)',
        data: newBooking
      });
    }
  } catch (error) {
    console.error('Error creating booking:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to submit booking brief',
      error: error.message
    });
  }
};

export const getBookings = async (req, res) => {
  try {
    const { service, status, search } = req.query;
    const { connected } = getDbStatus();

    if (connected) {
      const filter = {};
      if (service && service !== 'all') filter.service = service;
      if (status && status !== 'all') filter.status = status;
      if (search) {
        filter.$or = [
          { name: { $regex: search, $options: 'i' } },
          { handle: { $regex: search, $options: 'i' } },
          { message: { $regex: search, $options: 'i' } }
        ];
      }
      const bookings = await Booking.find(filter).sort({ createdAt: -1 });
      return res.json({ success: true, count: bookings.length, data: bookings });
    } else {
      let bookings = [...memoryStore.bookings];
      if (service && service !== 'all') {
        bookings = bookings.filter(b => b.service === service);
      }
      if (status && status !== 'all') {
        bookings = bookings.filter(b => b.status === status);
      }
      if (search) {
        const q = search.toLowerCase();
        bookings = bookings.filter(
          b => b.name?.toLowerCase().includes(q) || b.handle?.toLowerCase().includes(q) || b.message?.toLowerCase().includes(q)
        );
      }
      return res.json({ success: true, count: bookings.length, data: bookings });
    }
  } catch (error) {
    console.error('Error fetching bookings:', error);
    return res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

export const updateBookingStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, estimatedBudget } = req.body;
    const { connected } = getDbStatus();

    if (connected) {
      const updated = await Booking.findByIdAndUpdate(
        id,
        { ...(status && { status }), ...(estimatedBudget !== undefined && { estimatedBudget }) },
        { new: true }
      );
      if (!updated) {
        return res.status(404).json({ success: false, message: 'Booking not found' });
      }
      return res.json({ success: true, message: 'Status updated', data: updated });
    } else {
      const idx = memoryStore.bookings.findIndex(b => b._id === id);
      if (idx === -1) {
        return res.status(404).json({ success: false, message: 'Booking not found' });
      }
      if (status) memoryStore.bookings[idx].status = status;
      if (estimatedBudget !== undefined) memoryStore.bookings[idx].estimatedBudget = Number(estimatedBudget);
      return res.json({ success: true, message: 'Status updated', data: memoryStore.bookings[idx] });
    }
  } catch (error) {
    console.error('Error updating booking:', error);
    return res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

export const deleteBooking = async (req, res) => {
  try {
    const { id } = req.params;
    const { connected } = getDbStatus();

    if (connected) {
      await Booking.findByIdAndDelete(id);
    } else {
      memoryStore.bookings = memoryStore.bookings.filter(b => b._id !== id);
    }

    return res.json({ success: true, message: 'Booking deleted successfully' });
  } catch (error) {
    console.error('Error deleting booking:', error);
    return res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};

export const getBookingStats = async (req, res) => {
  try {
    const { connected } = getDbStatus();
    let bookings = [];

    if (connected) {
      bookings = await Booking.find({});
    } else {
      bookings = memoryStore.bookings;
    }

    const totalLeads = bookings.length;
    const newLeads = bookings.filter(b => b.status === 'new').length;
    const inProgress = bookings.filter(b => b.status === 'in_progress').length;
    const completed = bookings.filter(b => b.status === 'completed').length;
    const totalPipelineValue = bookings.reduce((sum, b) => sum + (Number(b.estimatedBudget) || 0), 0);

    const serviceBreakdown = {
      all: bookings.filter(b => b.service === 'all').length,
      editing: bookings.filter(b => b.service === 'editing').length,
      shoot: bookings.filter(b => b.service === 'shoot').length,
      smm: bookings.filter(b => b.service === 'smm').length,
      'free-sample': bookings.filter(b => b.service === 'free-sample').length
    };

    return res.json({
      success: true,
      data: {
        totalLeads,
        newLeads,
        inProgress,
        completed,
        totalPipelineValue,
        serviceBreakdown
      }
    });
  } catch (error) {
    console.error('Error getting stats:', error);
    return res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
};
