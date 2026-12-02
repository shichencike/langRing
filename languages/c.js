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
