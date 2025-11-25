import van from "../node_modules/vanjs-core/src/van.js";
import $store from "./store.js";

export const NodeTree = () => {
  const { div, li, ul, details, summary } = van.tags;
  //---------------------------------------------
  let schema = {} as any;
  let s = $store.dataset.val;
  if (s && Array.isArray(s) && s.length > 0) {
    schema = $store.dataset.val[0];
  }

  let tree = new Array<INodeTree>();

  Object.keys(schema)
    .sort((a, b) => a > b ? 1 : -1)
    .forEach((k) => {
      if (typeof schema[k] !== "object") {
        tree.push({
          name: k,
          type: typeof schema[k],
          childrens: []
        });
      } else {
        // object 
        if (schema[k] && Array.isArray(schema[k])) {
          let childrens = new Array<INodeTree>();

          childrens = [];
          Object.keys(schema[k][0])
            .sort((a, b) => a > b ? 1 : -1)
            .forEach((c) => {
              childrens.push({
                name: c,
                type: typeof schema[c],
                childrens: []
              });
            });

          tree.push({
            name: k,
            type: typeof schema[k],
            childrens
          });
        }
      }
    });

  return div(
    ul({ class: "tree-view has-collapse-button has-connector has-container overflow-x-auto" },
      () => $store.datasetLoading.val
        ? details(summary("data"))
        : details({ open: "open" },
          summary("data"),
          ul(
            tree.map((f) => li(
              () => f.childrens.length == 0
                ? f.name
                : details(
                  summary(f.name),
                  ul(
                    f.childrens.map((c) => li(c.name)),
                  ),
                ),
            )),
          ),

        ),
    ),
  );
}