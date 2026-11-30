// const db = require("./index.cjs");

// db.exec(`
//   CREATE TABLE IF NOT EXISTS patient_types (
//     id INTEGER PRIMARY KEY AUTOINCREMENT,
//     name TEXT UNIQUE NOT NULL
//   );

//   CREATE TABLE IF NOT EXISTS patients (
//     id INTEGER PRIMARY KEY AUTOINCREMENT,
//     name TEXT NOT NULL,
//     age INTEGER,
//     type_id INTEGER,
//     created_at TEXT DEFAULT CURRENT_TIMESTAMP,
//     FOREIGN KEY (type_id) REFERENCES patient_types(id)
//   );

//   CREATE TABLE IF NOT EXISTS license (
//     id INTEGER PRIMARY KEY CHECK (id = 1),
//     license_key TEXT
//   );
// `);

// const count = db.prepare(`SELECT COUNT(*) AS c FROM patient_types`).get();
// if (count.c === 0) {
//   db.prepare(`INSERT INTO patient_types (name) VALUES (?)`).run("OPD");
// }
