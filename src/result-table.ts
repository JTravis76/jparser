import van from "../node_modules/vanjs-core/src/van.js";
import $store from "./store.js";

export const ResultTable = () => {
  const { div, table, thead, tbody, tr, th } = van.tags;
  //---------------------------------------------
  let headers = $store.tblHeaders;
  let rows = $store.tblResults;
  //---------------------------------------------
  return div({ class: "table-responsive" },
    table(
      thead(
        tr(
          headers.val.map((k) => th(k)),
        ),
      ),
      tbody({
        onclick: (e) => {
          document.querySelectorAll(".selection").forEach((i) => i.classList.remove("selection"));
          if (e.target.nodeName == "TD") e.target.classList.toggle("selection");
        }
      }, rows.val),
    )
  )
}