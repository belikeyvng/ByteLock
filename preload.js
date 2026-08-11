const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("electron", {
    processFile: (data) => ipcRenderer.invoke("process-file", data),

    selectFile: () => ipcRenderer.invoke("select-file")
});