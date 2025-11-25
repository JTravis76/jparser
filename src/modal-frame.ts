import van from "../node_modules/vanjs-core/src/van.js";
import $modal from "./lib/modal.js";
import emitter from "./lib/event-emitter.js";

interface IProp {
  id: string;
  title: string;
  footer?: boolean;
}
//-------------------------------------------
export const ModalFrame = (props: IProp, slot?: Element) => {
  const { div, button, section } = van.tags;
  //---------------------------------------------
  const close = () => $modal.close(props.id);
  //-------------------------------------------
  return div({ id: props.id, class: "modal" },//is-active
    div({ class: "modal-background" }),
    div({ class: "window active", style: "width: 300px" },
      div({ class: "title-bar" },
        div({ class: "title-bar-text" }, props.title),
        div({ class: "title-bar-controls" },
          button({ type: "button", ariaLabel: "Minimize", disabled: "disabled" }),
          button({ type: "button", ariaLabel: "Maximize", disabled: "disabled" }),
          button({ type: "button", ariaLabel: "Close", onclick: close, })
        )
      ),
      div({ class: "window-body has-space" },
        slot,
        section({ class: "field-row", style: "justify-content: flex-end" },
          button({ type: "button", class: "default", onclick: () => emitter.emit("action"), }, "OK"),
          button({ type: "button", onclick: close, }, "Cancel")
        )
      )
    )
  );
}