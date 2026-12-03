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
      id: 'javascript-zero',
      title: 'JavaScript 零基础完整教程',
      desc: '从第一行代码到函数、对象、DOM、异步与现代特性，循序渐进掌握 JavaScript 核心。学完可独立编写前端交互与小工具。',
      level: '系统课程',
      chapters: [
        {
          title: '第 1 章 · 认识 JavaScript',
          body: [
            'JavaScript 由 Brendan Eich 于 1995 在网景（Netscape）用 10 天设计出来，最初叫 LiveScript，后为借 Java 之势改名 JavaScript。它与 Java 没有血缘关系，名字只是当年的营销策略。',
            '1997 年网景将其提交给 ECMA 标准化，产出 ECMA-262，即 ECMAScript。ECMAScript 是语言规格，JavaScript 是其最广为人知的实现。2015 年发布 ES6（ES2015）后改为每年一版。',
            'JavaScript 最初只是浏览器的脚本语言，2009 年 Node.js 诞生后走出浏览器，进入服务端。如今凭借 npm 生态与 React/Vue 等框架，它覆盖前后端、桌面、移动端，是使用最广泛的语言之一。'
          ],
          keyPoints: [
            'JavaScript 1995 年由 Brendan Eich 用 10 天创造，与 Java 无关。',
            'ECMAScript 是标准，JavaScript 是实现；ES6（2015）后每年一版。',
            'Node.js（2009）让 JS 走出浏览器进入服务端。',
            '如今覆盖前后端、桌面、移动端，生态庞大。'
          ]
        },
        {
          title: '第 2 章 · 运行环境与第一个程序',
          body: [
            '运行 JavaScript 有两种常见方式：在浏览器控制台（F12 打开开发者工具）直接输入代码，或安装 Node.js 后用 node 文件名.js 执行。推荐装 Node.js（LTS 版），它自带 npm 包管理器。',
            '新建 hello.js，用 console.log 输出。console.log 是最常用的调试输出函数，相当于 Python 的 print、C 的 printf。',
            'JavaScript 是解释型、动态类型语言，代码从上到下执行。文件用 .js 后缀。在浏览器里，JS 通常通过 <script> 标签嵌入 HTML；在 Node.js 里直接作为脚本运行。'
          ],
          code: `// hello.js\nconst name = "LangRings";\nconsole.log("Hello, " + name + "!");\nconsole.log(\`你好，\${name}！\`);  // 模板字符串\n\n// 运行：node hello.js`,
          codeCaption: '第一个 JavaScript 程序',
          keyPoints: [
            '用浏览器控制台或 Node.js 运行 JS。',
            'console.log 输出到控制台，是调试好帮手。',
            '源文件以 .js 结尾，用 node 文件名.js 执行。',
            '模板字符串用反引号和 ${}，可嵌入变量。'
          ]
        },
        {
          title: '第 3 章 · 变量与数据类型',
          body: [
            '用 var / let / const 声明变量。现代代码只用 let（可重新赋值）和 const（常量，不可重新赋值），var 是遗留语法有变量提升等问题，避免使用。',
            '数据类型分两类：原始类型（number、string、boolean、null、undefined、symbol、bigint）和对象类型（Object、Array、Function 等）。number 统一表示整数和浮点，不区分 int/float。',
            '用 typeof 查看类型。JS 是弱类型、动态类型语言，变量可随时改变类型，运算时会自动类型转换——这带来灵活也带来坑，比如 "5" + 3 = "53" 而 "5" - 3 = 2。'
          ],
          code: `let age = 25;              // number\nconst name = "小明";        // string\nlet isStudent = true;      // boolean\nlet nothing = null;\nlet notDefined;            // undefined\n\nconsole.log(typeof age);   // "number"\nconsole.log("5" + 3);      // "53"（拼接）\nconsole.log("5" - 3);      // 2（减法转数字）\n\nage = "二十五";            // 可改变类型\nconsole.log(age);`,
          codeCaption: '变量声明与类型',
          keyPoints: [
            '只用 let 和 const，不用 var。',
            '原始类型：number/string/boolean/null/undefined/symbol/bigint。',
            'number 统一表示整数和浮点。',
            '弱类型会自动转换，"5"+3 与 "5"-3 结果不同。'
          ]
        },
        {
          title: '第 4 章 · 运算符与控制流',
          body: [
            'JS 运算符与其他语言类似：+ - * / % **（幂）。比较运算符要区分 ==（会类型转换）和 ===（严格相等，类型也要相同）——日常一律用 === 避免隐晦 bug。',
            '条件语句 if/else if/else，循环 for/while/do-while，还有 for...of（遍历可迭代对象的值）和 for...in（遍历对象的键）。语法与 C/Java 相似，用大括号包代码块。',
            '逻辑运算符 && || !，三元运算符 cond ? a : b。空值合并 ??（ES2020）和可选链 ?. 是处理默认值的现代写法。switch 用严格比较匹配 case。'
          ],
          code: `let score = 85;\nif (score >= 90) {\n  console.log("优秀");\n} else if (score >= 60) {\n  console.log("及格");\n} else {\n  console.log("不及格");\n}\n\nconsole.log(5 == "5");   // true（类型转换）\nconsole.log(5 === "5");  // false（严格相等）\n\nconst arr = [10, 20, 30];\nfor (const x of arr) console.log(x);  // for...of 遍历值\n\nfor (let i = 0; i < 3; i++) console.log(i);`,
          codeCaption: '条件、循环与严格相等',
          keyPoints: [
            '一律用 === 而非 ==，避免隐式类型转换的坑。',
            'for...of 遍历值，for...in 遍历键。',
            '逻辑 && || !，三元 cond ? a : b。',
            '空值合并 ?? 与可选链 ?. 处理默认值。'
          ]
        },
        {
          title: '第 5 章 · 函数',
          body: [
            '函数用 function 关键字或箭头函数定义。箭头函数（ES6）更简洁：const add = (a, b) => a + b;。单行可省略 return 和大括号，多个参数要加小括号。',
            'JS 函数支持默认参数 function f(x = 10)、剩余参数 ...args（类似 Python 的 *args）。函数可以返回任何值，没有 return 时返回 undefined。',
            '箭头函数与普通函数的关键区别是 this 的绑定：箭头函数没有自己的 this，会捕获外层作用域的 this。这让它在回调中表现更符合直觉，但也意味着不能用作构造函数。'
          ],
          code: `// 普通函数\nfunction greet(name) {\n  return "你好，" + name;\n}\n\n// 箭头函数\nconst square = x => x * x;\nconst add = (a, b = 10) => a + b;\n\nconsole.log(greet("小明"));\nconsole.log(square(5));   // 25\nconsole.log(add(3));      // 13\n\n// 剩余参数\nfunction sum(...nums) {\n  return nums.reduce((a, b) => a + b, 0);\n}\nconsole.log(sum(1, 2, 3));  // 6`,
          codeCaption: '普通函数与箭头函数',
          keyPoints: [
            '箭头函数 (参数) => 表达式更简洁。',
            '支持默认参数、剩余参数 ...args。',
            '无 return 时返回 undefined。',
            '箭头函数没有自己的 this，不能作构造函数。'
          ]
        },
        {
          title: '第 6 章 · 数组与常用方法',
          body: [
            '数组用方括号定义：const arr = [1, 2, 3];。length 属性获取长度，索引从 0 开始。数组是动态的，可随时 push/pop 增删元素，不像 C 数组定长。',
            'JS 数组有强大的高阶方法：map（映射）、filter（过滤）、reduce（归约）、forEach（遍历）、find、some、every、sort、slice、splice。掌握这些是函数式风格编程的关键。',
            '注意 sort() 默认按字符串排序，数字排序要传比较器 (a, b) => a - b。map/filter 返回新数组，不修改原数组；splice 会修改原数组。理解"是否改变原数组"很重要。'
          ],
          code: `const nums = [5, 2, 9, 1, 6];\nconsole.log(nums.length);\n\nconst evens = nums.filter(n => n % 2 === 0);  // 过滤\nconst squares = nums.map(n => n * n);          // 映射\nconst total = nums.reduce((sum, n) => sum + n, 0);  // 归约\n\nconsole.log(evens);    // [2, 6]\nconsole.log(squares);  // [25, 4, 81, 1, 36]\nconsole.log(total);    // 23\n\nconst sorted = [...nums].sort((a, b) => a - b);\nconsole.log(sorted);   // [1, 2, 5, 6, 9]`,
          codeCaption: '数组高阶方法',
          keyPoints: [
            'map/filter/reduce 是核心高阶方法。',
            '数字排序需传比较器 (a,b) => a-b。',
            'map/filter 返回新数组，不修改原数组。',
            'splice 修改原数组，slice 返回新数组。'
          ]
        },
        {
          title: '第 7 章 · 对象与解构',
          body: [
            '对象用花括号定义，是键值对的集合：const user = { name: "小明", age: 25 };。用点号 user.name 或方括号 user["name"] 访问属性。值可以是任意类型，包括函数（此时叫方法）。',
            '解构赋值（ES6）能从对象或数组中提取值并赋给变量：const { name, age } = user;。可重命名 const { name: n } = user;，可设默认值 const { city = "北京" } = user;。',
            '展开运算符 ... 用于复制和合并：const copy = { ...user };、const merged = { ...a, ...b };。数组也可用展开。这些是现代 JS 日常编码的高频语法。'
          ],
          code: `const user = { name: "小明", age: 25, city: "北京" };\nconsole.log(user.name);        // 点号访问\nconsole.log(user["age"]);      // 方括号访问\n\n// 解构\nconst { name, age } = user;\nconst { city: location } = user;  // 重命名\nconsole.log(name, age, location);\n\n// 展开与合并\nconst copy = { ...user };\nconst extra = { ...user, job: "工程师" };\n\nconst nums = [1, 2, 3];\nconst extended = [...nums, 4, 5];  // [1,2,3,4,5]`,
          codeCaption: '对象、解构与展开',
          keyPoints: [
            '对象是键值对，用 . 或 [] 访问属性。',
            '解构 const { a, b } = obj 提取属性，可重命名与设默认值。',
            '展开 ... 用于复制、合并对象与数组。',
            '方法是值为函数的属性。'
          ]
        },
        {
          title: '第 8 章 · 类与面向对象',
          body: [
            'ES6 引入 class 语法（本质是原型的语法糖）。用 class 定义类，constructor 是构造方法，this 代表实例。方法直接写在类体里，不需要 function 关键字。',
            '继承用 extends 和 super：class Dog extends Animal { constructor() { super(); } }。子类可重写父类方法，用 super.method() 调用父类实现。',
            '静态方法用 static 定义，通过类名调用。getter/setter 用 get/set 定义，访问时像属性。私有字段用 # 前缀（较新特性）。理解 class 背后是原型链，有助于深入掌握 JS 对象模型。'
          ],
          code: `class Animal {\n  constructor(name) { this.name = name; }\n  speak() { return "..."; }\n}\n\nclass Dog extends Animal {\n  constructor(name) { super(name); }\n  speak() { return \`\${this.name}：汪汪！\`; }\n  static kind() { return "犬科"; }\n}\n\nconst dog = new Dog("小黑");\nconsole.log(dog.speak());\nconsole.log(Dog.kind());`,
          codeCaption: 'class、继承与静态方法',
          keyPoints: [
            'class 是原型的语法糖，constructor + this 初始化。',
            'extends 继承，super 调用父类构造或方法。',
            'static 静态方法通过类名调用。',
            '私有字段用 # 前缀（较新特性）。'
          ]
        },
        {
          title: '第 9 章 · DOM 与事件',
          body: [
            'DOM（文档对象模型）把 HTML 文档表示成树，JS 通过它操作页面。document.getElementById()、querySelector() 查找元素，用 .textContent 改文本、.innerHTML 改 HTML、.style 改样式。',
            'createElement() 创建元素，appendChild() 添加节点，remove() 删除。修改 DOM 会触发浏览器重新渲染，频繁操作要考虑性能，可先用 DocumentFragment 批量处理。',
            '事件是用户交互的响应机制。addEventListener("click", handler) 绑定事件处理函数。常见事件：click、input、submit、keydown。事件对象 event 包含触发信息，preventDefault() 阻止默认行为。'
          ],
          code: `// 假设页面有 <button id="btn">点击</button> 和 <p id="out"></p>\nconst btn = document.getElementById("btn");\nconst out = document.querySelector("#out");\n\nlet count = 0;\nbtn.addEventListener("click", () => {\n  count++;\n  out.textContent = \`点击了 \${count} 次\`;\n  out.style.color = "teal";\n});\n\n// 创建并添加元素\nconst item = document.createElement("li");\nitem.textContent = "新项目";\ndocument.querySelector("ul").appendChild(item);`,
          codeCaption: 'DOM 查询、修改与事件绑定',
          keyPoints: [
            'DOM 是 HTML 的树形表示，querySelector 查找元素。',
            'textContent 改文本，innerHTML 改 HTML，style 改样式。',
            'addEventListener 绑定事件，event 含触发信息。',
            'preventDefault() 阻止默认行为（如表单提交）。'
          ],
          note: '本章代码需在浏览器环境运行，Node.js 中没有 document 对象。'
        },
        {
          title: '第 10 章 · 异步编程：Promise',
          body: [
            'JavaScript 是单线程的，异步操作（网络请求、定时器）不阻塞主线程。回调是早期的异步方案，但层层嵌套会形成"回调地狱"，难以维护。',
            'Promise（ES6）代表一个将来会有结果的对象，有三种状态：pending（进行中）、fulfilled（成功）、rejected（失败）。用 new Promise((resolve, reject) => {...}) 创建，用 .then() 处理成功、.catch() 处理失败、.finally() 收尾。',
            'Promise 支持链式调用，then 返回新 Promise，把异步操作串成流水线。Promise.all 并发执行多个 Promise 并等待全部完成，Promise.race 取最先完成的。'
          ],
          code: `function fetchData(ms) {\n  return new Promise((resolve, reject) => {\n    setTimeout(() => {\n      if (ms < 0) reject(new Error("无效时间"));\n      else resolve(\`耗时 \${ms}ms 完成\`);\n    }, ms);\n  });\n}\n\nfetchData(1000)\n  .then(result => { console.log(result); return result.length; })\n  .then(len => console.log("长度：", len))\n  .catch(err => console.error(err.message))\n  .finally(() => console.log("结束"));\n\nPromise.all([fetchData(100), fetchData(200)])\n  .then(results => console.log(results));`,
          codeCaption: 'Promise 创建与链式调用',
          keyPoints: [
            'Promise 三态：pending / fulfilled / rejected。',
            '.then 处理成功，.catch 处理失败，.finally 收尾。',
            'then 返回新 Promise，可链式调用。',
            'Promise.all 并发等待全部，race 取最先完成。'
          ]
        },
        {
          title: '第 11 章 · async/await',
          body: [
            'async/await（ES2017）是 Promise 的语法糖，让异步代码写起来像同步代码。async 函数返回 Promise，await 只能在 async 函数内使用，会暂停执行直到 Promise 敲定，然后返回其结果。',
            'try/catch 可以像处理同步错误一样捕获 await 抛出的异常，比 .catch() 链更直观。顺序执行的多个 await 会依次等待；若互不依赖，用 Promise.all 并发能显著提升效率。',
            'await 只在等待时让出线程，不阻塞主线程。理解"async 函数总是返回 Promise"很关键：即使 return 一个普通值，也会被包装成 resolved Promise。'
          ],
          code: `function delay(ms) {\n  return new Promise(resolve => setTimeout(resolve, ms));\n}\n\nasync function run() {\n  console.log("开始");\n  await delay(1000);\n  console.log("1 秒后");\n  try {\n    const data = await Promise.resolve(42);\n    console.log("结果：", data);\n  } catch (err) {\n    console.error(err);\n  }\n}\n\n// 并发：互不依赖的任务用 Promise.all\nasync function concurrent() {\n  const [a, b] = await Promise.all([delay(100), delay(200)]);\n  console.log("都完成了", a, b);\n}\n\nrun(); concurrent();`,
          codeCaption: 'async/await 与并发',
          keyPoints: [
            'async 函数返回 Promise，await 等待 Promise 结果。',
            '用 try/catch 捕获 await 的错误。',
            '互不依赖的任务用 Promise.all 并发。',
            'await 让出线程但不阻塞主线程。'
          ],
          note: 'async/await 自 ES2017 引入，本质是 Promise 的语法糖。'
        },
        {
          title: '第 12 章 · 模块系统',
          body: [
            'ES6 引入官方模块系统，用 export 导出、import 导入。命名导出 export const x = 1; 对应 import { x } from "./a.js";。默认导出 export default 对应 import x from "./a.js"; 可任意命名。',
            '浏览器中使用模块要在 <script> 标签加 type="module"。Node.js 中要么用 .mjs 后缀，要么在 package.json 里设置 "type": "module"。',
            '模块有独立作用域，顶层变量不会污染全局。模块是静态加载的（在编译期确定依赖），支持 tree-shaking（打包时去掉未用代码）。import 语句会被提升，可在文件任意位置书写（但约定放顶部）。'
          ],
          code: `// math.js（模块文件）\nexport const PI = 3.14159;\nexport function square(x) { return x * x; }\nexport default function add(a, b) { return a + b; }\n\n// main.js\nimport add, { PI, square } from "./math.js";\nconsole.log(add(2, 3));      // 5\nconsole.log(square(4));      // 16\nconsole.log(PI);\n\n// 浏览器：<script type="module" src="main.js"></script>\n// Node.js：package.json 中 "type": "module"`,
          codeCaption: 'export 与 import',
          keyPoints: [
            'export 导出，import 导入，支持命名与默认导出。',
            '浏览器用 <script type="module">，Node.js 用 .mjs 或 type:module。',
            '模块有独立作用域，不污染全局。',
            '静态加载，支持 tree-shaking。'
          ]
        },
        {
          title: '第 13 章 · 现代语法特性（ES6 之后）',
          body: [
            'ES6 之后每年都有新特性。实用的有：解构与展开、可选链 ?.（ES2020，安全访问深层属性）、空值合并 ??（ES2020，仅 null/undefined 时用默认值）、BigInt（大整数）、私有字段 #x、逻辑赋值运算符 ??=。',
            '可选链 user?.address?.city 在属性不存在时返回 undefined 而非报错。空值合并 count ?? 0 只在 count 为 null/undefined 时用 0，而 || 会把 0、"" 也当假值——这是关键区别。',
            '还有 Object.fromEntries()、Array.flat()/flatMap()、String.replaceAll()、Promise.allSettled()/any() 等实用方法。日常不必死记，用到时查 MDN 即可。'
          ],
          code: `const user = { profile: { name: "小明" } };\n\n// 可选链：安全访问\nconsole.log(user?.profile?.name);   // "小明"\nconsole.log(user?.address?.city);   // undefined（不报错）\n\n// 空值合并：仅 null/undefined 时用默认值\nconsole.log(0 ?? 10);    // 0\nconsole.log(0 || 10);    // 10（区别！）\nconsole.log(null ?? 10); // 10\n\n// 其他实用方法\nconsole.log([1, [2, 3]].flat());       // [1, 2, 3]\nconsole.log("a-b-c".replaceAll("-", ""));  // "abc"`,
          codeCaption: '可选链、空值合并与实用方法',
          keyPoints: [
            '可选链 ?. 安全访问深层属性，不存在返回 undefined。',
            '空值合并 ?? 只在 null/undefined 时用默认值，|| 会把 0/"" 也当假。',
            'BigInt 表示超大整数，私有字段用 #x。',
            '实用方法：flat / replaceAll / fromEntries / allSettled。'
          ]
        },
        {
          title: '第 14 章 · Node.js 与工具链',
          body: [
            'Node.js 让 JavaScript 运行在服务端，基于 V8 引擎，2009 年由 Ryan Dahl 创造。它采用事件驱动、非阻塞 I/O，特别适合高并发网络应用。',
            'npm 是 Node 的包管理器，npm init 初始化项目生成 package.json，npm install 安装依赖。node_modules 存放依赖包，package-lock.json 锁定版本。常用命令还有 npm run、npx。',
            '现代前端工程化离不开构建工具：Vite（快速开发服务器与打包）、Webpack（老牌打包器）、Babel（转译新语法兼容旧浏览器）、TypeScript（给 JS 加静态类型）。这些工具让 JS 能支撑大型项目。'
          ],
          code: `// Node.js 读取文件\nimport fs from "node:fs/promises";\n\nasync function main() {\n  const text = await fs.readFile("data.txt", "utf-8");\n  console.log(text);\n  await fs.writeFile("out.txt", "已处理：" + text.length + " 字符");\n}\nmain();\n\n/*  package.json 示例\n{\n  "name": "my-app",\n  "type": "module",\n  "scripts": { "dev": "vite", "build": "vite build" },\n  "dependencies": { "express": "^4.18.0" }\n}\n*/`,
          codeCaption: 'Node.js 文件操作与 package.json',
          keyPoints: [
            'Node.js 基于 V8，事件驱动、非阻塞 I/O，适合服务端。',
            'npm init / npm install 管理依赖，package.json 是项目清单。',
            'node_modules 存依赖，package-lock.json 锁版本。',
            '构建工具：Vite / Webpack / Babel / TypeScript。'
          ]
        },
        {
          title: '第 15 章 · 综合实践与下一步',
          body: [
            '至此你已掌握 JavaScript 核心知识体系：基础语法 → 函数 → 数组对象 → 类 → DOM → 异步 → 模块 → 现代特性 → 工具链。这条路径是 JS 的，也是多数动态语言的共同骨架。',
            '接下来做真实项目巩固：写一个待办清单（练 DOM 与事件）、一个天气查询小应用（练 fetch 与 async）、一个命令行工具（练 Node.js）。写的过程中学会用浏览器调试工具与单元测试。',
            'JavaScript 生态庞大，框架繁多。后续可深入：选一个前端框架（React/Vue/Svelte）、学 TypeScript 提升类型安全、了解浏览器原理与性能优化。也可看看本站的 TypeScript——它正是为弥补 JS 类型弱点而生。编程能力终究靠不断写代码与解决问题。'
          ],
          code: `// 综合小例子：异步获取数据并渲染\nasync function loadUsers() {\n  try {\n    const res = await fetch("https://jsonplaceholder.typicode.com/users");\n    const users = await res.json();\n    users.slice(0, 3).forEach(u => {\n      console.log(\`\${u.name} - \${u.email}\`);\n    });\n  } catch (err) {\n    console.error("加载失败：", err);\n  }\n}\nloadUsers();`,
          codeCaption: 'fetch + async 综合示例',
          keyPoints: [
            '核心：语法 → 函数 → 对象 → DOM → 异步 → 模块 → 工具链。',
            '通过真实项目（待办清单、天气应用、CLI）巩固。',
            '善用浏览器开发者工具调试。',
            '深入方向：前端框架、TypeScript、浏览器原理、性能优化。'
          ],
          note: 'fetch 示例需在有网络的环境运行；Node.js 18+ 也内置了 fetch。'
        }
      ]
    }
  ]
});
