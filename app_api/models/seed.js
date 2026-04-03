const mongoose = require('./db');
const Trip = require('./travlr');
const fs = require('fs');

const trips = JSON.parse(fs.readFileSync('./trips.json', 'utf8'));

const seedDB = async () => {
  await Trip.deleteMany({});
  await Trip.insertMany(trips);
};

// Close MongoDB connection and exit
seedDB().then(async () => {
  await mongoose.connection.close();
  process.exit(0);
});