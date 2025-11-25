import { contextBridge, ipcRenderer } from "electron";

contextBridge.exposeInMainWorld("api", {
  onProjectNew: (cb: any) => ipcRenderer.on("file:new-project", (_event, value) => cb(value)),
  onProjectLoad: (cb: any) => ipcRenderer.on("file:load-project", (_event, value) => cb(value)),
  onProjectSaveAs: (cb: any) => ipcRenderer.on("file:save-project-as", (_event, value) => cb(value)),
  saveProject: (data: string) => ipcRenderer.send('save-project-data', data),
  onImportJson: (cb: any) => ipcRenderer.on("file:import-json", (_event, value) => cb(value)),
  // setTitle: (title: string) => ipcRenderer.send('set-title', title),
  // openFile: () => ipcRenderer.invoke('dialog:openFile'),
});



// All of the Node.js APIs are available in the preload process.
// It has the same sandbox as a Chrome extension.
window.addEventListener("DOMContentLoaded", () => {
  const replaceText = (selector: string, text: string) => {
    const element = document.getElementById(selector);
    if (element) {
      element.innerText = text;
    }
  };

  for (const type of ["chrome", "node", "electron"]) {
    replaceText(`${type}-version`, `${process.versions[type as keyof NodeJS.ProcessVersions]}`);
  }
});