/* JavaScript · 语言档案（已校准）
   依据：ECMA-262 各版本、MDN、ECMAScript 历史资料 */
LANG_REGISTRY.push({
  id: 'javascript',
  name: 'JavaScript',
  zhName: 'JavaScript',
  born: 1995,
  creator: 'Brendan Eich / Netscape',
  color: '#f7df1e',
  paradigm: '脚本 / 动态 / 多范式',
  tagline: '从网页小脚本到统治前后端。',
  flagship: false,

  rings: [
    {
      year: 1995,
      version: '诞生',
      title: '10 天写出的语言',
      desc: 'Brendan Eich 在网景（Netscape）用 10 天设计出 LiveScript，后为借 Java 之势改名 JavaScript。最初只是浏览器的简单脚本语言。'
    },
    {
      year: 1997,
      version: 'ECMAScript 1.0',
      title: '标准化',
      desc: '网景将 JavaScript 提交给 ECMA，发布 ECMA-262 第一版，命名 ECMAScript。ECMAScript 是规格，JavaScript 是其实现。'
    },
    {
      year: 1999,
      version: 'ES3',
      title: '广泛通行',
      desc: 'ECMAScript 3 发布，加入正则表达式、try/catch 异常处理，成为此后多年浏览器普遍支持的标准。'
    },
    {
      year: 2009,
      version: 'ES5 + Node.js',
      title: '务实革新与服务端',
      desc: 'ES4 因过于激进而夭折，ES5 于 2009 年发布，引入严格模式、JSON、数组高阶方法。同年 Node.js 诞生，让 JS 走出浏览器。'
    },
    {
      year: 2015,
      version: 'ES6 / ES2015',
      title: '划时代的更新',
      desc: 'ECMAScript 2015 正式发布（2015 年 6 月），转向年度版本模式。引入 let/const、箭头函数、class、模块、模板字符串、解构赋值、Promise、Set/Map。'
    },
    {
      year: 2017,
      version: 'ES2017',
      title: '异步编程',
      desc: '引入 async/await，让异步代码写起来像同步代码，极大改善前端与 Node.js 的开发体验。'
    },
    {
      year: 2020,
      version: 'ES2020',
      title: '现代语法补全',
      desc: '引入可选链 ?.、空值合并 ??、BigInt、Promise.allSettled 等，进一步完善日常开发语法。'
    },
    {
      year: 2020,
      version: '生态统治',
      title: '全栈霸主',
      desc: '凭借 npm 生态、React/Vue 等框架与 TypeScript，JavaScript 成为覆盖前后端、桌面、移动端的主流语言。'
    }
  ],

  influencedBy: ['c', 'lisp', 'java', 'scheme'],
  influences: ['typescript', 'coffee-script', 'dart'],

  tutorials: [
    {
      title: 'JavaScript 入门：第一个程序',
      level: '入门',
      desc: '从变量、模板字符串到箭头函数，写一段会运行的代码。',
      code: `const name = "LangRings";\nconsole.log(\`Hello, \${name}!\`);\n\n// 箭头函数\nconst greet = (who) => \`Hi, \${who}\`;\nconsole.log(greet("JS"));` ,
      note: '用浏览器控制台或 Node.js 均可运行。'
    },
    {
      title: 'ES6 解构与展开语法',
      level: '中级',
      desc: '用解构赋值与展开运算符写出简洁优雅的代码。',
      code: `const user = { name: "Ann", age: 25, city: "Beijing" };\nconst { name, age } = user;          // 解构\nconst { city: location } = user;     // 重命名\n\nconst nums = [1, 2, 3];\nconst copy = [...nums, 4, 5];        // 展开\nconsole.log(name, age, location, copy);`,
      note: '解构与展开是 ES6 特性，现代浏览器与 Node.js 均原生支持。'
    },
    {
      title: 'async/await 异步编程',
      level: '进阶',
      desc: '用 async/await 优雅地处理异步任务，告别回调地狱。',
      code: `function delay(ms) {\n    return new Promise(resolve => setTimeout(resolve, ms));\n}\n\nasync function run() {\n    console.log("开始");\n    await delay(1000);\n    console.log("1 秒后");\n    const data = await Promise.resolve(42);\n    console.log("结果:", data);\n}\nrun();`,
      note: 'async/await 自 ES2017 引入，本质是 Promise 的语法糖。'
    },
    {
      title: '可选链与空值合并',
      level: '入门',
      desc: '用 ?. 和 ?? 安全访问深层属性、设置默认值，避免运行时报错。',
      code: `const user = { profile: { name: "Ann" } };\n\n// 可选链：属性不存在时返回 undefined 而非报错\nconsole.log(user?.profile?.name);   // "Ann"\nconsole.log(user?.address?.city);   // undefined\n\n// 空值合并：仅在 null/undefined 时用默认值\nconst count = user.count ?? 0;\nconsole.log(count);  // 0`,
      note: '可选链 ?. 与空值合并 ?? 是 ES2020 特性。'
    }
  ]
});
