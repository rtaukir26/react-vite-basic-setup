const { ipcMain } = require("electron");
const db = require("../db/index.cjs");
const { checkLicense } = require("../license/validator.cjs");

ipcMain.handle("save-license", (_, licenseKey) => {
  db.prepare("DELETE FROM license").run();

  db.prepare("INSERT INTO license (id, license_key) VALUES (1, ?)").run(
    licenseKey,
  );

  return { success: true };
});

ipcMain.handle("check-license", () => {
  return checkLicense();
});
