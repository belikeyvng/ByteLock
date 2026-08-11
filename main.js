const { app, BrowserWindow, ipcMain, dialog } = require("electron");
const path = require("path");
const { processFile } = require("./services/crypt");
const fs = require("fs");

function createWindow() {
    const mainWindow = new BrowserWindow({
        width: 1200,
        height: 760,
        minWidth: 1000,
        minHeight: 650,
        title: "ByteLock",
        autoHideMenuBar: true,

        // 👇 Add this
        icon: path.join(__dirname, "assets", "icon.ico"),

        webPreferences: {
            preload: path.join(__dirname, "preload.js"),
            contextIsolation: true,
            nodeIntegration: false
        }
    });

    mainWindow.maximize();

    mainWindow.loadFile(path.join(__dirname, "renderer", "index.html"));
}

ipcMain.handle("process-file", async (event, data) => {
    return await processFile(data);
});




ipcMain.handle("select-file", async () => {

    const result = await dialog.showOpenDialog({
        properties: ["openFile"]
    });

    if (result.canceled) return null;

    const filePath = result.filePaths[0];

    const stats = fs.statSync(filePath);

    return {
        path: filePath,
        name: path.basename(filePath),
        size: stats.size,
        extension: path.extname(filePath),
        type: "Unknown"
    };

});

app.whenReady().then(createWindow);

app.on("window-all-closed", () => {
    if (process.platform !== "darwin") {
        app.quit();
    }
});

app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
        createWindow();
    }
});