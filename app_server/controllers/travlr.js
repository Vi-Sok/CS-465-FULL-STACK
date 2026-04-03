const tripsEndpoint = 'http://localhost:3000/api/trips';

const options = {
  method: 'GET',
  headers: {
    Accept: 'application/json'
  }
};

const travel = async (req, res) => {
  let message = null;

  try {
    const response = await fetch(tripsEndpoint, options);
    const json = await response.json();

    if (!Array.isArray(json)) {
      message = 'API lookup error';
      return res.render('travel', {
        title: 'Travlr Getaways',
        trips: [],
        message
      });
    }

    if (!json.length) {
      message = 'No trips exist in our database';
    }

    return res.render('travel', {
      title: 'Travlr Getaways',
      trips: json,
      message
    });
  } catch (err) {
    return res.status(500).send(err.message);
  }
};

module.exports = {
  travel
};