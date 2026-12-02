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
/* Go · 语言档案（已校准）
   依据：go.dev 官方 Release History、Go 语言发展史资料 */
LANG_REGISTRY.push({
  id: 'go',
  name: 'Go',
  zhName: 'Golang',
  born: 2009,
  creator: 'Rob Pike / Ken Thompson / Robert Griesemer',
  color: '#00add8',
  paradigm: '过程式 / 并发',
  tagline: '为多核与云原生而生的简洁系统语言。',
  flagship: false,

  rings: [
    {
      year: 2007,
      version: '内部立项',
      title: '为解决 C++ 痛点而生',
      desc: 'Rob Pike、Ken Thompson 与 Robert Griesemer 在 Google 启动设计，目标是快速编译、原生并发、依赖管理简洁，应对多核与大规模分布式系统。'
    },
    {
      year: 2009,
      version: '开源',
      title: '正式公开',
      desc: '2009 年 11 月 10 日以 BSD 许可证开源，确立 goroutine、channel、defer 与垃圾回收四大基石。'
    },
    {
      year: 2012,
      version: 'Go 1.0',
      title: '第一个稳定版',
      desc: '2012 年 3 月 28 日发布 Go 1，冻结语法与核心 API，确立"向后兼容"承诺——为 Go 1 编写的程序应能在未来版本继续编译运行。'
    },
    {
      year: 2015,
      version: 'Go 1.5',
      title: '运行时重写',
      desc: '2015 年 8 月发布，运行时完全用 Go 重写（仅保留约 1% 汇编），垃圾回收升级为并发标记清除，STW 停顿从数百毫秒降至 100 微秒以下。'
    },
    {
      year: 2018,
      version: 'Go 1.11',
      title: '模块系统',
      desc: '引入 Go modules（go mod），终结 GOPATH 时代，依赖版本可精确锁定；同时加入 WebAssembly 支持。'
    },
    {
      year: 2022,
      version: 'Go 1.18',
      title: '泛型落地',
      desc: '2022 年 3 月发布，引入类型参数与约束（type parameters & constraints），显著增强库的抽象能力。'
    },
    {
      year: 2020,
      version: '云原生基石',
      title: '容器时代的主导语言',
      desc: 'Docker、Kubernetes、etcd、Prometheus、Terraform 等云原生基础设施大量采用 Go，CNCF 报告显示超八成生产级云原生项目使用 Go。'
    }
  ],

  influencedBy: ['c', 'cpp', 'newsqueak', 'limbo'],
  influences: [],

  tutorials: [
    {
      title: 'Go 入门：第一个程序',
      level: '入门',
      desc: '写 Hello World，理解包、函数与 go run。',
      code: `package main\n\nimport "fmt"\n\nfunc main() {\n    fmt.Println("Hello, LangRings!")\n}\n\n/* 运行：go run hello.go */`,
      note: 'Go 用包（package）组织代码，main 包的可执行入口是 main 函数。'
    },
    {
      title: 'goroutine 与 channel 并发',
      level: '进阶',
      desc: '用 goroutine 启动轻量线程、channel 在协程间通信，这是 Go 的招牌特性。',
      code: `package main\n\nimport "fmt"\n\nfunc worker(id int, ch chan<- string) {\n    ch <- fmt.Sprintf("worker %d 完成", id)\n}\n\nfunc main() {\n    ch := make(chan string, 3)\n    for i := 1; i <= 3; i++ {\n        go worker(i, ch)\n    }\n    for i := 0; i < 3; i++ {\n        fmt.Println(<-ch)\n    }\n}`,
      note: 'goroutine 由 Go 运行时调度，远比系统线程轻量；channel 保证通信安全。'
    },
    {
      title: 'defer 资源释放',
      level: '中级',
      desc: '用 defer 延迟执行清理逻辑，确保文件、连接等资源被正确释放。',
      code: `package main\n\nimport (\n    "fmt"\n    "os"\n)\n\nfunc main() {\n    f, err := os.Open("data.txt")\n    if err != nil { return }\n    defer f.Close()  // 函数返回前自动执行\n\n    fmt.Println("文件已打开")\n    // 无论何时返回，Close 都会被调用\n}`,
      note: 'defer 后进先出（LIFO）执行，常用于成对的资源获取/释放。'
    },
    {
      title: 'Go 泛型（1.18+）',
      level: '前沿',
      desc: '用类型参数编写可复用的通用函数，体验 Go 1.18 引入的泛型。',
      code: `package main\n\nimport "fmt"\n\n// T 必须支持 ~int | ~float64\nfunc Sum[T ~int | ~float64](xs []T) T {\n    var total T\n    for _, x := range xs {\n        total += x\n    }\n    return total\n}\n\nfunc main() {\n    fmt.Println(Sum([]int{1, 2, 3}))       // 6\n    fmt.Println(Sum([]float64{1.5, 2.5}))  // 4\n}`,
      note: '泛型自 Go 1.18 引入，[T ~int | ~float64] 是类型约束的语法。'
    }
  ]
});

/* --- java.js --- */
/* Java · 语言档案（已校准）
   依据：Oracle JDK Release Support Roadmap、Wikipedia Java version history
   注意：Java 1.0 于 1995 年发布，GA 日期 1996-01-23 */
LANG_REGISTRY.push({
  id: 'java',
  name: 'Java',
  zhName: 'Java',
  born: 1995,
  creator: 'James Gosling / Sun Microsystems',
  color: '#e76f00',
  paradigm: '面向对象 / 跨平台',
  tagline: '一次编写，处处运行。',
  flagship: false,

  rings: [
    {
      year: 1990,
      version: 'Green Project',
      title: '为机顶盒而生',
      desc: 'James Gosling 等人在 Sun 启动 Green Project，最初为交互式电视设计，语言原名 Oak（橡树），后因商标问题改名 Java。'
    },
    {
      year: 1995,
      version: 'Java 1.0',
      title: '跨平台承诺',
      desc: 'Sun 正式发布 Java，依托 JVM 字节码实现"一次编写，处处运行"。GA 日期为 1996 年 1 月 23 日。'
    },
    {
      year: 2004,
      version: 'Java 5',
      title: '语言特性飞跃',
      desc: '代号 Tiger，引入泛型、注解、枚举、增强 for 循环、自动装箱/拆箱、可变参数，是早期最重要的语言升级。'
    },
    {
      year: 2006,
      version: 'Java 6',
      title: '开源',
      desc: 'Sun 宣布将 Java 开源，建立 OpenJDK 项目（GPL v2），为 Java 的长期发展奠定基础。'
    },
    {
      year: 2011,
      version: 'Java 7',
      title: '实用性改进',
      desc: '引入 try-with-resources、String switch、菱形运算符 <>、NIO.2 新文件 I/O。'
    },
    {
      year: 2014,
      version: 'Java 8 (LTS)',
      title: '函数式转向',
      desc: '引入 Lambda 表达式、Stream API、函数式接口、新的日期时间 API（java.time）。至今仍是使用最广泛的版本。'
    },
    {
      year: 2017,
      version: 'Java 9',
      title: '模块化',
      desc: '引入 JPMS 模块系统（Project Jigsaw）、JShell 交互式 REPL。此后 Oracle 改为每六个月发布一次。'
    },
    {
      year: 2018,
      version: 'Java 11 (LTS)',
      title: '新 HTTP 客户端',
      desc: '引入新的 HTTP Client、局部变量类型推断 var（Java 10 起）、移除 Java EE 与 CORBA 模块，确立 LTS 策略。'
    },
    {
      year: 2021,
      version: 'Java 17 (LTS)',
      title: '现代语言特性',
      desc: '引入 sealed classes（密封类）、record（记录类，Java 16 起）、switch 模式匹配等，是当前的长期支持版本。'
    },
    {
      year: 2023,
      version: 'Java 21 (LTS)',
      title: '虚拟线程',
      desc: '引入虚拟线程（Project Loom），大幅提升并发能力；另有结构化并发（预览）、switch 模式匹配正式化。'
    },
    {
      year: 2025,
      version: 'Java 25 (LTS)',
      title: '持续演进',
      desc: '进一步完善 Project Loom（虚拟线程）、Panama（外部函数接口）、Valhalla（值类型），强化高并发性能。'
    }
  ],

  influencedBy: ['cpp', 'smalltalk', 'objective-c'],
  influences: ['csharp', 'kotlin', 'scala', 'javascript', 'groovy'],

  tutorials: [
    {
      title: 'Java 入门：第一个程序',
      level: '入门',
      desc: '写一个 Hello World，理解类、main 方法与编译运行流程。',
      code: `public class Hello {\n    public static void main(String[] args) {\n        System.out.println("Hello, LangRings!");\n    }\n}\n\n/* 编译运行：javac Hello.java && java Hello */`,
      note: '类名必须与文件名一致；从 Java 11 起可直接 java Hello.java 单文件运行。'
    },
    {
      title: 'Java 8 Stream API',
      level: '中级',
      desc: '用 Stream 以声明式风格处理集合，体验函数式编程的简洁。',
      code: `import java.util.*;\nimport java.util.stream.*;\n\npublic class StreamDemo {\n    public static void main(String[] args) {\n        List<Integer> nums = Arrays.asList(1, 2, 3, 4, 5, 6);\n        int sum = nums.stream()\n                      .filter(n -> n % 2 == 0)\n                      .mapToInt(n -> n * n)\n                      .sum();\n        System.out.println(sum);  // 4 + 16 + 36 = 56\n    }\n}`,
      note: 'Stream API 需要 Java 8+，配合 Lambda 表达式使用。'
    },
    {
      title: 'Java 17 Record 记录类',
      level: '进阶',
      desc: '用 record 一行定义不可变数据载体，省去样板代码。',
      code: `public record Point(int x, int y) {}\n\nclass Demo {\n    public static void main(String[] args) {\n        Point p = new Point(3, 4);\n        System.out.println(p);        // Point[x=3, y=4]\n        System.out.println(p.x());    // 3\n    }\n}\n\n/* 编译：javac --release 17 Demo.java */`,
      note: 'record 自 Java 16 起正式可用，Java 17 中广泛使用。'
    },
    {
      title: 'Java 21 虚拟线程',
      level: '前沿',
      desc: '用虚拟线程编写高并发程序，thread per request 不再是性能瓶颈。',
      code: `import java.util.concurrent.*;\n\npublic class VirtualThreadDemo {\n    public static void main(String[] args) throws Exception {\n        try (var executor = Executors.newVirtualThreadPerTaskExecutor()) {\n            for (int i = 0; i < 10_000; i++) {\n                executor.submit(() -> {\n                    Thread.sleep(1000);\n                    return null;\n                });\n            }\n        }  // 一万个任务，毫秒级创建\n    }\n}\n\n/* 编译：javac --release 21 VirtualThreadDemo.java */`,
      note: '虚拟线程是 Java 21 的正式特性，需要 Java 21+。'
    }
  ]
});

/* --- javascript.js --- */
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
/* Rust · 语言档案（已校准）
   依据：Rust 官方发布史、Wikipedia、社区资料
   注意：Rust 1.0 于 2015-05-15 发布；Edition 2018 对应 1.31，Edition 2021 对应 1.56 */
LANG_REGISTRY.push({
  id: 'rust',
  name: 'Rust',
  zhName: 'Rust',
  born: 2010,
  creator: 'Graydon Hoare / Mozilla',
  color: '#dea584',
  paradigm: '系统 / 内存安全',
  tagline: '不靠垃圾回收也能保证内存安全。',
  flagship: false,

  rings: [
    {
      year: 2006,
      version: '个人项目',
      title: 'Graydon Hoare 的探索',
      desc: 'Rust 最初是 Mozilla 员工 Graydon Hoare 的个人项目，目标是设计一门安全、并发、实用的系统语言。'
    },
    {
      year: 2009,
      version: 'Mozilla 赞助',
      title: '进入官方视野',
      desc: 'Mozilla 开始赞助该项目，2010 年首次公开。编译器从 OCaml 重写为 Rust 自举（rustc），并以 LLVM 为后端。'
    },
    {
      year: 2015,
      version: 'Rust 1.0',
      title: '第一个稳定版',
      desc: '2015 年 5 月 15 日发布 1.0，开启 Rust 2015 Edition。所有权系统、借用检查器成为核心特色，承诺向后兼容。'
    },
    {
      year: 2018,
      version: 'Edition 2018',
      title: '生产力提升',
      desc: '对应 Rust 1.31，引入模块系统改进（2018 idioms）、? 运算符完善、const fn 等，开启三年一次的 Edition 节奏。'
    },
    {
      year: 2019,
      version: 'Rust 1.39',
      title: '异步编程',
      desc: 'async/await 正式稳定，配合 Future 与 Tokio 等运行时，使 Rust 成为高性能异步服务的重要选择。'
    },
    {
      year: 2021,
      version: 'Edition 2021',
      title: 'Rust 基金会',
      desc: '对应 Rust 1.56，改进闭包捕获、数组 IntoIterator 语义；同年 Rust 基金会成立，成员含 AWS、Google、微软、华为等。'
    },
    {
      year: 2024,
      version: '进入 Linux 内核',
      title: '系统级认可',
      desc: 'Rust 正式进入 Linux 内核主线，微软宣布在 Windows/Azure 中用 Rust 重写部分 C/C++ 代码，成为系统编程的重要力量。'
    }
  ],

  influencedBy: ['c', 'cpp', 'ml', 'haskell'],
  influences: [],

  tutorials: [
    {
      title: 'Rust 入门：第一个程序',
      level: '入门',
      desc: '写 Hello World，理解 Cargo 项目结构与编译运行。',
      code: `fn main() {\n    println!("Hello, LangRings!");\n}\n\n/* cargo new hello && cd hello && cargo run */`,
      note: 'Cargo 是 Rust 的包管理器与构建工具，cargo new 可快速创建项目。'
    },
    {
      title: '所有权：Rust 的核心',
      level: '进阶',
      desc: '理解所有权三原则——每个值有且仅有一个所有者，离开作用域自动释放。',
      code: `fn main() {\n    let s1 = String::from("hello");\n    let s2 = s1;  // s1 的所有权移动给 s2，s1 失效\n    println!("{}", s2);\n    // println!("{}", s1);  // 编译错误：s1 已被移动\n\n    let s3 = s2.clone();  // 深拷贝，s2 仍可用\n    println!("{} {} ", s2, s3);\n}`,
      note: '所有权在编译期检查，无需 GC 也不会出现悬垂指针或双重释放。'
    },
    {
      title: '借用与引用',
      level: '进阶',
      desc: '用不可变借用与可变借用共享数据，编译器保证无数据竞争。',
      code: `fn main() {\n    let mut s = String::from("hello");\n    let len = calculate_length(&s);  // 不可变借用\n    println!("'{}' 长度 {}", s, len);\n\n    change(&mut s);                  // 可变借用\n    println!("{}", s);\n}\n\nfn calculate_length(s: &String) -> usize { s.len() }\nfn change(s: &mut String) { s.push_str(", world"); }`,
      note: '同一时刻只能有一个可变借用，或多个不可变借用，二者不可同时存在。'
    },
    {
      title: 'async/await 异步编程',
      level: '高级',
      desc: '用 async 函数编写高性能异步代码，配合 Tokio 运行时。',
      code: `use std::time::Duration;\nuse tokio::time::sleep;\n\nasync fn greet(name: &str) {\n    sleep(Duration::from_millis(100)).await;\n    println!("Hello, {}!", name);\n}\n\n#[tokio::main]\nasync fn main() {\n    let t1 = greet("LangRings");\n    let t2 = greet("Rust");\n    tokio::join!(t1, t2);\n}\n\n/* 需在 Cargo.toml 中添加 tokio 依赖 */`,
      note: 'async/await 自 Rust 1.39 稳定，需配合异步运行时（如 Tokio）。'
    }
  ]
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
