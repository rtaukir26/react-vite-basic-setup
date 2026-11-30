const db = require("../db/index.cjs");
const { decrypt } = require("./license.cjs");

function checkLicense() {
  const row = db.prepare("SELECT license_key FROM license WHERE id = 1").get();

  if (!row) return { valid: false };

  const data = decrypt(row.license_key);
  const expiry = new Date(data.expiry);
  const today = new Date();

  expiry.setHours(0, 0, 0, 0);
  today.setHours(0, 0, 0, 0);

  const daysLeft = Math.ceil((expiry - today) / (1000 * 60 * 60 * 24));

  if (daysLeft < 0) return { valid: false, expired: true };

  return { valid: true, daysLeft, data };
}

module.exports = { checkLicense };
