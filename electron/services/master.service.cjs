const { ipcMain } = require("electron");

const db = require("../db/index.cjs");

ipcMain.handle("get-patient-types", () =>
  db.prepare(`SELECT * FROM patient_types`).all(),
);

ipcMain.handle("add-patient-type", (_, name) =>
  db.prepare(`INSERT INTO patient_types (name) VALUES (?)`).run(name),
);
