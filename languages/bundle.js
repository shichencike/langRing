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
/* C++ · 语言档案（已校准）
   依据：ISO/IEC 14882 各版本、cppreference C++ 历史
   注意：C++23 正式编号为 ISO/IEC 14882:2024（2023 年定稿） */
LANG_REGISTRY.push({
  id: 'cpp',
  name: 'C++',
  zhName: 'C Plus Plus',
  born: 1983,
  creator: 'Bjarne Stroustrup',
  color: '#f78166',
  paradigm: '多范式 / 系统',
  tagline: '在 C 之上加入面向对象与泛型，兼容并包。',
  flagship: false,

  rings: [
    {
      year: 1979,
      version: 'C with Classes',
      title: '带类的 C 萌芽',
      desc: 'Bjarne Stroustrup 在贝尔实验室开始开发"C with Classes"，在 C 基础上引入类，这是 C++ 的雏形。'
    },
    {
      year: 1983,
      version: '命名 C++',
      title: '正式得名',
      desc: '语言被正式命名为 C++（"++"是 C 的自增运算符，寓意"比 C 更进一步"）。此时加入虚函数、运算符重载等特性。'
    },
    {
      year: 1998,
      version: 'C++98',
      title: '第一个国际标准',
      desc: 'ISO/IEC 14882:1998，首个 C++ 国际标准。确立类、继承、模板、异常、命名空间与 STL（容器/迭代器/算法）。'
    },
    {
      year: 2003,
      version: 'C++03',
      title: '缺陷修订',
      desc: 'ISO/IEC 14882:2003，即技术勘误 TC1。无新语言特性，主要修正缺陷并明确值初始化、vector 连续存储等语义。'
    },
    {
      year: 2011,
      version: 'C++11',
      title: '现代 C++ 的起点',
      desc: 'ISO/IEC 14882:2011，被 Bjarne 称为"一门新语言"。引入 auto/decltype、右值引用与移动语义、lambda、智能指针、nullptr、constexpr、范围 for、原生多线程内存模型。'
    },
    {
      year: 2014,
      version: 'C++14',
      title: '增量完善',
      desc: 'ISO/IEC 14882:2014，C++11 的补充。引入泛型 lambda、返回类型推导、std::make_unique、放宽的 constexpr、二进制字面量。'
    },
    {
      year: 2017,
      version: 'C++17',
      title: '库大幅扩充',
      desc: 'ISO/IEC 14882:2017。引入结构化绑定、if constexpr、std::optional/variant/string_view、std::filesystem、折叠表达式、并行算法。'
    },
    {
      year: 2020,
      version: 'C++20',
      title: '四大特性',
      desc: 'ISO/IEC 14882:2020，范式级更新。落地 Concepts（概念）、Ranges（范围）、Coroutines（协程）、Modules（模块），另有 std::span、三路比较运算符 <=>。'
    },
    {
      year: 2024,
      version: 'C++23',
      title: '打磨与补全',
      desc: 'ISO/IEC 14882:2024（2023 年定稿，2024 年正式发布）。引入 std::expected、std::print/println、std::flat_map、显式对象形参（this 推导）等。'
    },
    {
      year: 2026,
      version: 'C++26（制定中）',
      title: '下一代标准',
      desc: '正在制定，预计 2026 年发布。方向包括静态反射、契约（Contracts）、执行模型与更多并发支持。'
    }
  ],

  influencedBy: ['c', 'smalltalk', 'simula'],
  influences: ['java', 'csharp', 'rust', 'go', 'd'],

  tutorials: [
    {
      title: '现代 C++ 入门：从 Hello World 开始',
      level: '入门',
      desc: '用 C++11 起的现代写法写第一个程序，理解 iostream 与编译流程。',
      code: `#include <iostream>\n#include <string>\n\nint main() {\n    std::string name = "LangRings";\n    std::cout << "Hello, " << name << "!\\n";\n    return 0;\n}\n\n/* 编译：g++ -std=c++17 hello.cpp -o hello */`,
      note: '建议从 C++17 起步，这是目前工程界的主流基线。'
    },
    {
      title: 'RAII 与智能指针：告别手动 delete',
      level: '进阶',
      desc: '理解 RAII（资源获取即初始化），用 unique_ptr / shared_ptr 自动管理内存。',
      code: `#include <memory>\n#include <iostream>\n\nstruct Connection {\n    Connection()  { std::cout << "连接已建立\\n"; }\n    ~Connection() { std::cout << "连接已释放\\n"; }\n};\n\nint main() {\n    auto conn = std::make_unique<Connection>();\n    // 离开作用域自动析构，无需手动 delete\n    return 0;\n}\n\n/* 编译：g++ -std=c++14 demo.cpp */`,
      note: 'RAII 是 C++ 资源管理的核心思想，`make_unique` 需要 C++14。'
    },
    {
      title: 'STL 容器与算法',
      level: '中级',
      desc: '掌握 vector、map 等容器，配合标准算法写出简洁高效的代码。',
      code: `#include <vector>\n#include <algorithm>\n#include <iostream>\n\nint main() {\n    std::vector<int> v{5, 2, 9, 1};\n    std::sort(v.begin(), v.end());\n    for (int x : v) std::cout << x << ' ';\n    // 输出：1 2 5 9\n    return 0;\n}`,
      note: '优先使用标准算法而非手写循环，配合范围 for（C++11）更易读。'
    },
    {
      title: 'C++20 Concepts 与 Ranges',
      level: '前沿',
      desc: '用 Concepts 约束模板、用 Ranges 组合式处理序列，体验现代 C++ 的表达力。',
      code: `#include <ranges>\n#include <vector>\n#include <iostream>\n\nint main() {\n    std::vector<int> v{1, 2, 3, 4, 5, 6};\n    auto evens = v | std::views::filter([](int n){ return n % 2 == 0; })\n                   | std::views::transform([](int n){ return n * n; });\n    for (int x : evens) std::cout << x << ' ';  // 4 16 36\n    return 0;\n}\n\n/* 编译：g++ -std=c++20 demo.cpp */`,
      note: 'Ranges 是惰性求值的视图，需要 C++20 及支持该特性的编译器。'
    }
  ]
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
