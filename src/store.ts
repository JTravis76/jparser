import van from "../node_modules/vanjs-core/src/van.js";
import { Queryable } from "./queryable-service.js";
import $dialog from "./lib/dialog.js";
//import testData from "./_test-data.js";

export const useSiteStore = () => {
  const { div, button, table, thead, tbody, tr, th, td } = van.tags;
  let simple = van.state(true); // simple or advance editor
  let loading = van.state(false);
  let datasetLoading = van.state(false);
  let dataset = van.state(new Array<any>());
  let tblHeaders = van.state(new Array<string>());
  let tblResults = van.state(new Array<HTMLTableRowElement>());
  let queryContext = van.state(""); // data execution (outbound)
  let queryContext2 = van.state(""); // project loading (inbound)
  let message = van.state("");
  //---------------------------------------------
  /** Check the data type and return either table or string value --recursively */
  function recursiveTable(obj: string | object): HTMLDivElement | string {
    if (typeof obj == "object" && obj !== null) {
      let arr = !Array.isArray(obj) ? [obj] : obj;
      let rows = new Array<HTMLTableRowElement>();
      let headers = Object.keys(arr[0]);

      return div(
        button(
          {
            type: "button",
            onclick: (e) => {
              document.querySelectorAll(".selection").forEach((i) => i.classList.remove("selection"));
              let el = e.target;
              el.innerText = el.innerText == "[+]" ? "[-]" : "[+]";
              el.nextSibling.classList.toggle("hide");
            },
          },
          "[+]"),
        () => {

          arr.forEach((r) => {
            rows.push(
              tr(
                headers.map((h) => td(
                  { class: "nowrap" },
                  recursiveTable(r[h])
                ))
              )
            );
          });

          return table({ class: "hide" },
            thead(
              tr(
                headers.map((k) => th(k)),
              ),
            ),
            tbody(rows),
          );
        }
      );
    }
    return obj as string;
  }
  //---------------------------------------------
  function execute() {
    loading.val = true;
    window.setTimeout(() => {
      tblResults.val = new Array<HTMLTableRowElement>();
      tblHeaders.val = new Array<string>();
      let data = dataset.val;

      if (!queryContext.val || queryContext.val.trim() == "") {
        loading.val = false;
        return;
      }

      if (!simple.val) {
        const dataSvc = new Queryable<any>(dataset.val);
        dataSvc.execute(queryContext.val);
        data = dataSvc.dump();
      } else {
        data = eval(queryContext.val);
        if (!Array.isArray(data)) {
          data = [data];
        }
      }

      if (data.length == 0) {
        loading.val = false;
        return;
      };

      tblHeaders.val = Object.keys(data[0]);
      data.forEach((r) => {
        tblResults.val.push(
          tr(
            tblHeaders.val.map((h) => td(
              { class: "nowrap" },
              recursiveTable(r[h])
            ))
          )
        );
      });


      loading.val = false;
    }, 500);
  }
  //---------------------------------------------
  function processFile(file: Blob) {
    const reader = new FileReader();
    reader.addEventListener("load", (ev: ProgressEvent) => {

      const result = (ev.target as FileReader).result;
      if (result && typeof result === "string") {
        newProject();
        // remove whitespaces and return feeds to compress string
        let txt = result.replace(/(\r\n|\n|\r)/gm, "").replace(/\s+/g, "").replaceAll('"', '\"').trim();
        try {
          dataset.val = JSON.parse(txt);
        } catch (error) {
          $dialog({
            title: "Import Error",
            type: "ok",
            message: "Invalid JSON data. Please check and try again."
          }).then(() => { });
          console.error(error)
        }
        datasetLoading.val = false;
      }
    });

    datasetLoading.val = true;
    window.setTimeout(() => {
      reader.readAsText(file);
    }, 500);
  }
  //---------------------------------------------
  function newProject() {
    tblResults.val = new Array<HTMLTableRowElement>();
    tblHeaders.val = new Array<string>();
    dataset.val = [];
    message.val = "";
    queryContext.val = "";
    queryContext2.val = "";
  }
  //---------------------------------------------
  function saveProject() {
    let bkp = {
      dataset: dataset.val,
      query: [queryContext.val], // TODO: future feature will support tab editors
    };

    let content = JSON.stringify(bkp);
    const blob = new Blob([content], { type: "text/plain" });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.download = `backup_${new Date().toISOString()}.jprs`;
    link.click();
  }
  //---------------------------------------------
  function loadProject(file: Blob | string) {
    if (typeof file === "string") {
      let restore = JSON.parse(file) as {
        dataset: any[],
        query: string[],
      };

      // assuming the parsing is successful
      dataset.val = restore.dataset;
      queryContext.val = restore.query[0]; // TODO: future feature will support tab editors
      queryContext2.val = restore.query[0];
    }
    else {
      const reader = new FileReader();
      reader.addEventListener("load", (ev: ProgressEvent) => {
        const result = (ev.target as FileReader).result;
        if (result && typeof result === "string") {
          let restore = JSON.parse(result) as {
            schema: any[],
            query: string[],
          };

          // assuming the parsing is successful
          dataset.val = restore.schema;
          queryContext.val = restore.query[0]; // TODO: future feature will support tab editors
          queryContext2.val = restore.query[0];
        }
      });

      reader.readAsText(file);
    }
  }
  //---------------------------------------------
  return {
    simple,
    loading,
    datasetLoading,
    dataset,
    tblHeaders,
    tblResults,
    queryContext,
    queryContext2,
    message,
    execute,
    processFile,
    newProject,
    saveProject,
    loadProject,
  };
}

export default useSiteStore();