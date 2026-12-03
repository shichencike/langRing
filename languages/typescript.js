/* TypeScript · 语言档案（已校准）
   依据：TypeScript 官方发布史、tsconfig 文档、TypeScript Design Goals
   注意：2012-10 首发 0.8，1.0 于 2014-04 发布 */
LANG_REGISTRY.push({
  id: 'typescript',
  name: 'TypeScript',
  zhName: 'TypeScript',
  born: 2012,
  creator: 'Anders Hejlsberg / Microsoft',
  color: '#3178c6',
  paradigm: '静态类型 / JS 超集',
  tagline: '给 JavaScript 加上类型系统。',
  flagship: false,

  rings: [
    {
      year: 2010,
      version: '内部立项',
      title: 'C# 之父的探索',
      desc: 'Anders Hejlsberg（Turbo Pascal、Delphi、C# 的设计者）在微软内部启动项目，目标是给 JavaScript 加静态类型，服务大型前端工程。'
    },
    {
      year: 2012,
      version: '0.8',
      title: '首次公开',
      desc: '2012 年 10 月发布 0.8，作为 JavaScript 的超集：任何合法 JS 都是合法 TS，类型在编译后完全擦除，不产生运行时开销。'
    },
    {
      year: 2014,
      version: 'TypeScript 1.0',
      title: '正式版',
      desc: '2014 年 4 月发布 1.0，编译器 tsc 稳定、编辑器支持成形，代码仓库迁至 GitHub 并采用 Apache 2.0 开源。'
    },
    {
      year: 2016,
      version: 'TypeScript 2.0',
      title: '严格类型',
      desc: '引入 strictNullChecks（可开启的空值检查）、never 类型、判别联合与类型守卫，--strict 开关让类型检查更严谨。'
    },
    {
      year: 2018,
      version: 'TypeScript 3.0',
      title: '工程化',
      desc: '引入 Project References（项目引用）、unknown 顶层类型、元组展开与剩余参数，大型项目构建能力增强。'
    },
    {
      year: 2020,
      version: 'TypeScript 4.0',
      title: '类型表达力',
      desc: '引入可变元组类型与标签元组元素、模板字面量类型（4.1）、satisfies 运算符（4.9），类型层能力大幅扩张。'
    },
    {
      year: 2023,
      version: 'TypeScript 5.0',
      title: '标准装饰器与性能',
      desc: '引入 Stage 3 标准装饰器、const 类型参数、enum 改进，编译器性能显著提升。Angular、Vue 3、Next.js、Deno 广泛采用。'
    },
    {
      year: 2025,
      version: 'TypeScript 5.x',
      title: '事实标准',
      desc: 'TypeScript 成为大型前端与 Node.js 项目的事实标准，持续改进类型推断与构建性能，绝大多数专业 JS 开发者使用。'
    }
  ],

  influencedBy: ['javascript', 'csharp'],
  influences: [],

  tutorials: [
    {
      id: 'typescript-zero',
      title: 'TypeScript 零基础完整教程',
      desc: '从类型基础到接口、泛型、类型体操与工程配置，循序渐进掌握 TypeScript。学完可安全地为大型 JS 项目添加类型。',
      level: '系统课程',
      chapters: [
        {
          title: '第 1 章 · 认识 TypeScript',
          body: [
            'TypeScript（TS）是 JavaScript 的静态类型超集，由 Anders Hejlsberg（C# 之父）于 2010 年在微软发起，2012 年 10 月首发 0.8，2014 年 4 月发布 1.0。',
            '核心理念一句话：TypeScript = JavaScript + 静态类型。任何合法的 JS 代码都是合法的 TS；类型注解在编译后被完全擦除，不产生任何运行时开销。tsc 把 .ts 编译成 .js。',
            'TS 的价值在于编译期捕获错误、提供智能提示与重构能力，让大型项目可维护。Angular、Vue 3、Next.js、Deno 都深度支持。本教程假设你有 JavaScript 基础，从零系统学习类型系统。'
          ],
          keyPoints: [
            'TS 是 JS 的静态类型超集，Anders Hejlsberg 设计，2014 发布 1.0。',
            '任何合法 JS 都是合法 TS，类型编译后擦除、零运行时开销。',
            'tsc 编译 .ts → .js，编译期捕获错误、提供智能提示。',
            '大型前端/Node 项目的事实标准，主流框架深度支持。'
          ]
        },
        {
          title: '第 2 章 · 搭建环境与第一个程序',
          body: [
            '安装 Node.js 后用 npm install -g typescript 全局安装 tsc，或用 npx tsc。用 tsc --version 验证。推荐 VS Code——它内置 TS 支持，类型提示体验最佳。',
            '新建 hello.ts，写带类型注解的代码，用 tsc hello.ts 编译生成 hello.js，再 node hello.js 运行。或直接装 ts-node 一步运行。',
            '用 tsc --init 生成 tsconfig.json 配置项目。outDir 指定输出目录、target 指定目标 JS 版本、strict 开启严格检查。类型错误不会阻止默认编译（可用 noEmitOnError 改变）。'
          ],
          code: `// hello.ts\nlet name: string = "LangRings";\nlet version: number = 5;\n\nfunction greet(who: string): string {\n  return \`Hello, \${who}!\`;\n}\nconsole.log(greet(name));\n\n/* tsc hello.ts        # 生成 hello.js\n   node hello.js\n   tsc --init           # 生成 tsconfig.json\n   tsc --noEmitOnError  # 有错则不输出 */`,
          codeCaption: '第一个 TypeScript 程序',
          keyPoints: [
            'npm install -g typescript 安装 tsc，VS Code 体验最佳。',
            'tsc 文件.ts 编译成 .js，tsconfig.json 配置项目。',
            '类型注解 : string / : number，函数参数与返回值都可标注。',
            'strict 开启严格检查，noEmitOnError 有错不输出。'
          ]
        },
        {
          title: '第 3 章 · 基础类型',
          body: [
            'TS 的基本类型：string、number、boolean、undefined、null、symbol、bigint。数组两种写法：number[] 或 Array<number>。any 表示任意类型（尽量少用），unknown 是更安全的顶层类型。',
            'tuple 元组表示固定长度与类型的数组：[string, number]。enum 枚举定义命名常量。void 表示无返回值，never 表示永不返回（如抛异常的函数）。',
            '类型注解写在变量名后：let age: number = 25。TS 能自动推断类型，很多场景可省略注解。noImplicitAny 开启后，隐式 any 会报错——这是写出安全代码的关键。'
          ],
          code: `let name: string = "小明";\nlet age: number = 25;\nlet active: boolean = true;\nlet nums: number[] = [1, 2, 3];\nlet tuple: [string, number] = ["Tom", 20];\n\n// 自动推断：不必写 let x: number\nlet inferred = 42;\n\nlet anything: any = "随便";\nlet unknownVal: unknown = 123;\n\nfunction fail(): never {\n  throw new Error("出错");\n}\n\nenum Color { Red, Green, Blue }\nlet c: Color = Color.Green;`,
          codeCaption: '基本类型、元组与枚举',
          keyPoints: [
            'string/number/boolean/数组/元组/枚举是常用类型。',
            'any 任意类型（少用），unknown 更安全，never 永不返回。',
            'TS 自动推断类型，多数场景可省略注解。',
            'noImplicitAny 禁止隐式 any，提升安全性。'
          ]
        },
        {
          title: '第 4 章 · 接口与对象类型',
          body: [
            '接口 interface 描述对象的结构：interface User { name: string; age: number }。它只存在于编译期，运行时被擦除。用 ? 标记可选属性，readonly 标记只读属性。',
            '函数类型可写为 (x: number) => string。索引签名 [key: string]: number 描述字典。接口可以扩展 extends 另一个接口，组合出更复杂类型。',
            'type 别名也能描述对象：type Point = { x: number; y: number }。interface 与 type 多数场景可互换：interface 适合描述对象与继承，type 适合联合、交叉、映射等复杂类型。'
          ],
          code: `interface User {\n  readonly id: number;\n  name: string;\n  age?: number;           // 可选\n  greet?: (msg: string) => string;\n}\n\nconst u: User = { id: 1, name: "小明" };\n\ninterface Employee extends User {\n  department: string;\n}\n\ntype Dictionary<T> = { [key: string]: T };\nconst scores: Dictionary<number> = { math: 90 };\n\ntype Point = { x: number; y: number };\nconst p: Point = { x: 3, y: 4 };`,
          codeCaption: '接口、可选属性与类型别名',
          keyPoints: [
            'interface 描述对象结构，编译期擦除，? 可选、readonly 只读。',
            '接口可 extends 扩展，索引签名描述字典。',
            'type 别名描述类型，联合/交叉/映射更灵活。',
            'interface 适合对象与继承，type 适合复杂类型运算。'
          ]
        },
        {
          title: '第 5 章 · 联合类型与类型守卫',
          body: [
            '联合类型 | 表示一个值可以是多种类型之一：let x: string | number。交叉类型 & 把多个类型合并。字面量类型限制取值：type Direction = "up" | "down"。',
            '使用联合类型时要收窄类型才能访问特有成员。typeof 守卫判断原始类型，"key" in obj 判断属性，instanceof 判断类实例，Array.isArray 判断数组。',
            '判别联合（discriminated union）是强大模式：多个类型有共同的判别字段（如 kind），switch 该字段可自动收窄类型。这是 TS 建模领域模型的核心技巧。'
          ],
          code: `let value: string | number = "hello";\n\nfunction double(x: string | number): string | number {\n  if (typeof x === "number") return x * 2;  // 收窄为 number\n  return x + x;                              // 收窄为 string\n}\n\ntype Shape =\n  | { kind: "circle"; radius: number }\n  | { kind: "rect"; width: number; height: number };\n\nfunction area(s: Shape): number {\n  switch (s.kind) {\n    case "circle": return Math.PI * s.radius ** 2;\n    case "rect": return s.width * s.height;\n  }\n}\nconsole.log(area({ kind: "circle", radius: 2 }));`,
          codeCaption: '联合类型、typeof 与判别联合',
          keyPoints: [
            '联合 | 多种类型之一，交叉 & 合并类型，字面量类型限制取值。',
            '类型守卫：typeof / in / instanceof / Array.isArray 收窄类型。',
            '判别联合用共同字段（kind）+ switch 自动收窄。',
            '判别联合是建模领域模型的核心技巧。'
          ]
        },
        {
          title: '第 6 章 · 函数类型',
          body: [
            '函数可标注参数与返回类型：function add(a: number, b: number): number。可选参数用 ?，默认参数直接赋值，剩余参数用 ...args: number[]。',
            '箭头函数同样可标注：(x: number): string => String(x)。this 参数可显式声明：function f(this: Type, ...)。函数重载用多个签名声明 + 一个实现。',
            'callable 签名可描述可调用对象。参数类型用函数类型 (x: number) => void 声明回调。void 返回表示不关心返回值，undefined 才是真的返回 undefined。'
          ],
          code: `function add(a: number, b: number): number { return a + b; }\n\nfunction greet(name: string, prefix: string = "Hello"): string {\n  return \`\${prefix}, \${name}\`;\n}\n\nconst square = (x: number): number => x * x;\n\n// 函数类型作为回调\nfunction map<T, R>(arr: T[], fn: (item: T) => R): R[] {\n  return arr.map(fn);\n}\nconsole.log(map([1, 2, 3], n => n * 2));\n\n// 重载\nfunction format(x: number): string;\nfunction format(x: string): string;\nfunction format(x: number | string): string { return String(x); }`,
          codeCaption: '函数类型、回调与重载',
          keyPoints: [
            '参数与返回值可标注，可选参数 ?、默认参数、剩余参数 ...。',
            '箭头函数也可标注类型，回调用 (x: T) => R 声明。',
            '函数重载：多个签名 + 一个实现。',
            'void 表示不关心返回值，不等于 undefined。'
          ]
        },
        {
          title: '第 7 章 · 泛型',
          body: [
            '泛型让代码与具体类型解耦，保留类型信息。泛型函数 function identity<T>(x: T): T 对任意类型工作，调用时自动推断 T。用 <T extends SomeType> 加约束。',
            '泛型接口 GenericBox<T>、泛型类都支持。多个类型参数 <T, U> 常见。泛型是 TS 类型系统的核心，内置工具类型大量使用。',
            'keyof 获取类型的键联合，typeof 获取值的类型，索引访问 T[K] 取属性类型。这些是类型体操的基础。泛型的目标是用类型描述"结构关系"而非写死具体类型。'
          ],
          code: `function identity<T>(value: T): T { return value; }\nconsole.log(identity("hi"));    // T 推断为 string\nconsole.log(identity(42));      // T 推断为 number\n\ninterface Box<T> { value: T; }\nconst box: Box<number> = { value: 1 };\n\nfunction get<T, K extends keyof T>(obj: T, key: K): T[K] {\n  return obj[key];\n}\nconst user = { name: "小明", age: 25 };\nconsole.log(get(user, "name"));  // string\n\nfunction longest<T extends { length: number }>(a: T, b: T): T {\n  return a.length >= b.length ? a : b;\n}`,
          codeCaption: '泛型函数、约束与 keyof',
          keyPoints: [
            '泛型 <T> 保留类型信息，调用时自动推断。',
            '约束 T extends Type 限制类型能力。',
            '泛型接口/类支持多个类型参数。',
            'keyof、typeof、索引访问 T[K] 是类型体操基础。'
          ]
        },
        {
          title: '第 8 章 · 类型断言与类型守卫',
          body: [
            '类型断言告诉编译器"我确定这个值的类型"：value as string 或 <string>value。断言不转换运行时值，只是编译期的类型声明，滥用会掩盖真实错误。',
            '非空断言 value! 告诉编译器值不为 null/undefined（确定时用）。satisfies 运算符（4.9）检查类型同时保留精确推断，比断言更安全。',
            '自定义类型守卫用返回 value is Type 的函数：function isString(x: unknown): x is string。断言函数用 asserts 前缀。优先用类型守卫而非断言，让类型收窄有据可依。'
          ],
          code: `let unknownVal: unknown = "hello";\nconst str = unknownVal as string;   // 类型断言\n\nconst el = document.querySelector("#app")!;  // 非空断言\n\n// satisfies：检查类型且保留精确推断（4.9+）\nconst config = {\n  host: "localhost",\n  port: 8080\n} satisfies Record<string, string | number>;\n\n// 自定义类型守卫\nfunction isString(x: unknown): x is string {\n  return typeof x === "string";\n}\nfunction process(x: unknown) {\n  if (isString(x)) console.log(x.toUpperCase());\n}`,
          codeCaption: 'as 断言、satisfies 与自定义守卫',
          keyPoints: [
            'as 断言仅编译期声明，不转换运行时值，谨慎使用。',
            '! 非空断言确定值非 null，satisfies 检查且保留推断。',
            '自定义守卫 value is Type 让类型收窄有依据。',
            '优先类型守卫，少用断言。'
          ]
        },
        {
          title: '第 9 章 · 工具类类型',
          body: [
            'TS 内置强大的工具类型：Partial<T>（全部可选）、Required<T>（全部必填）、Readonly<T>（全部只读）、Pick<T,K>（挑选键）、Omit<T,K>（排除键）、Record<K,T>（字典）。',
            '还有 Exclude/Extract（联合类型排除/提取）、NonNullable（去 null/undefined）、ReturnType<T>（函数返回类型）、Parameters<T>（函数参数元组）、Awaited<T>（Promise 解包）。',
            '条件类型 T extends U ? X : Y 与 infer 推断能构建复杂类型。映射类型 { [K in keyof T]: ... } 批量变换属性。这些工具类型是日常编码的高频利器，值得熟练掌握。'
          ],
          code: `interface User {\n  id: number;\n  name: string;\n  email: string;\n}\n\ntype PartialUser = Partial<User>;        // 全部可选\ntype UserPreview = Pick<User, "id" | "name">;  // 只选两字段\ntype NoEmail = Omit<User, "email">;      // 排除 email\ntype ReadonlyUser = Readonly<User>;      // 全部只读\n\ntype Dict = Record<string, number>;      // 字符串键字典\n\nfunction fetch(): Promise<User> { return Promise.resolve({} as User); }\ntype Fetched = Awaited<ReturnType<typeof fetch>>;  // User\n\nconst preview: UserPreview = { id: 1, name: "小明" };`,
          codeCaption: 'Partial/Pick/Omit/Record 等工具类型',
          keyPoints: [
            'Partial/Required/Readonly 改变属性可选性。',
            'Pick/Omit 挑选或排除键，Record 构造字典。',
            'ReturnType/Parameters/Awaited 提取函数与 Promise 类型。',
            '条件类型 + infer + 映射类型可构建复杂类型。'
          ]
        },
        {
          title: '第 10 章 · 类与面向对象',
          body: [
            'TS 的类在 ES6 class 基础上加类型。字段声明类型，可设可见性：public（默认）、private（私有）、protected（子类可见）。readonly 只读字段。',
            '构造方法参数可用参数属性简写：constructor(public name: string) 直接声明并赋值。implements 实现接口，extends 继承类。',
            '抽象类 abstract class 可含抽象方法；abstract 不能直接实例化。getter/setter 访问器、static 静态成员、override 关键字（TS 4.3+ 显式重写）都支持。TS 的 private 是编译期检查（运行时用 # 才是真正私有）。'
          ],
          code: `interface Drawable { draw(): void; }\n\nabstract class Shape implements Drawable {\n  constructor(protected name: string) {}\n  abstract area(): number;\n  draw(): void { console.log(\`画 \${this.name}\`); }\n}\n\nclass Circle extends Shape {\n  constructor(public radius: number) { super("圆"); }\n  area(): number { return Math.PI * this.radius ** 2; }\n}\n\nconst c = new Circle(2);\nconsole.log(c.area());\nc.draw();`,
          codeCaption: '类、可见性、抽象与实现接口',
          keyPoints: [
            '可见性 public/private/protected，readonly 只读。',
            '参数属性 constructor(public x: T) 简写声明赋值。',
            'implements 实现接口，extends 继承，abstract 抽象类。',
            'override 显式标记重写，# 字段是运行时真私有。'
          ]
        },
        {
          title: '第 11 章 · 模块与命名空间',
          body: [
            'TS 用 ES 模块：export 导出、import 导入。export type 只导出类型（编译后消失）。import type 只导入类型，避免运行时依赖。',
            '默认导出 export default 与命名导出并存。模块有独立作用域。tsconfig 的 module 选项指定模块格式（ESNext/CommonJS 等）。',
            '命名空间 namespace（内部模块）用于全局脚本组织，现代项目更推荐 ES 模块。Declare 声明文件 .d.ts 描述已有 JS 库的类型——@types 包提供大量库的类型定义。'
          ],
          code: `// math.ts\nexport interface Point { x: number; y: number }\nexport const add = (a: number, b: number): number => a + b;\nexport default function distance(p: Point): number {\n  return Math.hypot(p.x, p.y);\n}\n\n// main.ts\nimport distance, { add } from "./math";\nimport type { Point } from "./math";\n\nconst p: Point = { x: 3, y: 4 };\nconsole.log(add(1, 2), distance(p));\n\n/* 声明文件 .d.ts 描述 JS 库类型\n   npm install -D @types/xxx */`,
          codeCaption: 'export/import 与 import type',
          keyPoints: [
            'ES 模块 export/import，export type / import type 只处理类型。',
            '默认导出与命名导出并存，module 选项指定格式。',
            '.d.ts 声明文件描述 JS 库类型，@types 提供社区类型。',
            '现代项目推荐 ES 模块而非 namespace。'
          ]
        },
        {
          title: '第 12 章 · tsconfig 配置',
          body: [
            'tsconfig.json 是 TS 项目配置核心。compilerOptions 里 target（目标 JS 版本）、module（模块格式）、lib（可用的库）、outDir（输出目录）、rootDir（源码目录）、strict（严格模式总开关）。',
            'strict 是一组开关：noImplicitAny、strictNullChecks、strictFunctionTypes、strictPropertyInitialization 等。新建项目建议开启 strict，虽然初期报错多，但长期收益巨大。',
            'include/exclude 指定编译文件范围。esModuleInterop 改善 CommonJS 互操作，skipLibCheck 跳过声明文件检查加速编译。moduleResolution 指定模块解析策略。理解 tsconfig 是工程化的关键。'
          ],
          code: `{\n  "compilerOptions": {\n    "target": "ES2022",\n    "module": "ESNext",\n    "lib": ["ES2022", "DOM"],\n    "outDir": "./dist",\n    "rootDir": "./src",\n    "strict": true,\n    "noImplicitAny": true,\n    "strictNullChecks": true,\n    "esModuleInterop": true,\n    "skipLibCheck": true,\n    "moduleResolution": "bundler"\n  },\n  "include": ["src/**/*"],\n  "exclude": ["node_modules"]\n}`,
          codeCaption: '典型的 tsconfig.json',
          keyPoints: [
            'target/module/lib/outDir/rootDir 是常用编译选项。',
            'strict 总开关含 noImplicitAny、strictNullChecks 等。',
            'include/exclude 指定文件范围，esModuleInterop 改善互操作。',
            'skipLibCheck 加速编译，新项目建议开启 strict。'
          ]
        },
        {
          title: '第 13 章 · 异步、DOM 与 React',
          body: [
            'TS 完整支持 JS 的异步：Promise<T> 标注解析值的类型，async 函数返回 Promise<T>，await 得到 T。泛型 Promise.all 能推断出结果元组类型。',
            'DOM 操作中，document.querySelector 返回 Element | null，需要类型断言或非空检查。HTMLElement、HTMLInputElement 等具体类型提供精确提示。事件类型如 MouseEvent、KeyboardEvent。',
            'React + TS 是主流组合：组件 props 用接口或 type 定义，useState<T> 标注状态类型，泛型组件支持类型参数。类型让组件契约清晰、重构安全。'
          ],
          code: `// 异步\nasync function fetchUser(id: number): Promise<{ name: string }> {\n  const res = await fetch(\`/api/users/\${id}\`);\n  return res.json();\n}\n\n// DOM（类型断言）\nconst input = document.querySelector<HTMLInputElement>("#name")!;\nconsole.log(input.value);\n\n// React 组件 props（示意）\ninterface Props { title: string; count?: number }\nfunction Card({ title, count = 0 }: Props) {\n  return <h2>{title}: {count}</h2>;  // .tsx\n}`,
          codeCaption: 'Promise 泛型、DOM 断言与 React props',
          keyPoints: [
            'Promise<T> 标注解析值，async 返回 Promise，await 得到 T。',
            'DOM 查询返回可能 null，用泛型 querySelector<T> 或断言。',
            'React props 用接口定义，useState<T> 标注状态。',
            '类型让组件契约清晰、重构安全。'
          ]
        },
        {
          title: '第 14 章 · 综合实践与下一步',
          body: [
            '至此你已掌握 TypeScript 核心知识体系：基础类型 → 接口 → 联合与守卫 → 函数 → 泛型 → 断言 → 工具类型 → 类 → 模块 → tsconfig → 异步与框架。这是安全前端开发的坚实基础。',
            '接下来做真实项目：把一个 JS 项目逐步迁移到 TS（先 jsconfig、再 allowJs、逐个改 .ts），或新建一个带 strict 的 React/Node 项目。实践中会遇到具体类型问题，学会读编译错误、查类型定义。',
            'TS 生态持续演进（5.0 标准装饰器、const 类型参数）。想深入可研究：条件类型与类型体操、声明文件编写、泛型组件、性能优化。也可看看本站的 JavaScript——TS 正是它的类型化超集。编程能力终究靠不断写代码与解决问题。'
          ],
          code: `// 综合：类型安全的数据处理\ntype Result<T, E = Error> =\n  | { ok: true; value: T }\n  | { ok: false; error: E };\n\nfunction parse<T>(json: string, validator: (x: unknown) => x is T): Result<T> {\n  try {\n    const data: unknown = JSON.parse(json);\n    return validator(data)\n      ? { ok: true, value: data }\n      : { ok: false, error: new Error("校验失败") };\n  } catch (e) {\n    return { ok: false, error: e as Error };\n  }\n}\n\nconst isUser = (x: unknown): x is { name: string } =>\n  typeof x === "object" && x !== null && "name" in x;\n\nconst r = parse('{"name":"小明"}', isUser);\nif (r.ok) console.log(r.value.name);`,
          codeCaption: 'Result 类型与类型守卫综合示例',
          keyPoints: [
            '核心：类型 → 接口 → 联合守卫 → 泛型 → 工具类型 → 类 → 模块。',
            '迁移 JS 项目：allowJs 逐步改 .ts，开启 strict。',
            '学会读编译错误、查 .d.ts 类型定义。',
            '深入方向：类型体操、声明文件、泛型组件。'
          ]
        }
      ]
    }
  ]
});
