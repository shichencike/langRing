/* Python · 语言档案（已校准）
   依据：Python 官方发布史、PEP 文档、Wikiwand Python 词条 */
LANG_REGISTRY.push({
  id: 'python',
  name: 'Python',
  zhName: 'Python',
  born: 1991,
  creator: 'Guido van Rossum',
  color: '#4b8bbe',
  paradigm: '解释型 / 多范式',
  tagline: '代码即伪代码，简洁之道的代表。',
  flagship: false,

  rings: [
    {
      year: 1989,
      version: '构思',
      title: '圣诞节的消遣项目',
      desc: 'Guido van Rossum 在荷兰 CWI 于 1989 年底发起，作为 ABC 教学语言的继承者，名字取自喜剧团体 Monty Python。'
    },
    {
      year: 1991,
      version: 'Python 0.9',
      title: '首个公开版本',
      desc: '发布 0.9.0，已具备类、函数、异常处理、列表与字典等核心特性，强调代码可读性。'
    },
    {
      year: 1994,
      version: 'Python 1.0',
      title: '第一个正式版',
      desc: '加入 lambda、map、filter、reduce 等函数式工具。'
    },
    {
      year: 2000,
      version: 'Python 2.0',
      title: '走向成熟',
      desc: '2000 年 10 月发布，引入列表推导式与更完善的垃圾回收，生态快速扩张，成为最流行的 2.x 系列。'
    },
    {
      year: 2008,
      version: 'Python 3.0',
      title: '破坏性的重大重构',
      desc: '2008 年 12 月发布，放弃向后兼容，统一字符串为 Unicode、修正语言设计缺陷。迁移阵痛期漫长，Python 2.7 支持延至 2020 年。'
    },
    {
      year: 2015,
      version: 'Python 3.5',
      title: '异步编程',
      desc: '引入 async/await 语法的原生协程，类型提示（typing）也在这一时期成型。'
    },
    {
      year: 2016,
      version: 'Python 3.6',
      title: 'f-string',
      desc: '引入 f-string 格式化字符串与变量注解，语法更加简洁。'
    },
    {
      year: 2019,
      version: 'Python 3.8',
      title: '海象运算符',
      desc: '引入赋值表达式 :=（海象运算符），并加入位置限定参数语法。'
    },
    {
      year: 2021,
      version: 'Python 3.10',
      title: '结构化模式匹配',
      desc: '引入 match/case 结构化模式匹配，并带来更精确的错误提示。'
    },
    {
      year: 2022,
      version: 'Python 3.11',
      title: '性能飞跃',
      desc: 'CPython 官方实现提速 10%–60%，引入异常组（ExceptionGroup）等特性。'
    },
    {
      year: 2023,
      version: 'Python 3.12',
      title: '类型系统进化',
      desc: '引入类型参数语法与 type 语句，f-string 支持嵌套引号，并清理过时模块。'
    },
    {
      year: 2024,
      version: 'Python 3.13',
      title: '自由线程实验',
      desc: '升级交互式解释器（REPL），实验性支持无 GIL 的自由线程模式与即时编译（JIT）。'
    }
  ],

  influencedBy: ['abc', 'c', 'lisp', 'modula-3'],
  influences: ['javascript', 'go', 'rust', 'ruby'],

  tutorials: [
    {
      title: 'Python 入门：从 Hello World 开始',
      level: '入门',
      desc: '用 Python 3 写第一个程序，感受"代码即伪代码"的简洁。',
      code: `name = "LangRings"\nprint(f"Hello, {name}!")` ,
      note: '所有新项目请使用 Python 3，Python 2 已于 2020 年停止支持。'
    },
    {
      title: '列表推导式：Pythonic 的核心',
      level: '中级',
      desc: '用推导式简洁地生成列表、字典与集合，这是 Python 最具辨识度的语法。',
      code: `numbers = range(10)\nsquares = [n * n for n in numbers if n % 2 == 0]\nprint(squares)  # [0, 4, 16, 36, 64]\n\n# 字典推导式\nlookup = {n: n * n for n in range(5)}\nprint(lookup)  # {0: 0, 1: 1, 2: 4, 3: 9, 4: 16}`,
      note: '推导式自 Python 2.0 引入，是写出 Pythonic 代码的基本功。'
    },
    {
      title: 'f-string 格式化字符串',
      level: '入门',
      desc: '用 f-string 优雅地拼接字符串，自 Python 3.6 起可用。',
      code: `name = "LangRings"\nversion = 3.12\nprint(f"{name} 运行在 Python {version}") \n\n# 格式化数字\np = 3.14159\nprint(f"π ≈ {p:.2f}")  # π ≈ 3.14`,
      note: 'f-string 需要 Python 3.6+，是官方推荐的字符串格式化方式。'
    },
    {
      title: '异步编程：async/await',
      level: '高级',
      desc: '用协程编写高并发的 I/O 密集型程序，自 Python 3.5 起原生支持。',
      code: `import asyncio\n\nasync def fetch(name, delay):\n    await asyncio.sleep(delay)\n    return f"{name} 完成"\n\nasync def main():\n    results = await asyncio.gather(\n        fetch("任务A", 1),\n        fetch("任务B", 2),\n    )\n    print(*results, sep="\\n")\n\nasyncio.run(main())`,
      note: 'async/await 自 Python 3.5 引入，3.7 起成为正式关键字。'
    },
    {
      title: '结构化模式匹配 match/case',
      level: '进阶',
      desc: '用 Python 3.10 引入的 match/case 写出清晰的多分支逻辑。',
      code: `def describe(value):\n    match value:\n        case 0:\n            return "零"\n        case [x, y]:\n            return f"两个元素: {x}, {y}"\n        case {"name": n}:\n            return f"名字是 {n}"\n        case _:\n            return "其他"\n\nprint(describe([1, 2]))  # 两个元素: 1, 2`,
      note: '结构化模式匹配需要 Python 3.10+，可对列表、字典等结构进行解构匹配。'
    }
  ]
});
