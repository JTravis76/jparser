import van from "../node_modules/vanjs-core/src/van.js";
import $store from "./store.js";
import $modal from "./lib/modal.js";

export const ButtonMenu = () => {
  const { button, section, input } = van.tags;
  //---------------------------------------------
  function loadfile() {
    const input = document.getElementById("file2") as HTMLInputElement;
    input.onchange = () => {
      if (input && input.files) {
        [...input.files].forEach((file) => {
          let parts = file.name.split(".");
          if (parts[parts.length - 1] == "jprs") {
            $store.loadProject(file);
          }
        });
      }
    }
    input.click();
  }
  //---------------------------------------------
  return section({ class: "field-row mt-2" },
    button({ type: "button", onclick: () => $modal.open("modalImportJson") }, "Import JSON"),
    button({ id: "NewProject", type: "button", onclick: () => $store.newProject() }, "New Project"),
    button({ id: "LoadProject", type: "button", onclick: () => loadfile() }, "Load Project"),
    button({ type: "button", onclick: () => $store.saveProject() }, "Save Project"),
    input({ type: "file", name: "files[]", id: "file2", accept: ".jprs" }),
  );
}