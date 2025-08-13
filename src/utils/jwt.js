const jwt = require('jsonwebtoken');

module.exports = {
  generate: (payload) => {
    // generate with 7 day expiration
    return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '7d' });
  },
  verify: (token) => {
    return jwt.verify(token, process.env.JWT_SECRET);
  }
};
