
// initial credit goes here: https://github.com/ascoders/syntax-parser

class Tokenizer {
  // eslint-disable-next-line no-useless-constructor, @typescript-eslint/no-parameter-properties
  constructor(public lexerConfig: ILexerConfig[]) {
    //
  }

  public tokenize(input: string) {
    const orginal = input;
    const tokens = new Array<IToken>();
    let token: IToken;

    // Keep processing the string until it is empty
    while (input.length) {
      // Get the next token and the token type
      const result = this.getNextToken(input);

      if (!result || !result.token) {
        throw Error(`Lexer: Unexpected string "${input}".`);
      }

      if (!result.token.value) {
        throw Error(`Lexer: Regex parse error, please check your lexer config.`);
      }

      token = result.token;
      const start = orginal.indexOf(token.value);
      token.position = [start, start + token.value.length];

      // Advance the string
      input = input.replace(token.value, "")

      if (!result.config.ignore) {
        tokens.push(token);
      }
    }
    return tokens.sort((a, b) => a.position[0] > b.position[0] ? 1 : -1);
  }

  private getNextToken(input: string) {
    for (const eachLexer of this.lexerConfig) {
      for (const regex of eachLexer.regexes) {
        const matches = input.match(regex);
        if (matches) {
          return {
            config: eachLexer,
            token: {
              type: eachLexer.type,
              value: matches[0],
              position: []
            },
          };
        }
      }
    }

    return null;
  }
}

export type Lexer = (text: string) => IToken[];

export const createLexer = (lexerConfig: ILexerConfig[]): Lexer => {
  return (text: string) => {
    return new Tokenizer(lexerConfig).tokenize(text);
  };
};

//============================================

// const lexer = createLexer([
//   {
//     type: 'whitespace',
//     regexes: [/^(\s+)/],
//     ignore: true
//   },
//   {
//     type: "Identifier",
//     regexes: [/^([a-zA-Z]+)/g],
//   },
//   {
//     type: "CallExpression",
//     regexes: [/\.([a-zA-Z]+?\(\))/g, /(\..+?)\(.+?\)/g, /(\..+?)\(\)/g],
//   },
//   {
//     type: "ArrowFunctionExpression",
//     regexes: [/[a-zA-Z]=>.+?\)/g],
//   },
//   {
//     type: 'number',
//     regexes: [/^([0-9]+)/],
//   },
//   {
//     type: 'operator',
//     regexes: [/^(\+)/],
//   },
//   {
//     type: 'leftparenthese',
//     regexes: [/\(/],
//     ignore: true
//   },
//   {
//     type: 'rightparenthese',
//     regexes: [/\)/],
//     ignore: true
//   },
//   {
//     type: 'dot',
//     regexes: [/\./],
//     ignore: true
//   },
// ])

// /* The problem with this version, the rules are performed in a top to bottom approach.
// It's very difficut to break down the various parts */
// const program = [
//   "data.first()",
//   "data.where(x => x.active).first()"
// ];

// lexer(program[1]).forEach(a => console.log(a))
