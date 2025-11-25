// This file is required by the index.html file and will
// be executed in the renderer process for that window.
// No Node.js APIs are available in this process unless
// nodeIntegration is set to true in webPreferences.
// Use preload.js to selectively enable features
// needed in the renderer process.

import $store from "./store";
import $modal from "./lib/modal";

window.api.onProjectNew(() => $store.newProject())

window.api.onProjectLoad((content: string) => $store.loadProject(content))

window.api.onProjectSaveAs(() => {
  let bkp = {
    dataset: $store.dataset.val,
    query: [$store.queryContext.val], // TODO: future feature will support tab editors
  };

  window.api.saveProject(JSON.stringify(bkp));
})

window.api.onImportJson(() => $modal.open("modalImportJson"))
