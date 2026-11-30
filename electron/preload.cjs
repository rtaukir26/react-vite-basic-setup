const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("api", {
  // license
  saveLicense: (key) => ipcRenderer.invoke("save-license", key),
  checkLicense: () => ipcRenderer.invoke("check-license"),

  // masters
  getPatientTypes: () => ipcRenderer.invoke("get-patient-types"),
  addPatientType: (name) => ipcRenderer.invoke("add-patient-type", name),

  // patient
  addPatient: (data) => ipcRenderer.invoke("add-patient", data),
  getPatients: () => ipcRenderer.invoke("get-patients"),
  // print: () => ipcRenderer.send("print-page"),
  // print: (data) => ipcRenderer.send("print-page", data),
  print: () => ipcRenderer.send("print-page"),
});
