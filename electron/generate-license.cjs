const crypto = require("crypto");

const SECRET = crypto.createHash("sha256").update("HMS_SECRET").digest();

function encrypt(data) {
  const iv = crypto.randomBytes(16);

  const cipher = crypto.createCipheriv("aes-256-cbc", SECRET, iv);

  let encrypted = cipher.update(JSON.stringify(data));
  encrypted = Buffer.concat([encrypted, cipher.final()]);

  return iv.toString("hex") + ":" + encrypted.toString("hex");
}

// 🔥 CHANGE VALUES HERE
const licenseData = {
  customer: "BVP-HOSPITAL",
  expiry: "2026-01-12",
  plan: "ANNUAL",
};

const licenseKey = encrypt(licenseData);

console.log("\nGenerated License Keyy:\n");
console.log(licenseKey);
console.log("\n");
