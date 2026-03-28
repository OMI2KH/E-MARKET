const crypto = require('crypto');

module.exports = {
  /**
   * Generates a unique ID string
   * @param {number} length - Desired length of the ID
   * @returns {string} Unique ID
   */
  generateId: (length = 12) => {
    return crypto.randomBytes(Math.ceil(length / 2))
      .toString('hex')
      .slice(0, length);
  }
};
