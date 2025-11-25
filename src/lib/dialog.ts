/* Dialog plugin
 * This plugin creates a dialog message with a promise to to return a result. There is two types of
 * dialog, Information (Ok) and Confirmation (Yes || No).
 */
import van from "../../node_modules/vanjs-core/src/van.js";

type ControlType = "ok" | "yesno";

interface IDialogOption {
  title: string;
  message: string;
  backdrop?: boolean;
  type?: ControlType;
}
//---------------------------------------------
async function createDialog(opt?: string | IDialogOption): Promise<boolean> {
  const { dialog, button, div, p, footer, section } = van.tags;
  //---------------------------------------------
  let defaultOpt = {
    message: "Place your confirmation message here",
    backdrop: true,
    title: "Confirmation ?",
    type: "ok",
  } as IDialogOption;

  if (typeof opt === "string") defaultOpt.message = opt;
  else defaultOpt = Object.assign(defaultOpt, opt);
  //---------------------------------------------
  return new Promise((r) => {
    const dlg = dialog({ style: "padding: 0; border: none; background: transparent" },
      div(
        { class: "window active is-bright", ariaLabelledby: "dlg-title" },
        div({ class: "title-bar" },
          div({ class: "title-bar-text", id: "dlg-title" }, defaultOpt.title),
          div({ class: "title-bar-controls" },
            button({
              type: "button",
              ariaLabel: "Close",
              onclick: () => {
                dlg.close("NO");
                r(false);
                dlg.remove();
              }
            })
          )
        ),
        div({ class: "window-body has-space" },
          p({ class: "m-2" }, defaultOpt.message),
        ),
        footer({ style: "text-align: right" },
          defaultOpt.type == "ok"
            ? button({
              type: "button",
              onclick: () => {
                dlg.close("OK");
                r(dlg.returnValue == "OK");
                dlg.remove();
              }
            }, "OK")
            : section({ class: "field-row" },
              button({
                type: "button",
                onclick: () => {
                  dlg.close("YES");
                  r(true);
                  dlg.remove();
                }
              }, "Yes"),
              button({
                type: "button",
                onclick: () => {
                  dlg.close("NO");
                  r(false);
                  dlg.remove();
                }
              }, "No")
            )
        )
      ),
    );

    const app = document.getElementById("app");
    if (app) {
      van.add(app, dlg);
      if (defaultOpt.backdrop) dlg.showModal();
      else dlg.show();
    }
  });
}

export default createDialog;