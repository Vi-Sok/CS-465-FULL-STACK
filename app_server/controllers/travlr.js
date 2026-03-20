const trips = require('../../trips.json');

const travel = (req, res) => {
  res.render('travel', {
    title: 'Travel',
    trips
  });
};

module.exports = {
  travel
};