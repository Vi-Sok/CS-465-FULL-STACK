const mongoose = require('mongoose');
const Trip = mongoose.model('trips');

const tripList = async (req, res) => {
  try {
    const trips = await Trip.find().exec();
    return res.status(200).json(trips);
  } catch (err) {
    return res.status(500).json(err);
  }
};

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

const tripAddTrip = async (req, res) => {
  try {
    const trip = await Trip.create({
      code: req.body.code,
      name: req.body.name,
      length: req.body.length,
      start: req.body.start,
      resort: req.body.resort,
      perPerson: req.body.perPerson,
      image: req.body.image,
      description: req.body.description
    });

    return res.status(201).json(trip);
  } catch (err) {
    return res.status(400).json(err);
  }
};

const tripsUpdateTrip = async (req, res) => {
  try {
    const trip = await Trip.findOne({ code: req.params.tripCode }).exec();

    if (!trip) {
      return res.status(404).json({ message: 'Trip not found' });
    }

    if (req.body.code !== undefined) trip.code = req.body.code;
    if (req.body.name !== undefined) trip.name = req.body.name;
    if (req.body.length !== undefined) trip.length = req.body.length;
    if (req.body.start !== undefined) trip.start = req.body.start;
    if (req.body.resort !== undefined) trip.resort = req.body.resort;
    if (req.body.perPerson !== undefined) trip.perPerson = req.body.perPerson;
    if (req.body.image !== undefined) trip.image = req.body.image;
    if (req.body.description !== undefined) trip.description = req.body.description;

    const updatedTrip = await trip.save();
    return res.status(200).json(updatedTrip);
  } catch (err) {
    return res.status(400).json(err);
  }
};

module.exports = {
  tripList,
  tripsFindByCode,
  tripAddTrip,
  tripsUpdateTrip
};