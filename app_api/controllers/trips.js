const mongoose = require('mongoose');
const Trip = mongoose.model('trips');

// GET: /api/trips
const tripList = async (req, res) => {
  try {
    const trips = await Trip.find().exec();

    if (!Array.isArray(trips)) {
      return res.status(404).json({ message: 'API lookup error' });
    }

    if (!trips.length) {
      return res.status(404).json({ message: 'No trips exist in our database' });
    }

    return res.status(200).json(trips);
  } catch (err) {
    return res.status(500).json(err);
  }
};

// GET: /api/trips/:tripCode
const tripsFindByCode = async (req, res) => {
  try {
    const trip = await Trip.find({ code: req.params.tripCode }).exec();

    if (!trip || !trip.length) {
      return res.status(404).json({ message: 'Trip not found' });
    }

    return res.status(200).json(trip);
  } catch (err) {
    return res.status(500).json(err);
  }
};

module.exports = {
  tripList,
  tripsFindByCode
};