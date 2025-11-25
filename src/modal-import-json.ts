import van from "../node_modules/vanjs-core/src/van.js";
import { ModalFrame } from "./modal-frame.js";
import $store from "./store.js";
import emitter from "./lib/event-emitter.js";

export const ModalImportJson = () => {
  const { div, label, textarea, button, input } = van.tags;
  let context = van.state("");
  //-------------------------------------------
  emitter.subscribe("action", () => {
    let file = new Blob([new TextEncoder().encode(context.val)], { type: "application/json" });
    $store.processFile(file);
  });
  //-------------------------------------------
  function upload() {
    const input = document.getElementById("file") as HTMLInputElement;
    if (input && input.files) {
      [...input.files].forEach((file) => {
        if (file.type == "application/json") {
          $store.processFile(file);
        }
      });
    }
  }
  //-------------------------------------------
  return ModalFrame({ id: "modalImportJson", title: "Import JSON data" },
    div(
      div({ class: "d-flex justify-content--end" },
        button({
          type: "button", onclick: () => {
            (document.getElementById("file") as HTMLInputElement).click()
          }
        }, "Load"),
        input({
          type: "file",
          name: "files[]",
          id: "file",
          //multiple: "",
          accept: ".json,",
          onchange: () => upload(),
        }),
      ),
      div({ class: "field-row-stacked mb-2" },
        label({ for: "text2" }, "Copy and paste JSON data"),
        textarea({
          id: "text2",
          spellcheck: false,
          rows: 10,
          style: "width:100%",
          value: van.derive(() => context.val),
          oninput: (e: Event) => context.val = (e.target as HTMLTextAreaElement).value,
        })
      ),
    )
  );
}