/* 语言档案基础：注册表 + 谱系外部节点。各档案文件在其后加载并 push。 */
var LANG_REGISTRY = [];

var EXTERNAL_NODES = {
  "b": {
    "name": "B",
    "born": 1969
  },
  "abc": {
    "name": "ABC",
    "born": 1980
  },
  "smalltalk": {
    "name": "Smalltalk",
    "born": 1972
  },
  "scheme": {
    "name": "Scheme",
    "born": 1975
  },
  "clojure": {
    "name": "Clojure",
    "born": 2007
  },
  "scala": {
    "name": "Scala",
    "born": 2004
  },
  "kotlin": {
    "name": "Kotlin",
    "born": 2011
  },
  "objective-c": {
    "name": "Objective-C",
    "born": 1984
  },
  "visual-basic": {
    "name": "Visual Basic",
    "born": 1991
  },
  "perl": {
    "name": "Perl",
    "born": 1987
  },
  "coffee-script": {
    "name": "CoffeeScript",
    "born": 2009
  },
  "multics": {
    "name": "Multics",
    "born": 1965
  },
  "minix": {
    "name": "MINIX",
    "born": 1987
  },
  "freebsd": {
    "name": "FreeBSD",
    "born": 1993
  },
  "cplm": {
    "name": "CP/M",
    "born": 1974
  },
  "ios": {
    "name": "iOS",
    "born": 2007
  },
  "simula": {
    "name": "Simula",
    "born": 1967
  },
  "d": {
    "name": "D",
    "born": 2001
  },
  "modula-3": {
    "name": "Modula-3",
    "born": 1988
  },
  "ruby": {
    "name": "Ruby",
    "born": 1995
  },
  "groovy": {
    "name": "Groovy",
    "born": 2003
  },
  "dart": {
    "name": "Dart",
    "born": 2011
  },
  "newsqueak": {
    "name": "Newsqueak",
    "born": 1989
  },
  "limbo": {
    "name": "Limbo",
    "born": 1996
  },
  "ml": {
    "name": "ML",
    "born": 1973
  },
  "haskell": {
    "name": "Haskell",
    "born": 1990
  },
  "delphi": {
    "name": "Delphi",
    "born": 1995
  },
  "flowmatic": {
    "name": "FLOW-MATIC",
    "born": 1956
  },
  "algol60": {
    "name": "ALGOL 60",
    "born": 1960
  }
};
