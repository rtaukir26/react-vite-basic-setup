const { ipcMain } = require("electron");
const db = require("../db/index.cjs");
ipcMain.handle("add-patient", (_, p) =>
  db
    .prepare(
      `
INSERT INTO patients (name, age, type_id)
VALUES (?, ?, ?)
`,
    )
    .run(p.name, p.age, p.type_id),
);
ipcMain.handle("get-patients", () =>
  db
    .prepare(
      `
SELECT patients.*, patient_types.name AS type
FROM patients
JOIN patient_types ON patient_types.id = patients.type_id
`,
    )
    .all(),
);
