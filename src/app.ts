import van from "../node_modules/vanjs-core/src/van.js";
//import { MenuBar } from "./menu-bar.js";
import { NodeTree } from "./node-tree.js";
import { SplitPane } from "./split-pane.js";
import { ModalImportJson } from "./modal-import-json.js";
//import { ButtonMenu } from "./button-menu.js";
import $store from "./store.js";

import "./renderer.js";

const app = () => {
  const { div, h3, p, span, button, input } = van.tags;
  //---------------------------------------------
  return div(
    //MenuBar(),
    //ButtonMenu(),
    div({ class: "container-fluid" },
      h3("JSON Query"),
      div({ class: "row" },
        div({ class: "col-md-2" }, NodeTree()),
        div({ class: "col-md-10" },
          button({ type: "button", onclick: () => $store.execute() }, "Execute"),
          SplitPane()
        )
      ),
    ),
    div({ class: "status-bar" },
      p({ class: "status-bar-field" }, () => $store.loading.val || $store.datasetLoading.val ? "Working..." : "Ready"),
      p({ class: "status-bar-field" }, van.derive(() => $store.message.val)),
      p({ class: "status-bar-field" },
        " Node.js ", span({ id: "node-version" }),
        " Chromium ", span({ id: "chrome-version" }),
        " Electron ", span({ id: "electron-version" })
      ),
    ),
    ModalImportJson(),
  )
}

van.add(document.getElementById("app") ?? document.body, app);