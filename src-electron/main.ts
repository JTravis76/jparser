import { app, BrowserWindow, dialog, ipcMain, Menu } from "electron";
import { open, writeFile } from "node:fs/promises";
import * as path from "path";

// async function handleFileOpen() {
//   const { canceled, filePaths } = await dialog.showOpenDialog({})
//   if (!canceled) {
//     return filePaths[0]
//   }
// }

function createWindow() {
  // Create the browser window.
  const mainWindow = new BrowserWindow({
    width: 1024,
    height: 768,
    webPreferences: {
      //nodeIntegration: true,
      //contextIsolation: true,
      preload: path.join(__dirname, "preload.js"),
    },
  });

  // ipcMain.on('set-title', (event, title) => {
  //   const webContents = event.sender
  //   const win = BrowserWindow.fromWebContents(webContents)
  //   win?.setTitle(title)
  // });

  ipcMain.on("save-project-data", (_event, value) => {
    dialog.showSaveDialog({
      properties: ["dontAddToRecent", "showOverwriteConfirmation"],
      filters: [{ name: "JParse", extensions: ["jprs"] }]
    }).then((res) => {
      if (!res.canceled && res.filePath != "") {

        (async () => {
          await writeFile(res.filePath, value);
        })();

      }
    })
  })

  // and load the index.html of the app.
  mainWindow.loadFile(path.join(__dirname, "../index.html"));

  // Open the DevTools.
  //mainWindow.webContents.openDevTools();

  const menuTemplate = [
    {
      label: "File",
      submenu: [
        {
          label: "New Project",
          click: () => mainWindow.webContents.send("file:new-project")
        },
        {
          label: "Load Project",
          click: () => {
            dialog.showOpenDialog({ properties: ["openFile"], filters: [{ name: "JParse", extensions: ["jprs"] }] })
              .then((res) => {
                if (!res.canceled && res.filePaths.length == 1) {
                  (async () => {
                    const file = await open(res.filePaths[0]);
                    let content = "";
                    for await (const line of file.readLines()) {
                      content += line;
                    }
                    file.close();
                    mainWindow.webContents.send("file:load-project", content);
                  })();
                }
              });
          }
        },
        {
          label: "Save Project As...",
          click: () => mainWindow.webContents.send("file:save-project-as")
        },
        { type: 'separator' },
        {
          label: "Import JSON",
          click: () => mainWindow.webContents.send("file:import-json")
        },
        { type: 'separator' },
        { role: 'quit' }
      ]
    },
    {
      label: "Tools",
      submenu: [
        { type: 'separator' },
        { role: 'reload' },
        { role: 'forceReload' },
        { type: 'separator' },
        { role: 'toggleDevTools' },
      ]
    }
  ] as Electron.MenuItemConstructorOptions[];
  Menu.setApplicationMenu(Menu.buildFromTemplate(menuTemplate))
}

// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
// Some APIs can only be used after this event occurs.
app.whenReady().then(() => {
  //ipcMain.handle('dialog:openFile', handleFileOpen)
  createWindow();

  app.on("activate", function () {
    // On macOS it's common to re-create a window in the app when the
    // dock icon is clicked and there are no other windows open.
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

// Quit when all windows are closed, except on macOS. There, it's common
// for applications and their menu bar to stay active until the user quits
// explicitly with Cmd + Q.
app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});

// In this file you can include the rest of your app"s specific main process
// code. You can also put them in separate files and require them here.