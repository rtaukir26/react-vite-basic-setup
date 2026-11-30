const crypto = require("crypto");

const SECRET = "bvp-super-secret-key"; // move to env in production

function generateLicense(customer, expiry, plan) {
  const payload = {
    customer,
    expiry,
    plan,
  };

  // Convert payload to base64
  const basePayload = Buffer.from(JSON.stringify(payload)).toString("base64");

  // Create signature
  const signature = crypto
    .createHmac("sha256", SECRET)
    .update(basePayload)
    .digest("hex");

  // Final license format
  const licenseKey = `${basePayload}.${signature}`;

  return licenseKey;
}

module.exports = generateLicense;
