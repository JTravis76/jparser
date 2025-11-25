import van from "../node_modules/vanjs-core/src/van.js";

export const EditorTag = () => {
  const { section, menu, button, article } = van.tags;
  //---------------------------------------------
  return section({ class: "tabs" },
    menu({ role: "tablist", ariaLabel: "Tabs Template" },
      button({ role: "tab", ariaControls: "tab-A", ariaSelected: true }, "Tab A"),
      button({ role: "tab", ariaControls: "tab-B", ariaSelected: false }, "Tab B"),
      button({ role: "tab", ariaControls: "tab-C", ariaSelected: false }, "Tab C"),
      button({ role: "tab", ariaControls: "tab-D", disabled: "", ariaSelected: false }, "Tab D"),
    ),
    article({ role: "tabpanel", id: "tab-A" }, "Tab A is active"),
    article({ role: "tabpanel", id: "tab-B", hidden: "true" }, "Tab B is active"),
    article({ role: "tabpanel", id: "tab-C", hidden: "true" }, "Tab C is active"),
    article({ role: "tabpanel", id: "tab-D", hidden: "true" }, "Tab D is inactive"),
  );
}