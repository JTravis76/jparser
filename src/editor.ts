import van from "../node_modules/vanjs-core/src/van.js";
import { basicSetup, EditorView } from "../node_modules/codemirror/dist/index.js";
// import { javascript } from "..n/ode_modules/@codemirror/lang-javascript/dist/index.js";
import { EditorState } from "../node_modules/@codemirror/state/dist/index.js";
import { autocompletion, CompletionContext } from "../node_modules/@codemirror/autocomplete/dist/index.js";
import $store from "./store.js";

//=== https://codemirror.net/try/#example=Custom%20completions ===//
// data.where(x => x.LocationID == 1897243).select(x => new { x.LocationID, x.LocationName, x.Systems })

export const Editor = () => {
  const { div, label } = van.tags;
  //-------------------------------------------
  //=== https://codemirror.net/try/#example=Custom%20completions ===//

  // Our list of completions (can be static, since the editor
  /// will do filtering based on context).
  const completions = [
    { label: "data", type: "constant", info: "base object tree", class: "" },
    { label: "first", type: "method", info: "", class: "" },
    { label: "last", type: "method", info: "", class: "" },
    { label: "select", type: "method", info: "(x => new { x.Name, x.Active })", class: "" },
    { label: "where", type: "method", info: "(x => x.Active == 1)", class: "" },
  ]

  function myCompletions(context: CompletionContext) {
    //if (!context.explicit) return null;

    let text = context.state.sliceDoc(0, context.pos).replaceAll(/(\r\n|\n|\r)/gm, "")
    let wordDot = context.matchBefore(/\w+\./);

    if (text == "data." || text.endsWith(").")) {
      return {
        from: context.pos,
        options: completions.filter(x => x.type == "method"),
        validFor: /^\w*$/
      }
    }

    if (wordDot) {
      let nestedClass = "";
      let val = wordDot.text.replace(".", "");
      if (completions.some((x) => x.class == val)) nestedClass = val;

      return {
        from: context.pos,
        options: completions.filter(x => x.type == "property" && x.class == nestedClass),
        validFor: /^\w*$/
      }
    }

    return null;
  }

  let view = new EditorView({
    doc: $store.queryContext2.val,
    extensions: [
      basicSetup,
      //javascript(),
      EditorState.languageData.of(() => [{ autocomplete: myCompletions }]),
      //autocompletion({ override: [myCompletions] }),
      EditorView.updateListener.of((e) => {
        if (e.focusChanged) $store.queryContext.val = e.state.doc.toString();
      })
    ],
    //parent: document.body
  });

  van.derive(() => {
    if ($store.dataset.val.length > 0) {
      Object.keys($store.dataset.val[0])
        .forEach((x) => {
          completions.push({ label: x, type: "property", info: "", class: "" })
        })
    }
  });

  //---------------------------------------------
  return $store.simple.val
    ? div({ class: "" },
      label({ for: "editor" }, ""),
      div(
        {
          id: "editor",
          class: "editor",
          spellcheck: false,
          contentEditable: true,
          onblur: (e: Event) => $store.queryContext.val = (e.target as HTMLDivElement).textContent ?? ""
        }, $store.queryContext2.val)
    )
    : div({ style: "background:white" }, view.dom);
}