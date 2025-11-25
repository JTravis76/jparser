import { createLexer } from "./lib/lexer";

//https://regexr.com/
const regexr = {
  feeds: /(\r\n|\n|\r)/gm,
  whitespaces: /\s+/g,
  // expression: /(\..+?)\(.+?\)/,
  // new: /new{.+?}/,
  // body: /=>.+?\)/,
  property: /\.[a-zA-Z]+\(/g,
  word: /[a-zA-z]+/g,
}

const grammarRules = [
  {
    type: 'whitespace',
    regexes: [/^(\s+)/],
    ignore: true
  },
  {
    type: "Identifier",
    regexes: [/^([a-zA-Z]+)/g],
  },
  {
    type: "CallExpression",
    regexes: [/\.([a-zA-Z]+?\(\))/g, /(\..+?)\(.+?\)/g, /(\..+?)\(\)/g],
  },
  {
    type: "ArrowFunctionExpression",
    regexes: [/[a-zA-Z]=>.+?\)/g],
  },
  {
    type: 'leftparenthese',
    regexes: [/\(/],
    ignore: true
  },
  {
    type: 'rightparenthese',
    regexes: [/\)/],
    ignore: true
  },
  {
    type: 'dot',
    regexes: [/\./],
    ignore: true
  },
  {
    type: 'equal',
    regexes: [/==/g, /===/g],
    ignore: false
  },
  {
    type: 'number',
    regexes: [/^([0-9]+)/],
  },
  {
    type: 'word',
    regexes: [/(\"[a-zA-Z]+\")/, /(\'[a-zA-Z]+\')/],
  },
];

/** Queryable service - chainable set of methods for slicing data */
export class Queryable<T> {
  private filtered = new Array<T>();
  constructor(data: any[]) {
    this.filtered = data;
  }
  where(predicate: any) {
    this.filtered = this.filtered.filter(predicate);
    return this;
  }
  select(predicate: any) {
    this.filtered = this.filtered.map(predicate);
    return this;
  }
  first() {
    this.filtered = [this.filtered[0]];
    return this;
  }
  last() {
    this.filtered = [this.filtered[this.filtered.length - 1]];
    return this;
  }
  dump() {
    return this.filtered;
  }
  execute(query: string) {
    // Compress string by removing whitespaces and return feeds
    query = query.replace(regexr.feeds, "").replace(regexr.whitespaces, "").trim();

    const lexer = createLexer(grammarRules);

    lexer(query)
      .forEach((a) => {

        if (a.type == "CallExpression") {
          // fetch the property from the call expression
          const property = RegExp(regexr.property, "g").exec(a.value);
          if (property) {

            // fetch the indentifier "word" from the property
            const indentifier = RegExp(regexr.word, "g").exec(property[0]);
            if (indentifier) {
              const inner = `(${a.value.replace(property[0], "")}`;

              if (inner == "()") {
                (this as unknown as Record<string, any>)[indentifier[0]]();
              } else {
                const args = {
                  param: [{
                    type: "",
                    value: ""
                  }],
                  body: new Array<IToken>()
                };

                lexer(inner)
                  .forEach(b => {
                    if (b.type == "ArrowFunctionExpression") {
                      const parts = b.value.split("=>");
                      args.param = lexer(parts[0]);

                      if (parts[1].includes("new{")) {
                        //create a mapping
                        const fields = new Array<string>();
                        let varIdx = "";
                        let alias = "";

                        parts[1].replace("new{", "")
                          .replace("})", "")
                          .split(",")
                          .forEach((f) => {
                            const s = f.split(".");
                            if (s[0].includes(":")) {
                              // process alias name for the property
                              const a = s[0].split(":");
                              alias = a[0];
                              varIdx = a[1];
                            } else varIdx = s[0];
                            fields.push(s[1]);
                          });

                        const aliasFields = fields.map(m => {
                          return `${alias ? alias : m}:${varIdx}.${m}`;
                        });

                        const param = "return { %% }"
                          .replace("%%", aliasFields.join(", "));

                        const f = new Function(varIdx, param);
                        (this as unknown as Record<string, any>)[indentifier[0]](f);
                      }
                      else args.body = lexer(parts[1]);
                    }
                  });

                if (args.body.length > 0) {
                  const val = args.param[0].value;
                  const body = args.body.map(x => x.value).join("").replace(val, `${val}.`);
                  const f = new Function(val, `return ${body}`);
                  (this as unknown as Record<string, any>)[indentifier[0]](f);
                }
              }

            }
          }
        }

      });

  }
}
