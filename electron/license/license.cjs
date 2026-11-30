const crypto = require("crypto");

const SECRET = crypto.createHash("sha256").update("HMS_SECRET").digest();

function decrypt(key) {
  const [ivHex, dataHex] = key.split(":");

  const iv = Buffer.from(ivHex, "hex");
  const encrypted = Buffer.from(dataHex, "hex");

  const decipher = crypto.createDecipheriv("aes-256-cbc", SECRET, iv);

  let decrypted = decipher.update(encrypted);
  decrypted = Buffer.concat([decrypted, decipher.final()]);

  return JSON.parse(decrypted.toString());
}

module.exports = { decrypt };
