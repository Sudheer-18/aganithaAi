const crypto = require('crypto');

function generateId(length = 12) {
  const bytes = crypto.randomBytes(Math.ceil(length * 0.75));
  return bytes.toString('base64url').slice(0, length);
}

module.exports = generateId;
