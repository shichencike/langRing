/* LangRings bundle —— 由 build.js 自动生成，请勿手动编辑 */
/* 源码见 languages/ 下各独立档案文件 */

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
  }
};


/* ===== 各语言档案 ===== */

/* --- assembly.js --- */
/* Assembly · 语言档案 */
LANG_REGISTRY.push({
  "id": "assembly",
  "name": "Assembly",
  "zhName": "汇编语言",
  "born": 1947,
  "creator": "—",
  "color": "#8b949e",
  "paradigm": "低级语言",
  "tagline": "人类与机器之间最早的助记符桥梁。",
  "flagship": false,
  "rings": [
    {
      "year": 1947,
      "version": "早期汇编器",
      "title": "助记符代替机器码",
      "desc": "用简短的助记符代替二进制指令，是编程语言的起点。"
    },
    {
      "year": "1970s",
      "version": "体系化",
      "title": "随 CPU 架构分化",
      "desc": "x86、ARM、MIPS 等架构各有自己的汇编方言。"
    }
  ],
  "influencedBy": [],
  "influences": [
    "c",
    "fortran"
  ],
  "tutorials": []
});

/* --- basic.js --- */
/* BASIC · 语言档案 */
LANG_REGISTRY.push({
  "id": "basic",
  "name": "BASIC",
  "zhName": "初学者通用符号指令码",
  "born": 1964,
  "creator": "Kemeny & Kurtz",
  "color": "#e3b341",
  "paradigm": "解释型 / 教学",
  "tagline": "为初学者设计，让编程走进大众。",
  "flagship": false,
  "rings": [
    {
      "year": 1964,
      "version": "BASIC",
      "title": "人人可学",
      "desc": "语法简单，配合分时系统，让编程走出实验室。"
    },
    {
      "year": 1991,
      "version": "Visual Basic",
      "title": "可视化革命",
      "desc": "微软将其变为事件驱动的可视化开发工具。"
    }
  ],
  "influencedBy": [
    "fortran",
    "cobol"
  ],
  "influences": [
    "visual-basic",
    "python"
  ],
  "tutorials": []
});

/* --- c.js --- */
/* ============================================================
   C · 语言档案（完整样板）
   三块内容：成长历史 rings / 影响谱系 lineage / 教程 tutorials
   事实依据：ISO/IEC 9899 各版本标准、cppreference C 语言历史
   ============================================================ */

LANG_REGISTRY.push({
  id: 'c',
  name: 'C',
  zhName: 'C 语言',
  born: 1972,
  creator: 'Dennis Ritchie',
  color: '#58a6ff',
  paradigm: '过程式 / 系统',
  tagline: '现代编程语言的源头活水，系统世界的通用语。',
  flagship: true,

  /* ---------- 第一块：成长历史（年轮） ---------- */
  rings: [
    {
      year: 1972,
      version: '诞生',
      title: '为重写 UNIX 而生',
      desc: 'Dennis Ritchie 在贝尔实验室创造 C，用于重写 UNIX 内核。它脱胎于 Ken Thompson 的 B 语言，兼具高级语言的表达力与接近汇编的底层控制力。'
    },
    {
      year: 1978,
      version: 'K&R C',
      title: '事实上的标准',
      desc: 'Brian Kernighan 与 Dennis Ritchie 合著《The C Programming Language》第一版，确立了早期 C 的规范，史称 K&R C。此时尚无正式标准，这本书就是标准。'
    },
    {
      year: 1989,
      version: 'ANSI C / C89',
      title: '第一个正式标准',
      desc: 'ANSI 发布 X3.159-1989 标准，首次统一各厂商实现差异，确立函数原型等特性。这是 C 语言史上最重要的里程碑。'
    },
    {
      year: 1990,
      version: 'C90',
      title: '成为国际标准',
      desc: 'C89 被 ISO 采纳为 ISO/IEC 9899:1990，即 C90，全球标准化。C89 与 C90 内容基本一致，只是发布机构不同。'
    },
    {
      year: 1995,
      version: 'C95',
      title: '增补修订',
      desc: 'ISO/IEC 9899/AMD1:1995，正式名称" Amendment 1"，主要加入双字符组（digraph）等少量改动，是对 C90 的小幅修订。'
    },
    {
      year: 1999,
      version: 'C99',
      title: '现代化的重要一步',
      desc: 'ISO/IEC 9899:1999。引入 // 单行注释、变长数组 VLA、inline、restrict、_Bool 与 stdbool.h、stdint.h 定长整数、long long、复数、指定初始化器、灵活数组成员、snprintf 等。'
    },
    {
      year: 2011,
      version: 'C11',
      title: '并发与泛型',
      desc: 'ISO/IEC 9899:2011。首次原生支持多线程（threads.h）与原子操作（stdatomic.h），引入 _Generic 泛型选择、_Static_assert 静态断言、对齐控制、匿名结构体/联合体；同时移除 gets()，并将 VLA 从强制改为可选特性。'
    },
    {
      year: 2018,
      version: 'C17 / C18',
      title: '缺陷修正版',
      desc: 'ISO/IEC 9899:2018（习惯称 C17，因定稿于 2017 年）。纯粹是 C11 的缺陷报告修正集，没有任何新的语言特性。'
    },
    {
      year: 2024,
      version: 'C23',
      title: '新时代标准',
      desc: 'ISO/IEC 9899:2024，2024 年 10 月 31 日正式发布。引入 nullptr、二进制字面量 0b、数字分隔符、_BitInt 位精确整数、constexpr、typeof、bool/true/false 关键字、[[attributes]]、#embed 等众多新特性。'
    }
  ],

  /* ---------- 第二块：影响谱系 ---------- */
  influencedBy: ['assembly', 'b', 'fortran'],
  influences: ['cpp', 'java', 'go', 'rust', 'python', 'javascript', 'csharp', 'objective-c'],

  /* ---------- 第三块：教程 ---------- */
  tutorials: [
    {
      title: 'C 语言入门：从 Hello World 开始',
      level: '入门',
      desc: '编译运行第一个 C 程序，理解预处理、编译、链接的完整流程。',
      code: `#include <stdio.h>\n\nint main(void) {\n    printf("Hello, LangRings!\\n");\n    return 0;\n}\n\n/* 编译：gcc -std=c17 hello.c -o hello */`,
      note: '建议在 C17 标准下编译入门程序，兼容性最好。'
    },
    {
      title: '指针与内存：C 的核心',
      level: '进阶',
      desc: '理解地址、指针运算、指针与数组的关系，这是掌握 C 的分水岭。',
      code: `#include <stdio.h>\n\nint main(void) {\n    int x = 42;\n    int *p = &x;      // p 指向 x 的地址\n    printf("值=%d 地址=%p\\n", *p, (void*)p);\n    *p = 100;          // 通过指针修改 x\n    printf("修改后 x=%d\\n", x);\n    return 0;\n}`,
      note: '指针是 C 最强大也最容易出错的部分，务必配合调试器观察内存。'
    },
    {
      title: 'C99 新特性实战',
      level: '中级',
      desc: '掌握 // 注释、for 循环内声明、stdint.h 定长整数、指定初始化器等日常必备特性。',
      code: `#include <stdio.h>\n#include <stdbool.h>\n#include <stdint.h>\n\nint main(void) {\n    bool flag = true;              // C99: _Bool / stdbool.h\n    uint32_t counter = 0;          // C99: 精确 32 位无符号整数\n    int arr[] = { [2] = 7, [0] = 1 };  // C99: 指定初始化器\n\n    for (int i = 0; i < 3; i++) {  // C99: 循环内声明\n        printf("%d ", arr[i]);\n    }\n    return 0;\n}\n\n/* 编译：gcc -std=c99 demo.c */`,
      note: '需要 -std=c99 或更高标准。MSVC 对 C99 支持有限，跨平台需注意。'
    },
    {
      title: 'C11 并发编程初探',
      level: '高级',
      desc: '使用 threads.h 创建线程、用 stdatomic.h 做原子操作，告别平台相关的线程库。',
      code: `#include <stdio.h>\n#include <threads.h>\n#include <stdatomic.h>\n\natomic_int counter = 0;\n\nint worker(void *arg) {\n    for (int i = 0; i < 100000; i++)\n        atomic_fetch_add(&counter, 1);\n    return 0;\n}\n\nint main(void) {\n    thrd_t t1, t2;\n    thrd_create(&t1, worker, NULL);\n    thrd_create(&t2, worker, NULL);\n    thrd_join(t1, NULL);\n    thrd_join(t2, NULL);\n    printf("counter = %d\\n", atomic_load(&counter));\n    return 0;\n}\n\n/* 编译：gcc -std=c11 demo.c -pthread */`,
      note: 'C11 线程库是可选的（__STDC_NO_THREADS__ 为 1 时不支持），GCC/Linux 下通常可用。'
    },
    {
      title: 'C23 新特性速览',
      level: '前沿',
      desc: '体验 nullptr、二进制字面量、数字分隔符、typeof、constexpr 等 C23 新特性。',
      code: `#include <stdio.h>\n\nint main(void) {\n    int mask = 0b1010'1010;   // C23: 二进制字面量 + 数字分隔符\n    int *p = nullptr;          // C23: 空指针常量\n    typeof(mask) copy = mask;  // C23: 类型推断\n\n    printf("mask = %d, p = %p\\n", copy, (void*)p);\n    return 0;\n}\n\n/* 编译：gcc -std=c23 demo.c（需 GCC 14+） */`,
      note: 'C23 编译器支持仍在推进：GCC 14 较完整，Clang 部分支持，MSVC 支持有限。'
    }
  ]
});

/* --- cobol.js --- */
/* COBOL · 语言档案 */
LANG_REGISTRY.push({
  "id": "cobol",
  "name": "COBOL",
  "zhName": "通用商业语言",
  "born": 1959,
  "creator": "Short Range Committee",
  "color": "#3fb950",
  "paradigm": "过程式 / 商业",
  "tagline": "为商业数据处理而生，至今仍在金融系统服役。",
  "flagship": false,
  "rings": [
    {
      "year": 1959,
      "version": "COBOL-60",
      "title": "商业数据标准",
      "desc": "面向商业数据处理，语法接近自然英语。"
    },
    {
      "year": 2002,
      "version": "COBOL 2002",
      "title": "面向对象",
      "desc": "加入面向对象与 XML 支持。"
    }
  ],
  "influencedBy": [
    "fortran"
  ],
  "influences": [
    "basic"
  ],
  "tutorials": []
});

/* --- cpp.js --- */
/* C++ · 语言档案 */
LANG_REGISTRY.push({
  "id": "cpp",
  "name": "C++",
  "zhName": "C Plus Plus",
  "born": 1983,
  "creator": "Bjarne Stroustrup",
  "color": "#f78166",
  "paradigm": "多范式 / 系统",
  "tagline": "在 C 之上加入面向对象与泛型，兼容并包。",
  "flagship": false,
  "rings": [
    {
      "year": 1983,
      "version": "C with Classes",
      "title": "带类的 C",
      "desc": "Bjarne Stroustrup 在 C 基础上引入类与对象，后更名为 C++。"
    },
    {
      "year": 1998,
      "version": "C++98",
      "title": "第一个标准",
      "desc": "首个 ISO 标准，STL 成为标准库核心。"
    },
    {
      "year": 2011,
      "version": "C++11",
      "title": "现代 C++ 开端",
      "desc": "引入智能指针、lambda、右值引用、auto、多线程等，被称为\"现代 C++\"的起点。"
    },
    {
      "year": 2020,
      "version": "C++20",
      "title": "四大特性",
      "desc": "概念 Concepts、范围 Ranges、协程 Coroutines、模块 Modules 落地。"
    },
    {
      "year": 2023,
      "version": "C++23",
      "title": "持续演进",
      "desc": "进一步完善范围、推出 std::print 等。"
    }
  ],
  "influencedBy": [
    "c"
  ],
  "influences": [
    "java",
    "c-sharp",
    "rust",
    "go"
  ],
  "tutorials": []
});

/* --- csharp.js --- */
/* C# · 语言档案 */
LANG_REGISTRY.push({
  "id": "csharp",
  "name": "C#",
  "zhName": "C Sharp",
  "born": 2000,
  "creator": "Microsoft",
  "color": "#9b4f96",
  "paradigm": "面向对象 / 多范式",
  "tagline": "微软 .NET 生态的核心语言。",
  "flagship": false,
  "rings": [
    {
      "year": 2000,
      "version": "C# 1.0",
      "title": "诞生",
      "desc": "微软为 .NET 平台设计，融合 C++ 的强大与 Visual Basic 的易用。"
    },
    {
      "year": 2005,
      "version": "C# 2.0",
      "title": "泛型",
      "desc": "引入泛型、匿名方法、迭代器。"
    },
    {
      "year": 2007,
      "version": "C# 3.0",
      "title": "LINQ",
      "desc": "引入 LINQ、lambda、匿名类型，语言声明式能力增强。"
    },
    {
      "year": "2010s",
      "version": "持续演进",
      "title": "跨平台",
      "desc": ".NET Core 让 C# 走向跨平台与云原生。"
    }
  ],
  "influencedBy": [
    "c",
    "cpp",
    "java"
  ],
  "influences": [],
  "tutorials": []
});

/* --- fortran.js --- */
/* Fortran · 语言档案 */
LANG_REGISTRY.push({
  "id": "fortran",
  "name": "Fortran",
  "zhName": "公式翻译语言",
  "born": 1957,
  "creator": "John Backus",
  "color": "#7c5cff",
  "paradigm": "过程式 / 科学计算",
  "tagline": "第一个被广泛使用的高级语言，为科学计算而生。",
  "flagship": false,
  "rings": [
    {
      "year": 1957,
      "version": "FORTRAN I",
      "title": "公式直接翻译",
      "desc": "让数学公式可以直接写成代码，由编译器翻译为机器指令。"
    },
    {
      "year": 1977,
      "version": "FORTRAN 77",
      "title": "结构化扩展",
      "desc": "成为数十年来科学计算事实上的标准。"
    },
    {
      "year": 2003,
      "version": "Fortran 2003",
      "title": "面向对象支持",
      "desc": "引入面向对象、泛型等现代特性。"
    }
  ],
  "influencedBy": [
    "assembly"
  ],
  "influences": [
    "basic",
    "c",
    "cobol"
  ],
  "tutorials": []
});

/* --- go.js --- */
/* Go · 语言档案 */
LANG_REGISTRY.push({
  "id": "go",
  "name": "Go",
  "zhName": "Golang",
  "born": 2009,
  "creator": "Google",
  "color": "#00add8",
  "paradigm": "过程式 / 并发",
  "tagline": "为多核与云原生而生的简洁系统语言。",
  "flagship": false,
  "rings": [
    {
      "year": 2009,
      "version": "诞生",
      "title": "解决大型工程痛点",
      "desc": "Google 为应对大规模软件工程而设计，强调简洁、快速编译与原生并发。"
    },
    {
      "year": 2012,
      "version": "Go 1.0",
      "title": "第一个稳定版",
      "desc": "发布 1.0，确立兼容性承诺。"
    },
    {
      "year": "2020s",
      "version": "云原生基石",
      "title": "容器时代",
      "desc": "Docker、Kubernetes 等云原生基础设施大量使用 Go，成为云原生首选语言。"
    }
  ],
  "influencedBy": [
    "c",
    "cpp",
    "python"
  ],
  "influences": [],
  "tutorials": []
});

/* --- java.js --- */
/* Java · 语言档案 */
LANG_REGISTRY.push({
  "id": "java",
  "name": "Java",
  "zhName": "Java",
  "born": 1995,
  "creator": "James Gosling / Sun",
  "color": "#e76f00",
  "paradigm": "面向对象 / 跨平台",
  "tagline": "一次编写，处处运行。",
  "flagship": false,
  "rings": [
    {
      "year": 1995,
      "version": "Java 1.0",
      "title": "跨平台承诺",
      "desc": "Sun 发布 Java，依托 JVM 实现\"一次编写，处处运行\"。"
    },
    {
      "year": 2004,
      "version": "Java 5",
      "title": "泛型与注解",
      "desc": "引入泛型、注解、增强 for 循环、自动装箱。"
    },
    {
      "year": 2014,
      "version": "Java 8",
      "title": "函数式转向",
      "desc": "引入 Lambda、Stream API、新的日期时间 API，是至今最广泛使用的版本。"
    },
    {
      "year": 2023,
      "version": "Java 21",
      "title": "虚拟线程",
      "desc": "引入虚拟线程（协程），大幅提升并发能力。"
    }
  ],
  "influencedBy": [
    "c",
    "cpp",
    "smalltalk"
  ],
  "influences": [
    "c-sharp",
    "kotlin",
    "scala",
    "javascript"
  ],
  "tutorials": []
});

/* --- javascript.js --- */
/* JavaScript · 语言档案 */
LANG_REGISTRY.push({
  "id": "javascript",
  "name": "JavaScript",
  "zhName": "JavaScript",
  "born": 1995,
  "creator": "Brendan Eich",
  "color": "#f7df1e",
  "paradigm": "脚本 / 动态",
  "tagline": "从网页小脚本到统治前后端。",
  "flagship": false,
  "rings": [
    {
      "year": 1995,
      "version": "诞生",
      "title": "10 天写出的语言",
      "desc": "Brendan Eich 在网景用 10 天设计出 LiveScript，后改名 JavaScript。"
    },
    {
      "year": 1997,
      "version": "ECMAScript",
      "title": "标准化",
      "desc": "由 ECMA 国际标准化，形成 ECMAScript 规范。"
    },
    {
      "year": 2015,
      "version": "ES6 / ES2015",
      "title": "现代 JavaScript",
      "desc": "引入 let/const、箭头函数、class、模块、Promise，现代化程度大幅提升。"
    },
    {
      "year": "2009s",
      "version": "Node.js",
      "title": "登上服务端",
      "desc": "Node.js 让 JavaScript 走出浏览器，进入服务端与工具链。"
    }
  ],
  "influencedBy": [
    "c",
    "lisp",
    "java",
    "python"
  ],
  "influences": [
    "typescript",
    "coffee-script"
  ],
  "tutorials": []
});

/* --- lisp.js --- */
/* Lisp · 语言档案 */
LANG_REGISTRY.push({
  "id": "lisp",
  "name": "Lisp",
  "zhName": "列表处理语言",
  "born": 1958,
  "creator": "John McCarthy",
  "color": "#ff6b9d",
  "paradigm": "函数式",
  "tagline": "函数式编程的活化石，代码即数据。",
  "flagship": false,
  "rings": [
    {
      "year": 1958,
      "version": "Lisp 1",
      "title": "递归与列表",
      "desc": "引入递归、动态数据结构和垃圾回收的雏形。"
    },
    {
      "year": 1975,
      "version": "Scheme",
      "title": "极简方言",
      "desc": "以最小的语言核心著称，影响后续函数式语言。"
    },
    {
      "year": "1990s",
      "version": "Common Lisp",
      "title": "标准化尝试",
      "desc": "整合众多方言，成为通用 Lisp 的事实标准。"
    }
  ],
  "influencedBy": [],
  "influences": [
    "scheme",
    "clojure",
    "python",
    "javascript"
  ],
  "tutorials": []
});

/* --- php.js --- */
/* PHP · 语言档案 */
LANG_REGISTRY.push({
  "id": "php",
  "name": "PHP",
  "zhName": "PHP",
  "born": 1995,
  "creator": "Rasmus Lerdorf",
  "color": "#777bb4",
  "paradigm": "脚本 / Web",
  "tagline": "为 Web 而生的服务器端脚本语言。",
  "flagship": false,
  "rings": [
    {
      "year": 1995,
      "version": "Personal Home Page",
      "title": "诞生",
      "desc": "Rasmus Lerdorf 为管理个人主页编写的工具集。"
    },
    {
      "year": 2000,
      "version": "PHP 4",
      "title": "Zend 引擎",
      "desc": "引入 Zend 引擎，性能和架构大幅提升。"
    },
    {
      "year": 2004,
      "version": "PHP 5",
      "title": "面向对象强化",
      "desc": "完善面向对象模型、PDO 数据库抽象层。"
    },
    {
      "year": 2015,
      "version": "PHP 7",
      "title": "性能飞跃",
      "desc": "全面重写 Zend 引擎，性能提升一倍以上。"
    }
  ],
  "influencedBy": [
    "c",
    "perl"
  ],
  "influences": [],
  "tutorials": []
});

/* --- python.js --- */
/* Python · 语言档案 */
LANG_REGISTRY.push({
  "id": "python",
  "name": "Python",
  "zhName": "Python",
  "born": 1991,
  "creator": "Guido van Rossum",
  "color": "#4b8bbe",
  "paradigm": "解释型 / 多范式",
  "tagline": "代码即伪代码，简洁之道的代表。",
  "flagship": false,
  "rings": [
    {
      "year": 1991,
      "version": "Python 0.9",
      "title": "诞生",
      "desc": "Guido van Rossum 发布首个公开版本，强调可读性与简洁语法。"
    },
    {
      "year": 2000,
      "version": "Python 2.0",
      "title": "走向成熟",
      "desc": "引入列表推导、垃圾回收机制，生态快速扩张。"
    },
    {
      "year": 2008,
      "version": "Python 3.0",
      "title": "破坏性升级",
      "desc": "不兼容 Python 2，修正语言设计缺陷，逐步成为主流。"
    },
    {
      "year": "2020s",
      "version": "AI 时代",
      "title": "数据科学与 AI 宠儿",
      "desc": "凭借 NumPy、PyTorch 等生态，成为机器学习与数据科学的首选语言。"
    }
  ],
  "influencedBy": [
    "c",
    "lisp",
    "basic",
    "abc"
  ],
  "influences": [
    "javascript",
    "go",
    "rust"
  ],
  "tutorials": []
});

/* --- rust.js --- */
/* Rust · 语言档案 */
LANG_REGISTRY.push({
  "id": "rust",
  "name": "Rust",
  "zhName": "Rust",
  "born": 2010,
  "creator": "Mozilla",
  "color": "#dea584",
  "paradigm": "系统 / 内存安全",
  "tagline": "不靠垃圾回收也能保证内存安全。",
  "flagship": false,
  "rings": [
    {
      "year": 2010,
      "version": "诞生",
      "title": "Graydon Hoare 的项目",
      "desc": "最初为 Mozilla 的个人项目，目标是安全、并发、实用的系统语言。"
    },
    {
      "year": 2015,
      "version": "Rust 1.0",
      "title": "第一个稳定版",
      "desc": "发布 1.0，所有权系统、借用检查器成为其核心特色。"
    },
    {
      "year": 2021,
      "version": "Rust 1.56",
      "title": "Edition 2021",
      "desc": "语言版本化机制成熟，生态持续壮大。"
    },
    {
      "year": "2020s",
      "version": "系统新宠",
      "title": "重写基础设施",
      "desc": "被 Linux 内核、Firefox、众多基础设施项目采用。"
    }
  ],
  "influencedBy": [
    "c",
    "cpp",
    "lisp"
  ],
  "influences": [],
  "tutorials": []
});

/* --- swift.js --- */
/* Swift · 语言档案 */
LANG_REGISTRY.push({
  "id": "swift",
  "name": "Swift",
  "zhName": "Swift",
  "born": 2014,
  "creator": "Apple",
  "color": "#f05138",
  "paradigm": "多范式 / 移动",
  "tagline": "苹果生态的现代语言，替代 Objective-C。",
  "flagship": false,
  "rings": [
    {
      "year": 2014,
      "version": "诞生",
      "title": "替代 Objective-C",
      "desc": "苹果发布 Swift，兼具编译型语言的性能与脚本语言的灵活。"
    },
    {
      "year": 2015,
      "version": "Swift 2",
      "title": "开源",
      "desc": "苹果将 Swift 开源，走向跨平台。"
    },
    {
      "year": 2019,
      "version": "Swift 5",
      "title": "ABI 稳定",
      "desc": "实现 ABI 稳定，语言趋于成熟。"
    }
  ],
  "influencedBy": [
    "c",
    "objective-c",
    "python",
    "rust"
  ],
  "influences": [],
  "tutorials": []
});

/* --- typescript.js --- */
/* TypeScript · 语言档案 */
LANG_REGISTRY.push({
  "id": "typescript",
  "name": "TypeScript",
  "zhName": "TypeScript",
  "born": 2012,
  "creator": "Microsoft",
  "color": "#3178c6",
  "paradigm": "脚本 / 静态类型",
  "tagline": "给 JavaScript 加上类型系统。",
  "flagship": false,
  "rings": [
    {
      "year": 2012,
      "version": "诞生",
      "title": "JS 的超集",
      "desc": "微软发布 TypeScript，作为 JavaScript 的超集，提供可选的静态类型。"
    },
    {
      "year": "2010s",
      "version": "生态扩张",
      "title": "前端工程化标配",
      "desc": "被 Angular、Vue 3 等框架广泛采用，成为大型前端项目的首选。"
    },
    {
      "year": "2020s",
      "version": "主流化",
      "title": "事实标准",
      "desc": "大量新项目默认使用 TypeScript。"
    }
  ],
  "influencedBy": [
    "javascript"
  ],
  "influences": [],
  "tutorials": []
});


/* ===== 按诞生年份排序 ===== */
LANG_REGISTRY.sort((a, b) => {
  const ya = parseInt(a.born, 10), yb = parseInt(b.born, 10);
  return ya - yb;
});

var LANGUAGES = LANG_REGISTRY;
