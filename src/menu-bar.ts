import van from "../node_modules/vanjs-core/src/van.js";
import $store from "./store.js";

export const MenuBar = () => {
  const { a, button, li, span, ul } = van.tags;
  //-------------------------------------------
  return ul({ role: "menubar", class: "can-hover" },
    li({ role: "menuitem", tabindex: "0", "aria-haspopup": "true" },
      "File",
      ul({ role: "menu" },
        li({ role: "menuitem" },
          a({
            href: "#menubar",
            onclick: (e: Event) => {
              e.preventDefault();
              $store.newProject();
            }
          },
            "New Project",
            span(
              "Ctrl+N",
            ),
          ),
        ),
        li({ role: "menuitem" },
          a({
            href: "#menubar",
            onclick: (e: Event) => {
              e.preventDefault();
              //$store.loadProject();
            }
          },
            "Open Project",
            span(
              "Ctrl+O",
            ),
          ),
        ),
        li({ role: "menuitem" },
          a({
            href: "#menubar",
            onclick: (e: Event) => {
              e.preventDefault();
              $store.saveProject();
            }
          },
            "Save Project",
            span(
              "Ctrl+S",
            ),
          ),
        ),
        li({ role: "menuitem", class: "has-divider" },
          a({
            href: "#menubar",
            onclick: (e: Event) => {
              e.preventDefault();
              //$store.;
            }
          },
            "Import JSON",
            span(
              "Ctrl+Shift+I",
            ),
          ),
        ),
        li({ role: "menuitem" },
          a({ href: "#menubar" },
            "Exit",
          ),
        ),
      ),
    ),
    li({ role: "menuitem", tabindex: "0", "aria-haspopup": "true" },
      "Edit",
      ul({ role: "menu" },
        li({ role: "menuitem" },
          a({ href: "#menubar" },
            "Undo",
          ),
        ),
        li({ role: "menuitem" },
          a({ href: "#menubar" },
            "Copy",
          ),
        ),
        li({ role: "menuitem" },
          a({ href: "#menubar" },
            "Cut",
          ),
        ),
        li({ role: "menuitem", class: "has-divider" },
          a({ href: "#menubar" },
            "Paste",
          ),
        ),
        li({ role: "menuitem" },
          a({ href: "#menubar" },
            "Delete",
          ),
        ),
        li({ role: "menuitem" },
          a({ href: "#menubar" },
            "Find...",
          ),
        ),
        li({ role: "menuitem" },
          a({ href: "#menubar" },
            "Replace...",
          ),
        ),
        li({ role: "menuitem" },
          a({ href: "#menubar" },
            "Go to...",
          ),
        ),
      ),
    ),
    li({ role: "menuitem", tabindex: "0", "aria-haspopup": "true" },
      "View",
      ul({ role: "menu" },
        li({ role: "menuitem", tabindex: "0", "aria-haspopup": "true" },
          "Zoom",
          ul({ role: "menu" },
            li({ role: "menuitem" },
              button(
                "Zoom In",
              ),
            ),
            li({ role: "menuitem" },
              button(
                "Zoom Out",
              ),
            ),
          ),
        ),
        li({ role: "menuitem" },
          a({ href: "#menubar" },
            "Status Bar",
          ),
        ),
      ),
    ),
    li({ role: "menuitem", tabindex: "0", "aria-haspopup": "true" },
      "\n    Help\n    ",
      ul({ role: "menu" },
        li({ role: "menuitem" },
          a({ href: "#menubar" },
            "View Help",
          ),
        ),
        li({ role: "menuitem" },
          a({ href: "#menubar" },
            "About",
          ),
        ),
      ),
    ),
  )

}