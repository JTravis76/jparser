import van from "../node_modules/vanjs-core/src/van.js";
import { Editor } from "./editor.js";
import { ResultTable } from "./result-table.js";
import $store from "./store.js";

export const SplitPane = () => {
  const { div } = van.tags;
  //---------------------------------------------
  function resizer(e: MouseEvent) {
    // let resizer = e.target as HTMLDivElement;
    // let topPane = resizer.previousElementSibling as HTMLDivElement;
    // //let bottomPane = resizer.nextElementSibling as HTMLDivElement;
    // let topRect = topPane.getBoundingClientRect();
    // let parentHeight = (resizer.parentNode as HTMLDivElement).getBoundingClientRect().height;

    // function mousemove(e1: MouseEvent) {
    //   topRect = topPane.getBoundingClientRect();
    //   //console.log(topRect.height + 30, e1.y - e.y, parentHeight)
    //   // let newHeight = (((topRect.height + 30) + (e1.y - e.y)) / parentHeight) * 100;

    //   topPane.style.height = `${topRect.height + (e1.y - e.y)}px`;
    // }

    // function mouseup() {
    //   window.removeEventListener("mousemove", mousemove);
    //   window.removeEventListener("mouseup", mouseup);
    // }

    // window.addEventListener("mousemove", mousemove);
    // window.addEventListener("mouseup", mouseup);
  }
  //---------------------------------------------
  return div({ class: "split-pane_container" },
    div({ class: "split-pane_top" }, Editor()),
    div({ class: "split-pane_gutter", onmousedown: (e: MouseEvent) => resizer(e) }, ""),
    div({ class: "split-pane_bottom" },
      () => $store.loading.val
        ? div({ class: "result-loading" }, "loading...")
        : ResultTable()
    )
  )
}