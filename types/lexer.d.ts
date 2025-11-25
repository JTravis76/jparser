interface IToken {
  type: string;
  value: string;
  position: number[];
}

interface ILexerConfig {
  type: string;
  regexes: RegExp[];
  /**
   * Will match, by not add to token list.
   */
  ignore?: boolean;
}

interface ITokenMatch {
  input: string;
  type: string;
  regex: RegExp;
}