const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");
require("./db/schema.cjs");
require("./services/patient.service.cjs");
require("./services/master.service.cjs");
require("./services/license.service.cjs");
// const generateLicense = require("./generateLicense.cjs");
// const key = generateLicense("BVP-HOSPITAL", "2026-01-12", "ANNUAL");

// console.log("License Key:");
// console.log(key);
function createWindow() {
  const win = new BrowserWindow({
    width: 1100,
    height: 750,
    webPreferences: {
      preload: __dirname + "/preload.cjs",
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  win.loadURL("http://localhost:5173");
}

app.whenReady().then(createWindow);
// ipcMain.on("print-page", (event) => {
//   const win = BrowserWindow.getFocusedWindow();

//   win.webContents.print(
//     {
//       silent: false,
//       printBackground: true,
//     },
//     (success, errorType) => {
//       if (!success) {
//         console.log("Print failed:", errorType);
//       } else {
//         console.log("Print success");
//       }
//     },
//   );
// });
// ipcMain.on("print-page", () => {
//   const printWindow = new BrowserWindow({
//     show: false,
//   });

//   // IMPORTANT → use #/ because HashRouter
//   printWindow.loadURL("http://localhost:5173/#/print/patient");

//   printWindow.webContents.on("did-finish-load", () => {
//     printWindow.webContents.print(
//       {
//         silent: false,
//         printBackground: true,
//       },
//       () => {
//         printWindow.close();
//       },
//     );
//   });
// });
ipcMain.on("print-page", () => {
  const printWindow = new BrowserWindow({
    show: false,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  printWindow.loadURL("http://localhost:5173/#/print/patient");

  printWindow.webContents.on("did-finish-load", () => {
    printWindow.webContents.print(
      {
        silent: false,
        printBackground: true,
      },
      () => {
        printWindow.close();
      },
    );
  });
});
