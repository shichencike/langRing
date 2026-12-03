/* LangRings bundle —— 由 build.js 自动生成，请勿手动编辑 */
/* 源码见 languages/（编程语言）与 systems/（操作系统）下各独立档案文件 */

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
  }
};


/* 操作系统档案基础：注册表。各 OS 档案在其后加载并 push。 */
var SYS_REGISTRY = [];


/* ===== 编程语言档案 ===== */

/* --- languages/assembly.js --- */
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

/* --- languages/basic.js --- */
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

/* --- languages/c.js --- */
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

  /* ---------- 第三块：教程（从零基础开始的完整课程） ---------- */
  tutorials: [
    {
      id: 'c-zero',
      title: 'C 语言零基础完整教程',
      desc: '从第一行代码到指针与内存管理，循序渐进掌握 C 语言核心。学完可独立编写中小型程序。',
      level: '系统课程',
      chapters: [
        {
          title: '第 1 章 · 认识 C 语言',
          body: [
            'C 语言诞生于 1972 年，由贝尔实验室的 Dennis Ritchie 为重写 UNIX 操作系统而创造。它脱胎于 B 语言，设计目标是"既能像汇编一样贴近硬件，又具备高级语言的可读性"。正因如此，C 语言常被称为"系统编程的通用语"——操作系统内核、编译器、数据库、嵌入式设备里到处都有它的身影。',
            '学习 C 语言的最大价值，不在于你将来是否天天写它，而在于它会逼你直面计算机运行的本质：内存是如何组织的、变量在机器里到底是什么、函数调用时发生了什么。这些底层认知会让你学任何其他语言都事半功倍。',
            '本教程假设你没有任何编程基础。我们会从环境搭建开始，一章一章往上搭，每一章的代码都可以直接编译运行。建议边读边敲——编程是手艺活，看会了不等于会了。'
          ],
          keyPoints: [
            'C 是过程式、静态类型、编译型语言，1972 年诞生于贝尔实验室。',
            '它贴近硬件，是学习计算机底层原理的最佳入口。',
            '学习方式是"边读边敲"，每章示例务必亲手运行。'
          ]
        },
        {
          title: '第 2 章 · 搭建开发环境，写下第一个程序',
          body: [
            '写 C 程序需要三样东西：一个文本编辑器（写代码）、一个编译器（把代码翻译成机器指令）、一个运行环境。我们推荐 GCC 编译器——它是开源免费的，Linux 和 macOS 通常自带，Windows 可以安装 MinGW-w64 或使用 WSL。',
            '用编辑器新建一个文件，叫 hello.c。输入下面的代码。这里的 #include 是"预处理指令"，意思是把标准输入输出库 stdio.h 的内容引入进来，这样我们才能使用 printf。main 函数是程序的入口——程序总是从 main 的第一行开始执行。',
            'printf 负责在屏幕上打印文字，\\n 表示换行。return 0 表示程序正常结束。写好后打开终端，进入文件所在目录，执行编译命令，再运行生成的可执行文件。'
          ],
          code: `#include <stdio.h>\n\nint main(void) {\n    printf("Hello, World!\\n");\n    return 0;\n}`,
          codeCaption: '你的第一个 C 程序',
          keyPoints: [
            '源文件以 .c 结尾，用文本编辑器编写。',
            '#include <stdio.h> 引入标准输入输出库，printf 才能用。',
            'main 函数是程序入口，return 0 表示正常结束。',
            '编译命令：gcc -std=c17 hello.c -o hello；运行：./hello（Windows 为 hello.exe）。'
          ],
          note: '编译器的 -std=c17 参数指定使用 C17 标准，兼容性好。若报错"找不到stdio.h"，说明编译器未正确安装。'
        },
        {
          title: '第 3 章 · 变量与常量',
          body: [
            '变量是程序里用来存放数据的"盒子"，每个盒子有名字、有类型、有值。声明变量时要先说类型再说名字，例如 int age = 18; 表示创建一个叫 age 的整数变量，初始值是 18。分号 ; 是 C 语句的结束标志，别漏掉。',
            '类型决定了盒子能装什么、占多大内存。int 存整数，double 存小数，char 存单个字符。变量名只能由字母、数字、下划线组成，且不能以数字开头，也不能和 C 的关键字（如 int、return）重名。',
            '常量是固定不变的值。用 const 修饰的变量不能被修改，例如 const float PI = 3.14f;。另外直接用数字字面量（如 100、3.14）也算常量。'
          ],
          code: `#include <stdio.h>\n\nint main(void) {\n    int age = 18;              // 整数\n    double price = 9.9;        // 小数\n    char grade = 'A';          // 单个字符用单引号\n    const int MAX = 100;       // 常量，不可修改\n\n    printf("age=%d price=%.1f grade=%c\\n", age, price, grade);\n    // MAX = 200;              // 取消注释会编译报错：常量不能赋值\n    return 0;\n}`,
          codeCaption: '声明并使用变量与常量',
          keyPoints: [
            '变量声明格式：类型 名字 = 初始值;，语句以分号结尾。',
            '常用类型：int（整数）、double（小数）、char（字符）。',
            'const 修饰的变量是常量，初始化后不能再修改。',
            'printf 中 %d、%.1f、%c 分别是整数、保留1位小数、字符的格式占位符。'
          ]
        },
        {
          title: '第 4 章 · 运算符与表达式',
          body: [
            'C 语言提供了丰富的运算符。算术运算符有 + - * / %，其中 % 是取余（求余数），例如 7 % 3 等于 1。要注意整数相除会截断小数：7 / 2 的结果是 3，想得到 3.5 需要写成 7.0 / 2。',
            '赋值运算符 = 把右边的值放到左边的变量里。比较运算符 ==、!=、>、<、>=、<= 用来比较大小，结果是"真"（非 0）或"假"（0）——注意比较两个值相等要用两个等号 ==，一个等号是赋值，这是新手最常踩的坑。',
            '还有自增自减 ++ 和 --，i++ 相当于 i = i + 1。逻辑运算符 &&（与）、||（或）、!（非）常用于组合条件。'
          ],
          code: `#include <stdio.h>\n\nint main(void) {\n    int a = 7, b = 2;\n    printf("a+b=%d\\n", a + b);\n    printf("a-b=%d\\n", a - b);\n    printf("a*b=%d\\n", a * b);\n    printf("a/b=%d\\n", a / b);   // 整数除法：3\n    printf("a%%b=%d\\n", a % b);  // 取余：1\n    printf("7.0/2=%.1f\\n", 7.0 / 2);\n\n    printf("a==b? %d\\n", a == b); // 相等比较：0（假）\n    a++;                          // a 变成 8\n    printf("a++=%d\\n", a);\n    return 0;\n}`,
          codeCaption: '常见运算符示例',
          keyPoints: [
            '% 取余；整数除法会截断小数，得到小数需先转成浮点。',
            '== 是比较，= 是赋值，二者不能混用。',
            '++ / -- 让变量自增 / 自减 1。',
            '&&、||、! 是逻辑与、或、非。'
          ],
          note: 'printf 里想输出一个真正的 % 号，要写两个 %%——示例中的 a%%b 就是这个原因。'
        },
        {
          title: '第 5 章 · 输入与输出',
          body: [
            '上一章我们已经用 printf 输出数据。printf 的第一个参数是格式字符串，里面的 %d、%f、%c 等占位符会被后面依次给出的变量值替换。可以指定宽度和精度，例如 %.2f 表示保留两位小数。',
            'scanf 用来从键盘读取输入。它同样用格式字符串指定要读的类型，但后面必须跟变量的地址——也就是在变量名前加 & 符号。&age 的意思是"把输入的值存到 age 这个变量所在的位置"。忘记加 & 是初学者最常见的崩溃原因。',
            '记住两个函数的分工：printf 负责输出，格式串里用占位符；scanf 负责输入，变量前要加 &。'
          ],
          code: `#include <stdio.h>\n\nint main(void) {\n    int age;\n    double height;\n\n    printf("请输入年龄：");\n    scanf("%d", &age);        // 注意 & 符号\n    printf("请输入身高(米)：");\n    scanf("%lf", &height);    // double 用 %lf\n\n    printf("你的年龄是 %d，身高是 %.2f 米\\n", age, height);\n    return 0;\n}`,
          codeCaption: '用 scanf 读取用户输入',
          keyPoints: [
            'printf 输出：占位符 %d(int)、%f(float)、%lf(double)、%c(char)。',
            'scanf 输入：变量前必须加取地址符 &。',
            'scanf 读 double 用 %lf，而 printf 输出 double 用 %f。',
            '%.2f 表示输出时保留两位小数。'
          ]
        },
        {
          title: '第 6 章 · 流程控制：分支',
          body: [
            '程序默认从上往下顺序执行。分支结构让它能根据条件选择不同的路。if 语句是最基本的分支：条件成立（非 0）就执行大括号里的代码。可以配 else 处理条件不成立的情况，也可以用 else if 串联多个条件。',
            '当需要对同一个变量做很多等值判断时，switch 更清晰。每个 case 对应一个值，break 用来跳出 switch——如果忘了写 break，会"贯穿"执行下一个 case，这通常不是你想要的。default 处理所有 case 都不匹配的情况。',
            '条件表达式里比较运算符的结果是真或假。C 里"非 0 即真"，所以 if (x) 在 x 不为 0 时成立。'
          ],
          code: `#include <stdio.h>\n\nint main(void) {\n    int score;\n    printf("请输入分数：");\n    scanf("%d", &score);\n\n    if (score >= 90) {\n        printf("优秀\\n");\n    } else if (score >= 60) {\n        printf("及格\\n");\n    } else {\n        printf("不及格\\n");\n    }\n\n    int day = 3;\n    switch (day) {\n        case 1: printf("周一\\n"); break;\n        case 2: printf("周二\\n"); break;\n        case 3: printf("周三\\n"); break;\n        default: printf("其他\\n");\n    }\n    return 0;\n}`,
          codeCaption: 'if-else 与 switch 分支',
          keyPoints: [
            'if / else if / else 处理条件分支，条件非 0 即为真。',
            'switch 适合同一变量的多等值判断，case 后要加 break。',
            'default 处理所有未匹配的情况。',
            '大括号里的多条语句构成一个代码块。'
          ]
        },
        {
          title: '第 7 章 · 流程控制：循环',
          body: [
            '循环让程序重复执行某段代码。for 循环最适合"已知循环次数"的场景：for (初始化; 条件; 更新)。三部分用分号隔开——先执行初始化，然后每次检查条件，条件成立就执行循环体，执行完做更新，再回到条件检查。',
            'while 循环适合"次数未知、看条件"的场景：只要条件成立就一直执行。do-while 和 while 类似，但它至少执行一次循环体，因为条件是循环后才检查的。',
            '循环里有两个控制语句：break 立即跳出整个循环，continue 跳过本次循环剩下的部分、直接进入下一轮。'
          ],
          code: `#include <stdio.h>\n\nint main(void) {\n    // for：打印 1 到 5\n    for (int i = 1; i <= 5; i++) {\n        printf("%d ", i);\n    }\n    printf("\\n");\n\n    // while：累加 1 到 100\n    int sum = 0, i = 1;\n    while (i <= 100) {\n        sum += i;   // 等价于 sum = sum + i\n        i++;\n    }\n    printf("1+2+...+100 = %d\\n", sum);\n\n    // break：找到第一个能被 7 整除的数\n    for (int n = 10; n < 100; n++) {\n        if (n % 7 == 0) {\n            printf("第一个能被7整除: %d\\n", n);\n            break;\n        }\n    }\n    return 0;\n}`,
          codeCaption: 'for、while 与 break',
          keyPoints: [
            'for(初始化;条件;更新) 适合已知次数；while 适合看条件。',
            'do-while 至少执行一次循环体。',
            'break 跳出整个循环，continue 跳过本次。',
            'sum += i 是 sum = sum + i 的简写。'
          ]
        },
        {
          title: '第 8 章 · 数组',
          body: [
            '数组是一组相同类型元素的连续集合，用下标访问，下标从 0 开始。int scores[5]; 创建了一个能装 5 个整数的数组，元素是 scores[0] 到 scores[4]——注意没有 scores[5]，这是"差一错误"的高发区。',
            '数组可以在声明时初始化：int nums[] = {1, 2, 3, 4, 5};，编译器会根据初值个数自动确定长度。用 sizeof(nums) / sizeof(nums[0]) 可以算出数组元素个数。',
            '数组常和循环配合使用，用循环变量当下标遍历每个元素。二维数组 int a[3][4] 可以理解为"3 行 4 列"的表格，用 a[行][列] 访问。'
          ],
          code: `#include <stdio.h>\n\nint main(void) {\n    int nums[] = {10, 20, 30, 40, 50};\n    int n = sizeof(nums) / sizeof(nums[0]);  // 元素个数 = 5\n\n    for (int i = 0; i < n; i++) {\n        printf("nums[%d]=%d\\n", i, nums[i]);\n    }\n\n    int max = nums[0];\n    for (int i = 1; i < n; i++) {\n        if (nums[i] > max) max = nums[i];\n    }\n    printf("最大值：%d\\n", max);\n    return 0;\n}`,
          codeCaption: '遍历数组并求最大值',
          keyPoints: [
            '数组下标从 0 开始，长度为 N 的数组下标是 0 到 N-1。',
            'sizeof(数组)/sizeof(元素) 可计算元素个数。',
            '数组名代表数组首元素的地址（后面讲指针时会展开）。',
            '越界访问不会报错但会破坏内存，是 C 的大坑，务必小心。'
          ],
          note: 'C 语言不检查数组越界。访问 nums[5]（长度为5时）会读到未知内存，可能导致诡异结果，这是很多安全漏洞的根源。'
        },
        {
          title: '第 9 章 · 字符串',
          body: [
            'C 语言没有专门的"字符串类型"，字符串本质上是字符数组，并且以一个特殊的字符 \\0（空字符）结尾，表示字符串到此结束。所以 "hello" 实际占 6 个字符：5 个字母加一个 \\0。',
            '可以用字符数组存字符串：char s[] = "hello";。注意字符串字面量用双引号，单个字符用单引号。printf 用 %s 输出字符串。',
            '操作字符串要用 string.h 里的函数：strlen 求长度（不含 \\0）、strcpy 复制、strcat 拼接、strcmp 比较。使用 strcpy 时要确保目标数组足够大，否则会缓冲区溢出——更安全的做法是用 strncpy 或 snprintf。'
          ],
          code: `#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    char s[] = "hello";\n    printf("内容：%s\\n", s);\n    printf("长度：%zu\\n", strlen(s));  // 5，不含\\0\n\n    char buf[50];\n    strcpy(buf, "Hello, ");\n    strcat(buf, "C language!");\n    printf("拼接后：%s\\n", buf);\n\n    if (strcmp(buf, "Hello, C language!") == 0) {\n        printf("两个字符串相同\\n");\n    }\n    return 0;\n}`,
          codeCaption: '字符串的常用操作',
          keyPoints: [
            '字符串是以 \\0 结尾的字符数组。',
            'strlen 求长度（不含 \\0），strcpy/strcat/strcmp 分别用于复制/拼接/比较。',
            '字符串用双引号，字符用单引号。',
            '使用 strcpy 等函数要注意目标缓冲区大小，防止溢出。'
          ]
        },
        {
          title: '第 10 章 · 函数',
          body: [
            '函数是一段完成特定任务的可复用代码块。把程序拆成函数，能让代码更清晰、避免重复。函数定义包括：返回类型、函数名、参数列表、函数体。例如 int add(int a, int b) 定义一个叫 add 的函数，接收两个整数，返回一个整数。',
            '函数要先声明（原型）后使用——要么在使用前定义，要么在文件开头写函数原型。参数传递是"值传递"：调用函数时，实参的值被复制给形参，函数内部修改形参不会影响外面的实参。',
            'return 语句返回结果并结束函数。void 类型的函数不返回值。理解函数调用时的"栈帧"概念，对后面学递归和调试很有帮助。'
          ],
          code: `#include <stdio.h>\n\n// 函数原型（声明）\nint add(int a, int b);\nvoid greet(const char *name);\n\nint main(void) {\n    int result = add(3, 5);\n    printf("3+5=%d\\n", result);\n    greet("LangRings");\n    return 0;\n}\n\n// 函数定义\nint add(int a, int b) {\n    return a + b;\n}\n\nvoid greet(const char *name) {\n    printf("你好，%s！\\n", name);\n}`,
          codeCaption: '函数的声明与定义',
          keyPoints: [
            '函数 = 返回类型 + 函数名 + 参数列表 + 函数体。',
            '函数需先声明后使用；声明叫函数原型。',
            '参数是值传递，函数内改形参不影响实参。',
            'void 函数不返回值，return 可省略。'
          ]
        },
        {
          title: '第 11 章 · 指针（核心）',
          body: [
            '指针是 C 语言最强大也最难的部分，理解它就理解了 C 的精髓。内存可以想象成一排编号的格子，每个格子有一个地址。指针就是"存放地址的变量"。int *p; 声明了一个指向 int 的指针变量 p。',
            '取地址运算符 & 得到变量的地址：int x = 42; int *p = &x; 表示 p 保存了 x 的地址，我们说"p 指向 x"。解引用运算符 * 通过地址拿到值：*p 就是 x 的值，修改 *p 等于修改 x。',
            'printf 用 %p 输出地址（通常转成 void*）。指针的类型决定了"解引用时读多少字节"——int* 读 4 字节，char* 读 1 字节。这就是为什么指针要有类型。',
            '把指针想成"房子的门牌号"，*p 就是"按门牌号去操作房子里的人"。多画内存图、多用调试器观察，是掌握指针的最好办法。'
          ],
          code: `#include <stdio.h>\n\nint main(void) {\n    int x = 42;\n    int *p = &x;          // p 指向 x\n\n    printf("x 的值：%d\\n", x);\n    printf("x 的地址：%p\\n", (void*)&x);\n    printf("p 存的地址：%p\\n", (void*)p);\n    printf("通过 p 取值 *p：%d\\n", *p);\n\n    *p = 100;             // 通过指针修改 x\n    printf("修改后 x：%d\\n", x);\n    return 0;\n}`,
          codeCaption: '指针的取地址与解引用',
          keyPoints: [
            '指针是存放地址的变量，int *p 表示 p 指向 int。',
            '& 取地址，* 解引用（通过地址取值）。',
            '*p = 100 修改的是 p 指向的那个变量。',
            '指针类型决定解引用时读写的字节数。',
            '%p 输出地址，一般强转为 (void*)。'
          ],
          note: '未初始化的指针（野指针）指向随机地址，解引用它可能导致程序崩溃。定义指针时若暂时不指向谁，应初始化为 NULL。'
        },
        {
          title: '第 12 章 · 指针与数组',
          body: [
            '数组和指针关系密切。数组名在大多数表达式里会被转换成"指向首元素的指针"。也就是说，对数组 arr，arr 等价于 &arr[0]。因此可以用 *(arr + i) 来访问 arr[i]——编译器内部就是把下标访问转换成指针运算。',
            '指针支持加减整数的运算：p + 1 指向下一个元素的地址，跨度取决于元素类型（int* 前进 4 字节，char* 前进 1 字节）。两个同类型指针相减得到它们之间相隔的元素个数。',
            '函数想修改数组内容时，参数其实接收的是数组首地址，所以在函数里改数组元素会影响原数组。这也是为什么数组作为函数参数时通常还要单独传一个长度——函数无法用 sizeof 知道数组真实大小。'
          ],
          code: `#include <stdio.h>\n\n// 数组作参数时退化为指针，需另传长度\nvoid double_all(int *arr, int n) {\n    for (int i = 0; i < n; i++) {\n        arr[i] *= 2;   // 等价于 *(arr + i) *= 2\n    }\n}\n\nint main(void) {\n    int nums[] = {1, 2, 3, 4};\n    int n = sizeof(nums) / sizeof(nums[0]);\n\n    printf("arr[0]=%d, *arr=%d\\n", nums[0], *nums);\n    double_all(nums, n);\n\n    for (int i = 0; i < n; i++)\n        printf("%d ", nums[i]);   // 2 4 6 8\n    printf("\\n");\n    return 0;\n}`,
          codeCaption: '指针与数组的关系',
          keyPoints: [
            '数组名在表达式中会退化为指向首元素的指针。',
            'arr[i] 等价于 *(arr + i)。',
            'p + 1 前进一个元素，跨度由指针类型决定。',
            '数组作函数参数时退化为指针，需额外传长度。'
          ]
        },
        {
          title: '第 13 章 · 结构体与 typedef',
          body: [
            '结构体（struct）让你把不同类型的数据打包成一个自定义类型。比如描述一个学生，可以把姓名（字符数组）、年龄（int）、成绩（double）组合在一起。struct Student { ... }; 定义了类型，之后就可以用 struct Student s; 创建变量。',
            '访问结构体成员用点号 .：s.age。如果是指向结构体的指针，则用箭头 ->：p->age，它等价于 (*p).age。',
            'typedef 用来给类型起别名，简化书写。typedef struct { ... } Student; 之后直接写 Student s; 即可，不用每次都带 struct 关键字。'
          ],
          code: `#include <stdio.h>\n\ntypedef struct {\n    char name[20];\n    int age;\n    double score;\n} Student;\n\nint main(void) {\n    Student s = {"张三", 18, 92.5};\n    Student *p = &s;\n\n    printf("姓名：%s\\n", s.name);\n    printf("年龄：%d\\n", p->age);    // 指针用 ->\n    printf("成绩：%.1f\\n", p->score);\n    return 0;\n}`,
          codeCaption: '定义并使用结构体',
          keyPoints: [
            'struct 把不同类型的数据打包成自定义类型。',
            '普通变量用 . 访问成员，结构体指针用 -> 访问。',
            'typedef 给类型起别名，简化声明。',
            'p->age 等价于 (*p).age。'
          ]
        },
        {
          title: '第 14 章 · 动态内存管理',
          body: [
            '前面用的变量和数组，大小在编译时就固定了。但很多时候运行时才知道需要多少内存——比如读取一个未知长度的文件。这就用到动态内存分配。',
            'stdlib.h 提供了四个函数：malloc 分配一块指定字节数的内存并返回指针；calloc 分配并清零；realloc 调整已分配内存的大小；free 释放内存。malloc 出来的内存不会自动初始化，里面是随机的旧数据。',
            '最重要的规则：malloc 和 free 必须配对。分配了不释放会造成"内存泄漏"，程序长时间运行会耗尽内存。释放后不能再访问那块内存（悬空指针）。malloc 失败时返回 NULL，使用前应检查。'
          ],
          code: `#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    int n = 5;\n    int *arr = malloc(n * sizeof(int));   // 分配 5 个 int 的空间\n    if (arr == NULL) {                     // 检查分配是否成功\n        printf("内存分配失败\\n");\n        return 1;\n    }\n\n    for (int i = 0; i < n; i++) arr[i] = i + 1;\n    for (int i = 0; i < n; i++) printf("%d ", arr[i]);\n    printf("\\n");\n\n    free(arr);        // 释放，必须配对\n    arr = NULL;       // 释放后置空，避免悬空指针\n    return 0;\n}`,
          codeCaption: 'malloc 与 free 配对使用',
          keyPoints: [
            'malloc(size) 分配内存返回指针，calloc 会额外清零，realloc 调整大小。',
            'malloc 与 free 必须配对，否则内存泄漏。',
            'malloc 失败返回 NULL，使用前要检查。',
            'free 后把指针置为 NULL，避免悬空指针。'
          ]
        },
        {
          title: '第 15 章 · 文件操作',
          body: [
            '程序运行时的数据在内存里，断电就丢失。要持久化保存，就要读写文件。C 语言用 FILE 指针来操作文件，需要引入 stdio.h。',
            'fopen 打开文件，第二个参数是模式："r" 读、"w" 写（会清空原文件）、"a" 追加。用完后必须 fclose 关闭文件，否则数据可能没写进去。',
            '读写文本文件时，fprintf/fscanf 和 printf/scanf 用法类似，只是多了第一个 FILE* 参数。也可以用 fgetc/fputc 逐字符读写，fgets 读一行。'
          ],
          code: `#include <stdio.h>\n\nint main(void) {\n    // 写文件\n    FILE *fp = fopen("data.txt", "w");\n    if (fp == NULL) { printf("打开失败\\n"); return 1; }\n    fprintf(fp, "姓名：%s\\n年龄：%d\\n", "张三", 18);\n    fclose(fp);\n\n    // 读文件\n    fp = fopen("data.txt", "r");\n    if (fp == NULL) { printf("打开失败\\n"); return 1; }\n    char line[100];\n    while (fgets(line, sizeof(line), fp) != NULL) {\n        printf("%s", line);\n    }\n    fclose(fp);\n    return 0;\n}`,
          codeCaption: '文件的写入与读取',
          keyPoints: [
            'FILE* 代表一个文件，fopen 打开、fclose 关闭（必须配对）。',
            '模式："r"读、"w"写(清空)、"a"追加。',
            'fprintf/fscanf 比 printf/scanf 多一个 FILE* 参数。',
            'fgets 逐行读取，读到文件末尾返回 NULL。'
          ]
        },
        {
          title: '第 16 章 · 预处理器与多文件编程',
          body: [
            '编译 C 程序其实分几步：预处理、编译、汇编、链接。预处理器在真正编译前处理以 # 开头的指令。#define 定义宏，#include 引入头文件，#if/#ifdef 做条件编译。',
            '宏分两种：对象式宏（#define PI 3.14）和函数式宏（#define MAX(a,b) ...）。宏是纯文本替换，不会做类型检查，函数式宏要小心参数被多次求值——必要时用 do{...}while(0) 包裹。',
            '当程序变大，要拆成多个 .c 和 .h 文件。头文件（.h）放函数声明、宏、类型定义，源文件（.c）放实现。为了防止头文件被重复包含，要使用"头文件保护"：#ifndef XXX_H / #define XXX_H / ... / #endif。'
          ],
          code: `// math_utils.h —— 头文件（配头文件保护）\n#ifndef MATH_UTILS_H\n#define MATH_UTILS_H\n\n#define PI 3.14159\nint square(int x);\n\n#endif\n\n// math_utils.c —— 实现\n#include "math_utils.h"\nint square(int x) { return x * x; }\n\n// main.c —— 使用\n#include <stdio.h>\n#include "math_utils.h"\nint main(void) {\n    printf("square(5)=%d\\n", square(5));\n    return 0;\n}\n/* 编译：gcc main.c math_utils.c -o app */`,
          codeCaption: '头文件保护与多文件组织',
          keyPoints: [
            '预处理在编译前进行，处理 #define、#include、#ifdef 等。',
            '宏是文本替换，无类型检查，函数式宏要注意副作用。',
            '头文件放声明，源文件放实现。',
            '头文件保护用 #ifndef/#define/#endif 防止重复包含。'
          ]
        },
        {
          title: '第 17 章 · 走向现代 C 与下一步',
          body: [
            '到这里你已经掌握了 C 语言的核心。回头看这条路径：变量 → 表达式 → 控制流 → 函数 → 数组 → 指针 → 结构体 → 内存 → 文件，这正是几乎所有命令式语言的共同骨架。学会 C 之后，再学 C++、Java、Go、Rust 都会发现"换汤不换药"。',
            'C 语言还在持续演进。C99 带来了 // 注释、for 内声明、stdint.h 定长整数；C11 带来了多线程和原子操作；最新的 C23（2024 年发布）引入了 nullptr、二进制字面量、数字分隔符、_BitInt 等。你可以在本站 C 语言的"成长历史"年轮里看到每个版本的详细变化。',
            '接下来建议做几个真实项目巩固：通讯录管理系统、简单计算器、链表实现、文本词频统计。写的过程中学会用调试器（gdb）和工具（valgrind 查内存泄漏）。编程能力的提升，最终靠的是不断写代码、不断踩坑、不断解决问题。祝你学有所成。'
          ],
          keyPoints: [
            'C 的核心知识体系是命令式语言的通用骨架，学其他语言会触类旁通。',
            '现代 C：C99(//注释、stdint.h) → C11(多线程、原子) → C23(nullptr、_BitInt)。',
            '通过真实项目和调试工具（gdb、valgrind）巩固提升。',
            '编程能力靠实践中不断踩坑与解决问题获得。'
          ],
          note: '想系统了解 C 语言每个标准的演进？切换回"成长历史"标签，看那圈由内向外生长的年轮。'
        }
      ]
    }
  ]
});

/* --- languages/cobol.js --- */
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

/* --- languages/cpp.js --- */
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
      id: 'cpp-zero',
      title: 'C++ 零基础完整教程',
      desc: '从第一行代码到面向对象、STL 与现代 C++，循序渐进掌握 C++ 核心。学完可独立编写中小型程序。',
      level: '系统课程',
      chapters: [
        {
          title: '第 1 章 · 认识 C++',
          body: [
            'C++ 由丹麦计算机科学家 Bjarne Stroustrup 于 1979 年在贝尔实验室创造，最初叫"C with Classes"（带类的 C）。它在 C 语言基础上加入类和面向对象特性，名字里的"++"是 C 的自增运算符，寓意"比 C 更进一步"。1983 年正式命名为 C++。',
            'C++ 的设计哲学是"零成本抽象"——你不用的特性不付出代价，你用的抽象编译后效率和手写底层代码相当。这让它既能写操作系统内核、游戏引擎，也能写高性能服务器，是性能敏感场景的主力语言。',
            '本教程从零基础开始，假设你没学过 C++（学过 C 会更快）。我们采用现代 C++（C++17）的写法——它比老式写法更安全简洁，也是当前工程界的主流基线。建议边读边敲。'
          ],
          keyPoints: [
            'C++ 1979 年诞生于贝尔实验室，由 Bjarne Stroustrup 创造，兼容 C。',
            '设计哲学"零成本抽象"：高效且贴近底层。',
            '教程基于 C++17 标准，这是当前主流基线。'
          ]
        },
        {
          title: '第 2 章 · 第一个 C++ 程序',
          body: [
            '源文件通常以 .cpp 结尾。用编辑器新建一个 hello.cpp，输入下面的代码。#include <iostream> 引入输入输出库，std::cout 是标准输出流，<< 是流插入运算符，把右边的内容送到左边。endl 表示换行并刷新缓冲区，也可以直接用 \\n。',
            'main 函数依然是程序入口，返回 int。编译用 g++，arg -std=c++17 指定标准。C++ 兼容 C，但输入输出习惯用 iostream 而非 printf。'
          ],
          code: `#include <iostream>\n#include <string>\n\nint main() {\n    std::string name = "LangRings";\n    std::cout << "Hello, " << name << "!" << std::endl;\n    return 0;\n}\n\n/* 编译：g++ -std=c++17 hello.cpp -o hello */`,
          codeCaption: '第一个 C++ 程序',
          keyPoints: [
            '源文件以 .cpp 结尾，用 g++ 编译。',
            '#include <iostream> 提供 std::cout 输出。',
            '<< 是流插入运算符，可连续拼接输出。',
            '编译命令：g++ -std=c++17 hello.cpp -o hello。'
          ]
        },
        {
          title: '第 3 章 · 变量与基本类型',
          body: [
            'C++ 的变量和 C 类似，但多了 bool 布尔类型和更严格的初始化。声明变量推荐用"列表初始化" int x{10}; 或 auto，能避免窄化转换（比如把 3.14 塞进 int 会报错）。',
            'auto 让编译器自动推导类型，例如 auto n = 42; 会自动推断为 int。这在类型冗长（如迭代器）时特别好用。C++ 是静态强类型语言，类型一旦确定不能改。',
            'const 表示常量，constexpr 表示编译期常量（在编译期就能算出值，可用于数组大小等场景）。'
          ],
          code: `#include <iostream>\n\nint main() {\n    int a{10};              // 列表初始化\n    double b = 3.14;\n    bool ok = true;\n    auto n = 42;            // 自动推导为 int\n    constexpr int SIZE = 5; // 编译期常量\n\n    std::cout << a << " " << b << " " << ok << " " << n << "\\n";\n    return 0;\n}`,
          codeCaption: '变量、auto 与常量',
          keyPoints: [
            '推荐列表初始化 T x{...}，可防止窄化转换。',
            'auto 让编译器自动推导类型，简化代码。',
            'constexpr 是编译期常量，比 const 语义更强。',
            'C++ 是静态强类型语言。'
          ]
        },
        {
          title: '第 4 章 · 控制流与函数',
          body: [
            'C++ 的条件（if/switch）和循环（for/while）语法与 C 基本一致，但增加了"范围 for"：for (int x : vec) 可以遍历容器每个元素，简洁又不易错。',
            '函数方面，C++ 支持默认参数和函数重载——同名函数可根据参数不同有多个版本。例如 print(int) 和 print(string) 可以同时存在，编译器按实参选择。',
            '引用（&）是 C++ 重要概念：int& r = x; 让 r 成为 x 的别名，修改 r 就是修改 x。函数参数用引用可以"按引用传递"，既避免拷贝开销，又能修改实参。'
          ],
          code: `#include <iostream>\n#include <vector>\n\nvoid print(int x)       { std::cout << "int: " << x << "\\n"; }\nvoid print(double x)    { std::cout << "double: " << x << "\\n"; }\n\nvoid addOne(int& x) { x += 1; }  // 引用：可修改实参\n\nint main() {\n    print(3);\n    print(3.5);           // 函数重载\n\n    std::vector<int> v{1, 2, 3};\n    for (int x : v) std::cout << x << " ";  // 范围 for\n    std::cout << "\\n";\n\n    int a = 5;\n    addOne(a);\n    std::cout << "a=" << a << "\\n";  // 6\n    return 0;\n}`,
          codeCaption: '重载、范围 for 与引用',
          keyPoints: [
            '范围 for：for (T x : 容器) 遍历每个元素。',
            '函数重载：同名函数按参数类型区分。',
            '引用 T& 是变量的别名，按引用传递可避免拷贝并修改实参。',
            '默认参数：void f(int x = 10)。'
          ]
        },
        {
          title: '第 5 章 · 类与对象（面向对象入门）',
          body: [
            '类是 C++ 的核心。class 把数据（成员变量）和操作数据的函数（成员函数）封装在一起，并可通过访问说明符控制可见性：public 对外公开，private 仅类内可访问。',
            '构造函数在创建对象时自动调用，用来初始化成员；析构函数在对象销毁时调用，用来释放资源。C++ 支持析构函数这一点，是它区别于 C 的关键。',
            '用类实例化出的具体东西叫"对象"。对象把状态（成员）和行为（方法）绑在一起，这是面向对象的基础。'
          ],
          code: `#include <iostream>\n\nclass Circle {\nprivate:\n    double radius;\npublic:\n    Circle(double r) : radius(r) {}   // 构造函数\n    double area() const { return 3.14159 * radius * radius; }\n};\n\nint main() {\n    Circle c(2.0);\n    std::cout << "面积=" << c.area() << "\\n";\n    return 0;\n}`,
          codeCaption: '定义并使用一个类',
          keyPoints: [
            'class 封装数据与行为，public/private 控制访问。',
            '构造函数在创建对象时初始化，析构函数在销毁时清理。',
            '对象 = 类的一个实例。',
            'const 成员函数承诺不修改对象状态。'
          ]
        },
        {
          title: '第 6 章 · 继承与多态',
          body: [
            '继承让一个类（派生类）复用另一个类（基类）的成员：class Dog : public Animal。派生类拥有基类的公有成员，并可添加自己的特性。',
            '多态指"同一调用，不同行为"。基类指针指向派生类对象时，调用虚函数会根据对象实际类型执行对应版本。虚函数用 virtual 声明，析构函数通常也应声明为 virtual。',
            '多态是面向对象最强大的能力之一——它让代码面向抽象编程，易于扩展。比如新增一种图形，无需修改使用它的代码。'
          ],
          code: `#include <iostream>\n\nclass Shape {\npublic:\n    virtual double area() const = 0;      // 纯虚函数\n    virtual ~Shape() = default;\n};\n\nclass Circle : public Shape {\n    double r;\npublic:\n    Circle(double r) : r(r) {}\n    double area() const override { return 3.14159 * r * r; }\n};\n\nint main() {\n    Shape* s = new Circle(2.0);\n    std::cout << s->area() << "\\n";   // 调用 Circle 的版本\n    delete s;\n    return 0;\n}`,
          codeCaption: '虚函数实现多态',
          keyPoints: [
            '继承用 class D : public B，复用基类成员。',
            'virtual 虚函数实现运行时多态，= 0 为纯虚函数。',
            'override 明确标记重写，编译器帮你检查。',
            '多态基类应声明虚析构函数。'
          ],
          note: '这里手动 new/delete 仅作演示。实际项目应使用智能指针（第 9 章）自动管理，避免内存泄漏。'
        },
        {
          title: '第 7 章 · 模板与泛型编程',
          body: [
            '模板让代码"与类型无关"。函数模板 template<typename T> T max(T a, T b) 可以对任意支持比较的类型工作，编译器按需生成具体版本。',
            '类模板最典型的就是标准库的容器：std::vector<int>、std::map<string, int>——同一个容器类能装不同类型的数据。',
            '模板是 C++ 泛型编程的基础，也是 STL（标准模板库）的核心。它在编译期展开，运行效率极高，但错误信息往往比较冗长——C++20 的 Concepts 就是为了改善这一点。'
          ],
          code: `#include <iostream>\n\ntemplate <typename T>\nT maximum(T a, T b) {\n    return a > b ? a : b;\n}\n\nint main() {\n    std::cout << maximum(3, 5) << "\\n";        // int\n    std::cout << maximum(2.5, 1.2) << "\\n";    // double\n    return 0;\n}`,
          codeCaption: '函数模板',
          keyPoints: [
            'template<typename T> 定义模板，T 在使用时推导。',
            '函数模板和类模板支持泛型，是 STL 的基础。',
            '模板在编译期实例化，无运行时开销。',
            'C++20 Concepts 可约束模板参数、改善错误信息。'
          ]
        },
        {
          title: '第 8 章 · STL 容器与迭代器',
          body: [
            'STL（标准模板库）是 C++ 的宝库，核心包括容器、算法和迭代器。常用容器：vector（动态数组，随机访问快）、list（链表，插入删除快）、map（有序键值对）、unordered_map（哈希键值对，查找快）、set（有序集合）。',
            '迭代器像"智能指针"，用于在容器上遍历，是连接容器和算法的桥梁。begin() 指向开头，end() 指向末尾的下一个位置。',
            '选择容器的关键是看操作特征：需要频繁随机访问选 vector，频繁中间插入选 list，按键查找选 map/unordered_map。'
          ],
          code: `#include <vector>\n#include <map>\n#include <string>\n#include <iostream>\n\nint main() {\n    std::vector<int> v{3, 1, 4, 1, 5};\n    v.push_back(9);\n    for (auto it = v.begin(); it != v.end(); ++it)\n        std::cout << *it << " ";\n    std::cout << "\\n";\n\n    std::map<std::string, int> score{{\"Alice\", 90}, {\"Bob\", 85}};\n    score[\"Carol\"] = 92;\n    for (const auto& [name, s] : score)  // C++17 结构化绑定\n        std::cout << name << ":" << s << " ";\n    std::cout << "\\n";\n    return 0;\n}`,
          codeCaption: 'vector、map 与迭代器',
          keyPoints: [
            'vector 动态数组、map 有序键值、unordered_map 哈希查找。',
            '迭代器 begin()/end() 用于遍历，连接容器与算法。',
            'push_back 在末尾添加元素。',
            'C++17 结构化绑定可拆解 pair：auto& [k, v]。'
          ]
        },
        {
          title: '第 9 章 · STL 算法与 Lambda',
          body: [
            'STL 提供了大量通用算法，如 sort、find、count、transform、accumulate。它们作用于迭代器区间，与具体容器解耦——同一算法能用于不同容器。',
            'Lambda 表达式是匿名函数，写法 [](参数){ 函数体 }。它让算法能接受自定义行为，例如 sort 时指定排序规则：[](int a, int b){ return a > b; } 实现降序。',
            'Lambda 的 [] 是捕获列表，可以捕获外部变量：[x] 按值捕获、[&x] 按引用捕获、[=] 全部按值、[&] 全部按引用。优先使用标准算法 + Lambda，比手写循环更简洁可靠。'
          ],
          code: `#include <algorithm>\n#include <vector>\n#include <numeric>\n#include <iostream>\n\nint main() {\n    std::vector<int> v{5, 2, 9, 1};\n    std::sort(v.begin(), v.end());                       // 升序\n    std::sort(v.begin(), v.end(), [](int a, int b){ return a > b; }); // 降序\n\n    int sum = std::accumulate(v.begin(), v.end(), 0);\n    std::cout << "和=" << sum << "\\n";\n\n    int threshold = 3;\n    auto cnt = std::count_if(v.begin(), v.end(),\n                             [threshold](int x){ return x > threshold; });\n    std::cout << "大于" << threshold << "的有" << cnt << "个\\n";\n    return 0;\n}`,
          codeCaption: '标准算法与 Lambda',
          keyPoints: [
            '算法作用于迭代器区间，与容器类型无关。',
            'Lambda 写法 [](参数){...}，可作算法的行为参数。',
            '捕获列表 []、[=]、[&] 控制外部变量访问方式。',
            '优先用标准算法而非手写循环。'
          ]
        },
        {
          title: '第 10 章 · RAII 与智能指针',
          body: [
            'RAII（Resource Acquisition Is Initialization，资源获取即初始化）是 C++ 资源管理的核心思想：把资源的生命周期绑定到对象生命周期——对象构造时获取资源，析构时自动释放。这样即使发生异常，资源也能正确释放。',
            '智能指针是 RAII 的典型应用。std::unique_ptr 独占所有权，不能复制只能移动；std::shared_ptr 共享所有权，用引用计数管理；std::weak_ptr 配合 shared_ptr 解决循环引用。',
            '现代 C++ 的原则：几乎不需要手写 new/delete，改用 make_unique 和 make_shared。这从根本上消除了内存泄漏和悬空指针问题。'
          ],
          code: `#include <memory>\n#include <iostream>\n\nstruct Connection {\n    Connection()  { std::cout << "连接建立\\n"; }\n    ~Connection() { std::cout << "连接释放\\n"; }\n};\n\nint main() {\n    auto p = std::make_unique<Connection>();   // 独占\n    auto q = std::make_shared<Connection>();   // 共享\n    // 离开作用域自动析构，无需 delete\n    return 0;\n}`,
          codeCaption: 'unique_ptr 与 shared_ptr',
          keyPoints: [
            'RAII：资源生命周期绑定对象生命周期，自动释放。',
            'unique_ptr 独占所有权，shared_ptr 共享（引用计数）。',
            '用 make_unique / make_shared 创建，避免裸 new。',
            '现代 C++ 基本不需要手写 delete。'
          ],
          note: 'make_unique 需要 C++14，make_shared 需要 C++11。'
        },
        {
          title: '第 11 章 · 异常处理',
          body: [
            'C++ 用 try/catch/throw 处理异常。可能出错的代码放在 try 块，出错时 throw 一个异常对象，由对应的 catch 捕获处理。',
            '异常类型可以是任意可拷贝对象，通常用标准异常类（std::runtime_error、std::invalid_argument 等）或自定义类。catch 按类型匹配，可有多个分支。',
            '异常配合 RAII 才能发挥最大威力——栈展开时局部对象会自动析构，资源自动释放。这就是 C++ 异常安全的保证。注意：异常不应滥用于正常流程控制。'
          ],
          code: `#include <stdexcept>\n#include <iostream>\n\ndouble divide(double a, double b) {\n    if (b == 0) throw std::invalid_argument("除数不能为零");\n    return a / b;\n}\n\nint main() {\n    try {\n        std::cout << divide(10, 2) << "\\n";\n        std::cout << divide(10, 0) << "\\n";  // 抛异常\n    } catch (const std::invalid_argument& e) {\n        std::cerr << "错误：" << e.what() << "\\n";\n    }\n    return 0;\n}`,
          codeCaption: 'try/catch/throw',
          keyPoints: [
            'throw 抛异常，try 包裹可能出错的代码，catch 按类型捕获。',
            '优先用标准异常类，如 std::runtime_error。',
            '异常配合 RAII 实现异常安全（自动释放资源）。',
            '异常用于异常情况，不滥用做流程控制。'
          ]
        },
        {
          title: '第 12 章 · 输入输出与文件',
          body: [
            'C++ 用 iostream 库做输入输出：std::cin 从标准输入读，std::cout 输出，std::cerr 输出错误。>> 是流提取运算符，用于读取。',
            '文件操作用 fstream：std::ifstream 读文件、std::ofstream 写文件、std::fstream 读写。用法和 cin/cout 类似，只是先要打开文件。',
            'getline 读取一整行（可含空格）。C++17 引入 std::filesystem，提供跨平台的路径、目录遍历等操作。'
          ],
          code: `#include <fstream>\n#include <string>\n#include <iostream>\n\nint main() {\n    std::ofstream out("data.txt");\n    out << "姓名：张三\\n年龄：18\\n";\n    out.close();\n\n    std::ifstream in("data.txt");\n    std::string line;\n    while (std::getline(in, line))\n        std::cout << line << "\\n";\n    return 0;\n}`,
          codeCaption: '文件读写',
          keyPoints: [
            'cin/cout/cerr 是标准输入输出流，>> 读取，<< 输出。',
            'ifstream 读文件，ofstream 写文件。',
            'getline 读取整行（保留空格）。',
            'C++17 std::filesystem 提供跨平台文件操作。'
          ]
        },
        {
          title: '第 13 章 · 移动语义与右值引用',
          body: [
            'C++11 引入右值引用 T&&，用来支持移动语义。右值是临时对象（如函数返回值），它很快会被销毁，其资源可以"移动"给新对象而非拷贝。',
            'std::move 把左值转为右值引用，显式触发移动。移动构造函数和移动赋值运算符用 T&& 参数，把资源"窃取"过来，避免深拷贝的大开销。',
            '移动语义是 C++11 最重要的特性之一，它让返回大对象、容器中存放大对象等场景高效得多。理解它是读懂现代 C++ 库代码的关键。'
          ],
          code: `#include <vector>\n#include <utility>\n#include <iostream>\n\nint main() {\n    std::vector<int> a{1, 2, 3, 4, 5};\n    std::vector<int> b = std::move(a);  // 移动，而非拷贝\n\n    std::cout << "b大小=" << b.size() << "\\n";\n    std::cout << "a大小=" << a.size() << "\\n";  // a 已被掏空\n    return 0;\n}`,
          codeCaption: 'std::move 移动语义',
          keyPoints: [
            '右值引用 T&& 绑定临时对象，支持移动语义。',
            'std::move 把左值转为右值引用，触发移动。',
            '移动"窃取"资源，避免昂贵拷贝。',
            'C++11 核心特性，现代 C++ 库的基础。'
          ]
        },
        {
          title: '第 14 章 · 多线程与并发',
          body: [
            'C++11 起，多线程成为语言标准的一部分（此前依赖平台库）。std::thread 创建线程，join 等待线程结束，detach 让线程独立运行。',
            '多线程共享数据时要用互斥锁 std::mutex 保护临界区，配合 std::lock_guard 或 std::unique_lock 实现 RAII 式加锁（自动释放）。std::atomic 提供原子操作，适合简单计数器。',
            '并发编程要警惕数据竞争和死锁。优先用高层抽象（如 std::async、条件变量），并养成用工具检测的习惯。'
          ],
          code: `#include <thread>\n#include <mutex>\n#include <iostream>\n\nstd::mutex mtx;\n\nvoid work(int id) {\n    std::lock_guard<std::mutex> lock(mtx);\n    std::cout << "线程" << id << "工作中\\n";\n}\n\nint main() {\n    std::thread t1(work, 1), t2(work, 2);\n    t1.join();\n    t2.join();\n    return 0;\n}\n/* 编译：g++ -std=c++11 demo.cpp -pthread */`,
          codeCaption: '线程与互斥锁',
          keyPoints: [
            'std::thread 创建线程，join 等待结束。',
            'std::mutex + lock_guard 保护共享数据（RAII 加锁）。',
            'std::atomic 提供无锁原子操作。',
            '编译多线程程序需加 -pthread。'
          ]
        },
        {
          title: '第 15 章 · 现代 C++ 新特性（C++17/20）',
          body: [
            '现代 C++ 引入许多提升表达力的特性。C++17 有：结构化绑定（auto [a,b] = pair）、std::optional（可能为空的值）、std::variant（类型安全的联合体）、std::string_view（轻量字符串视图）、if constexpr。',
            'C++20 带来四大特性：Concepts（约束模板）、Ranges（组合式序列处理）、Coroutines（协程）、Modules（模块）。还有三路比较运算符 <=>、std::span 等。',
            '这些特性让 C++ 更安全、更简洁。建议在实际项目中逐步采用——工程上常以 C++17 为基线，按需升级到 C++20。你可以在本站 C++ 的"成长历史"年轮里看到每个标准的完整演进。'
          ],
          code: `#include <optional>\n#include <ranges>\n#include <vector>\n#include <iostream>\n\nstd::optional<int> find(int x) {\n    if (x > 0) return x * 2;\n    return std::nullopt;\n}\n\nint main() {\n    if (auto v = find(5)) std::cout << *v << "\\n";  // C++17 optional\n\n    std::vector<int> nums{1,2,3,4,5,6};\n    auto evens = nums | std::views::filter([](int n){ return n%2==0; });\n    for (int x : evens) std::cout << x << " ";  // C++20 Ranges\n    return 0;\n}`,
          codeCaption: 'optional 与 Ranges',
          keyPoints: [
            'C++17：结构化绑定、optional、variant、string_view。',
            'C++20 四大特性：Concepts、Ranges、Coroutines、Modules。',
            'std::optional 表示"可能有值"，比哨兵值安全。',
            '工程上以 C++17 为基线，按需升级 C++20。'
          ],
          note: 'Ranges 需要 C++20 及支持该特性的编译器（GCC 10+、Clang 13+）。'
        },
        {
          title: '第 16 章 · 综合实践与下一步',
          body: [
            '至此你已掌握 C++ 的核心知识体系：基础语法 → 面向对象 → 模板泛型 → STL → RAII → 现代特性。这条路径既是 C++ 的，也是绝大多数现代语言的共同骨架。',
            '接下来建议做真实项目巩固：写一个通讯录（练类与容器）、一个小型游戏（练面向对象与多态）、一个文本处理工具（练算法与文件）。写的过程中学会用调试器和性能分析工具。',
            'C++ 学习曲线陡峭，但回报丰厚——它教会你理解内存、性能与抽象的本质。想深入可继续研究：模板元编程、并发模型、设计模式，以及本站里受 C++ 影响的 C#、Java、Rust 等语言。编程能力的提升，终究靠不断写代码与解决问题。'
          ],
          keyPoints: [
            'C++ 核心：语法 → 面向对象 → 模板 → STL → RAII → 现代特性。',
            '通过真实项目（通讯录、游戏、工具）巩固。',
            '善用调试器与性能分析工具。',
            '深入方向：模板元编程、并发、设计模式。'
          ]
        }
      ]
    }
  ]
});

/* --- languages/csharp.js --- */
/* C# · 语言档案（已校准）
   依据：Microsoft Learn C# 版本历史、ECMA-334 标准、C# 官方文档
   注意：C# 1.0 于 2002 年 1 月随 Visual Studio .NET 2002 发布，设计始于 1999 年 */
LANG_REGISTRY.push({
  id: 'csharp',
  name: 'C#',
  zhName: 'C Sharp',
  born: 2000,
  creator: 'Anders Hejlsberg / Microsoft',
  color: '#9b4f96',
  paradigm: '面向对象 / 多范式',
  tagline: '微软 .NET 生态的核心语言。',
  flagship: false,

  rings: [
    {
      year: 1999,
      version: '设计立项',
      title: 'Anders Hejlsberg 主导',
      desc: 'C# 之父 Anders Hejlsberg（Turbo Pascal、Delphi、C# 的设计者）在微软启动新语言项目，目标是为 .NET 平台打造一门"简单、现代、通用、面向对象"的语言。'
    },
    {
      year: 2002,
      version: 'C# 1.0',
      title: '正式发布',
      desc: '2002 年 1 月随 Visual Studio .NET 2002 发布，语法类似 Java，具备类、委托、事件、异常处理与垃圾回收。'
    },
    {
      year: 2005,
      version: 'C# 2.0',
      title: '泛型革命',
      desc: '11 月随 .NET 2.0 发布，引入泛型、可空值类型 int?、迭代器 yield、匿名方法、分部类型，类型安全与代码复用大幅提升。'
    },
    {
      year: 2007,
      version: 'C# 3.0',
      title: 'LINQ 声明式革命',
      desc: '随 .NET 3.5 发布，引入 LINQ 查询表达式、var 类型推断、Lambda、扩展方法、匿名类型——把 SQL 式查询带进语言，奠定函数式/面向对象混合风格。'
    },
    {
      year: 2010,
      version: 'C# 4.0',
      title: '动态互操作',
      desc: '引入 dynamic 动态类型、命名参数与可选参数、协变逆变，改善与 COM、动态语言的互操作。'
    },
    {
      year: 2012,
      version: 'C# 5.0',
      title: 'async/await',
      desc: '引入 async/await 异步编程模型，用同步写法表达异步流程，彻底改变 .NET 的并发编程体验。'
    },
    {
      year: 2015,
      version: 'C# 6.0',
      title: 'Roslyn 编译器',
      desc: '编译器用 C# 重写并开源（Roslyn），带来字符串插值、null 条件运算符 ?.、nameof、异常过滤器等大量生产力改进。'
    },
    {
      year: 2016,
      version: '.NET Core 跨平台',
      title: '走向开放',
      desc: '.NET Core 1.0 发布，C# 摆脱 Windows 束缚，走向 Linux/macOS 与云原生；2017 年 C# 7 引入模式匹配、元组、ref 局部。'
    },
    {
      year: 2019,
      version: 'C# 8.0',
      title: '可空引用类型',
      desc: '引入可空引用类型（编译期杜绝空引用）、switch 表达式、using 声明、异步流，.NET Core 3.0 支撑。'
    },
    {
      year: 2020,
      version: 'C# 9.0',
      title: 'record 记录类型',
      desc: '引入 record 不可变数据类、init 访问器、顶级语句、目标类型推断 new，.NET 5 统一平台。'
    },
    {
      year: 2024,
      version: 'C# 13',
      title: '持续演进',
      desc: 'C# 12（2023）带来主构造函数、集合表达式；C# 13（2024，.NET 9）改进 params 集合与锁对象。C# 保持每年一版的节奏。'
    }
  ],

  influencedBy: ['c', 'cpp', 'java', 'delphi'],
  influences: ['kotlin', 'typescript'],

  tutorials: [
    {
      id: 'csharp-zero',
      title: 'C# 零基础完整教程',
      desc: '从第一行代码到面向对象、LINQ、异步与现代特性，循序渐进掌握 C# 核心。学完可独立编写桌面、Web 与工具程序。',
      level: '系统课程',
      chapters: [
        {
          title: '第 1 章 · 认识 C#',
          body: [
            'C#（读作 C Sharp）由 Anders Hejlsberg 主导设计，1999 年在微软立项，2002 年 1.0 随 Visual Studio .NET 2002 正式发布。设计目标是融合 C++ 的强大与 Visual Basic 的易用，成为"简单、现代、通用、面向对象"的语言。',
            'C# 运行在 .NET 平台上：源代码编译成中间语言 IL，由公共语言运行时（CLR）执行。CLR 提供垃圾回收、类型安全、异常处理，类似 Java 的 JVM。C# 与 Java 语法相似，但更强调属性、事件、委托、LINQ 等特性。',
            '2016 年 .NET Core 发布后，C# 走向跨平台与云原生。如今 C# 广泛用于企业后端（ASP.NET Core）、游戏（Unity）、桌面应用与工具开发。本教程基于现代 C#（.NET 8 / C# 12 基线）。'
          ],
          keyPoints: [
            'C# 由 Anders Hejlsberg 设计，2002 年发布 1.0。',
            '运行在 .NET 平台，IL + CLR 类似 Java 的字节码 + JVM。',
            '语法类似 Java，但有属性、事件、委托、LINQ 等特色。',
            '.NET Core（2016）后跨平台，本教程基于 .NET 8 / C# 12。'
          ]
        },
        {
          title: '第 2 章 · 搭建环境与第一个程序',
          body: [
            '安装 .NET SDK（dotnet.microsoft.com），用 dotnet --version 验证。推荐 VS Code + C# 扩展，或使用 Visual Studio / Rider。.NET SDK 自带编译器与项目模板。',
            '用 dotnet new console -n Hello 创建控制台项目，进入目录后 dotnet run 运行。Program.cs 里含顶级语句——C# 9 起可省略 class 和 Main，直接写语句。',
            '传统写法用 class Program { static void Main() {...} }。Console.WriteLine 输出并换行。dotnet build 只编译，dotnet run 编译并运行。'
          ],
          code: `// Program.cs（顶级语句，C# 9+）\nstring name = "LangRings";\nConsole.WriteLine($"Hello, {name}!");\nConsole.WriteLine("你好，世界！");\n\n/* dotnet new console -n Hello\n   cd Hello && dotnet run\n\n   传统写法：\n   class Program {\n     static void Main() {\n       Console.WriteLine("Hello");\n     }\n   }\n*/`,
          codeCaption: '第一个 C# 程序',
          keyPoints: [
            '安装 .NET SDK，dotnet new console 创建项目。',
            'dotnet run 运行，dotnet build 编译。',
            '顶级语句（C# 9+）可省略 class/Main。',
            'Console.WriteLine 输出换行，$"..." 是字符串插值。'
          ]
        },
        {
          title: '第 3 章 · 变量与数据类型',
          body: [
            'C# 是强类型语言。声明：int age = 25;。var 可让编译器推断类型 var name = "小明";（推断为 string）。类型分值类型（int/double/bool/char/struct）和引用类型（string/class/array）。',
            '常用类型：int、double、decimal（金融精确计算）、bool、char、string。值类型直接存值，引用类型存对象地址。string 是不可变的引用类型。',
            '命名用 camelCase（局部变量）和 PascalCase（方法/类）。const 定义编译期常量。C# 8 起有可空引用类型 string?，配合编译期检查杜绝空引用。'
          ],
          code: `int age = 25;\nvar name = "小明";           // 推断为 string\ndouble height = 1.75;\ndecimal price = 19.99m;      // 精确小数，后缀 m\nbool isStudent = true;\nchar grade = 'A';\nstring? nickname = null;     // 可空引用类型（C# 8+）\n\nConsole.WriteLine($"{name} {age}岁 身高{height}");\nConsole.WriteLine(price + "元");\nConsole.WriteLine(age.GetType());`,
          codeCaption: '变量与类型',
          keyPoints: [
            '强类型，var 让编译器推断，decimal 用于精确计算。',
            '值类型存值，引用类型存地址，string 不可变。',
            '命名：局部变量 camelCase，方法/类 PascalCase。',
            'string? 可空引用类型配合编译检查防空引用。'
          ]
        },
        {
          title: '第 4 章 · 运算符与控制流',
          body: [
            '运算符：+ - * / %，** 没有（用 Math.Pow）。/ 用于整数是整除。比较 == != > <，逻辑 && || !。字符串用 + 拼接，配合字符串插值 $"..." 更方便。',
            '条件 if/else if/else，循环 for/while/do-while/foreach。foreach 遍历集合：foreach (var x in list)。switch 支持模式匹配——C# 7+ 可直接匹配类型、范围，C# 8 的 switch 表达式用 => 返回值。',
            'break 跳出、continue 继续下一轮。三元运算符 cond ? a : b。空条件运算符 ?.（C# 6）安全访问：user?.Address?.City 为 null 时返回 null 而非报错。'
          ],
          code: `int score = 85;\nstring grade = score switch {  // switch 表达式（C# 8+）\n    >= 90 => "优秀",\n    >= 60 => "及格",\n    _ => "不及格"\n};\nConsole.WriteLine(grade);\n\nfor (int i = 0; i < 3; i++) Console.WriteLine(i);\n\nvar nums = new[] { 1, 2, 3 };\nforeach (var n in nums) Console.WriteLine(n);\n\nstring? city = null;\nConsole.WriteLine(city?.ToUpper() ?? "未知");  // ?. 与 ??`,
          codeCaption: 'switch 表达式、foreach 与 ?.',
          keyPoints: [
            '整数 / 是整除，字符串拼接用 + 或插值。',
            'foreach 遍历集合，switch 表达式用 => 返回值。',
            'switch 支持模式匹配（值/类型/范围）。',
            '?. 安全访问，?? 空值合并，避免空引用。'
          ]
        },
        {
          title: '第 5 章 · 类与对象',
          body: [
            '类是 C# 的核心。用 class 定义，字段是数据，方法是行为。构造方法与类同名、无返回值，new 时调用。属性（property）是 C# 特色：get/set 访问器封装字段，可加验证逻辑。',
            '访问修饰符：public（公开）、private（私有，默认）、protected（子类可见）、internal（程序集内）。用 this 指代当前对象。',
            '对象是类的实例。C# 用 new 创建对象，由 CLR 垃圾回收自动管理内存，无需手动 delete。只读字段用 readonly，静态成员用 static 属于类型本身。'
          ],
          code: `class Person {\n    private string _name = "";\n    public string Name {          // 属性\n        get => _name;\n        set => _name = value ?? "匿名";\n    }\n    public int Age { get; set; }  // 自动属性\n\n    public Person(string name, int age) {\n        Name = name; Age = age;\n    }\n    public void Introduce() =>\n        Console.WriteLine($"{Name}今年{Age}岁");\n}\n\nvar p = new Person("小明", 20);\np.Introduce();`,
          codeCaption: '类、属性与构造方法',
          keyPoints: [
            'class 定义类，构造方法与类同名，new 创建实例。',
            '属性用 get/set 封装字段，自动属性 { get; set; } 简洁。',
            '访问修饰符 public/private/protected/internal。',
            'CLR 垃圾回收自动管理内存，无需手动释放。'
          ]
        },
        {
          title: '第 6 章 · 继承、接口与多态',
          body: [
            '继承用冒号：class Dog : Animal。子类继承父类 public/protected 成员，可重写虚方法（父类 virtual，子类 override）。base 调用父类构造或方法。C# 只支持单继承。',
            '接口定义行为规范：interface IFlyable { void Fly(); }，类用 : IFlyable 实现，可实现多个接口。接口可含默认实现（C# 8+）。抽象类和接口的选择：强调"是什么"用抽象类，强调"能做什么"用接口。',
            '多态指同一调用根据实际对象执行不同实现。虚方法重写实现运行时多态。new 关键字可隐藏成员（不推荐滥用）。object 是所有类型的基类，ToString() 可重写。'
          ],
          code: `interface IFlyable { void Fly(); }\n\nabstract class Animal {\n    public string Name;\n    protected Animal(string name) { Name = name; }\n    public abstract void Speak();\n}\n\nclass Bird : Animal, IFlyable {\n    public Bird(string name) : base(name) { }\n    public override void Speak() => Console.WriteLine($"{Name}：啾啾");\n    public void Fly() => Console.WriteLine($"{Name}在飞");\n}\n\nIFlyable b = new Bird("小鸟");\nb.Fly();`,
          codeCaption: '继承、接口与重写',
          keyPoints: [
            'class D : B 继承，virtual/override 重写虚方法，base 调父类。',
            'interface 定义行为，可实现多个接口。',
            '单继承，但接口可多实现。',
            '多态：同一调用按对象实际类型执行不同实现。'
          ]
        },
        {
          title: '第 7 章 · 数组、集合与泛型',
          body: [
            '数组定长：int[] nums = {1,2,3}; 或 new int[5]。长度 Length，索引从 0 开始。多维数组 int[,] 和锯齿数组 int[][] 都支持。',
            '泛型集合更常用：List<T>（动态数组）、Dictionary<TKey,TValue>（键值对）、HashSet<T>（去重）、Queue<T>、Stack<T>。用 System.Collections.Generic 命名空间。',
            '泛型让代码类型安全且免装箱：List<int> 只能存 int。var 常与集合配合。LINQ 为集合提供丰富的查询方法（下一章）。初始化器 new List<int>{1,2,3} 简洁直观。'
          ],
          code: `using System.Collections.Generic;\n\nint[] arr = { 3, 1, 2 };\nConsole.WriteLine(arr.Length);\n\nvar list = new List<int> { 1, 2, 3 };\nlist.Add(4);\nConsole.WriteLine(string.Join(", ", list));\n\nvar scores = new Dictionary<string, int> {\n    ["小明"] = 90, ["小红"] = 95\n};\nConsole.WriteLine(scores["小明"]);\n\nvar unique = new HashSet<int> { 1, 2, 2, 3 };\nConsole.WriteLine(unique.Count);  // 3`,
          codeCaption: '数组与泛型集合',
          keyPoints: [
            '数组定长，Length 取长度，支持多维与锯齿数组。',
            'List<T>/Dictionary<K,V>/HashSet<T> 是常用泛型集合。',
            '泛型类型安全、免装箱，用初始化器简洁创建。',
            'string.Join 拼接序列，命名空间 System.Collections.Generic。'
          ]
        },
        {
          title: '第 8 章 · 委托、事件与 Lambda',
          body: [
            '委托（delegate）是类型安全的函数指针，可把方法当值传递：delegate int Calc(int a, int b)。C# 用委托实现回调，是事件与 LINQ 的基础。',
            '事件（event）基于委托，是发布/订阅模式：发布者定义 event，订阅者用 += 注册处理函数，用 -= 取消。GUI 按钮点击等场景大量使用事件。',
            'Lambda 表达式 (x) => x * x 是匿名函数的简洁写法，可赋值给委托或表达式树。内置委托 Func<T,R>（有返回）、Action<T>（无返回）、Predicate<T>（返回 bool）。Lambda 是 LINQ 的核心。'
          ],
          code: `// 内置委托\nFunc<int, int> square = x => x * x;\nAction<string> print = msg => Console.WriteLine(msg);\nPredicate<int> isEven = n => n % 2 == 0;\nConsole.WriteLine(square(5));\nprint("Lambda 你好");\n\n// 事件\nclass Button {\n    public event EventHandler? Clicked;\n    public void Press() => Clicked?.Invoke(this, EventArgs.Empty);\n}\nvar btn = new Button();\nbtn.Clicked += (s, e) => Console.WriteLine("按钮被点击");\nbtn.Press();`,
          codeCaption: '委托、Lambda 与事件',
          keyPoints: [
            '委托是类型安全的函数引用，可传递方法。',
            '事件基于委托，+= 订阅、-= 取消，用于发布订阅。',
            'Lambda (x) => 表达式 是匿名函数简洁写法。',
            '内置委托 Func/Action/Predicate，Lambda 是 LINQ 基础。'
          ]
        },
        {
          title: '第 9 章 · LINQ',
          body: [
            'LINQ（Language Integrated Query，语言集成查询）是 C# 3.0 的杀手级特性，把查询能力直接嵌入语言。可用类似 SQL 的查询语法，也可用链式方法语法。',
            '查询语法：from x in list where ... orderby ... select ...。方法语法：list.Where(...).OrderBy(...).Select(...)。两者等价，编译后都是扩展方法调用。',
            '常用操作符：Where（过滤）、Select（投影）、OrderBy（排序）、GroupBy（分组）、Join（连接）、Aggregate（聚合）、First/Single、Any/All、Sum/Count。LINQ 是惰性求值的——查询在枚举时才执行。'
          ],
          code: `using System.Linq;\n\nvar nums = new[] { 5, 2, 9, 1, 6, 3 };\n\n// 方法语法\nvar evens = nums.Where(n => n % 2 == 0)\n                .OrderBy(n => n)\n                .Select(n => n * n);\nConsole.WriteLine(string.Join(", ", evens));  // 4, 16, 36\n\n// 查询语法\nvar result = from n in nums\n             where n > 2\n             orderby n descending\n             select n;\nConsole.WriteLine(result.Count());\nConsole.WriteLine(nums.Sum());`,
          codeCaption: 'LINQ 方法语法与查询语法',
          keyPoints: [
            'LINQ 把查询嵌入语言，方法语法与查询语法等价。',
            '常用：Where/Select/OrderBy/GroupBy/Join/Aggregate。',
            '基于扩展方法与 Lambda，配合 IEnumerable<T>。',
            '惰性求值：枚举时才真正执行查询。'
          ],
          note: 'LINQ 自 C# 3.0（2007）引入，是 C# 最具辨识度的特性。'
        },
        {
          title: '第 10 章 · 异常处理',
          body: [
            'C# 用 try/catch/finally 处理异常。可能出错的代码放 try，catch 捕获特定异常（可多个，从具体到一般），finally 无论是否出错都执行，用于释放资源。',
            '所有异常继承自 System.Exception。常见：NullReferenceException、ArgumentException、InvalidOperationException、DivideByZeroException。用 throw 主动抛出异常。',
            'using 语句（using var）能自动释放实现了 IDisposable 的资源，比 try/finally 简洁。自定义异常继承 Exception。不要吞掉异常——至少记录日志或包装后重新抛出。'
          ],
          code: `try {\n    int result = 10 / int.Parse("0");\n} catch (DivideByZeroException ex) {\n    Console.WriteLine("除数不能为0：" + ex.Message);\n} catch (Exception ex) {\n    Console.WriteLine("其他错误：" + ex.Message);\n} finally {\n    Console.WriteLine("清理完毕");\n}\n\n// throw 抛出异常\nif (age < 0) throw new ArgumentException("年龄不能为负");\n\n// using 自动释放资源\nusing var reader = new StreamReader("data.txt");\nConsole.WriteLine(reader.ReadToEnd());`,
          codeCaption: 'try/catch/finally 与 using',
          keyPoints: [
            'try/catch 捕获，finally 必定执行。',
            'catch 从具体到一般，所有异常继承 Exception。',
            'throw 主动抛出，自定义异常继承 Exception。',
            'using var 自动释放 IDisposable 资源。'
          ]
        },
        {
          title: '第 11 章 · 异步编程 async/await',
          body: [
            'C# 5.0 引入 async/await，用同步写法表达异步流程。async 方法返回 Task（无返回值）或 Task<T>（有返回值），await 异步等待不阻塞线程。',
            'await 挂起当前方法，把控制权交还调用方，任务完成后从挂起点继续。相比传统回调，代码逻辑线性清晰。Task.WhenAll 并发等待多个任务。',
            '异步适合 I/O 密集场景（网络请求、文件读写）——等待期间线程可被复用。CPU 密集场景用 Task.Run 放到线程池。注意：异步方法命名以 Async 结尾是约定；避免 async void（除事件处理）。'
          ],
          code: `async Task<string> FetchAsync(int id) {\n    await Task.Delay(500);          // 模拟异步 I/O\n    return $"数据 {id}";\n}\n\nasync Task RunAsync() {\n    Console.WriteLine("开始");\n    string data = await FetchAsync(1);\n    Console.WriteLine(data);\n\n    // 并发执行多个任务\n    var tasks = new[] { FetchAsync(2), FetchAsync(3) };\n    var results = await Task.WhenAll(tasks);\n    Console.WriteLine(string.Join(", ", results));\n}\n\nawait RunAsync();  // 顶级语句中可 await`,
          codeCaption: 'async/await 与 Task.WhenAll',
          keyPoints: [
            'async 方法返回 Task/Task<T>，await 非阻塞等待。',
            'Task.WhenAll 并发等待多个任务。',
            '适合 I/O 密集，CPU 密集用 Task.Run。',
            '方法名以 Async 结尾，避免 async void。'
          ],
          note: 'async/await 自 C# 5.0（2012）引入。'
        },
        {
          title: '第 12 章 · 现代 C# 特性',
          body: [
            'C# 6 的null条件运算符 ?.、字符串插值 $""、nameof、表达式主体成员让代码简洁。C# 7 的模式匹配、元组 (int, string)、out var 增强表达力。',
            'C# 8 的可空引用类型（启用后编译期检查 null）、switch 表达式、using 声明、范围与索引 ^1/.. 提升安全性。C# 9 的 record 记录类一行定义不可变数据，init 访问器只允许初始化时赋值。',
            'C# 10 的全局 using、文件作用域命名空间；C# 11 的原始字符串字面量 """、required 成员；C# 12 的主构造函数、集合表达式 []。C# 保持每年一版的快速演进。'
          ],
          code: `// record 记录类（C# 9+）\nrecord Point(int X, int Y);\nvar p = new Point(3, 4);\nConsole.WriteLine(p);            // Point { X = 3, Y = 4 }\nvar p2 = p with { X = 10 };      // with 表达式创建副本\n\n// 模式匹配 + 元组\nobject obj = 42;\nstring desc = obj switch {\n    int n when n > 0 => $"正整数 {n}",\n    string s => $"字符串 {s}",\n    _ => "其他"\n};\nConsole.WriteLine(desc);\n\n// 原始字符串字面量（C# 11+）\nvar json = """{"name": "test"}""";`,
          codeCaption: 'record、模式匹配与原始字符串',
          keyPoints: [
            'record 定义不可变数据类，with 表达式创建副本。',
            '模式匹配 switch + when 条件，元组简化多值返回。',
            '可空引用类型编译期检查 null，范围索引 ^/..。',
            'C# 每年一版：6→14 持续增加生产力特性。'
          ]
        },
        {
          title: '第 13 章 · 文件 IO 与序列化',
          body: [
            'System.IO 命名空间提供文件操作：File.ReadAllText/WriteAllText 一次读写，File.ReadAllLines 读所有行。Path.Combine 拼接路径，Directory 操作目录。',
            'StreamReader/StreamWriter 逐行处理大文件，配合 using 自动关闭。FileStream 处理二进制。编码建议 UTF-8。',
            'JSON 序列化用 System.Text.Json（.NET Core 3+ 内置，高性能）：JsonSerializer.Serialize 对象转 JSON，Deserialize<T> JSON 转对象。旧项目可能用 Newtonsoft.Json。'
          ],
          code: `using System.IO;\nusing System.Text.Json;\n\n// 文件读写\nFile.WriteAllText("demo.txt", "你好，C#！", System.Text.Encoding.UTF8);\nstring text = File.ReadAllText("demo.txt");\nConsole.WriteLine(text);\n\n// 逐行读取\nforeach (var line in File.ReadLines("demo.txt"))\n    Console.WriteLine(line);\n\n// JSON 序列化\nrecord User(string Name, int Age);\nvar json = JsonSerializer.Serialize(new User("小明", 25));\nConsole.WriteLine(json);\nvar user = JsonSerializer.Deserialize<User>(json);\nConsole.WriteLine(user?.Name);`,
          codeCaption: '文件读写与 JSON 序列化',
          keyPoints: [
            'File.ReadAllText/WriteAllText 一次读写，ReadLines 逐行。',
            'Path.Combine 拼路径，Directory 操作目录。',
            'StreamReader/Writer 处理大文件，配合 using。',
            'System.Text.Json 高性能序列化，Serialize/Deserialize。'
          ]
        },
        {
          title: '第 14 章 · 综合实践与下一步',
          body: [
            '至此你已掌握 C# 核心知识体系：基础语法 → 面向对象 → 集合泛型 → 委托事件 → LINQ → 异常 → 异步 → 现代特性 → IO。这是 .NET 开发的坚实基础。',
            '接下来按方向深入：Web 后端用 ASP.NET Core（Minimal API / MVC）、桌面用 WPF/WinForms/MAUI、游戏用 Unity、数据用 EF Core（ORM）。做一个真实项目巩固——比如一个待办 API、一个记账本或一个小游戏。',
            'C# 生态成熟、工具链优秀（Visual Studio / Rider）。想深入可研究：依赖注入、表达式树、反射、性能调优、.NET 运行时原理。也可看看本站影响 C# 的 C、C++、Java，以及 C# 影响的 TypeScript。编程能力终究靠不断写代码与解决问题。'
          ],
          code: `// ASP.NET Core Minimal API 示例\nvar builder = WebApplication.CreateBuilder(args);\nvar app = builder.Build();\n\napp.MapGet("/hello", (string name = "World") =>\n    Results.Ok(new { message = $"Hello, {name}!" }));\n\napp.MapPost("/echo", (Todo item) => Results.Ok(item));\n\napp.Run();\n\nrecord Todo(int Id, string Title, bool Done);\n\n/* dotnet new web -n MyApi\n   项目模板自动生成 Program.cs */`,
          codeCaption: 'ASP.NET Core 小示例',
          keyPoints: [
            '核心：语法 → OOP → 集合泛型 → 委托 → LINQ → 异步 → 现代特性。',
            '方向：ASP.NET Core（Web）、WPF/MAUI（桌面）、Unity（游戏）。',
            'EF Core 做 ORM，依赖注入是 .NET 核心模式。',
            '通过真实项目巩固，善用 Visual Studio/Rider。'
          ]
        }
      ]
    }
  ]
});

/* --- languages/fortran.js --- */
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

/* --- languages/go.js --- */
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
      id: 'go-zero',
      title: 'Go 零基础完整教程',
      desc: '从第一行代码到并发、接口、错误处理与泛型，循序渐进掌握 Go 核心。学完可独立编写命令行工具与后端服务。',
      level: '系统课程',
      chapters: [
        {
          title: '第 1 章 · 认识 Go',
          body: [
            'Go（又称 Golang）由 Rob Pike、Ken Thompson 和 Robert Griesemer 于 2007 在 Google 发起，2009 年 11 月开源。设计初衷是解决 C++/Java 在多核、大规模分布式系统中的痛点：编译慢、依赖复杂、并发难写。',
            'Go 的核心特点是：语法简洁、编译极快、原生并发（goroutine）、静态类型、自带垃圾回收。它刻意保持语言小而精——没有继承、没有泛型（1.18 前）、没有异常，一切追求简单明确。',
            'Go 是云原生时代的主导语言：Docker、Kubernetes、etcd、Prometheus、Terraform 都由 Go 编写。Go 1.0（2012）确立了向后兼容承诺——为 Go 1 写的程序应能在未来版本继续编译。'
          ],
          keyPoints: [
            'Go 2007 年由 Pike/Thompson/Griesemer 在 Google 发起，2009 开源。',
            '设计目标：简洁、快编译、原生并发，应对多核与分布式。',
            '语法精简，无继承无异常（早期），追求简单。',
            '云原生基石：Docker/K8s 等，Go 1.0 承诺向后兼容。'
          ]
        },
        {
          title: '第 2 章 · 搭建环境与第一个程序',
          body: [
            '到 go.dev/dl 下载并安装 Go，用 go version 验证。Go 自带工具链：go run（直接运行）、go build（编译成二进制）、go fmt（格式化代码）。推荐 VS Code + Go 扩展。',
            '新建 hello.go。每个 Go 程序都属于某个 package，main 包是可执行程序入口，func main() 是入口函数。fmt.Println 输出并换行。',
            '用 go run hello.go 直接运行，或 go build hello.go 生成可执行文件再运行。Go 代码不需要分号结尾，由编译器自动插入。花括号必须和 func 在同一行——这是强制的代码风格。'
          ],
          code: `// hello.go\npackage main\n\nimport "fmt"\n\nfunc main() {\n    fmt.Println("Hello, LangRings!")\n    fmt.Println("你好，世界！")\n}\n\n/* 运行：go run hello.go\n   编译：go build hello.go && ./hello */`,
          codeCaption: '第一个 Go 程序',
          keyPoints: [
            '用 go version 验证安装，go run 直接运行。',
            'main 包 + func main() 是可执行程序入口。',
            'fmt.Println 输出换行，import 导入包。',
            '无需分号，左花括号必须与 func 同行。'
          ]
        },
        {
          title: '第 3 章 · 变量与基本类型',
          body: [
            'Go 是静态类型语言。声明变量：var x int = 10，或用短声明 x := 10（只能在函数内使用，类型自动推断）。const PI = 3.14 声明常量。',
            '基本类型：bool、string、整数（int/int8/int64、uint 系列）、浮点（float32/float64）、复数（complex64/128）。int 的大小依赖平台（32 或 64 位）。',
            'Go 强调明确：类型不会自动转换，int 和 int64 是不同类型，必须显式转换 int64(x)。未使用的变量或导入会导致编译错误——这保证了代码整洁。零值机制：变量声明未赋值时自动获得零值（数值 0、字符串 ""、bool false）。'
          ],
          code: `package main\n\nimport "fmt"\n\nfunc main() {\n    var a int = 10\n    b := 20               // 短声明，类型推断\n    const PI = 3.14159\n    var name string       // 零值 ""\n    var ok bool           // 零值 false\n\n    fmt.Println(a, b, PI, name, ok)\n    fmt.Printf("类型：%T\\n", b)\n\n    var x int = 5\n    fmt.Println(int64(x))  // 显式转换\n}`,
          codeCaption: '变量声明、类型与零值',
          keyPoints: [
            'var x int 声明，x := 10 短声明（函数内）。',
            '静态类型，不自动转换，需显式 int64(x)。',
            '未使用的变量/导入会编译报错，保证整洁。',
            '零值：数值 0、字符串 ""、bool false。'
          ]
        },
        {
          title: '第 4 章 · 控制流',
          body: [
            'Go 只有一种循环关键字 for，没有 while/do-while。for i := 0; i < 10; i++ 是标准形式，for cond {} 相当于 while，for {} 是无限循环。',
            'if 语句可直接跟一个初始化语句：if x := f(); x > 0 { ... }，变量 x 作用域限于 if 块。if/else 的花括号必须和条件同一行。',
            'switch 比 C/Java 更灵活：默认自动 break（不需要显式写），case 可有多个值，可省略表达式作条件判断（switch true）。没有三元运算符，只能用 if/else。'
          ],
          code: `package main\n\nimport "fmt"\n\nfunc main() {\n    for i := 0; i < 3; i++ {\n        fmt.Println("第", i+1, "次")\n    }\n\n    score := 85\n    if score >= 90 {\n        fmt.Println("优秀")\n    } else if score >= 60 {\n        fmt.Println("及格")\n    } else {\n        fmt.Println("不及格")\n    }\n\n    switch score / 10 {\n    case 9, 10:\n        fmt.Println("A")\n    case 8:\n        fmt.Println("B")  // 自动 break\n    default:\n        fmt.Println("C")\n    }\n}`,
          codeCaption: 'for、if 与 switch',
          keyPoints: [
            '只有 for 一种循环，可模拟 while 和无限循环。',
            'if 可带初始化语句：if x := f(); x > 0。',
            'switch 自动 break，case 可多值，可省略表达式。',
            '没有三元运算符，用 if/else 替代。'
          ]
        },
        {
          title: '第 5 章 · 数组与切片',
          body: [
            '数组是定长的：var arr [5]int，长度是类型的一部分，[3]int 和 [5]int 是不同类型。数组赋值会整体拷贝，所以很少直接用，多用切片。',
            '切片（slice）是动态的、最常用的序列类型：nums := []int{1, 2, 3}。它是对底层数组的视图，包含长度 len 和容量 cap。append(s, x) 追加元素，超出容量会自动扩容。',
            '切片支持切片操作 s[1:3]（含头不含尾）。make([]int, 长度, 容量) 创建切片。切片是引用语义——传递给函数后修改会影响底层数组。理解切片与数组的区别是 Go 的关键。'
          ],
          code: `package main\n\nimport "fmt"\n\nfunc main() {\n    arr := [3]int{1, 2, 3}    // 数组，定长\n    s := []int{1, 2, 3}       // 切片，动态\n\n    s = append(s, 4, 5)\n    fmt.Println(s, len(s), cap(s))\n\n    sub := s[1:3]             // [2 3]\n    fmt.Println(sub)\n\n    // 切片是引用：修改影响底层\n    sub[0] = 99\n    fmt.Println(s)            // [1 99 3 4 5]\n\n    m := make([]int, 3, 5)\n    fmt.Println(m, len(m), cap(m))\n}`,
          codeCaption: '数组、切片与 append',
          keyPoints: [
            '数组定长，长度是类型一部分；切片动态，最常用。',
            'append 追加，超出容量自动扩容。',
            '切片 s[low:high] 含头不含尾，len/cap 查长度容量。',
            '切片是引用语义，make 可指定长度与容量。'
          ]
        },
        {
          title: '第 6 章 · Map 与结构体',
          body: [
            'map 是键值对集合（哈希表）：m := make(map[string]int)，或字面量 m := map[string]int{"a": 1}。用 m["key"] 读写，key 不存在返回零值。用 v, ok := m["key"] 判断是否存在。',
            'map 的 key 必须可比较（如 string、int），value 任意类型。用 delete(m, key) 删除。map 是引用类型，传递给函数会共享同一份数据。遍历顺序是随机的，不要依赖顺序。',
            '结构体 struct 把多个字段组合成一个类型：type Person struct { Name string; Age int }。用 Person{Name: "小明", Age: 20} 创建，用 p.Name 访问字段。结构体是值类型，赋值会拷贝。'
          ],
          code: `package main\n\nimport "fmt"\n\ntype Person struct {\n    Name string\n    Age  int\n}\n\nfunc main() {\n    scores := map[string]int{"小明": 90, "小红": 95}\n    scores["小刚"] = 88\n    fmt.Println(scores["小明"])\n\n    if v, ok := scores["无名"]; ok {\n        fmt.Println("找到：", v)\n    } else {\n        fmt.Println("不存在")\n    }\n    delete(scores, "小刚")\n\n    p := Person{Name: "小明", Age: 20}\n    fmt.Println(p.Name, p.Age)\n}`,
          codeCaption: 'map 与结构体',
          keyPoints: [
            'map 是哈希表，v, ok := m[k] 判断键是否存在。',
            'map key 必须可比较，遍历顺序随机，delete 删除。',
            'struct 组合字段，用 type 定义，p.Name 访问。',
            'map 引用类型，struct 值类型。'
          ]
        },
        {
          title: '第 7 章 · 函数',
          body: [
            'Go 函数用 func 定义：func add(a, b int) int { return a + b }。参数类型相同可合并写 a, b int。Go 支持多返回值：func div(a, b int) (int, error)，这在错误处理中极为常见。',
            '命名返回值可在函数签名里给返回值起名字，直接 return 即可返回当前值。可变参数用 ...T：func sum(nums ...int) int。',
            '函数是一等公民，可作为值传递、作为返回值。闭包是引用了外部变量的函数。defer 语句延迟执行函数调用，常用于资源释放——defer 在函数返回前执行，多个 defer 按后进先出（LIFO）顺序执行。'
          ],
          code: `package main\n\nimport "fmt"\n\nfunc add(a, b int) int { return a + b }\n\nfunc div(a, b int) (int, error) {\n    if b == 0 { return 0, fmt.Errorf("除数不能为 0") }\n    return a / b, nil\n}\n\nfunc sum(nums ...int) int {\n    total := 0\n    for _, n := range nums { total += n }\n    return total\n}\n\nfunc main() {\n    fmt.Println(add(2, 3))\n    q, err := div(10, 2)\n    fmt.Println(q, err)\n    fmt.Println(sum(1, 2, 3, 4))\n\n    defer fmt.Println("最后执行")\n    fmt.Println("先执行")\n}`,
          codeCaption: '多返回值、可变参数与 defer',
          keyPoints: [
            'func 定义函数，参数类型可合并，支持多返回值。',
            '多返回值常用于返回结果 + error。',
            '可变参数 ...T，函数是一等公民。',
            'defer 延迟到函数返回前执行，多个按 LIFO。'
          ]
        },
        {
          title: '第 8 章 · 错误处理',
          body: [
            'Go 没有异常机制，而是用显式的 error 返回值。约定：错误作为最后一个返回值，nil 表示成功。调用方必须检查 if err != nil { ... }。这是 Go 的标志性风格——错误是普通值，流程清晰可见。',
            '用 errors.New("消息") 或 fmt.Errorf("格式化 %v", x) 创建错误。fmt.Errorf 可用 %w 包装错误，保留原始错误链，errors.Is 和 errors.As 用于判断错误类型。',
            'panic 用于真正无法恢复的严重错误，会终止程序；recover 配合 defer 可捕获 panic，但一般不滥用。日常错误处理应优先返回 error，而非 panic。'
          ],
          code: `package main\n\nimport (\n    "errors"\n    "fmt"\n)\n\nfunc divide(a, b int) (int, error) {\n    if b == 0 {\n        return 0, errors.New("除数不能为 0")\n    }\n    return a / b, nil\n}\n\nfunc main() {\n    if v, err := divide(10, 2); err != nil {\n        fmt.Println("错误：", err)\n    } else {\n        fmt.Println("结果：", v)\n    }\n\n    if _, err := divide(10, 0); err != nil {\n        fmt.Println("捕获：", err)\n    }\n}`,
          codeCaption: 'error 返回值与检查',
          keyPoints: [
            'Go 用显式 error 返回值，nil 表示成功。',
            'errors.New / fmt.Errorf 创建错误，%w 包装错误链。',
            '调用方用 if err != nil 检查。',
            'panic/recover 用于严重情况，日常优先返回 error。'
          ]
        },
        {
          title: '第 9 章 · 方法、接口与嵌入',
          body: [
            '方法是绑定到类型上的函数，通过接收者定义：func (p Person) SayHi() {...}。接收者可以是值或指针——指针接收者 *Person 能修改原对象，值接收者是拷贝。',
            '接口是一组方法签名的集合：type Speaker interface { Speak() string }。任何实现了这些方法的类型都自动满足该接口——这是隐式实现，无需显式声明 implements。这是 Go 多态的核心。',
            '空接口 interface{}（或 any）可表示任意类型。接口组合可构建复杂抽象。Go 没有继承，但结构体嵌入（把一个类型作为匿名字段嵌入）能复用字段和方法，实现类似组合的效果。'
          ],
          code: `package main\n\nimport "fmt"\n\ntype Speaker interface { Speak() string }\n\ntype Dog struct { Name string }\n\n// 值接收者方法\nfunc (d Dog) Speak() string { return d.Name + "：汪汪" }\n\ntype Counter struct { n int }\n\n// 指针接收者：可修改对象\nfunc (c *Counter) Inc() { c.n++ }\nfunc (c *Counter) Get() int { return c.n }\n\nfunc main() {\n    var s Speaker = Dog{Name: "小黑"}\n    fmt.Println(s.Speak())\n\n    c := &Counter{}\n    c.Inc(); c.Inc()\n    fmt.Println(c.Get())  // 2\n\n    var anything any = 42\n    fmt.Println(anything)\n}`,
          codeCaption: '方法、接口与指针接收者',
          keyPoints: [
            '方法通过接收者定义，指针接收者可修改对象。',
            '接口是方法签名集合，隐式实现，无需 implements。',
            '空接口 any 表示任意类型。',
            '无继承，用结构体嵌入实现组合复用。'
          ]
        },
        {
          title: '第 10 章 · goroutine 并发',
          body: [
            'goroutine 是 Go 的招牌特性——由 Go 运行时调度的轻量级线程。用 go 关键字启动：go f()。它比系统线程轻得多，一个程序可轻松运行数万个 goroutine。',
            'main 函数返回时程序会立即退出，不会等待其他 goroutine。需要等待时用 sync.WaitGroup：Add(n) 设置计数，Done() 减一，Wait() 阻塞直到计数归零。',
            '多个 goroutine 访问共享数据会有竞态（race）。用 sync.Mutex 加锁保护临界区：mu.Lock()/Unlock()。用 go run -race 可检测竞态。并发编程的核心是"不要通过共享内存来通信，而要通过通信来共享内存"——这正是 channel 的理念。'
          ],
          code: `package main\n\nimport (\n    "fmt"\n    "sync"\n)\n\nfunc worker(id int, wg *sync.WaitGroup) {\n    defer wg.Done()\n    fmt.Printf("worker %d 完成\\n", id)\n}\n\nfunc main() {\n    var wg sync.WaitGroup\n    for i := 1; i <= 3; i++ {\n        wg.Add(1)\n        go worker(i, &wg)\n    }\n    wg.Wait()  // 等待所有 goroutine\n    fmt.Println("全部完成")\n\n    // 检测竞态：go run -race main.go\n}`,
          codeCaption: 'goroutine 与 WaitGroup',
          keyPoints: [
            'go f() 启动 goroutine，轻量，由运行时调度。',
            'main 返回程序即退出，用 WaitGroup 等待。',
            'sync.Mutex 保护共享数据，go run -race 检测竞态。',
            '通过通信共享内存，而非共享内存通信。'
          ]
        },
        {
          title: '第 11 章 · channel 通道',
          body: [
            'channel 是 goroutine 之间通信的管道，遵循 FIFO。用 make(chan T) 创建无缓冲通道，make(chan T, n) 创建容量为 n 的缓冲通道。发送 ch <- x，接收 x := <-ch。',
            '无缓冲通道是同步的：发送和接收必须同时就绪，否则阻塞。缓冲通道可暂存 n 个值，满了发送阻塞、空了接收阻塞。用 close(ch) 关闭通道，接收方可用 v, ok := <-ch 判断通道是否关闭。',
            'select 语句同时等待多个通道操作，哪个就绪就执行哪个，类似通道的 switch。结合 for range 可循环接收直到通道关闭。channel 是 Go 并发模型的灵魂，掌握它才能写出优雅的并发代码。'
          ],
          code: `package main\n\nimport "fmt"\n\nfunc producer(ch chan<- int) {\n    for i := 1; i <= 3; i++ {\n        ch <- i\n    }\n    close(ch)\n}\n\nfunc main() {\n    ch := make(chan int, 2)  // 缓冲通道\n    go producer(ch)\n\n    for v := range ch {     // 直到通道关闭\n        fmt.Println("收到：", v)\n    }\n\n    // select 等待多个通道\n    a, b := make(chan string), make(chan string)\n    go func(){ a <- "来自 A" }()\n    go func(){ b <- "来自 B" }()\n    select {\n    case msg := <-a: fmt.Println(msg)\n    case msg := <-b: fmt.Println(msg)\n    }\n}`,
          codeCaption: 'channel 收发、关闭与 select',
          keyPoints: [
            'channel 用 make 创建，ch <- x 发送，<-ch 接收。',
            '无缓冲同步，缓冲可暂存 n 个值。',
            'close 关闭通道，v, ok 判断是否关闭。',
            'select 同时等待多个通道，for range 循环接收。'
          ]
        },
        {
          title: '第 12 章 · 包管理与模块',
          body: [
            'Go 用包（package）组织代码。每个目录是一个包，包名通常在文件顶部声明。同一包内的文件可直接互相访问。main 包生成可执行程序，其他包作为库被导入。',
            '大写开头的标识符是导出的（public，外部可访问），小写开头是私有的（仅包内可见）。这是 Go 独特的可见性规则——没有 public/private 关键字，用大小写区分。',
            'Go modules（1.11 引入）是现代依赖管理方案。go mod init 创建 go.mod，go get 添加依赖，go mod tidy 整理依赖。go.mod 记录模块名和依赖版本，go.sum 校验完整性。这终结了 GOPATH 时代。'
          ],
          code: `// main.go\npackage main\n\nimport (\n    "fmt"\n    "strings"  // 标准库包\n)\n\nfunc main() {\n    fmt.Println(strings.ToUpper("hello"))\n}\n\n/* 包管理命令：\n   go mod init example.com/myapp   # 初始化模块\n   go get github.com/xxx/yyy       # 添加依赖\n   go mod tidy                     # 整理依赖\n\n   规则：标识符大写=导出(public)，小写=私有\n*/`,
          codeCaption: '包、导入与 Go modules',
          keyPoints: [
            '每个目录是一个包，main 包生成可执行程序。',
            '大写标识符导出，小写私有——用大小写控制可见性。',
            'Go modules：go mod init / go get / go mod tidy。',
            'go.mod 记依赖版本，go.sum 校验完整性。'
          ]
        },
        {
          title: '第 13 章 · 泛型（Go 1.18+）',
          body: [
            'Go 1.18 引入泛型，用类型参数编写可复用的通用代码。方括号声明类型参数：func Sum[T int | float64](xs []T) T。T 是类型参数，int | float64 是类型约束。',
            '~ 表示底层类型：~int 表示所有底层是 int 的类型。约束也可以是接口——定义只包含类型列表的接口作为约束。泛型函数和泛型类型都支持。',
            'Go 的泛型设计相对保守，目标是够用且编译快。类型推断让很多场景可省略显式类型实参：Sum([]int{1,2,3}) 自动推断 T 为 int。泛型主要用于容器、算法库等需要抽象类型的场景。'
          ],
          code: `package main\n\nimport "fmt"\n\n// 类型参数 T，约束为 int 或 float64\nfunc Sum[T int | float64](xs []T) T {\n    var total T\n    for _, x := range xs { total += x }\n    return total\n}\n\n// ~int 表示底层类型为 int 的类型\ntype Number interface { ~int | ~float64 | ~float32 }\n\nfunc Max[T Number](a, b T) T {\n    if a > b { return a }\n    return b\n}\n\nfunc main() {\n    fmt.Println(Sum([]int{1, 2, 3}))        // 6\n    fmt.Println(Sum([]float64{1.5, 2.5}))   // 4\n    fmt.Println(Max(3, 7))                  // 7（类型推断）\n}`,
          codeCaption: '泛型函数与类型约束',
          keyPoints: [
            'Go 1.18 引入泛型，[T 约束] 声明类型参数。',
            'int | float64 类型约束，~int 表示底层类型。',
            '类型推断可省略显式类型实参。',
            '泛型主要用于容器与算法库的抽象。'
          ],
          note: '泛型需 Go 1.18+。'
        },
        {
          title: '第 14 章 · 综合实践与下一步',
          body: [
            '至此你已掌握 Go 核心知识体系：基础语法 → 数组切片 → map 结构体 → 函数 → 错误 → 方法接口 → 并发 → channel → 包 → 泛型。这条路径以"简单 + 并发"为特色。',
            '接下来做真实项目巩固：写一个并发网页爬虫（练 goroutine + channel）、一个 RESTful API 服务（练 net/http + 结构体）、一个命令行工具（练 flag + 文件 IO）。写的过程中用 go fmt 格式化、go vet 检查、go test 测试。',
            'Go 是云原生与服务端的强力工具。想深入可研究：标准库 net/http、context 包（控制 goroutine 生命周期）、sync 包高级用法、性能调优与 pprof。也可看看本站影响 Go 的 C 语言，以及 Go 催生的云原生生态。编程能力终究靠不断写代码与解决问题。'
          ],
          code: `package main\n\nimport (\n    "fmt"\n    "net/http"\n)\n\n// 一个简单的 Web 服务\nfunc handler(w http.ResponseWriter, r *http.Request) {\n    fmt.Fprintf(w, "你好，Go！路径：%s", r.URL.Path)\n}\n\nfunc main() {\n    http.HandleFunc("/", handler)\n    fmt.Println("服务启动于 :8080")\n    http.ListenAndServe(":8080", nil)\n\n    // 测试命令：go test ./...\n    // 格式化：go fmt ./...\n    // 静态检查：go vet ./...\n}`,
          codeCaption: '用 net/http 写 Web 服务',
          keyPoints: [
            '核心：语法 → 切片map → 函数 → 错误 → 接口 → 并发 → channel → 泛型。',
            '通过真实项目（爬虫、API、CLI）巩固。',
            '用 go fmt / go vet / go test 保证质量。',
            '深入方向：net/http、context、sync、pprof 调优。'
          ]
        }
      ]
    }
  ]
});

/* --- languages/java.js --- */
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
      id: 'java-zero',
      title: 'Java 零基础完整教程',
      desc: '从第一行代码到面向对象、集合框架、异常与并发，循序渐进掌握 Java 核心。学完可独立编写中型应用。',
      level: '系统课程',
      chapters: [
        {
          title: '第 1 章 · 认识 Java',
          body: [
            'Java 起源于 1990 年 Sun 公司的 Green Project，最初为机顶盒设计，语言原名 Oak（橡树），后因商标问题改名 Java。1995 年正式发布，James Gosling 是主要设计者。',
            'Java 的核心承诺是"一次编写，处处运行"（Write Once, Run Anywhere）。源代码先编译成字节码（.class），再由 JVM（Java 虚拟机）解释执行。只要有 JVM，同一份字节码就能在 Windows、Linux、macOS 上运行。',
            'Java 是静态类型、面向对象、跨平台语言，企业后端、Android（早期）、大数据（Hadoop/Spark）领域应用广泛。本教程基于现代 Java（以 Java 17 LTS 为基线），安装 JDK 17 或 21 即可。'
          ],
          keyPoints: [
            'Java 1995 年由 Sun 发布，James Gosling 创造，源自 Green Project。',
            '字节码 + JVM 实现"一次编写，处处运行"。',
            '静态类型、面向对象、跨平台，企业后端主力语言。',
            '本教程以 Java 17 LTS 为基线。'
          ]
        },
        {
          title: '第 2 章 · 搭建环境与第一个程序',
          body: [
            '安装 JDK（Java Development Kit），推荐 JDK 17 或 21 LTS。用 java -version 和 javac -version 验证。Oracle JDK、OpenJDK、Amazon Corretto 均可，推荐 VS Code + Java 扩展或 IntelliJ IDEA。',
            '新建 Hello.java，注意类名必须与文件名一致。public static void main(String[] args) 是程序入口。System.out.println 输出到屏幕并换行。',
            '编译用 javac Hello.java 生成 Hello.class，再 java Hello 运行（注意不带 .class 后缀）。从 Java 11 起，可直接 java Hello.java 单文件运行，省去编译步骤。'
          ],
          code: `// Hello.java\npublic class Hello {\n    public static void main(String[] args) {\n        System.out.println("Hello, LangRings!");\n        System.out.println("你好，世界！");\n    }\n}\n\n/* 编译运行：javac Hello.java && java Hello\n   Java 11+ 也可：java Hello.java */`,
          codeCaption: '第一个 Java 程序',
          keyPoints: [
            '类名必须与文件名一致，区分大小写。',
            'main 方法是程序入口：public static void main(String[] args)。',
            'javac 编译成 .class，java 运行字节码。',
            'Java 11+ 支持 java 文件名.java 单文件直接运行。'
          ]
        },
        {
          title: '第 3 章 · 变量与基本数据类型',
          body: [
            'Java 是强类型语言，变量必须先声明类型：int age = 25;。八种基本类型：byte/short/int/long（整数）、float/double（浮点）、char（字符）、boolean（布尔）。',
            'int 是最常用的整数类型，double 是默认浮点类型。定义 long 要加 L 后缀，float 要加 f 后缀。boolean 只有 true/false，不能用 0/1。',
            '变量命名用 camelCase（首字母小写，后续单词首字母大写）。final 关键字定义常量：final double PI = 3.14;。字符串用 String（不是基本类型，是类）。'
          ],
          code: `public class Types {\n    public static void main(String[] args) {\n        int age = 25;\n        double height = 1.75;\n        boolean isStudent = true;\n        char grade = 'A';\n        String name = "小明";\n        final int MAX = 100;\n\n        System.out.println(name + " 今年 " + age + " 岁");\n        System.out.printf("身高 %.2f 米%n", height);\n    }\n}`,
          codeCaption: '基本类型与变量',
          keyPoints: [
            '八种基本类型：byte/short/int/long、float/double、char、boolean。',
            '强类型：变量必须先声明类型，类型不能随意转换。',
            '命名用 camelCase，final 定义常量。',
            'String 是类，不是基本类型；用 + 拼接字符串。'
          ]
        },
        {
          title: '第 4 章 · 运算符与控制流',
          body: [
            'Java 运算符与 C 类似：+ - * / %，比较 == != > <，逻辑 && || !。注意 / 用于整数时是整除，10 / 3 = 3。字符串拼接用 +。',
            '条件语句 if / else if / else，循环 for / while / do-while，都用小括号包条件、大括号包代码块。增强 for 循环 for (int x : arr) 可遍历数组和集合。',
            'switch 支持 byte/short/int/char/String 和枚举（Java 7+ 支持 String）。break 跳出 switch，每个 case 后通常要写，否则会"穿透"到下一个 case。'
          ],
          code: `public class Control {\n    public static void main(String[] args) {\n        int score = 85;\n        if (score >= 90) {\n            System.out.println("优秀");\n        } else if (score >= 60) {\n            System.out.println("及格");\n        } else {\n            System.out.println("不及格");\n        }\n\n        for (int i = 1; i <= 3; i++) {\n            System.out.println("第 " + i + " 次");\n        }\n\n        int[] nums = {1, 2, 3};\n        for (int n : nums) System.out.print(n + " ");\n    }\n}`,
          codeCaption: '分支与循环',
          keyPoints: [
            '整数 / 是整除，10 / 3 = 3。',
            'if/else、for/while/do-while 语法与 C 类似。',
            '增强 for：for (类型 x : 数组/集合) 遍历元素。',
            'switch 支持 String 与枚举，case 后记得 break。'
          ]
        },
        {
          title: '第 5 章 · 面向对象：类与对象',
          body: [
            '类是 Java 的核心。用 class 定义，包含字段（属性）和方法。构造方法与类名同名、无返回值，在 new 对象时调用，用来初始化。',
            '三大特性：封装（private 字段 + public 方法访问）、继承（extends）、多态（父类引用指向子类对象）。访问修饰符 public/protected/private/package 控制可见性。',
            'this 代表当前对象，用来区分成员变量和参数。static 修饰的成员属于类而非对象，用类名直接访问。一个 .java 文件可有多个类，但最多一个 public 类且文件名与它一致。'
          ],
          code: `class Student {\n    private String name;\n    private int age;\n\n    public Student(String name, int age) {\n        this.name = name;\n        this.age = age;\n    }\n\n    public void introduce() {\n        System.out.println(name + " 今年 " + age + " 岁");\n    }\n}\n\npublic class OOP {\n    public static void main(String[] args) {\n        Student s = new Student("小明", 20);\n        s.introduce();\n    }\n}`,
          codeCaption: '定义类与创建对象',
          keyPoints: [
            'class 定义类，字段 private 封装，方法 public 暴露。',
            '构造方法与类同名、无返回值，new 时调用。',
            'this 代表当前对象，static 成员属于类。',
            '三大特性：封装、继承、多态。'
          ]
        },
        {
          title: '第 6 章 · 继承、抽象与接口',
          body: [
            '继承用 extends：class Dog extends Animal。子类获得父类非 private 成员，可重写（@Override）方法。super 调用父类构造或方法。Java 只支持单继承。',
            'abstract 类不能被实例化，可含抽象方法（没有实现，交给子类）。interface 接口定义行为规范，Java 8 起可有默认方法，Java 9 起可有私有方法。类用 implements 实现接口，可实现多个接口。',
            '抽象类和接口的选择：强调"是什么"用抽象类（is-a），强调"能做什么"用接口（can-do）。现代 Java 更倾向面向接口编程，便于解耦和测试。'
          ],
          code: `interface Flyable {\n    void fly();\n}\n\nabstract class Animal {\n    protected String name;\n    public Animal(String name) { this.name = name; }\n    public abstract void sound();\n}\n\nclass Bird extends Animal implements Flyable {\n    public Bird(String name) { super(name); }\n    @Override public void sound() { System.out.println("啾啾"); }\n    @Override public void fly()   { System.out.println(name + " 在飞"); }\n}\n\npublic class Inheritance {\n    public static void main(String[] args) {\n        Bird b = new Bird("小鸟");\n        b.sound(); b.fly();\n    }\n}`,
          codeCaption: '继承、抽象类与接口',
          keyPoints: [
            'extends 继承（单继承），implements 实现接口（可多个）。',
            '@Override 重写方法，super 调用父类成员。',
            'abstract 类不可实例化，可含抽象方法。',
            '面向接口编程：is-a 用抽象类，can-do 用接口。'
          ]
        },
        {
          title: '第 7 章 · 数组与字符串',
          body: [
            '数组是固定长度的同类型容器：int[] nums = new int[5]; 或 int[] nums = {1,2,3};。用 nums[i] 访问元素，索引从 0 开始，越界会抛 ArrayIndexOutOfBoundsException。',
            'String 是不可变对象——一旦创建就不能修改内容。常用方法：length()、charAt()、substring()、indexOf()、equals()（比较内容，不要用 ==）、trim()、split()。',
            '需要频繁修改字符串时用 StringBuilder（非线程安全，快）或 StringBuffer（线程安全）。它们用 append() 拼接，避免了 String 反复创建新对象的开销。'
          ],
          code: `public class ArraysStrings {\n    public static void main(String[] args) {\n        int[] nums = {3, 1, 4, 1, 5};\n        System.out.println(nums.length);   // 5\n        java.util.Arrays.sort(nums);\n        System.out.println(java.util.Arrays.toString(nums));\n\n        String s = "Hello, Java";\n        System.out.println(s.length());\n        System.out.println(s.substring(7));\n        System.out.println(s.equals("Hello, Java"));  // true\n\n        StringBuilder sb = new StringBuilder();\n        sb.append("Hello").append(" World");\n        System.out.println(sb.toString());\n    }\n}`,
          codeCaption: '数组与字符串操作',
          keyPoints: [
            '数组定长，索引从 0 开始，越界抛异常。',
            'String 不可变，比较内容用 equals() 而非 ==。',
            '频繁拼接用 StringBuilder.append()。',
            'Arrays.sort / Arrays.toString 是常用工具方法。'
          ]
        },
        {
          title: '第 8 章 · 集合框架（List / Set / Map）',
          body: [
            '集合框架（Collection Framework）是 Java 数据处理的核心。List 有序可重复（ArrayList 查询快，LinkedList 增删快）；Set 无序不重复（HashSet 查找快，TreeSet 有序）；Map 存键值对（HashMap 最常用，TreeMap 按key排序）。',
            '用泛型指定元素类型：List<String> list = new ArrayList<>();。泛型在编译期检查类型，避免类型转换错误。Java 7 起的菱形 <> 可省略右边类型。',
            '遍历集合用增强 for 或 Iterator。Java 8 起推荐用 Stream 和 forEach。ArrayList 底层是数组，随机访问 O(1)；HashMap 基于哈希表，查找平均 O(1)。理解底层结构有助于选对容器。'
          ],
          code: `import java.util.*;\n\npublic class Collections {\n    public static void main(String[] args) {\n        List<String> list = new ArrayList<>();\n        list.add("Java"); list.add("Python");\n        System.out.println(list.get(0));\n\n        Set<Integer> set = new HashSet<>(Arrays.asList(1, 2, 2, 3));\n        System.out.println(set);   // [1, 2, 3] 自动去重\n\n        Map<String, Integer> map = new HashMap<>();\n        map.put("小明", 90);\n        map.put("小红", 95);\n        System.out.println(map.get("小明"));\n\n        for (String s : list) System.out.println(s);\n    }\n}`,
          codeCaption: 'List、Set、Map 基本用法',
          keyPoints: [
            'List 有序可重复，Set 不重复，Map 存键值对。',
            'ArrayList 查询快，LinkedList 增删快，HashMap 查找快。',
            '泛型 List<String> 编译期类型检查，菱形 <> 简化书写。',
            '遍历用增强 for、Iterator 或 forEach。'
          ]
        },
        {
          title: '第 9 章 · 异常处理',
          body: [
            '异常是程序运行时的错误。Java 用 try / catch / finally 处理：可能出错的代码放 try，出错抛出的异常由 catch 捕获，finally 无论是否出错都执行（常用于释放资源）。',
            '异常分两大类： checked（受检，编译期强制处理，如 IOException）和 unchecked（运行时异常，如 NullPointerException）。catch 要按从子类到父类的顺序排列。',
            '用 throw 主动抛出异常，方法声明用 throws。try-with-resources（Java 7+）能自动关闭实现了 AutoCloseable 的资源，比 finally 更简洁。不要空吞异常，至少打印日志。'
          ],
          code: `import java.io.*;\n\npublic class ExceptionDemo {\n    public static void main(String[] args) {\n        try {\n            int result = 10 / 0;  // 抛 ArithmeticException\n            System.out.println(result);\n        } catch (ArithmeticException e) {\n            System.out.println("除数不能为 0：" + e.getMessage());\n        } finally {\n            System.out.println("清理完毕");\n        }\n\n        // try-with-resources：自动关闭资源\n        try (BufferedReader br = new BufferedReader(new FileReader("a.txt"))) {\n            System.out.println(br.readLine());\n        } catch (IOException e) {\n            e.printStackTrace();\n        }\n    }\n}`,
          codeCaption: 'try/catch/finally 与 try-with-resources',
          keyPoints: [
            'try/catch 捕获异常，finally 必定执行。',
            'checked 异常编译期强制处理，unchecked 是运行时异常。',
            'throw 抛异常，throws 声明方法可能抛出的异常。',
            'try-with-resources 自动关闭资源，优先使用。'
          ]
        },
        {
          title: '第 10 章 · 泛型',
          body: [
            '泛型（Generics）在 Java 5 引入，让类和方法能"与类型无关"。List<String> 只能装 String，编译期就能发现类型错误，取出元素时无需强制转换。',
            '可以定义泛型类 class Box<T> 和泛型方法 <T> T identity(T x)。通配符 ? 表示未知类型，? extends T 表示 T 或其子类（上界），? super T 表示 T 或其父类（下界）。',
            '泛型有类型擦除机制——运行时泛型信息被擦除，List<String> 和 List<Integer> 运行时都是 List。这是为了兼容旧版本，也解释了为什么不能 new T()。'
          ],
          code: `import java.util.*;\n\nclass Box<T> {\n    private T value;\n    public void set(T v) { value = v; }\n    public T get() { return value; }\n}\n\npublic class Generics {\n    public static <T> T first(List<T> list) {\n        return list.isEmpty() ? null : list.get(0);\n    }\n    public static void main(String[] args) {\n        Box<String> b = new Box<>();\n        b.set("Hello");\n        System.out.println(b.get());\n\n        List<Integer> nums = Arrays.asList(1, 2, 3);\n        System.out.println(first(nums));\n        System.out.println(sum(nums));\n    }\n    static double sum(List<? extends Number> list) {\n        double s = 0;\n        for (Number n : list) s += n.doubleValue();\n        return s;\n    }\n}`,
          codeCaption: '泛型类、泛型方法与通配符',
          keyPoints: [
            '泛型编译期类型检查，免去强制转换。',
            '可定义泛型类 Box<T> 与泛型方法 <T> T f(T x)。',
            '通配符 ? extends T 上界，? super T 下界。',
            '类型擦除：运行时泛型信息被擦除。'
          ]
        },
        {
          title: '第 11 章 · Lambda 与函数式接口',
          body: [
            'Lambda 表达式（Java 8）是匿名函数的简洁写法：(x, y) -> x + y。它让代码更简洁，是函数式编程的基础。语法是 (参数) -> { 方法体 }，单行时可省略大括号和 return。',
            '函数式接口是只有一个抽象方法的接口，可用 @FunctionalInterface 标注。Lambda 可赋值给函数式接口变量。常用内置接口：Predicate<T>（判断）、Function<T,R>（转换）、Consumer<T>（消费）、Supplier<T>（供给）。',
            '方法引用是 Lambda 的进一步简化：System.out::println、String::length、List::size。共有四种形式：对象::实例方法、类::静态方法、类::实例方法、类::构造方法。'
          ],
          code: `import java.util.*;\nimport java.util.function.*;\n\npublic class LambdaDemo {\n    public static void main(String[] args) {\n        Predicate<Integer> isEven = n -> n % 2 == 0;\n        Function<Integer, Integer> square = n -> n * n;\n        System.out.println(isEven.test(4));\n        System.out.println(square.apply(5));\n\n        List<String> list = Arrays.asList("Banana", "Apple", "Cherry");\n        list.sort((a, b) -> a.compareTo(b));\n        list.forEach(System.out::println);  // 方法引用\n    }\n}`,
          codeCaption: 'Lambda 表达式与方法引用',
          keyPoints: [
            'Lambda：(参数) -> 表达式，简化匿名内部类。',
            '函数式接口只有一个抽象方法，可用 @FunctionalInterface。',
            '常用接口：Predicate/Function/Consumer/Supplier。',
            '方法引用 System.out::println 是 Lambda 的简写。'
          ],
          note: 'Lambda 需要 Java 8+。'
        },
        {
          title: '第 12 章 · Stream API',
          body: [
            'Stream API（Java 8）以声明式风格处理数据集合。stream() 产生流，中间操作如 filter/map/sorted/distinct/limit 返回新流，终端操作如 collect/toList/count/sum 产生结果。',
            'Stream 具有惰性求值特性——中间操作不会立即执行，只有遇到终端操作才一次性处理。Stream 不存储数据、不修改源集合，每次操作生成新流。',
            '常用操作：filter 过滤、map 转换、flatMap 展平、sorted 排序、distinct 去重、groupingBy 分组、reduce 归约。并行流 parallelStream() 可自动并行处理大数据,但要注意线程安全。'
          ],
          code: `import java.util.*;\nimport java.util.stream.*;\n\npublic class StreamDemo {\n    public static void main(String[] args) {\n        List<Integer> nums = Arrays.asList(1, 2, 3, 4, 5, 6);\n        int sum = nums.stream()\n                      .filter(n -> n % 2 == 0)\n                      .mapToInt(n -> n * n)\n                      .sum();\n        System.out.println(sum);  // 4 + 16 + 36 = 56\n\n        List<String> names = Arrays.asList("Tom", "Jerry", "Alice");\n        List<String> upper = names.stream()\n                                  .map(String::toUpperCase)\n                                  .sorted()\n                                  .collect(Collectors.toList());\n        System.out.println(upper);\n    }\n}`,
          codeCaption: 'Stream 过滤、映射与收集',
          keyPoints: [
            'Stream 分中间操作（filter/map/sorted）和终端操作（collect/sum）。',
            '惰性求值：遇到终端操作才真正执行。',
            'Stream 不修改源集合，每次生成新流。',
            'groupingBy 分组、reduce 归约是高级用法。'
          ]
        },
        {
          title: '第 13 章 · 日期时间 API',
          body: [
            'Java 8 引入 java.time 包，彻底改进了旧 Date/Calendar 的诸多缺陷。核心类：LocalDate（日期）、LocalTime（时间）、LocalDateTime（日期时间）、Instant（时间戳）、Duration（时长）、Period（日期间隔）。',
            'java.time 是不可变且线程安全的。用 now() 获取当前时间，of() 创建指定时间，plusXxx/minusXxx 做加减。DateTimeFormatter 负责格式化和解析，替代旧的 SimpleDateFormat。',
            'ZonedDateTime 处理带时区的日期时间。旧代码里遇到 java.util.Date，可用 Instant.ofEpochMilli() 与 java.time 互转。'
          ],
          code: `import java.time.*;\nimport java.time.format.*;\n\npublic class DateTimeDemo {\n    public static void main(String[] args) {\n        LocalDate today = LocalDate.now();\n        LocalDate birthday = LocalDate.of(2000, 5, 20);\n        System.out.println(today);\n        System.out.println(today.plusDays(7));\n\n        LocalDateTime now = LocalDateTime.now();\n        DateTimeFormatter fmt = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");\n        System.out.println(now.format(fmt));\n\n        Period p = Period.between(birthday, today);\n        System.out.println("已生活 " + p.getYears() + " 年");\n    }\n}`,
          codeCaption: 'java.time 日期时间处理',
          keyPoints: [
            'java.time 不可变、线程安全，替代 Date/Calendar。',
            'LocalDate/LocalTime/LocalDateTime/Instant 各司其职。',
            'DateTimeFormatter 格式化与解析，线程安全。',
            'Period 日期间隔，Duration 时长。'
          ]
        },
        {
          title: '第 14 章 · 文件 IO 与 NIO',
          body: [
            '传统 IO 基于流：InputStream/OutputStream（字节）、Reader/Writer（字符）。常用 BufferedReader 读文本、BufferedWriter 写文本，配合 try-with-resources 自动关闭。',
            'NIO（Java 7 的 NIO.2）提供 Path、Files、Paths 类，更现代高效。Files.readAllLines(path) 一次读所有行，Files.write(path, lines) 写文件，Files.exists() 判断存在。',
            'Path 表示路径，Paths.get() 或 Path.of()（Java 11+）创建。NIO 还支持内存映射文件、通道（Channel）和缓冲区（Buffer），适合大文件和高性能场景。'
          ],
          code: `import java.nio.file.*;\nimport java.util.*;\n\npublic class FileDemo {\n    public static void main(String[] args) throws Exception {\n        Path path = Path.of("demo.txt");\n        Files.writeString(path, "你好，Java！\\n第二行");\n\n        List<String> lines = Files.readAllLines(path);\n        for (String line : lines) System.out.println(line);\n\n        System.out.println("文件存在：" + Files.exists(path));\n        System.out.println("大小：" + Files.size(path) + " 字节");\n    }\n}`,
          codeCaption: 'NIO.2 读写文件',
          keyPoints: [
            '传统 IO 用流，NIO.2 用 Path + Files。',
            'Files.readAllLines/readString/writeString 简洁高效。',
            'Path.of() 创建路径（Java 11+）。',
            '配合 try-with-resources 自动关闭资源。'
          ]
        },
        {
          title: '第 15 章 · 多线程与并发基础',
          body: [
            'Java 从语言层面支持多线程。创建线程有两种方式：继承 Thread 类或实现 Runnable 接口（推荐，因为 Java 单继承）。用 Thread t = new Thread(() -> {...}); t.start(); 启动。',
            '线程安全是并发的核心问题。多个线程访问共享数据时可能出错。用 synchronized 关键字加锁，或用 java.util.concurrent.atomic 包的原子类（如 AtomicInteger）。',
            '线程池（ExecutorService）复用线程，避免频繁创建销毁的开销，是生产环境推荐方式。常见类型：newFixedThreadPool、newCachedThreadPool。Future 表示异步计算的结果。'
          ],
          code: `import java.util.concurrent.*;\nimport java.util.concurrent.atomic.*;\n\npublic class ThreadDemo {\n    static AtomicInteger counter = new AtomicInteger(0);\n    public static void main(String[] args) throws Exception {\n        Runnable task = () -> {\n            for (int i = 0; i < 1000; i++) counter.incrementAndGet();\n        };\n        Thread t1 = new Thread(task);\n        Thread t2 = new Thread(task);\n        t1.start(); t2.start();\n        t1.join(); t2.join();\n        System.out.println(counter.get());  // 2000\n\n        ExecutorService pool = Executors.newFixedThreadPool(4);\n        Future<Integer> f = pool.submit(() -> 42);\n        System.out.println(f.get());\n        pool.shutdown();\n    }\n}`,
          codeCaption: '线程、原子类与线程池',
          keyPoints: [
            '实现 Runnable 比继承 Thread 更灵活。',
            '用 synchronized 或原子类保证线程安全。',
            '线程池复用线程，是生产环境推荐方式。',
            'Future 表示异步计算结果，join 等待线程结束。'
          ]
        },
        {
          title: '第 16 章 · JVM、内存与性能',
          body: [
            '理解 JVM 是进阶 Java 的必经之路。JVM 内存分堆（Heap，存放对象）和栈（Stack，存放局部变量和调用帧），还有方法区、程序计数器、本地方法栈。',
            '垃圾回收（GC）自动管理堆内存。对象从新生代（Eden → Survivor）晋升到老年代。常见收集器：Serial、Parallel、CMS（已废弃）、G1（JDK 9+ 默认）、ZGC（低延迟）。',
            '类加载机制遵循双亲委派模型：Bootstrap → Extension → Application ClassLoader。理解这些有助于排查 OutOfMemoryError、内存泄漏和性能问题。常用工具：jcmd、jstack、jmap、VisualVM。'
          ],
          code: `public class JVMDemo {\n    static final int MB = 1024 * 1024;\n    public static void main(String[] args) {\n        Runtime rt = Runtime.getRuntime();\n        System.out.println("处理器核心数：" + rt.availableProcessors());\n        System.out.println("最大堆内存：" + rt.maxMemory() / MB + " MB");\n        System.out.println("当前堆内存：" + rt.totalMemory() / MB + " MB");\n        System.out.println("空闲堆内存：" + rt.freeMemory() / MB + " MB");\n\n        // 观察 GC：运行时加 -XX:+PrintGCDetails（旧）或 -Xlog:gc（新）\n        byte[] big = new byte[10 * MB];\n        System.out.println("分配后空闲：" + rt.freeMemory() / MB + " MB");\n    }\n}`,
          codeCaption: '观察 JVM 运行时内存',
          keyPoints: [
            'JVM 内存分堆（对象）和栈（局部变量），还有方法区等。',
            'GC 自动回收堆内存，对象从新生代晋升老年代。',
            'G1 是 JDK 9+ 默认收集器，ZGC 主打低延迟。',
            '双亲委派是类加载机制，工具：jcmd/jstack/jmap。'
          ]
        },
        {
          title: '第 17 章 · 现代 Java 特性（8 → 21）',
          body: [
            'Java 9 起改为每六个月发布一次，LTS（长期支持）版本为 8、11、17、21、25。从 Java 8 到 21 有许多提升开发体验的特性，值得系统掌握。',
            '重要特性：Java 10 的 var（局部变量类型推断）、Java 11 的新 HTTP Client 与单文件运行、Java 14 的 switch 表达式、Java 15 的文本块、Java 16 的 record（记录类）、Java 17 的 sealed classes（密封类）。',
            'Java 21 的虚拟线程（Project Loom）是重大突破——它大幅降低并发成本，让"一个请求一个线程"的开发模式重新高效。还有 switch 模式匹配正式化、序列化集合等。'
          ],
          code: `// record：Java 16+ 一行定义不可变数据类\nrecord Point(int x, int y) {}\n\npublic class ModernJava {\n    public static void main(String[] args) throws Exception {\n        var p = new Point(3, 4);   // var：Java 10+ 类型推断\n        System.out.println(p);     // Point[x=3, y=4]\n\n        // switch 表达式：Java 14+\n        int day = 3;\n        String name = switch (day) {\n            case 1 -> "周一";\n            case 2 -> "周二";\n            case 3 -> "周三";\n            default -> "其他";\n        };\n        System.out.println(name);\n\n        // 虚拟线程：Java 21+\n        try (var executor = Executors.newVirtualThreadPerTaskExecutor()) {\n            executor.submit(() -> System.out.println("虚拟线程运行中"));\n        }\n    }\n}`,
          codeCaption: 'var、record、switch 表达式与虚拟线程',
          keyPoints: [
            'LTS 版本：8/11/17/21/25，每六个月发一次新版。',
            'var（10）、record（16）、switch 表达式（14）、文本块（15）。',
            'sealed classes（17）限制可继承的类。',
            '虚拟线程（21）大幅降低高并发成本。'
          ],
          note: '虚拟线程需 Java 21+；record 需 Java 16+。用 javac --release 17 等指定目标版本。'
        },
        {
          title: '第 18 章 · 构建工具与工程实践',
          body: [
            '真实项目用构建工具管理依赖和构建流程。Maven 用 pom.xml 配置，Gradle 用 build.gradle（Groovy/Kotlin DSL），后者更灵活高效。主流 IDE（IntelliJ IDEA）都深度集成。',
            '依赖从 Maven Central 仓库下载，声明坐标 groupId:artifactId:version 即可引入第三方库。常用框架：Spring Boot（后端）、MyBatis（持久层）、JUnit（测试）、Logback（日志）。',
            '工程实践：遵循命名规范、写单元测试（JUnit）、用 Git 做版本控制、用日志而非 System.out 调试。代码风格可参考 Google Java Style Guide。保持持续学习，多读优秀开源项目源码。'
          ],
          code: `// build.gradle 示例（Gradle Kotlin DSL）\nplugins {\n    java\n    id("org.springframework.boot") version "3.2.0"\n}\nrepositories { mavenCentral() }\ndependencies {\n    implementation("org.springframework.boot:spring-boot-starter-web")\n    testImplementation("org.junit.jupiter:junit-jupiter:5.10.0")\n}\ntasks.test { useJUnitPlatform() }\n\n// JUnit 测试示例\nimport org.junit.jupiter.api.Test;\nimport static org.junit.jupiter.api.Assertions.*;\nclass CalculatorTest {\n    @Test void testAdd() { assertEquals(5, 2 + 3); }\n}`,
          codeCaption: 'Gradle 构建配置与单元测试',
          keyPoints: [
            'Maven 用 pom.xml，Gradle 用 build.gradle，管理依赖与构建。',
            '依赖来自 Maven Central，声明 groupId:artifactId:version。',
            '常用框架：Spring Boot、MyBatis、JUnit、Logback。',
            '写测试、用 Git、遵循代码规范、读开源源码。'
          ]
        },
        {
          title: '第 19 章 · 综合实践与下一步',
          body: [
            '至此你已掌握 Java 核心知识体系：基础语法 → 面向对象 → 集合 → 异常 → 泛型 → 函数式 → IO → 并发 → JVM → 现代特性。这条路径是 Java 的，也是多数静态类型语言的共同骨架。',
            '接下来做真实项目巩固：写一个命令行记账本（练集合与 IO）、一个小型 Web API（练 Spring Boot）、一个多线程下载器（练并发）。写的过程中学会用调试器、性能分析工具与单元测试。',
            'Java 生态庞大而成熟，企业应用主力。想深入可继续研究：Spring 全家桶、JVM 调优、分布式与微服务、并发编程（JMM），也可看看本站受 Java 影响的 C#、Kotlin、Scala 等语言。编程能力的提升，终究靠不断写代码与解决问题。'
          ],
          keyPoints: [
            '核心：语法 → 面向对象 → 集合 → 泛型 → 函数式 → 并发 → JVM。',
            '通过真实项目（记账本、Web API、下载器）巩固。',
            '善用调试器、性能分析与单元测试。',
            '深入方向：Spring、JVM 调优、分布式、JMM。'
          ]
        }
      ]
    }
  ]
});

/* --- languages/javascript.js --- */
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

/* --- languages/lisp.js --- */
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

/* --- languages/php.js --- */
/* PHP · 语言档案（已校准）
   依据：php.net官方历史、Wikipedia
   注意：1995 PHP/FI 首发；PHP 3(1998) 才成为独立语言；PHP 6 被放弃，直接跳到 7(2015) */
LANG_REGISTRY.push({
  id: 'php',
  name: 'PHP',
  zhName: 'PHP',
  born: 1995,
  creator: 'Rasmus Lerdorf',
  color: '#777bb4',
  paradigm: '脚本 / Web',
  tagline: '为 Web 而生的服务器端脚本语言。',
  flagship: false,

  rings: [
    {
      year: 1995,
      version: 'PHP/FI',
      title: '个人主页工具',
      desc: 'Rasmus Lerdorf 为管理个人主页编写的工具集（Personal Home Page / Forms Interpreter），1995 年 6 月公开，可嵌入 HTML 执行、连接数据库。'
    },
    {
      year: 1998,
      version: 'PHP 3',
      title: '成为独立语言',
      desc: 'Zeev Suraski 与 Andi Gutmans 重写解析器，PHP 3 于 1998 年 6 月正式发布，改名递归缩写"PHP: Hypertext Preprocessor"，加入面向对象与强扩展性。'
    },
    {
      year: 2000,
      version: 'PHP 4',
      title: 'Zend Engine',
      desc: '5 月发布，基于 Zend Engine 1.0（以 Zeev 与 Andi 命名），性能大幅提升，加入 HTTP Session、输出缓冲与更多 Web 服务器支持。'
    },
    {
      year: 2004,
      version: 'PHP 5',
      title: '面向对象强化',
      desc: '7 月发布，采用 Zend Engine 2.0，引入完整对象模型、异常处理、PDO 数据库抽象层，奠定了现代 PHP 的基础。'
    },
    {
      year: 2015,
      version: 'PHP 7',
      title: '性能飞跃',
      desc: 'PHP 6 的 Unicode 计划被放弃，直接跳到 7.0。Zend Engine 3.0 让性能比 5.6 快一倍、内存减半，引入标量类型声明、返回类型、?? 运算符、太空船运算符。'
    },
    {
      year: 2020,
      version: 'PHP 8',
      title: '现代化',
      desc: '11 月发布，引入 JIT 编译器、命名参数、联合类型、Attributes 注解、构造器属性提升、match 表达式、nullsafe 运算符 ?->，类型系统大幅强化。'
    },
    {
      year: 2024,
      version: 'PHP 8.4',
      title: '持续演进',
      desc: 'PHP 8.x 系列持续改进：属性钩子、`#[\Override]` 属性、不对称可见性、类型化常量等。PHP 保持每年一个大版本的节奏，仍是 Web 服务器端的主力语言。'
    }
  ],

  influencedBy: ['c', 'perl'],
  influences: [],

  tutorials: [
    {
      id: 'php-zero',
      title: 'PHP 零基础完整教程',
      desc: '从语法基础到数组、函数、面向对象、数据库与现代特性，循序渐进掌握 PHP。学完可独立开发动态网站与 Web API。',
      level: '系统课程',
      chapters: [
        {
          title: '第 1 章 · 认识 PHP',
          body: [
            'PHP 由 Rasmus Lerdorf 于 1995 年创建，最初是管理个人主页的工具集（PHP/FI）。1998 年 Zeev Suraski 与 Andi Gutmans 重写解析器，PHP 3 成为独立语言，改名"PHP: Hypertext Preprocessor"（递归缩写）。',
            'PHP 是服务器端脚本语言，专为 Web 设计：代码嵌入 HTML 执行，由服务器解释后把结果发给浏览器。它支撑了 WordPress、Drupal、Laravel 等大量网站与框架，至今仍是 Web 后端主力。',
            'PHP 语法借鉴 C 与 Perl，易学易用，部署简单。PHP 7（2015）性能翻倍，PHP 8（2020）引入 JIT 与强类型特性。本教程基于现代 PHP 8.x。'
          ],
          keyPoints: [
            'PHP 1995 年由 Rasmus Lerdorf 创建，1998 年 PHP 3 成为独立语言。',
            '服务器端脚本语言，嵌入 HTML，专为 Web 设计。',
            '语法借鉴 C/Perl，易学易用，WordPress/Laravel 生态庞大。',
            'PHP 7 性能翻倍，PHP 8 引入 JIT，本教程基于 8.x。'
          ]
        },
        {
          title: '第 2 章 · 搭建环境与第一个程序',
          body: [
            'PHP 需要 Web 服务器 + PHP 解释器。初学者用 XAMPP/WAMP（集成 Apache+PHP+MySQL）最省事，或 PHP 内置服务器：php -S localhost:8000。推荐 VS Code + PHP 扩展。',
            'PHP 文件以 .php 结尾，用 <?php ... ?> 标签包裹代码。放在服务器文档根目录，浏览器访问对应 URL 即可看到执行结果——PHP 在服务端运行，浏览器只收到 HTML。',
            '命令行用 php 文件名.php 直接执行。echo 输出文本，PHP 文件可在 HTML 中混排：<?php echo "Hi"; ?>。注释支持 //、# 与 /* */。'
          ],
          code: `<?php\n// hello.php\n$name = "LangRings";\necho "Hello, $name!\\n";\necho "你好，世界！\\n";\n?>\n\n<!-- 混排 HTML -->\n<p>当前时间：<?php echo date("Y-m-d"); ?></p>\n\n/* 命令行：php hello.php\n   内置服务器：php -S localhost:8000\n   浏览器访问：http://localhost:8000/hello.php */`,
          codeCaption: '第一个 PHP 程序',
          keyPoints: [
            '用 XAMPP 或 php -S localhost:8000 搭建环境。',
            'PHP 代码写在 <?php ... ?> 标签内，文件以 .php 结尾。',
            '服务端执行，浏览器只收到 HTML；echo 输出。',
            '可混排 HTML 与 PHP，命令行用 php 文件.php。'
          ]
        },
        {
          title: '第 3 章 · 变量与数据类型',
          body: [
            'PHP 变量以 $ 开头：$name = "小明";。弱类型、动态类型——变量类型由赋值决定，可随时改变。类型有 string、int、float、bool、array、object、null、resource。',
            '字符串可用单引号或双引号：双引号会解析变量与转义，单引号原样输出。 Heredoc/Nowdoc 写多行字符串。字符串拼接用点号 .（不是 +）。',
            '用 var_dump() 查看值与类型，gettype() 获取类型。常量用 define("PI", 3.14) 或 const PI = 3.14。PHP 8 有联合类型，但变量本身仍动态。'
          ],
          code: `<?php\n$name = "小明";\n$age = 25;\n$height = 1.75;\n$isStudent = true;\n$nothing = null;\n\n// 双引号解析变量，单引号不解析\necho "你好，$name\\n";\necho '你好，$name\\n';\n\nvar_dump($age);\n\n// 拼接用点号\necho $name . "今年" . $age . "岁\\n";\n\ndefine("PI", 3.14159);\necho PI * 4;`,
          codeCaption: '变量、字符串与类型',
          keyPoints: [
            '变量以 $ 开头，弱类型动态类型，类型由赋值决定。',
            '双引号解析变量转义，单引号原样，多行用 Heredoc。',
            '字符串拼接用点号 .，var_dump 查看类型值。',
            '常量 define() 或 const，PHP 8 支持联合类型。'
          ]
        },
        {
          title: '第 4 章 · 数组',
          body: [
            'PHP 数组是强大有序映射，可当列表、字典、集合用。索引数组 $nums = [1, 2, 3]，关联数组 $user = ["name" => "小明", "age" => 25]。短数组语法 [] 自 PHP 5.4 起推荐。',
            '常用操作：$arr[] = 值 追加，count($arr) 长度，isset($arr["k"]) 判断键存在，unset($arr["k"]) 删除。遍历用 foreach ($arr as $k => $v)。',
            '数组函数丰富：array_map、array_filter、array_reduce、sort/rsort、ksort、array_merge、array_slice、implode/explode。多维数组就是数组的数组。掌握数组是 PHP 的基本功。'
          ],
          code: `<?php\n$nums = [1, 2, 3];\n$nums[] = 4;\necho count($nums);  // 4\n\n$user = ["name" => "小明", "age" => 25];\necho $user["name"];\n\nforeach ($user as $key => $value) {\n    echo "$key: $value\\n";\n}\n\n$evens = array_filter([1,2,3,4], fn($n) => $n % 2 == 0);\n$doubled = array_map(fn($n) => $n * 2, [1,2,3]);\necho implode(", ", $doubled);  // 2, 4, 6`,
          codeCaption: '索引/关联数组与数组函数',
          keyPoints: [
            '数组是强大有序映射，索引数组与关联数组。',
            '[] 追加，count 长度，isset/unset 判断删除。',
            'foreach 遍历，键 => 值。',
            'array_map/filter/reduce 函数式处理，implode/explode 转换。'
          ]
        },
        {
          title: '第 5 章 · 运算符与控制流',
          body: [
            '算术 + - * / % **，字符串拼接 .，比较 ==（值相等）/ ===（严格相等，类型也要同）。逻辑 && || ! 或 and or xor。太空船运算符 <=> 返回 -1/0/1（PHP 7）。',
            '空合并 ??（PHP 7）：$x = $_GET["a"] ?? "default"; 简洁安全。nullsafe 运算符 ?->（PHP 8）：$user?->getAddress()?->city 链式安全访问。',
            'if/elseif/else、switch、while/do-while、for、foreach。break/continue。match 表达式（PHP 8）比 switch 更严格（严格比较、直接返回值、无需 break）。'
          ],
          code: `<?php\n$a = 10; $b = 3;\necho $a / $b, " ", $a % $b, " ", $a ** 2, "\\n";\n\nvar_dump(5 == "5");   // true\nvar_dump(5 === "5");  // false\n\n$name = $_GET["name"] ?? "匿名";\necho $name;\n\n$score = 85;\necho match(true) {\n    $score >= 90 => "优秀",\n    $score >= 60 => "及格",\n    default => "不及格"\n}, "\\n";\n\nfor ($i = 0; $i < 3; $i++) echo $i;`,
          codeCaption: '运算符、??、match 与循环',
          keyPoints: [
            '=== 严格相等更推荐，<=> 太空船运算符。',
            '?? 空合并安全取默认值，?-> nullsafe 链式访问。',
            'match 表达式严格比较、返回值、无需 break（PHP 8）。',
            'if/switch/for/foreach 控制流，与 C 类似。'
          ]
        },
        {
          title: '第 6 章 · 函数',
          body: [
            '函数用 function 定义：function add($a, $b) { return $a + $b; }。PHP 函数名大小写不敏感。参数可有默认值、类型声明（PHP 7+）：function add(int $a, int $b): int。',
            '可变参数用 ...$args，严格类型用 declare(strict_types=1)。返回值类型写在参数后 : int。匿名函数（闭包）function($x) {...}，可用 use 捕获外部变量。',
            '箭头函数 fn($x) => $x * 2（PHP 7.4）更简洁，自动按值捕获变量。函数可作为参数传递（回调），array_map 等常用。'
          ],
          code: `<?php\ndeclare(strict_types=1);\n\nfunction add(int $a, int $b): int {\n    return $a + $b;\n}\necho add(2, 3);\n\nfunction sum(...$nums): int {\n    return array_sum($nums);\n}\necho sum(1, 2, 3, 4);\n\n$factor = 10;\n$multiply = fn($x) => $x * $factor;  // 箭头函数自动捕获\necho $multiply(5);\n\n$double = function($x) { return $x * 2; };\necho array_map($double, [1,2,3])[2];`,
          codeCaption: '函数、类型声明与箭头函数',
          keyPoints: [
            'function 定义，参数/返回值可声明类型（PHP 7+）。',
            'strict_types=1 开启严格类型检查。',
            '...$args 可变参数，闭包用 use 捕获变量。',
            '箭头函数 fn($x) => 表达式 自动按值捕获（7.4+）。'
          ]
        },
        {
          title: '第 7 章 · 面向对象基础',
          body: [
            '类用 class 定义，属性用可见性修饰：public/protected/private。构造方法 __construct，析构 __destruct。$this 指代当前对象，new 创建对象，-> 访问成员。',
            '常量用 const 定义，静态成员用 static（self:: 访问）。属性类型声明（PHP 7.4+）：private string $name。构造方法属性提升（PHP 8）：constructor(private string $name) 一行完成声明与赋值。',
            '类可自动加载（spl_autoload_register / Composer），无需手动 require 每个文件。可见性控制封装，是 OOP 的基础。'
          ],
          code: `<?php\nclass User {\n    public function __construct(\n        private string $name,     // 构造器属性提升（PHP 8）\n        private int $age\n    ) {}\n\n    public function introduce(): string {\n        return $this->name . "今年" . $this->age . "岁";\n    }\n}\n\n$u = new User("小明", 25);\necho $u->introduce();\n\nclass Config {\n    public const VERSION = "8.4";\n    private static int $count = 0;\n    public static function inc(): int { return ++self::$count; }\n}\necho Config::VERSION;`,
          codeCaption: '类、属性与构造器属性提升',
          keyPoints: [
            'class 定义，public/protected/private 控制可见性。',
            '__construct 构造，$this 访问，new + -> 创建对象。',
            '属性类型声明（7.4+），构造器属性提升（PHP 8）。',
            'const 常量，static 静态成员用 self:: 访问。'
          ]
        },
        {
          title: '第 8 章 · 继承、接口与 Trait',
          body: [
            '继承用 extends：class Dog extends Animal。子类可重写父类方法，parent:: 调用父类。final 阻止继承或重写。抽象类 abstract class 可含抽象方法，不能直接实例化。',
            '接口 interface 定义方法契约，类用 implements 实现（可多个）。接口方法必须由实现者提供（或用 trait）。interface 与 abstract 的选择：多实现用接口。',
            'Trait 是 PHP 特色的代码复用机制：trait Loggable { function log() {...} }，类用 use Loggable 引入。它弥补 PHP 单继承的不足，比复制粘贴更安全。'
          ],
          code: `<?php\ninterface Flyable { public function fly(): string; }\n\nabstract class Animal {\n    public function __construct(protected string $name) {}\n    abstract public function speak(): string;\n}\n\ntrait Loggable {\n    public function log(string $msg): void {\n        echo "[LOG] $msg\\n";\n    }\n}\n\nclass Bird extends Animal implements Flyable {\n    use Loggable;\n    public function speak(): string { return $this->name . "：啾啾"; }\n    public function fly(): string { return $this->name . "在飞"; }\n}\n\n$b = new Bird("小鸟");\necho $b->speak();\n$b->log("开始飞");`,
          codeCaption: '继承、接口与 Trait',
          keyPoints: [
            'extends 继承，parent:: 调父类，final 阻止重写。',
            'abstract 抽象类，interface 接口可多实现。',
            'Trait 是 PHP 特色的水平代码复用，用 use 引入。',
            '三者配合构建灵活的类体系。'
          ]
        },
        {
          title: '第 9 章 · 命名空间与 Composer',
          body: [
            '命名空间 namespace 解决类名冲突：namespace App\\Models;。用 use 导入：use App\\Models\\User;。命名空间类似目录，PSR-4 自动加载规范把命名空间映射到文件路径。',
            'Composer 是 PHP 的依赖管理器：composer.json 声明依赖，composer install 安装到 vendor/，vendor/autoload.php 提供自动加载。require/require_once/include 手动引入已较少用。',
            'Packagist 是包仓库。Laravel、Symfony 等框架通过 Composer 安装。现代 PHP 开发离不开 Composer，它是生态的基石。'
          ],
          code: `<?php\nnamespace App\\Models;\n\nclass User {\n    public function __construct(public string $name) {}\n}\n\n// 另一个文件\nnamespace App\\Controllers;\nuse App\\Models\\User;\n\n$u = new User("小明");\necho $u->name;\n\n/* composer.json:\n{\n  "autoload": { "psr-4": { "App\\\\": "src/" } },\n  "require": { "monolog/monolog": "^3.0" }\n}\n\n   composer install → vendor/autoload.php\n*/`,
          codeCaption: '命名空间与 Composer 自动加载',
          keyPoints: [
            'namespace 避免类名冲突，use 导入，PSR-4 映射路径。',
            'Composer 管理依赖，composer.json + vendor/。',
            'require vendor/autoload.php 启用自动加载。',
            'Packagist 包仓库，Laravel/Symfony 都靠 Composer。'
          ]
        },
        {
          title: '第 10 章 · 超全局变量与表单',
          body: [
            'PHP 提供超全局变量（自动全局可用）：$_GET（URL 查询参数）、$_POST（POST 表单）、$_SERVER（服务器信息）、$_SESSION（会话）、$_COOKIE、$_FILES（上传文件）、$_REQUEST。',
            '处理表单：HTML 表单 method=post 提交到 PHP，用 $_POST["字段"] 读取。GET 参数用 $_GET。必须用 htmlspecialchars 转义输出防 XSS，用 filter_input 或验证函数校验输入。',
            'Session 用 session_start() 开启，$_SESSION 存用户状态。Cookie 用 setcookie 设置。文件上传用 $_FILES + move_uploaded_file。安全是 Web 开发第一要务：永远不信任用户输入。'
          ],
          code: `<?php\n// 表单处理示例\nsession_start();\n\n$name = trim($_POST["name"] ?? "");\nif ($_SERVER["REQUEST_METHOD"] === "POST") {\n    if ($name === "") {\n        echo "请输入名字";\n    } else {\n        $_SESSION["user"] = $name;   // 存会话\n        echo "你好，" . htmlspecialchars($name);  // 转义防 XSS\n    }\n}\n\n// GET 参数\n$page = filter_input(INPUT_GET, "page", FILTER_VALIDATE_INT) ?? 1;\necho "第 $page 页";`,
          codeCaption: '$_POST、$_SESSION 与输入安全',
          keyPoints: [
            '超全局：$_GET/$_POST/$_SERVER/$_SESSION/$_FILES。',
            '表单用 $_POST 读取，GET 参数用 $_GET。',
            'htmlspecialchars 转义输出防 XSS，filter_input 校验输入。',
            'session_start + $_SESSION 存用户状态。'
          ]
        },
        {
          title: '第 11 章 · 数据库 PDO',
          body: [
            'PDO（PHP Data Objects）是数据库抽象层，统一接口操作 MySQL、PostgreSQL、SQLite 等。用 DSN 连接：$pdo = new PDO("mysql:host=localhost;dbname=test", $user, $pass);。',
            '预处理语句防 SQL 注入：$stmt = $pdo->prepare("SELECT * FROM users WHERE id = ?"); $stmt->execute([$id]); $row = $stmt->fetch()。命名占位符 :id 也可。',
            'fetch/fetchAll 获取结果，fetchMode 设置模式。事务用 beginTransaction/commit/rollBack。PDO 的错误模式设 ERRMODE_EXCEPTION 便于排查。永远用预处理，绝不拼接 SQL。'
          ],
          code: `<?php\n$pdo = new PDO(\n    "mysql:host=localhost;dbname=test;charset=utf8mb4",\n    "root", "password",\n    [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]\n);\n\n// 预处理防注入\n$stmt = $pdo->prepare("SELECT * FROM users WHERE age > :age");\n$stmt->execute(["age" => 18]);\nforeach ($stmt->fetchAll(PDO::FETCH_ASSOC) as $row) {\n    echo $row["name"] . "\\n";\n}\n\n// 插入\n$stmt = $pdo->prepare("INSERT INTO users(name) VALUES(?)");\n$stmt->execute(["小明"]);\necho $pdo->lastInsertId();`,
          codeCaption: 'PDO 连接、预处理与查询',
          keyPoints: [
            'PDO 统一接口操作多种数据库，DSN 连接。',
            '预处理语句 + 占位符防 SQL 注入，绝不拼接 SQL。',
            'fetch/fetchAll 取结果，ATTR_ERRMODE 异常模式。',
            '事务 beginTransaction/commit/rollBack。'
          ]
        },
        {
          title: '第 12 章 · 异常处理',
          body: [
            '异常用 try/catch/finally：try { throw new Exception("错误"); } catch (Exception $e) { echo $e->getMessage(); } finally { 清理； }。异常类继承 Exception，可自定义。',
            'PHP 7+ 中大多数错误抛 Error（继承 Throwable），Exception 与 Error 都实现 Throwable 接口，可用 catch (Throwable $e) 统一捕获。Set_error_handler 可转换旧错误。',
            'finally 无论是否异常都执行。多个 catch 从具体到一般。不要空吞异常。生产环境用 set_exception_handler 统一处理并记录日志。'
          ],
          code: `<?php\nfunction divide(int $a, int $b): int {\n    if ($b === 0) throw new InvalidArgumentException("除数不能为0");\n    return intdiv($a, $b);\n}\n\ntry {\n    echo divide(10, 2);\n    echo divide(10, 0);\n} catch (InvalidArgumentException $e) {\n    echo "参数错误：" . $e->getMessage();\n} catch (Throwable $e) {\n    echo "未知错误：" . $e->getMessage();\n} finally {\n    echo "\\n清理完毕";\n}`,
          codeCaption: 'try/catch/finally 与 Throwable',
          keyPoints: [
            'try/catch 捕获，finally 必定执行。',
            '异常继承 Exception，Error 继承 Throwable，可统一捕获。',
            'throw 主动抛出，自定义异常继承 Exception。',
            '多 catch 从具体到一般，生产环境记录日志。'
          ]
        },
        {
          title: '第 13 章 · 现代 PHP 特性（7/8）',
          body: [
            'PHP 7 带来：标量类型声明、返回类型、?? 空合并、<=> 太空船、匿名类、错误异常化、性能翻倍。PHP 7.4 加入类型化属性、箭头函数 fn、预加载。',
            'PHP 8 带来：JIT 编译器、命名参数 f(x: 1)、联合类型 string|int、Attributes 注解 #[Attr]、构造器属性提升、match 表达式、nullsafe ?->、str_contains 等新函数。',
            'PHP 8.1/8.2/8.3/8.4 持续演进：枚举 enum（8.1）、只读类（8.2）、类型化常量、属性钩子（8.4）。PHP 从"脚本语言"成长为类型严谨的现代语言。'
          ],
          code: `<?php\n// 联合类型 + 命名参数（PHP 8）\nfunction greet(string|int $name, bool $loud = false): string {\n    $msg = "你好，$name";\n    return $loud ? strtoupper($msg) : $msg;\n}\necho greet(name: "小明", loud: true);\n\n// match 表达式\necho match(2) { 1 => "一", 2 => "二", default => "其他" };\n\n// 枚举（PHP 8.1）\nenum Status: string {\n    case Active = "active";\n    case Inactive = "inactive";\n}\necho Status::Active->value;\n\n//  nullsafe（PHP 8）\necho $user?->getAddress()?->city ?? "未知";`,
          codeCaption: '联合类型、命名参数、match 与枚举',
          keyPoints: [
            'PHP 7：类型声明、??、<=>、性能翻倍。',
            'PHP 8：JIT、命名参数、联合类型、Attributes、match、?->。',
            'PHP 8.1+ 枚举 enum、只读类、属性钩子。',
            'PHP 已成为类型严谨的现代语言。'
          ]
        },
        {
          title: '第 14 章 · 综合实践与下一步',
          body: [
            '至此你已掌握 PHP 核心知识体系：语法 → 数组 → 函数 → OOP → 命名空间 → 表单 → 数据库 → 异常 → 现代特性。这足以开发中小型 Web 应用。',
            '接下来学框架：Laravel（全栈、优雅、生态最丰富）、Symfony（组件化、企业级）、ThinkPHP（国内流行）。用 Composer 管理依赖，用 PSR 规范写代码。做一个真实项目——博客、待办应用或 REST API。',
            'PHP 仍是 Web 主力（WordPress 支撑大量网站）。想深入可研究：Laravel 源码、性能优化与 OPcache、高并发（Swoole）、单元测试（PHPUnit）。编程能力终究靠不断写代码与解决问题。'
          ],
          code: `<?php\n// 简单的 REST 路由示例\n$method = $_SERVER["REQUEST_METHOD"];\n$path = parse_url($_SERVER["REQUEST_URI"], PHP_URL_PATH);\n\nheader("Content-Type: application/json; charset=utf-8");\n\n$response = match("$method $path") {\n    "GET /api/users" => ["users" => ["小明", "小红"]],\n    "POST /api/users" => ["created" => true],\n    default => ["error" => "Not Found"],\n};\n\nhttp_response_code(isset($response["error"]) ? 404 : 200);\necho json_encode($response, JSON_UNESCAPED_UNICODE);\n\n/* 生产环境用 Laravel/Symfony 路由，\n   这里仅演示 PHP 处理 HTTP 的基本原理 */`,
          codeCaption: 'PHP 处理 REST 请求示例',
          keyPoints: [
            '核心：语法 → 数组 → 函数 → OOP → 表单 → PDO → 异常 → 现代特性。',
            '框架：Laravel/Symfony/ThinkPHP，Composer + PSR 规范。',
            '通过真实项目（博客、API）巩固。',
            '深入方向：框架源码、OPcache、Swoole、PHPUnit。'
          ]
        }
      ]
    }
  ]
});

/* --- languages/python.js --- */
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
      id: 'python-zero',
      title: 'Python 零基础完整教程',
      desc: '从第一行代码到函数、面向对象、模块与现代特性，循序渐进掌握 Python 核心。学完可独立编写中小型程序与脚本。',
      level: '系统课程',
      chapters: [
        {
          title: '第 1 章 · 认识 Python',
          body: [
            'Python 由荷兰人 Guido van Rossum 于 1989 年底在 CWI 发起，1991 年发布首个公开版本 0.9。它作为教学语言 ABC 的继承者，名字取自喜剧团体 Monty Python，设计目标是让代码读起来像伪代码。',
            'Python 的核心哲学写在《The Zen of Python》里：优美胜于丑陋，明了胜于晦涩，简洁胜于复杂。它强制用缩进表示代码块，省去了大括号，让代码结构一目了然。',
            'Python 是解释型、动态类型、多范式语言，广泛应用于数据分析、人工智能、Web 后端、自动化运维和科学计算。本教程基于 Python 3——Python 2 已于 2020 年停止支持，所有新项目都应用 Python 3。'
          ],
          keyPoints: [
            'Python 1989 年诞生，Guido van Rossum 创造，强调代码可读性。',
            '用缩进表示代码块，语法接近伪代码。',
            '解释型、动态类型、多范式，应用极广。',
            '只学 Python 3，Python 2 已停止支持。'
          ]
        },
        {
          title: '第 2 章 · 搭建环境与第一个程序',
          body: [
            '到 python.org 下载并安装 Python 3，安装时勾选"Add Python to PATH"。打开终端输入 python3 --version 验证。推荐使用 VS Code 或 PyCharm 作为编辑器。',
            '用编辑器新建 hello.py，写入下面的代码，然后在终端执行 python3 hello.py。print() 是最常用的输出函数，会把内容打印到屏幕。',
            '也可以直接输入 python3 进入交互式解释器（REPL），逐行执行代码，非常适合做小实验。Python 3.13 对 REPL 做了大幅升级，支持多行编辑与彩色提示。'
          ],
          code: `# hello.py\nname = "LangRings"\nprint(f"Hello, {name}!")\nprint("你好，世界！")\n\n# 运行：python3 hello.py`,
          codeCaption: '第一个 Python 程序',
          keyPoints: [
            '用 python3 --version 确认安装成功。',
            '源文件以 .py 结尾，用 python3 文件名 运行。',
            'print() 用于输出，末尾自动换行。',
            'python3 进入交互式 REPL，适合快速验证。'
          ]
        },
        {
          title: '第 3 章 · 变量与基本数据类型',
          body: [
            'Python 变量无需声明类型，直接赋值即可：x = 10。变量名用字母、数字、下划线组成，不能以数字开头，区分大小写。约定俗成用 snake_case 命名风格。',
            '四种基本类型：int（整数）、float（浮点）、str（字符串）、bool（布尔，True/False）。用 type() 可以查看类型。Python 是动态类型——同一个变量可以先存整数再存字符串。',
            '注释用 # 开头。字符串可以用单引号或双引号，三引号可写多行字符串。用 f-string 可以把变量嵌入字符串，这是 Python 3.6 引入、官方推荐的格式化方式。'
          ],
          code: `age = 25              # int\nheight = 1.75         # float\nname = "小明"          # str\nis_student = True     # bool\n\nprint(type(age))      # <class 'int'>\nprint(f"{name} 今年 {age} 岁，身高 {height:.2f} 米")\n\n# 动态类型：同一个变量可改变类型\nage = "二十五"        # 现在是 str`,
          codeCaption: '变量、类型与 f-string',
          keyPoints: [
            '变量无需声明类型，直接赋值，命名用 snake_case。',
            '基本类型：int / float / str / bool，用 type() 查看。',
            'Python 是动态类型，变量类型可改变。',
            'f-string：f"...{变量}..."，:.2f 保留两位小数。'
          ]
        },
        {
          title: '第 4 章 · 运算符与表达式',
          body: [
            'Python 支持常见算术运算符：+ - * /（返回浮点）、//（整除）、%（取余）、**（幂）。例如 7 // 2 = 3，7 % 2 = 1，2 ** 10 = 1024。',
            '比较运算符 == != > < >= <= 返回布尔值。逻辑运算符是 and / or / not，用单词而非 && || !。成员运算符 in / not in 用来判断元素是否在容器中，非常 Pythonic。',
            '赋值运算符可以简写：x += 1 等价于 x = x + 1。Python 3.8 还引入了海象运算符 :=，可在表达式中赋值，常用于循环条件里避免重复计算。'
          ],
          code: `a, b = 7, 2\nprint(a + b, a - b, a * b, a / b)  # 9 5 14 3.5\nprint(a // b, a % b, a ** b)       # 3 1 49\n\nprint(3 < 5 and 5 < 10)   # True\nprint("Py" in "Python")   # True\n\nx = 10\nx += 5                    # 等价于 x = x + 5\nprint(x)                  # 15`,
          codeCaption: '运算符一览',
          keyPoints: [
            '/ 返回浮点，// 整除，% 取余，** 幂运算。',
            '逻辑运算符用 and / or / not，不用 && || !。',
            'in / not in 判断成员关系，很常用。',
            '海象运算符 := 在表达式中赋值（3.8+）。'
          ]
        },
        {
          title: '第 5 章 · 字符串常用操作',
          body: [
            '字符串是不可变序列，支持索引和切片：s[0] 取第一个字符，s[1:4] 截取子串，s[-1] 取最后一个。切片语法是 [起始:结束:步长]，结束位置不包含。',
            '常用方法有 .upper()、.lower()、.strip()（去首尾空白）、.split()（按分隔符切分）、.replace()、.startswith() 等。字符串可以用 + 拼接、用 * 重复。',
            'f-string 除了插值，还能格式化数字：:.2f 保留两位小数，:, 千分位，:>10 右对齐宽度 10。掌握这些能应对绝大多数文本处理场景。'
          ],
          code: `s = "  Hello, Python!  "\nprint(s.strip())          # 去首尾空格\nprint(s.upper())          # 转大写\nprint("a,b,c".split(",")) # ['a', 'b', 'c']\n\ntext = "Python"\nprint(text[0], text[-1])  # P n\nprint(text[1:4])          # yth\n\nprice = 1234.5\nprint(f"价格：{price:,.2f} 元")  # 1,234.50`,
          codeCaption: '字符串索引、切片与方法',
          keyPoints: [
            '字符串不可变，支持索引与切片 [start:end:step]。',
            '负索引从末尾数，-1 是最后一个字符。',
            '常用方法：strip / upper / lower / split / replace。',
            'f-string 支持 :.2f、:, 等格式说明符。'
          ]
        },
        {
          title: '第 6 章 · 列表、元组与字典',
          body: [
            '列表 list 是可变的有序序列，用方括号定义：nums = [1, 2, 3]。用 append() 添加、pop() 删除、insert() 插入，用索引访问。切片同样适用。',
            '元组 tuple 用圆括号定义，不可修改，适合存放不该变化的数据，如坐标 (x, y)。字典 dict 用键值对存储，用花括号定义：{"name": "小明"}，通过键访问值，查找速度极快。',
            '集合 set 是无序不重复元素的集合，用花括号定义，擅长去重和集合运算（并集 |、交集 &、差集 -）。这四种容器是 Python 数据处理的基石。'
          ],
          code: `nums = [1, 2, 3]\nnums.append(4)\nnums[0] = 10\nprint(nums)               # [10, 2, 3, 4]\n\npoint = (3, 4)            # 元组不可变\nuser = {"name": "小明", "age": 25}\nprint(user["name"])       # 小明\nuser["city"] = "北京"      # 新增键值对\n\nids = {1, 2, 2, 3}        # 集合自动去重\nprint(ids)                # {1, 2, 3}`,
          codeCaption: '四种核心容器',
          keyPoints: [
            'list 可变有序，append/pop 修改，用索引访问。',
            'tuple 不可变，适合坐标等固定数据。',
            'dict 键值对，按键访问，查找快。',
            'set 去重与集合运算。'
          ]
        },
        {
          title: '第 7 章 · 条件与循环',
          body: [
            '条件语句用 if / elif / else，后面加冒号，代码块靠缩进表示（通常 4 个空格）。Python 里"非空即真"：0、空字符串、空列表为假，其余多为真。',
            'for 循环用来遍历可迭代对象：for x in range(10)。range(n) 生成 0 到 n-1 的序列。while 循环在条件为真时重复执行。可以用 break 跳出、continue 跳过本次。',
            '循环后面可以跟 else 块——只有循环正常结束（没被 break 打断）才执行，这是 Python 的特色语法。不过日常使用频率不高，了解即可。'
          ],
          code: `score = 85\nif score >= 90:\n    grade = "优秀"\nelif score >= 60:\n    grade = "及格"\nelse:\n    grade = "不及格"\nprint(grade)              # 及格\n\nfor i in range(3):\n    print("第", i + 1, "次")\n\ntotal = 0\nn = 1\nwhile n <= 100:\n    total += n\n    n += 1\nprint("1+...+100 =", total)  # 5050`,
          codeCaption: 'if 分支与 for / while 循环',
          keyPoints: [
            'if/elif/else 后加冒号，代码块用缩进表示。',
            'for x in 可迭代对象 遍历，range(n) 生成 0..n-1。',
            'break 跳出循环，continue 跳过本次。',
            '缩进是语法的一部分，必须统一（4 空格）。'
          ]
        },
        {
          title: '第 8 章 · 函数',
          body: [
            '用 def 定义函数：def greet(name):。参数可以有默认值 def f(x, y=10)，返回值用 return。没有 return 时默认返回 None。函数让代码可复用、可测试。',
            'Python 支持关键字参数 f(y=2, x=1) 和可变参数 *args（接收多个位置参数）、**kwargs（接收多个关键字参数）。函数调用时按名称传参，可读性很高。',
            '变量作用域遵循 LEGB 规则：Local（局部）→ Enclosing（嵌套）→ Global（全局）→ Built-in（内置）。函数内部要修改全局变量需用 global 声明。lambda 可定义匿名函数，常用于排序等场景。'
          ],
          code: `def greet(name, greeting="你好"):\n    """返回一句问候语（文档字符串）"""\n    return f"{greeting}，{name}！"\n\nprint(greet("小明"))                # 你好，小明！\nprint(greet("小红", "Hi"))          # Hi，小红！\n\ndef add_all(*nums):\n    return sum(nums)\n\nprint(add_all(1, 2, 3))             # 6\n\nsquare = lambda x: x * x\nprint(square(5))                    # 25`,
          codeCaption: '函数定义、默认参数与 lambda',
          keyPoints: [
            'def 定义函数，return 返回值，无返回则 None。',
            '默认参数、*args、**kwargs 让函数灵活。',
            '作用域 LEGB，函数内改全局变量用 global。',
            'lambda 定义简单匿名函数。'
          ]
        },
        {
          title: '第 9 章 · 列表推导式与生成器',
          body: [
            '列表推导式是 Python 最具辨识度的语法：[表达式 for 变量 in 可迭代对象 if 条件]。它把循环+条件+收集三件事压缩成一行，既简洁又高效。字典和集合也有对应的推导式。',
            '生成器表达式把方括号换成圆括号 (x*x for x in range(10))，它不会一次性生成所有元素，而是按需产出，节省内存。处理大数据时优势明显。',
            '用 yield 可以定义生成器函数，每次 yield 产出一个值并暂停，下次调用继续。生成器是惰性求值的典型体现，配合 itertools 能写出优雅的数据处理管道。'
          ],
          code: `numbers = range(10)\nsquares = [n * n for n in numbers if n % 2 == 0]\nprint(squares)          # [0, 4, 16, 36, 64]\n\nlookup = {n: n * n for n in range(5)}\nprint(lookup)           # {0: 0, 1: 1, 2: 4, 3: 9, 4: 16}\n\ngen = (n * n for n in range(5))  # 生成器，惰性\nprint(sum(gen))         # 30\n\ndef evens(limit):\n    for n in range(limit):\n        if n % 2 == 0:\n            yield n\nprint(list(evens(6)))   # [0, 2, 4]`,
          codeCaption: '推导式与生成器',
          keyPoints: [
            '列表推导式：[expr for x in 序列 if 条件]。',
            '字典/集合推导式：{k: v for ...} / {x for ...}。',
            '生成器用圆括号或 yield，惰性求值省内存。',
            '推导式是写出 Pythonic 代码的基本功。'
          ],
          note: '推导式自 Python 2.0 引入，是现代 Python 日常编码的核心技巧。'
        },
        {
          title: '第 10 章 · 面向对象：类与对象',
          body: [
            '用 class 定义类：class Dog:。类是蓝图，对象是实例。__init__ 是构造方法，创建实例时自动调用；第一个参数约定叫 self，代表实例本身。',
            '实例属性用 self.xxx 定义，方法就是写在类里的函数，调用时自动传入 self。Python 用"鸭子类型"——不问是什么类型，只看有没有需要的方法和属性。',
            '封装通过命名约定实现：单下划线 _x 表示"内部使用"，双下划线 __x 会触发名称改写实现私有。Python 相信开发者自觉，不做强制访问控制。'
          ],
          code: `class Dog:\n    def __init__(self, name, age):\n        self.name = name    # 实例属性\n        self.age = age\n\n    def bark(self):\n        return f"{self.name}：汪汪！"\n\n    def is_puppy(self):\n        return self.age < 2\n\nd = Dog("小黑", 1)\nprint(d.bark())\nprint(d.is_puppy())     # True\nprint(d.name)           # 小黑`,
          codeCaption: '定义类并创建对象',
          keyPoints: [
            'class 定义类，__init__ 是构造方法，self 代表实例。',
            '实例属性用 self.xxx，方法第一个参数是 self。',
            '鸭子类型：关注行为而非类型。',
            '_x 约定内部使用，__x 触发私有化改写。'
          ]
        },
        {
          title: '第 11 章 · 继承与魔法方法',
          body: [
            '继承让子类复用父类能力：class Cat(Animal):。子类可以重写父类方法，用 super() 调用父类实现。多重继承也支持，但要小心菱形继承问题。',
            'Python 有一系列"魔法方法"（dunder methods），在特定场景自动调用：__str__ 定义 print 时的字符串，__len__ 定义 len()，__eq__ 定义 == 比较，__add__ 定义 + 运算。',
            '实现这些魔法方法能让自定义类像内置类型一样自然工作。比如定义了 __len__ 和 __getitem__，对象就能被 len() 和迭代。这是 Python 数据模型的核心。'
          ],
          code: `class Animal:\n    def __init__(self, name):\n        self.name = name\n    def speak(self):\n        return "..."\n\nclass Cat(Animal):\n    def speak(self):\n        return f"{self.name}：喵喵！"\n    def __str__(self):\n        return f"<Cat {self.name}>"\n\nclass Vector:\n    def __init__(self, x, y):\n        self.x, self.y = x, y\n    def __add__(self, other):\n        return Vector(self.x + other.x, self.y + other.y)\n    def __repr__(self):\n        return f"Vector({self.x}, {self.y})"\n\nprint(Cat("咪咪").speak())\nprint(Vector(1, 2) + Vector(3, 4))  # Vector(4, 6)`,
          codeCaption: '继承与魔法方法',
          keyPoints: [
            'class B(A) 继承，super() 调用父类方法。',
            '子类可重写父类方法实现多态。',
            '魔法方法：__str__/__len__/__eq__/__add__ 等在场景触发。',
            '实现魔法方法让自定义类融入 Python 数据模型。'
          ]
        },
        {
          title: '第 12 章 · 模块、包与标准库',
          body: [
            '模块就是一个 .py 文件，用 import 导入：import math 后用 math.sqrt(4)。也可以 from math import sqrt 直接导入名字，或用 import math as m 起别名。',
            '把多个模块放进一个文件夹并加 __init__.py 就构成包（Python 3 中 __init__.py 可省略，称命名空间包）。合理拆分模块是组织大型项目的关键。',
            'Python 自带"电池"（batteries included）标准库极其丰富：os/pathlib 处理路径、datetime 处理时间、json 处理数据、re 处理正则、collections 提供增强容器、itertools 提供迭代工具。善用标准库能少写很多代码。'
          ],
          code: `import math\nfrom pathlib import Path\nfrom collections import Counter\n\nprint(math.sqrt(16))          # 4.0\nprint(math.pi)\n\np = Path.home() / "notes.txt"\nprint(p.exists(), p.name)\n\nwords = ["a", "b", "a", "c", "b", "a"]\nprint(Counter(words))         # Counter({'a': 3, 'b': 2, 'c': 1})\n\nimport json\ndata = json.dumps({"name": "小明", "age": 25}, ensure_ascii=False)\nprint(data)`,
          codeCaption: '导入模块与使用标准库',
          keyPoints: [
            '一个 .py 文件就是模块，用 import / from ... import 导入。',
            '多个模块组成包，用文件夹 + __init__.py 组织。',
            '标准库丰富：pathlib / datetime / json / re / collections 等。',
            '优先用标准库，避免重复造轮子。'
          ]
        },
        {
          title: '第 13 章 · 异常处理',
          body: [
            'Python 用 try / except 捕获异常。把可能出错的代码放进 try，出错时跳到 except。可以指定异常类型 except ValueError:，也可以用 finally 放无论成功失败都要执行的清理代码。',
            'else 块在 try 没出错时执行。主动抛出异常用 raise ValueError("...")。自定义异常继承 Exception 类。',
            '异常处理原则是"只在能处理的地方捕获"，不要滥用 try/except 吞掉所有错误。with 语句（上下文管理器）能自动管理资源，比如打开文件后自动关闭，比 try/finally 更优雅。'
          ],
          code: `try:\n    age = int(input("请输入年龄："))\n    print(f"明年你 {age + 1} 岁")\nexcept ValueError:\n    print("输入不是有效数字！")\nelse:\n    print("输入成功")\nfinally:\n    print("处理结束")\n\n# with 自动管理资源\nfrom pathlib import Path\nwith open("demo.txt", "w", encoding="utf-8") as f:\n    f.write("你好\\n")   # 离开 with 自动关闭文件`,
          codeCaption: 'try/except 与 with 语句',
          keyPoints: [
            'try/except 捕获异常，可指定类型，finally 必定执行。',
            'else 在无异常时执行，raise 主动抛出异常。',
            '自定义异常继承 Exception。',
            'with + 上下文管理器自动释放资源，优先使用。'
          ]
        },
        {
          title: '第 14 章 · 文件与数据持久化',
          body: [
            '用 open() 打开文件，模式 r（读）、w（写，覆盖）、a（追加），建议始终指定 encoding="utf-8"。with open(...) as f 是推荐写法，离开代码块自动关闭文件。',
            '逐行读取用 for line in f，一次性读取用 f.read()。写入用 f.write() 或 f.writelines()。处理 CSV 用 csv 模块，处理 JSON 用 json 模块的 dump/load。',
            'pathlib 提供了面向对象的路径操作，Path("dir") / "file.txt" 用 / 运算符拼接路径，跨平台且直观，是现代 Python 处理文件路径的推荐方式。'
          ],
          code: `from pathlib import Path\nimport json\n\npath = Path("data.json")\n\n# 写入 JSON\nwith path.open("w", encoding="utf-8") as f:\n    json.dump({"name": "小明", "scores": [90, 85]}, f, ensure_ascii=False)\n\n# 读取 JSON\nwith path.open("r", encoding="utf-8") as f:\n    data = json.load(f)\nprint(data["name"], sum(data["scores"]))\n\n# 逐行读文本文件\nfor line in Path("notes.txt").read_text(encoding="utf-8").splitlines():\n    print(line)`,
          codeCaption: '文件读写与 JSON',
          keyPoints: [
            'open() 模式 r/w/a，务必指定 encoding="utf-8"。',
            'with open(...) as f 自动关闭文件，推荐。',
            'json 模块：dump/load 处理 JSON 数据。',
            'pathlib 用 / 拼路径，跨平台且面向对象。'
          ]
        },
        {
          title: '第 15 章 · 现代 Python 与下一步',
          body: [
            '掌握前面的内容后，你已具备 Python 核心能力。现代 Python 还有几件利器：类型提示（def f(x: int) -> str）配合 mypy 做静态检查；f-string（3.6+）、海象运算符 :=（3.8+）、match/case 模式匹配（3.10+）。',
            'async/await 协程（3.5+）用于高并发 I/O：async def 定义协程，await 挂起等待，asyncio.gather 并发执行多个任务。3.11 的 CPython 提速 10%–60%，3.13 引入实验性的自由线程（无 GIL）与 JIT。',
            '工程实践上，用 venv 或 uv 管理虚拟环境隔离依赖，用 pip 安装第三方包，用 pytest 写测试。接下来按方向深入：Web（FastAPI/Django）、数据（pandas/numpy）、AI（PyTorch）、自动化。也可以看看本站受 Python 影响的 Go、Rust 等语言。编程能力终究靠不断写代码与解决问题。'
          ],
          code: `from typing import Optional\n\n# 类型提示\ndef greet(name: str) -> str:\n    return f"你好，{name}"\n\n# match/case（3.10+）\ndef describe(x):\n    match x:\n        case 0:\n            return "零"\n        case [a, b]:\n            return f"两个元素：{a}, {b}"\n        case _:\n            return "其他"\n\n# async/await（3.5+）\nimport asyncio\n\nasync def task(n):\n    await asyncio.sleep(0.1)\n    return n * 2\n\nasync def main():\n    print(await asyncio.gather(task(1), task(2)))\n\nasyncio.run(main())`,
          codeCaption: '类型提示、模式匹配与协程',
          keyPoints: [
            '类型提示 + mypy 做静态检查，提升大型项目可维护性。',
            'match/case 结构化模式匹配（3.10+），可解构列表/字典。',
            'async/await 协程处理高并发 I/O，asyncio.gather 并发。',
            '用 venv/uv 管环境、pip 装包、pytest 写测试。'
          ],
          note: 'match/case 需要 Python 3.10+；自由线程与 JIT 是 3.13 的实验特性，生产环境请留意成熟度。'
        }
      ]
    }
  ]
});

/* --- languages/rust.js --- */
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
      id: 'rust-zero',
      title: 'Rust 零基础完整教程',
      desc: '从第一行代码到所有权、借用、trait、泛型、错误处理与并发，循序渐进掌握 Rust 核心。学完可放心编写安全高效的系统级程序。',
      level: '系统课程',
      chapters: [
        {
          title: '第 1 章 · 认识 Rust',
          body: [
            'Rust 最初是 Mozilla 员工 Graydon Hoare 于 2006 年的个人项目，2009 年 Mozilla 开始赞助，2010 年首次公开。2015 年 5 月 15 日发布 1.0，开启 Rust 2015 Edition。',
            'Rust 的核心卖点是"不靠垃圾回收也能保证内存安全"。它通过所有权（ownership）和借用检查器（borrow checker）在编译期杜绝悬垂指针、双重释放、数据竞争等内存错误——无需 GC，也没有 C/C++ 手动管理的风险。',
            'Rust 兼具底层控制力与高级表达力，性能媲美 C++，安全性更高。2024 年 Rust 正式进入 Linux 内核主线，微软也在 Windows/Azure 中用 Rust 重写部分代码。本教程基于当前稳定版 Rust（Edition 2021）。'
          ],
          keyPoints: [
            'Rust 2006 年起源于 Graydon Hoare，2015 发布 1.0。',
            '所有权 + 借用检查器在编译期保证内存安全，无需 GC。',
            '性能媲美 C++，安全性更高，进入 Linux 内核。',
            '本教程基于 Edition 2021 与当前稳定版。'
          ]
        },
        {
          title: '第 2 章 · 搭建环境与第一个程序',
          body: [
            '用 rustup 安装 Rust（curl 脚本或官网），它管理 rustc（编译器）和 cargo（包管理器/构建工具）。用 rustc --version 和 cargo --version 验证。推荐 VS Code + rust-analyzer 插件。',
            'Cargo 是 Rust 的工程核心：cargo new hello 创建项目，cargo run 编译并运行，cargo build 只编译，cargo test 跑测试。项目结构是 Cargo.toml（配置）+ src/main.rs（源码）。',
            '新建项目后，src/main.rs 里有 fn main() { println!("..."); }。println! 是宏（末尾有 !），不是普通函数。Rust 语句以分号结尾，函数体用花括号。Cargo 会自动下载依赖、编译，第一次会慢一些。'
          ],
          code: `// src/main.rs\nfn main() {\n    println!("Hello, LangRings!");\n    println!("你好，世界！");\n}\n\n/* cargo new hello\n   cd hello\n   cargo run\n\n   也可单文件：rustc main.rs && ./main */`,
          codeCaption: '第一个 Rust 程序',
          keyPoints: [
            'rustup 安装，rustc 编译，cargo 管理项目。',
            'cargo new / run / build / test 是常用命令。',
            'fn main() 是入口，println! 是宏（带 !）。',
            '项目结构：Cargo.toml + src/main.rs。'
          ]
        },
        {
          title: '第 3 章 · 变量与数据类型',
          body: [
            '用 let 声明变量：let x = 5;。Rust 变量默认不可变——想重新赋值必须加 mut：let mut x = 5;。这是 Rust 安全设计的体现，鼓励不可变思维。',
            '类型可自动推断，也可显式标注：let x: i32 = 5;。类型分标量（整数 i32/u32/i64 等、浮点 f32/f64、bool、char）和复合（元组、数组）。i32 是默认整数类型，f64 是默认浮点。',
            '整数有有符号（i）和无符号（u）之分，位数有 8/16/32/64/128。超出范围会溢出（debug 模式panic）。字符 char 用单引号，是 Unicode 标量。const 定义常量（必须标注类型），static 定义静态变量。'
          ],
          code: `fn main() {\n    let x = 5;              // 默认 i32，不可变\n    let mut y = 10;         // 可变\n    y += 5;\n    let z: f64 = 3.14;      // 显式类型\n    let flag = true;\n    let c = '中';           // char（Unicode）\n\n    const MAX: u32 = 100;\n\n    println!("x={} y={} z={} flag={} c={}", x, y, z, flag, c);\n\n    let tuple = (1, 3.14, "hi");  // 元组\n    let (a, b, _) = tuple;        // 解构\n    println!("{} {}", a, b);\n}`,
          codeCaption: '变量、类型与元组',
          keyPoints: [
            'let 声明，默认不可变，加 mut 才能改。',
            '类型可推断，默认整数 i32、浮点 f64。',
            '整数分有符号 i / 无符号 u，char 是 Unicode。',
            'const/static 定义常量与静态变量，元组可解构。'
          ]
        },
        {
          title: '第 4 章 · 控制流',
          body: [
            'if 表达式：if 条件 { ... } else { ... }。Rust 的 if 是表达式，会返回值——各分支必须返回相同类型。条件必须是 bool，不会像 C 那样把非 0 当真。',
            '循环有三种：loop（无限循环，用 break 退出并可返回值）、while（条件循环）、for（遍历范围或集合）。for i in 0..5 遍历 0 到 4，0..=5 包含 5。',
            'match 是强大的模式匹配：match x { 1 => "...", 2 | 3 => "...", _ => "..." }。必须穷尽所有可能，_ 是兜底。match 也是表达式，可返回值。它比 if/else 链更适合多分支。'
          ],
          code: `fn main() {\n    let score = 85;\n    let grade = if score >= 90 { "A" }\n                else if score >= 60 { "B" }\n                else { "C" };  // if 是表达式\n    println!("等级：{}", grade);\n\n    for i in 0..3 { println!("第 {} 次", i + 1); }\n\n    let mut n = 3;\n    while n > 0 { n -= 1; }\n\n    let value = match score {\n        90..=100 => "优秀",\n        60..=89  => "及格",\n        _        => "不及格",\n    };\n    println!("{}", value);\n}`,
          codeCaption: 'if 表达式、循环与 match',
          keyPoints: [
            'if 是表达式可返回值，条件必须是 bool。',
            '循环：loop / while / for，0..5 不含 5，0..=5 含 5。',
            'match 模式匹配，必须穷尽，_ 兜底，也是表达式。',
            '范围模式 90..=100 很实用。'
          ]
        },
        {
          title: '第 5 章 · 所有权（核心）',
          body: [
            '所有权是 Rust 最独特、最重要的概念。三条规则：① 每个值都有一个所有者；② 同一时刻只有一个所有者；③ 所有者离开作用域，值被丢弃（Drop）。',
            '当把值赋给另一个变量时，所有权会"移动"（move）：let s2 = s1; 后 s1 失效，不能再使用。这避免了双重释放——因为只有一个有效所有者。想深拷贝用 clone()。',
            '对于 Copy 类型（如 i32、bool、char 等简单标量），赋值是拷贝而非移动，因为复制成本低。函数传参也会发生移动或拷贝：把 String 传给函数，所有权转移给函数，函数结束时被丢弃。理解所有权是掌握 Rust 的关键。'
          ],
          code: `fn main() {\n    let s1 = String::from("hello");\n    let s2 = s1;              // 所有权移动，s1 失效\n    println!("{}", s2);\n    // println!("{}", s1);    // 编译错误：s1 已移动\n\n    let s3 = s2.clone();      // 深拷贝\n    println!("{} {}", s2, s3);\n\n    let x = 5;\n    let y = x;                // i32 是 Copy，拷贝\n    println!("{} {}", x, y);  // 两个都可用\n\n    takes_ownership(s3);      // s3 所有权移入函数\n    // println!("{}", s3);    // 编译错误\n}\n\nfn takes_ownership(s: String) { println!("{}", s); }`,
          codeCaption: '所有权移动、clone 与 Copy',
          keyPoints: [
            '所有权三规则：一个所有者、同一时刻唯一、离开作用域释放。',
            '赋值/传参会移动所有权，原变量失效。',
            'clone() 深拷贝，Copy 类型自动拷贝。',
            '编译器在编译期检查，杜绝双重释放。'
          ],
          note: '所有权报错是 Rust 学习第一道坎，别慌——编译器错误信息很友好，多练几次就习惯了。'
        },
        {
          title: '第 6 章 · 借用与引用',
          body: [
            '如果每次传参都移动所有权，代码会很啰嗦。借用（borrow）允许你使用值而不取得所有权：用 & 创建引用。let len = calculate(&s); 把 s 借给函数，用完自动归还。',
            '借用分两种：不可变借用 &T（只读，默认）和可变借用 &mut T（可修改，需变量本身是 mut）。借用规则：同一时刻，要么有多个不可变借用，要么只有一个可变借用，二者不能同时存在。',
            '这条规则在编译期防止数据竞争——编译器保证不会有"一边读一边写"的情况。引用的作用域从创建到最后一次使用。悬垂引用（指向已释放数据）会被编译器直接拒绝。借用检查器是 Rust 安全性的核心功臣。'
          ],
          code: `fn main() {\n    let mut s = String::from("hello");\n    let len = calculate_length(&s);      // 不可变借用\n    println!("'{}' 长度 {}", s, len);\n\n    change(&mut s);                      // 可变借用\n    println!("{}", s);\n\n    // 错误示例（编译不过）：\n    // let r1 = &s;\n    // let r2 = &mut s;  // 不可变与可变借用冲突\n    // println!("{} {}", r1, r2);\n}\n\nfn calculate_length(s: &String) -> usize { s.len() }\nfn change(s: &mut String) { s.push_str(", world"); }`,
          codeCaption: '不可变借用与可变借用',
          keyPoints: [
            '&T 不可变借用，&mut T 可变借用，不取得所有权。',
            '规则：多个不可变 或 一个可变，二者不可同时。',
            '编译期防止数据竞争与悬垂引用。',
            '借用作用域到最后一次使用为止。'
          ]
        },
        {
          title: '第 7 章 · 结构体与方法',
          body: [
            '结构体 struct 把相关数据组合成自定义类型：struct User { username: String, active: bool }。用 User { username: ..., active: ... } 创建实例。字段默认私有（对模块外）。',
            '用 impl 块为结构体定义方法：impl User { fn info(&self) -> &str {...} }。第一个参数 &self 是实例引用（也可 &mut self 或 self）。方法通过 user.info() 调用。',
            '关联函数（不接收 self）用 User::new() 调用，常作构造器。Rust 没有继承，用组合和 trait 实现代码复用。结构体更新语法 .. 可从已有实例创建新实例：User { active: true, ..user1 }。'
          ],
          code: `struct Rectangle {\n    width: u32,\n    height: u32,\n}\n\nimpl Rectangle {\n    fn area(&self) -> u32 { self.width * self.height }\n\n    fn can_hold(&self, other: &Rectangle) -> bool {\n        self.width > other.width && self.height > other.height\n    }\n\n    fn square(size: u32) -> Self {  // 关联函数\n        Self { width: size, height: size }\n    }\n}\n\nfn main() {\n    let r = Rectangle { width: 30, height: 50 };\n    println!("面积 {}", r.area());\n    let s = Rectangle::square(10);\n    println!("能装下：{}", r.can_hold(&s));\n}`,
          codeCaption: '结构体、impl 方法与关联函数',
          keyPoints: [
            'struct 定义结构体，impl 块定义方法。',
            '方法第一个参数 &self / &mut self / self。',
            '关联函数无 self，用 Type::fn() 调用，常作构造器。',
            '无继承，用组合与 trait 复用代码。'
          ]
        },
        {
          title: '第 8 章 · 枚举与模式匹配',
          body: [
            '枚举 enum 描述"几种可能之一"：enum Direction { Up, Down, Left, Right }。枚举变体可携带数据，如 enum Message { Quit, Text(String), Move { x: i32, y: i32 } }——这比 C 的枚举强大得多。',
            '用 match 处理枚举，可解构变体内的数据：match msg { Message::Text(s) => ..., Message::Move{x,y} => ..., _ => ... }。匹配必须穷尽所有变体。',
            'Option<T> 是标准库枚举，表示"有值或没有"：Some(T) 或 None，替代其他语言的 null，从类型层面杜绝空指针错误。if let 是只关心一种模式的简写。还有 #[derive(Debug, PartialEq)] 可自动派生的 trait。'
          ],
          code: `#[derive(Debug)]\nenum Message {\n    Quit,\n    Text(String),\n    Move { x: i32, y: i32 },\n}\n\nfn main() {\n    let msg = Message::Text(String::from("你好"));\n    match msg {\n        Message::Quit => println!("退出"),\n        Message::Text(s) => println!("文本：{}", s),\n        Message::Move { x, y } => println!("移动到 ({}, {})", x, y),\n    }\n\n    let opt: Option<i32> = Some(5);\n    match opt {\n        Some(v) => println!("值：{}", v),\n        None => println!("无值"),\n    }\n    if let Some(v) = opt { println!("if let: {}", v); }\n}`,
          codeCaption: '枚举、解构与 Option',
          keyPoints: [
            'enum 变体可携带数据，比 C 枚举强大。',
            'match 解构变体，必须穷尽所有情况。',
            'Option<T> = Some/None，替代 null，杜绝空指针。',
            'if let 是单模式匹配的简写。'
          ]
        },
        {
          title: '第 9 章 · trait 与泛型',
          body: [
            'trait 定义行为契约（类似接口）：trait Summary { fn summarize(&self) -> String; }。类型实现 trait：impl Summary for Tweet { ... }。trait 可含默认实现。',
            '泛型让代码与具体类型解耦：fn largest<T: PartialOrd>(list: &[T]) -> &T。T: PartialOrd 是 trait 约束，表示 T 必须实现 PartialOrd（可比较）。结构体、枚举、方法都可用泛型。',
            'trait 作为参数有两种写法：impl Trait（简洁）或 dyn Trait（trait 对象，动态分发）。标准库大量使用 trait：Iterator、Display（println! 的 {}）、From/Into（类型转换）、Clone、Copy。理解 trait 是读懂 Rust 生态的关键。'
          ],
          code: `trait Summary {\n    fn summarize(&self) -> String;\n    fn author(&self) -> String { String::from("匿名") }  // 默认实现\n}\n\nstruct Article { title: String }\nimpl Summary for Article {\n    fn summarize(&self) -> String { self.title.clone() }\n}\n\nfn notify<T: Summary>(item: &T) {  // trait 约束\n    println!("{} by {}", item.summarize(), item.author());\n}\n\nfn largest<T: PartialOrd + Copy>(list: &[T]) -> T {\n    let mut max = list[0];\n    for &x in list { if x > max { max = x; } }\n    max\n}\n\nfn main() {\n    let a = Article { title: String::from("Rust 入门") };\n    notify(&a);\n    println!("最大：{}", largest(&[3, 1, 4, 1, 5]));\n}`,
          codeCaption: 'trait 定义与泛型约束',
          keyPoints: [
            'trait 定义行为契约，impl 为类型实现，可含默认方法。',
            '泛型 T: Trait 约束类型能力。',
            '标准库 trait：Iterator/Display/Clone/From 等。',
            'impl Trait 静态分发，dyn Trait 动态分发。'
          ]
        },
        {
          title: '第 10 章 · 错误处理',
          body: [
            'Rust 用 Result<T, E> 处理可恢复错误：Ok(value) 或 Err(error)。它是枚举，必须显式处理——用 match，或用 ? 运算符向上传播错误。? 只能在返回 Result 的函数里用。',
            '? 运算符大幅简化错误传播：let f = File::open("a.txt")?; 成功则取出值继续，失败则提前返回 Err。相比 Go 的 if err != nil，代码更简洁。',
            '不可恢复错误用 panic!，会导致程序终止。main 可返回 Result<(), Box<dyn Error>> 作为统一错误类型。自定义错误可实现 std::error::Error trait，或用 thiserror/anyhow 等库简化。Rust 的错误处理兼顾安全与表达力。'
          ],
          code: `use std::fs::File;\nuse std::io::Read;\n\n// ? 向上传播错误\nfn read_file(path: &str) -> Result<String, std::io::Error> {\n    let mut file = File::open(path)?;\n    let mut content = String::new();\n    file.read_to_string(&mut content)?;\n    Ok(content)\n}\n\nfn main() {\n    match read_file("hello.txt") {\n        Ok(text) => println!("内容：{}", text),\n        Err(e) => println!("读取失败：{}", e),\n    }\n\n    // unwrap：成功取值，失败 panic（仅用于确定不会错时）\n    let n: Result<i32, &str> = Ok(42);\n    println!("{}", n.unwrap());\n}`,
          codeCaption: 'Result、? 运算符与 unwrap',
          keyPoints: [
            'Result<T,E> = Ok/Err，必须显式处理。',
            '? 运算符传播错误，简化代码。',
            'panic! 用于不可恢复错误，unwrap 失败会 panic。',
            'main 可返回 Result 统一处理错误。'
          ]
        },
        {
          title: '第 11 章 · 集合与迭代器',
          body: [
            '常用集合：Vec<T>（动态数组）、String（UTF-8 字符串）、HashMap<K,V>（哈希映射）。Vec 用 vec![1,2,3] 或 Vec::new() 创建，push 追加，索引访问。',
            'String 与 &str 的区别：String 是可变、拥有所有权字符串，&str 是字符串切片（借用）。函数参数优先用 &str，更通用。HashMap 用 insert 插入、get 查询。',
            '迭代器（Iterator）是 Rust 函数式风格的核心。iter() 创建迭代器，配合 map/filter/collect 等适配器处理序列。迭代器是惰性的——直到 collect 等消费操作才执行。它零成本抽象，编译后效率等同手写循环。'
          ],
          code: `use std::collections::HashMap;\n\nfn main() {\n    let mut v = vec![1, 2, 3];\n    v.push(4);\n    println!("{:?}", v);\n\n    let mut scores = HashMap::new();\n    scores.insert("小明", 90);\n    scores.insert("小红", 95);\n    println!("{:?}", scores.get("小明"));\n\n    let nums = vec![1, 2, 3, 4, 5, 6];\n    let evens_squared: Vec<i32> = nums.iter()\n        .filter(|&&x| x % 2 == 0)\n        .map(|&x| x * x)\n        .collect();\n    println!("{:?}", evens_squared);  // [4, 16, 36]\n\n    let sum: i32 = nums.iter().sum();\n    println!("总和：{}", sum);\n}`,
          codeCaption: 'Vec、HashMap 与迭代器链',
          keyPoints: [
            'Vec 动态数组，String 拥有所有权，&str 是切片。',
            'HashMap 用 insert/get 操作键值。',
            '迭代器惰性求值，map/filter/collect 组合。',
            '迭代器零成本抽象，效率等同手写循环。'
          ]
        },
        {
          title: '第 12 章 · 并发编程',
          body: [
            'Rust 的并发以"安全"著称——借用检查器延伸到线程，编译期防止数据竞争。用 std::thread::spawn 创建线程，返回 JoinHandle，调用 join() 等待结束。',
            '线程间共享数据用 Arc<T>（原子引用计数，多线程共享所有权）配合 Mutex<T>（互斥锁，保证同时只有一个线程访问）。lock() 返回 Result，拿到锁守卫后访问数据。',
            '这种设计让"能编译通过的并发代码通常没有数据竞争"。通道（mpsc channel）是另一种通信方式：tx.send() 发送、rx.recv() 接收，体现"通过通信共享内存"的理念。相比 C 的裸线程，Rust 把并发安全提升到类型系统层面。'
          ],
          code: `use std::sync::{Arc, Mutex};\nuse std::thread;\n\nfn main() {\n    // 多个线程修改共享计数器\n    let counter = Arc::new(Mutex::new(0));\n    let mut handles = vec![];\n\n    for _ in 0..4 {\n        let c = Arc::clone(&counter);\n        let h = thread::spawn(move || {\n            let mut num = c.lock().unwrap();\n            *num += 1;\n        });\n        handles.push(h);\n    }\n    for h in handles { h.join().unwrap(); }\n    println!("计数：{}", *counter.lock().unwrap());  // 4\n\n    // 通道通信\n    let (tx, rx) = std::sync::mpsc::channel();\n    thread::spawn(move || tx.send(String::from("你好")).unwrap());\n    println!("收到：{}", rx.recv().unwrap());\n}`,
          codeCaption: 'Arc<Mutex> 与 mpsc 通道',
          keyPoints: [
            'thread::spawn 创建线程，join 等待。',
            'Arc<T> 多线程共享，Mutex<T> 加锁互斥。',
            '编译期防止数据竞争，并发安全由类型系统保证。',
            'mpsc 通道：send/recv 通过通信共享内存。'
          ]
        },
        {
          title: '第 13 章 · async/await 与 Cargo',
          body: [
            'async/await（Rust 1.39 稳定）用于高性能异步编程。async fn 返回 Future，await 等待异步操作完成。Future 是惰性的，需要运行时（Runtime）驱动——常用 Tokio 或 async-std。',
            '在 Cargo.toml 添加 tokio = { version = "1", features = ["full"] }，用 #[tokio::main] 标注 async main。tokio::spawn 启动异步任务，tokio::join! 并发等待多个 future。',
            'Cargo 生态丰富：crates.io 是包仓库，cargo add 添加依赖，cargo test 测试，cargo clippy 代码检查（比 rustc 更严格）。Cargo.toml 用语义化版本（^1.0 表示兼容 1.x）。掌握 Cargo 是使用 Rust 生态的基础。'
          ],
          code: `// Cargo.toml:\n// [dependencies]\n// tokio = { version = "1", features = ["full"] }\n\nuse std::time::Duration;\nuse tokio::time::sleep;\n\nasync fn greet(name: &str) {\n    sleep(Duration::from_millis(100)).await;\n    println!("Hello, {}!", name);\n}\n\n#[tokio::main]\nasync fn main() {\n    let t1 = greet("LangRings");\n    let t2 = greet("Rust");\n    tokio::join!(t1, t2);  // 并发执行\n\n    // cargo add tokio --features full\n    // cargo clippy  # 代码检查\n}`,
          codeCaption: 'async/await 与 Tokio',
          keyPoints: [
            'async fn 返回 Future，await 等待，需运行时驱动。',
            'Tokio 是主流异步运行时，#[tokio::main] 标注入口。',
            'tokio::join! 并发等待多个任务。',
            'Cargo：crates.io、cargo add/test/clippy。'
          ],
          note: 'async/await 需 Rust 1.39+，本章示例需在 Cargo.toml 中添加 tokio 依赖。'
        },
        {
          title: '第 14 章 · 综合实践与下一步',
          body: [
            '至此你已掌握 Rust 核心知识体系：基础语法 → 所有权 → 借用 → 结构体枚举 → trait 泛型 → 错误 → 集合迭代 → 并发 → 异步。其中所有权与借用是 Rust 独有、也是最有价值的思维训练。',
            '接下来做真实项目巩固：写一个命令行待办工具（练结构体、文件、错误）、一个并发 HTTP 服务器（练线程/async）、一个数据处理程序（练迭代器与泛型）。写的过程中认真读编译器的错误提示——Rust 编译器的诊断信息是出了名的友好。',
            'Rust 在系统编程、WebAssembly、嵌入式、高性能服务领域前景广阔。想深入可研究：生命周期标注、高级 trait（关联类型、泛型）、Unsafe Rust、宏、async 内部原理。也可看看本站影响 Rust 的 C/C++，以及 Rust 进入 Linux 内核的意义。编程能力终究靠不断写代码与解决问题。'
          ],
          code: `// 综合小例子：带错误的命令行参数解析\nuse std::env;\n\nfn main() -> Result<(), String> {\n    let args: Vec<String> = env::args().collect();\n    let name = args.get(1)\n        .ok_or_else(|| String::from("用法：app <名字>"))?;\n\n    greet(name);\n    Ok(())\n}\n\nfn greet(name: &str) {\n    println!("你好，{}！欢迎来到 Rust 世界。", name);\n}\n\n/* cargo run -- 小明\n   测试：cargo test\n   检查：cargo clippy */`,
          codeCaption: '带错误处理的综合示例',
          keyPoints: [
            '核心：语法 → 所有权 → 借用 → trait → 错误 → 迭代 → 并发 → 异步。',
            '所有权与借用是 Rust 最有价值的思维训练。',
            '认真读编译器提示，它是最好的老师。',
            '深入方向：生命周期、高级 trait、Unsafe、宏、Wasm。'
          ]
        }
      ]
    }
  ]
});

/* --- languages/swift.js --- */
/* Swift · 语言档案（已校准）
   依据：Swift.org 发布史、Wikipedia、Apple Swift Evolution 提案
   注意：2014-06 WWDC 发布，1.0 于 2014-09 随 Xcode 6 正式发布；2015-12 开源 */
LANG_REGISTRY.push({
  id: 'swift',
  name: 'Swift',
  zhName: 'Swift',
  born: 2014,
  creator: 'Chris Lattner / Apple',
  color: '#f05138',
  paradigm: '多范式 / 编译型',
  tagline: '苹果生态的现代语言，替代 Objective-C。',
  flagship: false,

  rings: [
    {
      year: 2010,
      version: '内部立项',
      title: 'Chris Lattner 的探索',
      desc: 'Chris Lattner 在苹果启动 Swift 设计，目标是替代已有三十多年历史、缺乏现代特性的 Objective-C，借鉴 Objective-C、Rust、Haskell、Python、C# 等语言。'
    },
    {
      year: 2014,
      version: 'Swift 1.0',
      title: 'WWDC 发布',
      desc: '2014 年 6 月 WWDC 首次公开，9 月随 Xcode 6 发布 1.0。兼具编译语言性能与脚本语言灵活，与 Objective-C 共存于苹果平台。'
    },
    {
      year: 2015,
      version: 'Swift 2.0',
      title: '开源与错误处理',
      desc: '引入 try/catch 错误处理、guard、协议扩展；2015 年 12 月苹果将 Swift 开源（Apache 2.0），走向 Linux 与跨平台。'
    },
    {
      year: 2016,
      version: 'Swift 3.0',
      title: 'API 大改',
      desc: '遵循 API 设计指南进行"大重命名"，统一参数标签规则，移除 C 风格 for 循环，语法趋于稳定。'
    },
    {
      year: 2017,
      version: 'Swift 4.0',
      title: 'Codable',
      desc: '引入 Codable 编解码协议、字符串 API 改进、内存独占访问检查；Swift 在 2018 年流行度超过 Objective-C。'
    },
    {
      year: 2019,
      version: 'Swift 5.0',
      title: 'ABI 稳定',
      desc: '实现 ABI 稳定，Swift 运行时纳入苹果系统，二进制框架可跨版本复用、App 体积更小；5.1 带来模块稳定与 SwiftUI 基础。'
    },
    {
      year: 2021,
      version: 'Swift 5.5',
      title: '结构化并发',
      desc: '引入 async/await、actor 模型与结构化并发（Task、task group），把并发安全提升为语言特性。'
    },
    {
      year: 2023,
      version: 'Swift 5.9',
      title: '宏',
      desc: '引入宏（Macros）、if/switch 表达式、参数包（parameter packs）、C++ 互操作，表达能力大幅提升。'
    },
    {
      year: 2024,
      version: 'Swift 6.0',
      title: '严格并发',
      desc: 'Swift 6 语言模式引入编译期数据竞争安全，把并发错误从"运行时崩溃"提前到"编译期报错"，并支持类型化 throw。'
    }
  ],

  influencedBy: ['objective-c', 'c', 'python', 'rust', 'haskell'],
  influences: [],

  tutorials: [
    {
      id: 'swift-zero',
      title: 'Swift 零基础完整教程',
      desc: '从语法基础到可选类型、结构体、协议、并发与 SwiftUI，循序渐进掌握 Swift。学完可独立开发苹果平台应用。',
      level: '系统课程',
      chapters: [
        {
          title: '第 1 章 · 认识 Swift',
          body: [
            'Swift 由 Chris Lattner 于 2010 年在苹果发起，2014 年 6 月 WWDC 首次公开，同年 9 月随 Xcode 6 发布 1.0。设计目标是替代 Objective-C，同时保留与现有 Cocoa 框架的互操作。',
            'Swift 是静态类型、强类型、编译型、多范式语言，借鉴了 Objective-C、Rust、Haskell、Python、C# 等。它以 LLVM 为后端，性能接近 C，通过 ARC（自动引用计数）管理内存。',
            'Swift 强调安全：可选类型强制处理空值、类型安全禁止隐式转换、整数溢出默认终止程序。2015 年开源后走向 Linux 等平台。本教程基于现代 Swift（Swift 5.9+ / 6 并发模型）。'
          ],
          keyPoints: [
            'Swift 由 Chris Lattner 设计，2014 年 WWDC 发布、1.0 随 Xcode 6。',
            '静态强类型、编译型、多范式，LLVM 后端，ARC 管理内存。',
            '强调安全：可选类型、类型安全、溢出检查。',
            '2015 年开源走向跨平台，本教程基于 Swift 5.9+/6。'
          ]
        },
        {
          title: '第 2 章 · 搭建环境与第一个程序',
          body: [
            '苹果平台安装 Xcode（含 Swift 编译器），命令行可用 swift --version 验证。Linux/Windows 可从 swift.org 下载工具链。Playgrounds 适合交互式学习，Xcode 项目适合完整应用。',
            '用 swiftc 编译单文件：swiftc hello.swift -o hello。用 swift hello.swift 直接解释运行，或 swift -e "..." 执行单行代码。Xcode 创建 iOS App 项目会自动生成模板。',
            '入口点：顶层代码（main.swift）或 @main 标注的类型。print 输出并换行。Swift 语句不需要分号（同一行多语句才需要）。字符串插值用 \\(变量)。'
          ],
          code: `// hello.swift\nlet name = "LangRings"\nprint("Hello, \\(name)!")\nprint("你好，世界！")\n\n/* swift hello.swift          # 直接运行\n   swiftc hello.swift -o hello && ./hello  # 编译\n   swift -e "print(1+2)"      # 单行执行\n\n   @main\n   struct App { static func main() { ... } } */`,
          codeCaption: '第一个 Swift 程序',
          keyPoints: [
            'iOS 开发用 Xcode，跨平台可从 swift.org 装工具链。',
            'swift 文件.swift 运行，swiftc 编译，swift -e 单行。',
            'print 输出，字符串插值用 \\(变量)。',
            '无需分号，顶层代码或 @main 作为入口。'
          ]
        },
        {
          title: '第 3 章 · 变量、常量与基础类型',
          body: [
            '用 let 声明常量（不可变，优先使用），var 声明变量（可变）。声明时可标注类型：var age: Int = 25，也可让编译器推断：var age = 25。',
            '基础类型：Int、Double、Float、Bool、Character、String。Swift 是强类型，不同类型不自动转换——Int 与 Double 运算必须显式转换 Double(age)。',
            '元组 (Int, String) 可组合多个值并解构：let (x, y) = tuple，也可命名 let point = (x: 1, y: 2)。类型名用 PascalCase，变量用 camelCase。数值可加下划线分隔：1_000_000。'
          ],
          code: `let name = "小明"           // 常量，优先用 let\nvar age = 25                // 变量\nlet height: Double = 1.75\nlet isStudent: Bool = true\nlet initial: Character = "A"\n\n// 强类型：必须显式转换\nlet total = Double(age) + height\n\nlet tuple = (x: 3, y: 4)\nprint(tuple.x, tuple.y)\nlet (a, b) = tuple\n\nlet big = 1_000_000\nprint(name, age, total)`,
          codeCaption: 'let/var、类型与元组',
          keyPoints: [
            'let 常量优先，var 变量，类型可推断或标注。',
            '强类型，Int/Double 运算需显式转换。',
            '元组组合多值，可解构与命名。',
            '数值用下划线分隔，命名用 camelCase/PascalCase。'
          ]
        },
        {
          title: '第 4 章 · 控制流',
          body: [
            'if 条件必须是 Bool（非零不为真）。if let 可安全解包可选值。guard 语句提前退出——条件不满足时执行 else 里的 return/break/throw，让主流程保持扁平。',
            '循环：for x in 集合、for i in 0..<5（不含 5）、0...5（含 5）、while、repeat-while。Swift 3 移除了 C 风格 for。',
            'switch 必须穷尽所有情况（否则加 default），默认不穿透。可匹配范围、元组、值绑定与 where 条件。switch 表达式（5.9+）可直接返回值。三元运算符 cond ? a : b。'
          ],
          code: `let score = 85\nif score >= 60 {\n    print("及格")\n} else {\n    print("不及格")\n}\n\nfor i in 0..<3 { print(i) }      // 0 1 2\n\nlet level = switch score {       // switch 表达式（5.9+）\n    case 90...100: "优秀"\n    case 60..<90: "及格"\n    default: "不及格"\n}\n\nvar n = 3\nwhile n > 0 { n -= 1 }\n\nlet point = (x: 0, y: 5)\nswitch point {\ncase let (x, y) where x == 0: print("y轴上 \\(y)")\ndefault: print("其他")\n}`,
          codeCaption: 'if、guard、循环与 switch',
          keyPoints: [
            '条件必须是 Bool，if let 解包，guard 提前退出。',
            'for in 遍历，0..<5 不含 5，0...5 含 5。',
            'switch 必须穷尽、不穿透，支持范围/元组/where。',
            'switch 表达式（5.9+）可返回值。'
          ]
        },
        {
          title: '第 5 章 · 可选类型（Optional）',
          body: [
            '可选类型是 Swift 安全性的核心：Optional<T> 表示"有值或没有"。声明用类型后加 ?：var name: String?。nil 表示没有值——只有可选类型才能是 nil。',
            '解包方式：if let 安全解包（有值时才执行），guard let 提前退出，可选链 ?. 安全访问属性/方法，?? 提供默认值，强制解包 !（确定有值时才用，否则崩溃）。',
            '隐式解包可选 IUO（类型后加 !）用于初始化后才确定的值，访问时自动解包。可选绑定可串联多个：if let a = ..., let b = ...。理解可选类型是掌握 Swift 的第一道关口。'
          ],
          code: `var name: String? = "小明"\nvar age: Int? = nil\n\n// if let 安全解包\nif let n = name {\n    print("名字：\\(n)")\n}\n\n// guard let 提前退出\nfunc greet(_ who: String?) {\n    guard let who = who else { return }\n    print("你好，\\(who)")\n}\n\n// 可选链 + 默认值\nlet count = name?.count ?? 0\nprint(count)\n\n// 强制解包（确定有值时）\nprint(name!)`,
          codeCaption: '可选类型与解包',
          keyPoints: [
            'Optional<T> 表示有值或 nil，只有可选类型能为 nil。',
            'if let / guard let 安全解包，?? 提供默认值。',
            '可选链 ?. 安全访问，强制解包 ! 慎用。',
            '可选类型是 Swift 安全设计的基石。'
          ]
        },
        {
          title: '第 6 章 · 函数与闭包',
          body: [
            '函数用 func 定义：func greet(name: String) -> String。参数有外部标签与内部名，默认第一个参数省略外部标签（用 _ 显式省略）。返回单个值可省略 return（单表达式函数）。',
            '函数可嵌套、返回函数（高阶函数）。参数可默认值、可变参数 ...Int、inout 修改外部值。函数是一等公民，可赋值给变量、作参数与返回值。',
            '闭包是自包含的代码块：{ (参数) -> 返回类型 in 语句 }。可捕获上下文变量。尾随闭包可写在括号后，单行闭包可省略 in 与类型。map/filter/reduce/sorted 大量使用闭包。'
          ],
          code: `func greet(_ name: String, prefix: String = "你好") -> String {\n    "\\(prefix)，\\(name)"    // 单表达式可省略 return\n}\nprint(greet("小明"))\n\nfunc apply(_ f: (Int) -> Int, to x: Int) -> Int { f(x) }\nprint(apply({ $0 * $0 }, to: 5))   // 闭包\n\nlet nums = [1, 2, 3, 4]\nlet evens = nums.filter { $0 % 2 == 0 }\nlet doubled = evens.map { $0 * 2 }\nlet sum = nums.reduce(0, +)\nprint(evens, doubled, sum)`,
          codeCaption: '函数、闭包与高阶函数',
          keyPoints: [
            'func 定义，参数有内外名，单表达式函数省略 return。',
            '函数是一等公民，可高阶、嵌套、默认参数、inout。',
            '闭包 { 参数 in 语句 }，$0 简写参数，尾随闭包。',
            'map/filter/reduce/sorted 配合闭包处理集合。'
          ]
        },
        {
          title: '第 7 章 · 结构体与类',
          body: [
            '结构体 struct 和类 class 都能定义属性和方法。结构体是值类型（赋值时拷贝），类是引用类型（赋值共享同一实例）。Swift 基础类型（Int/String/Array/Dictionary）都是结构体，配合写时复制（COW）高效。',
            '结构体成员省略 public init（自动生成），类的初始化更严格：所有存储属性必须有初值或在 init 中赋值。类有继承，结构体没有。',
            '属性：存储属性、计算属性（get/set）、属性观察器（willSet/didSet）、lazy 懒加载。方法默认不可修改结构体属性，需 mutating 标记。值类型 vs 引用类型是 Swift 的核心设计选择——优先用 struct。'
          ],
          code: `struct Point {          // 值类型\n    var x: Double\n    var y: Double\n    func distance() -> Double { (x*x + y*y).squareRoot() }\n    mutating func move(dx: Double) { x += dx }\n}\n\nvar p1 = Point(x: 3, y: 4)\nvar p2 = p1            // 拷贝\nprint(p1.distance(), p2.distance())\n\nclass Person {          // 引用类型\n    var name: String\n    init(name: String) { self.name = name }\n}\nlet a = Person(name: "小明")\nlet b = a              // 共享同一对象\nb.name = "小红"\nprint(a.name)          // 小红`,
          codeCaption: '结构体（值类型）与类（引用类型）',
          keyPoints: [
            'struct 值类型拷贝，class 引用类型共享。',
            '基础类型都是结构体，COW 保证效率。',
            '结构体自动成员 init，类初始化更严格。',
            '优先用 struct，需继承/共享状态才用 class。'
          ]
        },
        {
          title: '第 8 章 · 枚举与模式匹配',
          body: [
            'Swift 枚举功能强大：可有关联值（每个 case 携带不同类型数据）、原始值（rawValue）、递归枚举。enum Direction { case north, south }。',
            '关联值如 enum Result { case success(String); case failure(Error) }，可提取匹配到的数据。原始值枚举 case A = 1 需声明类型。',
            'switch 对枚举匹配极其强大：可匹配 case、提取关联值、where 条件。可选类型本质也是枚举（some/None）。枚举是 Swift 建模的核心工具。'
          ],
          code: `enum Direction {\n    case north, south, east, west\n}\n\nenum NetworkResult {\n    case success(data: String)\n    case failure(code: Int, message: String)\n}\n\nlet result = NetworkResult.success(data: "hello")\nswitch result {\ncase .success(let data):\n    print("成功：\\(data)")\ncase .failure(let code, let message):\n    print("失败 \\(code): \\(message)")\n}\n\nenum Status: String {\n    case active = "active"\n    case inactive = "inactive"\n}\nprint(Status.active.rawValue)`,
          codeCaption: '枚举关联值与 switch 匹配',
          keyPoints: [
            '枚举可有关联值与原始值，比 C 枚举强大。',
            '关联值携带数据，switch 可提取匹配。',
            '可选类型本质是 some/none 枚举。',
            '枚举是 Swift 建模的核心工具。'
          ]
        },
        {
          title: '第 9 章 · 协议与扩展',
          body: [
            '协议 protocol 定义方法、属性、初始化器的契约：protocol Drawable { func draw() }。类型遵守协议用 : Drawable（写在类名后，逗号分隔多个）。',
            '扩展 extension 给已有类型添加方法、计算属性、协议遵循，不能添加新的存储属性。可扩展系统类型如 Int、String。',
            '协议扩展（5.0 起的面向协议编程核心）可给协议提供默认实现，遵守者自动获得。关联类型 associatedtype 让协议泛型化。Combine/委托模式大量使用协议。'
          ],
          code: `protocol Drawable {\n    var description: String { get }\n    func draw()\n}\n\nstruct Circle: Drawable {\n    var radius: Double\n    var description: String { "圆 r=\\(radius)" }\n    func draw() { print(description) }\n}\n\n// 协议扩展提供默认实现\nextension Drawable {\n    func drawTwice() { draw(); draw() }\n}\n\nlet c = Circle(radius: 2)\nc.drawTwice()\n\n// 扩展系统类型\nextension Int {\n    var doubled: Int { self * 2 }\n}\nprint(3.doubled)`,
          codeCaption: '协议、遵循与扩展',
          keyPoints: [
            'protocol 定义契约，类型用 : Protocol 遵守。',
            'extension 添加方法/属性/协议遵循，不加存储属性。',
            '协议扩展提供默认实现，是面向协议编程核心。',
            'associatedtype 让协议泛型化。'
          ]
        },
        {
          title: '第 10 章 · 错误处理与泛型',
          body: [
            'Swift 错误处理：函数抛错用 throws，抛出用 throw SomeError.xxx，调用用 try / try? （返回可选）/ try! （确定不抛）。错误类型遵守 Error 协议，枚举最常用。',
            'do-catch 捕获错误：do { try f() } catch { ... }。可用 catch 匹配特定错误。defer 在作用域退出时执行清理。rethrows 表示仅在闭包抛错时才抛。',
            '泛型让代码与类型解耦：func swap<T>(_ a: inout T, _ b: inout T)。泛型约束 <T: Equatable>、where 子句。关联类型与泛型协议是标准库（Array/Dictionary）的基础。'
          ],
          code: `enum ParseError: Error {\n    case invalidInput\n    case outOfRange(Int)\n}\n\nfunc parse(_ s: String) throws -> Int {\n    guard let value = Int(s) else { throw ParseError.invalidInput }\n    guard value >= 0 else { throw ParseError.outOfRange(value) }\n    return value\n}\n\ndo {\n    let n = try parse("-5")\n    print(n)\n} catch ParseError.outOfRange(let v) {\n    print("超出范围：\\(v)")\n} catch {\n    print("其他错误：\\(error)")\n}\n\nlet maybe = try? parse("abc")   // nil\n\n// 泛型函数\nfunc pair<T>(_ a: T, _ b: T) -> [T] { [a, b] }\nprint(pair(1, 2))`,
          codeCaption: 'throws/do-catch 与泛型',
          keyPoints: [
            'throws 抛错，try/try?/try! 三种调用方式。',
            '错误遵守 Error 协议，枚举最常用，do-catch 捕获。',
            'defer 退出作用域时清理，rethrows 条件抛错。',
            '泛型 <T> 解耦类型，约束用 : Protocol 与 where。'
          ]
        },
        {
          title: '第 11 章 · 内存管理 ARC',
          body: [
            'Swift 用 ARC（自动引用计数）管理引用类型的内存：每个类实例有引用计数，归零时自动释放。值类型不需要 ARC——它们按值传递、生命周期确定。',
            '三个关系：强引用（默认，增加计数）、弱引用 weak（不增加计数，对象释放后自动为 nil，必须是可选）、无主引用 unowned（不增加计数，假设对象永不为 nil，否则崩溃）。',
            '强引用循环是常见问题：两个类互相强引用导致都释放不了。用 weak 或 unowned 打破循环。闭包捕获 self 也会形成循环，用捕获列表 [weak self] 解决。'
          ],
          code: `class Person {\n    let name: String\n    var apartment: Apartment?\n    init(name: String) { self.name = name }\n    deinit { print("\\(name) 释放") }\n}\n\nclass Apartment {\n    let unit: String\n    weak var tenant: Person?   // weak 打破循环\n    init(unit: String) { self.unit = unit }\n}\n\nvar person: Person? = Person(name: "小明")\nvar apt: Apartment? = Apartment(unit: "5A")\nperson?.apartment = apt\napt?.tenant = person            // weak 引用\nperson = nil                    // 正常释放\n\n// 闭包捕获列表\nlet closure = { [weak self] in self?.doSomething() }`,
          codeCaption: 'ARC、weak 与引用循环',
          keyPoints: [
            'ARC 管理引用类型内存，计数归零自动释放。',
            'weak 不增计数且自动置 nil（须可选），unowned 假设非 nil。',
            '强引用循环用 weak/unowned 打破。',
            '闭包捕获 self 用 [weak self] 避免循环。'
          ]
        },
        {
          title: '第 12 章 · 并发 async/await 与 actor',
          body: [
            'Swift 5.5 引入结构化并发：async 函数可 await 挂起，Task 启动异步任务，TaskGroup 并发执行一组任务。async let 可并行启动多个子任务。',
            'actor 是引用类型，保证其内部状态同一时刻只有一个任务访问——通过 await 隔离访问，从语言层面防止数据竞争。MainActor 标注主线程隔离，UI 更新必须在主线程。',
            'Swift 6 语言模式引入编译期数据竞争安全：Sendable 协议标记可跨任务传递的类型，@Sendable 闭包。严格并发检查把并发错误提前到编译期。这是 Swift 并发的重大演进。'
          ],
          code: `func fetch(_ id: Int) async -> String {\n    await Task.sleep(1_000_000_000)   // 1 秒\n    return "数据 \\(id)"\n}\n\n// async let 并行\nasync let a = fetch(1)\nasync let b = fetch(2)\nlet results = await [a, b]\nprint(results)\n\n// actor 隔离状态\nactor Counter {\n    private var value = 0\n    func increment() { value += 1 }\n    func get() -> Int { value }\n}\n\nlet counter = Counter()\nawait counter.increment()\nprint(await counter.get())\n\n// Task 启动异步任务\nTask { let data = await fetch(3); print(data) }`,
          codeCaption: 'async/await、async let 与 actor',
          keyPoints: [
            'async/await 挂起不阻塞，Task/TaskGroup 结构化并发。',
            'async let 并行启动子任务，await 等待结果。',
            'actor 隔离状态防数据竞争，@MainActor 主线程。',
            'Swift 6 编译期数据竞争安全，Sendable 标记可传递类型。'
          ],
          note: 'async/await 自 Swift 5.5（2021）引入；严格并发是 Swift 6（2024）语言模式。'
        },
        {
          title: '第 13 章 · SwiftUI 与 Swift 生态',
          body: [
            'SwiftUI（2019）是苹果的声明式 UI 框架：用 Swift 代码描述界面，View 协议 + body 属性构建视图树，@State/@Binding/@ObservedObject 管理状态，数据变化自动刷新 UI。',
            'Swift 生态：SwiftPM（包管理器，Package.swift）、CocoaPods/SPM 依赖管理、Vapor（服务端框架）、Combine（响应式，逐渐被 Observation 取代）、Swift Testing（新测试框架）。',
            'Swift 也用于命令行工具、服务端、嵌入式与 WebAssembly。掌握 SwiftUI 需要理解 Swift 的协议、泛型、属性包装器、结果构建器等特性——语言与框架相辅相成。'
          ],
          code: `import SwiftUI\n\nstruct ContentView: View {\n    @State private var count = 0      // 状态驱动 UI\n\n    var body: some View {\n        VStack(spacing: 20) {\n            Text("点击 \\(count) 次")\n                .font(.title)\n            Button("点我") { count += 1 }\n                .buttonStyle(.borderedProminent)\n        }\n        .padding()\n    }\n}\n\n/* Package.swift（SwiftPM）示例：\n   // swift-tools-version: 5.9\n   import PackageDescription\n   let package = Package(\n     name: "MyApp",\n     dependencies: [.package(url: "...", from: "1.0.0")]\n   )\n*/`,
          codeCaption: 'SwiftUI 视图与状态管理',
          keyPoints: [
            'SwiftUI 声明式 UI，View 协议 + body 构建界面。',
            '@State/@Binding/@ObservedObject 状态驱动刷新。',
            'SwiftPM 包管理，Vapor 服务端，Swift Testing 测试。',
            'SwiftUI 依赖协议、泛型、属性包装器等语言特性。'
          ]
        },
        {
          title: '第 14 章 · 综合实践与下一步',
          body: [
            '至此你已掌握 Swift 核心知识体系：语法 → 可选类型 → 函数闭包 → 结构体类 → 枚举 → 协议扩展 → 错误泛型 → ARC → 并发 → SwiftUI。这条路径兼顾安全性与表达力。',
            '接下来做真实项目巩固：写一个命令行待办工具（练结构体、文件、错误）、一个 SwiftUI 小应用（练视图与状态）、一个并发数据处理器（练 async/actor）。写的过程中用 Xcode 预览与调试器。',
            'Swift 在苹果生态是首选，服务端与嵌入式也在成长。想深入可研究：属性包装器、结果构建器、泛型系统、Swift 6 并发迁移、与 C/Objective-C 互操作。也可看看本站影响 Swift 的 Rust、Objective-C 等语言。编程能力终究靠不断写代码与解决问题。'
          ],
          code: `// 综合：并发抓取并统计\nfunc summarize(ids: [Int]) async -> String {\n    var results: [String] = []\n    await withTaskGroup(of: String.self) { group in\n        for id in ids {\n            group.addTask {\n                await fetch(id)\n            }\n        }\n        for await r in group { results.append(r) }\n    }\n    return "共 \\(results.count) 项：\\(results.joined(separator: ", "))"\n}\n\nfunc fetch(_ id: Int) async -> String {\n    await Task.sleep(100_000_000)\n    return "项\\(id)"\n}\n\nTask { print(await summarize(ids: [1, 2, 3])) }`,
          codeCaption: 'TaskGroup 并发综合示例',
          keyPoints: [
            '核心：语法 → 可选 → 闭包 → 值/引用类型 → 协议 → 泛型 → ARC → 并发。',
            '通过真实项目（CLI、SwiftUI App、并发处理）巩固。',
            '善用 Xcode 预览与调试器。',
            '深入方向：属性包装器、结果构建器、Swift 6 并发迁移。'
          ]
        }
      ]
    }
  ]
});

/* --- languages/typescript.js --- */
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


/* ===== 操作系统档案 ===== */

/* --- systems/android.js --- */
/* ============================================================
   Android · 操作系统档案（统称）
   事实依据：Google Android 历史、2008 年 Android 1.0 发布
   ============================================================ */

SYS_REGISTRY.push({
  id: 'android',
  name: 'Android',
  zhName: '安卓操作系统',
  born: 2008,
  creator: 'Google / Open Handset Alliance',
  color: '#8fbf5a',
  paradigm: '移动 / 开源',
  tagline: '架在 Linux 内核上的移动巨兽，全球装机量最大的操作系统。',
  type: 'os',

  rings: [
    {
      year: 2003,
      version: '起源',
      title: '从相机系统转向手机',
      desc: 'Android 最初由 Andy Rubin 等人创立，本意是为数码相机做操作系统，后转向手机。2005 年被 Google 收购。'
    },
    {
      year: 2007,
      version: '发布',
      title: '开放手机联盟',
      desc: 'Google 联合多家厂商成立开放手机联盟（OHA），发布 Android。它以开源（AOSP）与免费策略，对抗当时封闭的手机系统。'
    },
    {
      year: 2008,
      version: '1.0',
      title: '第一部安卓手机',
      desc: 'HTC Dream（T-Mobile G1）发布，搭载 Android 1.0。系统基于 Linux 内核，上层应用最初用 Java 编写、运行在 Dalvik 虚拟机上。'
    },
    {
      year: "2010s",
      version: '爆发',
      title: '成为全球第一',
      desc: '凭借开源、免费与厂商自由定制，Android 迅速占领全球智能手机市场，成为装机量最大的操作系统，并扩展到平板、电视、汽车等领域。'
    },
    {
      year: 2014,
      version: 'ART / Kotlin',
      title: '运行时与语言演进',
      desc: 'Android 用 ART 取代 Dalvik 提升性能；2017 年宣布 Kotlin 为一等开发语言。Java/Kotlin 与 Linux 内核的组合，体现了语言与操作系统的深度绑定。'
    },
    {
      year: "2020s",
      version: '现代',
      title: '统一与隐私',
      desc: 'Android 在跨设备（手机、平板、腕表、车机）统一体验、强化隐私保护的同时，也面临开源与商业化平衡的挑战。'
    }
  ],

  influencedBy: ['linux', 'java', 'unix'],
  influences: ['kotlin', 'java', 'rust']
});

/* --- systems/dos.js --- */
/* ============================================================
   DOS · 操作系统档案（统称，涵盖 CP/M、86-DOS、MS-DOS、PC-DOS）
   事实依据：IBM PC 1981 发布、MS-DOS 历史
   ============================================================ */

SYS_REGISTRY.push({
  id: 'dos',
  name: 'DOS',
  zhName: '磁盘操作系统',
  born: 1981,
  creator: 'Microsoft / IBM（源于 86-DOS / CP/M）',
  color: '#9aa4b2',
  paradigm: '单用户 / 命令行',
  tagline: '命令行时代的个人电脑霸主，Windows 得以起飞的底座。',
  type: 'os',

  rings: [
    {
      year: 1981,
      version: 'PC-DOS 1.0',
      title: '搭上 IBM PC 的快车',
      desc: 'IBM PC 上市，IBM 原本想用 CP/M，谈判未果后选择微软购买的 86-DOS（QDOS），改名为 PC-DOS / MS-DOS。凭借 IBM PC 的销量，DOS 迅速占领个人电脑市场。'
    },
    {
      year: "1980s",
      version: '2.x–3.x',
      title: '事实标准',
      desc: 'DOS 成为 8/16 位个人电脑的事实标准，确立了命令行交互、文件分配表（FAT）与批处理脚本。大量 PC 软件围绕它构建。'
    },
    {
      year: "1990s",
      version: '5.x–6.x',
      title: '图形界面的底座',
      desc: 'Windows 早期版本运行在 DOS 之上，DOS 提供底层服务。此时的个人电脑同时运行两者——用户开机进 DOS，再启动 Windows。'
    },
    {
      year: 1995,
      version: '退场',
      title: '被 Windows 95 取代',
      desc: 'Windows 95 成为独立操作系统后，DOS 逐渐退出历史舞台。但它留下的命令行传统、FAT 文件系统与系统调用，至今仍以各种形式存在。'
    }
  ],

  influencedBy: ['cplm', 'assembly'],
  influences: ['windows', 'linux']
});

/* --- systems/freertos.js --- */
/* ============================================================
   FreeRTOS · 操作系统档案（裸机 / 嵌入式 RTOS 代表）
   事实依据：FreeRTOS 官网历史、Richard Barry 开发记录、MIT 许可
   ============================================================ */

SYS_REGISTRY.push({
  id: 'freertos',
  name: 'FreeRTOS',
  zhName: '实时操作系统（裸机/嵌入式）',
  born: 2003,
  creator: 'Richard Barry（后由 AWS 维护）',
  color: '#e0b45e',
  paradigm: '实时 / 微内核 / 裸机',
  tagline: '几百行 C 代码写就，跑在裸机 MCU 上，进驻数以亿计的设备。',
  type: 'os',
  bare: true,

  rings: [
    {
      year: 2003,
      version: '1.0',
      title: '一个人、三个 C 文件',
      desc: '英国工程师 Richard Barry 用几百行 C 代码写出 FreeRTOS 内核 1.0，只有 tasks.c、list.c、queue.c 三个文件。他为它定下几条原则：内核极小、移植成本极低、4KB RAM 也能跑、代码遵循 MISRA-C、MIT 许可完全自由。'
    },
    {
      year: 2004,
      version: '移植 ARM',
      title: '踩中 32 位 MCU 浪潮',
      desc: 'FreeRTOS 被移植到 ARM7 与 Cortex-M3（2004 年发布）。32 位微控制器大规模出货与物联网萌芽，让这种"通用、轻量"的 RTOS 变得极其稀缺而抢手。'
    },
    {
      year: 2008,
      version: '20+ 架构',
      title: '广泛的硬件覆盖',
      desc: '到 2008 年，FreeRTOS 已移植覆盖 20 多种处理器架构。它本质上是"线程库 + 调度器"——没有 Linux、Windows 那样复杂的设备驱动、虚拟内存与用户账户，专注小巧与实时性。'
    },
    {
      year: 2017,
      version: 'AWS 接管',
      title: '归入亚马逊',
      desc: 'Richard Barry 的公司 Real Time Engineers 把 FreeRTOS 的 stewardship 交给 Amazon Web Services，许可证从 GPL 转为 MIT。AWS 在内核之上加入连接云端的库，形成 Amazon FreeRTOS。'
    },
    {
      year: "2020s",
      version: '万物互联',
      title: '嵌入式事实标准',
      desc: 'FreeRTOS 支持 40+ 架构，运行在数以亿计的微控制器与联网设备上——从家电、传感器到工业控制。它是"裸机之上、完整操作系统之下"那一层的典型代表。'
    }
  ],

  influencedBy: ['c', 'assembly'],
  influences: ['rust', 'c']
});

/* --- systems/linux.js --- */
/* ============================================================
   Linux · 操作系统档案（内核统称）
   事实依据：Linus Torvalds 1991 年 Usenet 发布记录、Linux 内核档案、
             GNU 项目历史
   ============================================================ */

SYS_REGISTRY.push({
  id: 'linux',
  name: 'Linux',
  zhName: 'Linux 操作系统',
  born: 1991,
  creator: 'Linus Torvalds（内核）、Richard Stallman（GNU 工具链）',
  color: '#f0a35e',
  paradigm: '类 UNIX / 开源',
  tagline: '由一个人写的 hobby 项目，长成驱动全球服务器与安卓的基石。',
  type: 'os',

  rings: [
    {
      year: 1991,
      version: '0.01',
      title: '一个大学生的兴趣项目',
      desc: '芬兰赫尔辛基大学学生 Linus Torvalds 参照 UNIX 与 Minix，在 386 PC 上写出了一个内核，于 10 月 5 日在 Usenet 发布 0.01 版。他最初只是想要一个"类 UNIX"的免费系统。'
    },
    {
      year: 1992,
      version: 'GPL + GNU',
      title: '与 GNU 工具链合流',
      desc: 'Linux 内核采用 GPL 许可证，并与 Richard Stallman 的 GNU 项目（GCC 编译器、bash、coreutils 等）结合，形成一个完整的自由操作系统。严格说，GNU 提供了"系统"，Linux 提供了"内核"——这也是"GNU/Linux"称谓的由来。'
    },
    {
      year: 1994,
      version: '1.0',
      title: '正式版发布',
      desc: 'Linux 内核 1.0 发布，已具备相当完整的 UNIX 兼容能力。全球协作的开发模式逐渐成型——通过互联网，来自世界各地的程序员共同参与内核开发。'
    },
    {
      year: 1999,
      version: '2.2 / 2.4',
      title: '进入企业市场',
      desc: '内核 2.2 与 2.4 系列大幅提升了网络、存储与多处理器能力，Linux 开始进入服务器市场。它运行在廉价 x86 硬件上，性价比极高，逐渐侵蚀商业 UNIX 的地盘。'
    },
    {
      year: 2003,
      version: '2.6',
      title: '可扩展性的飞跃',
      desc: 'Linux 内核 2.6 发布，引入更先进的调度器、内存管理与设备模型，显著提升了可扩展性与性能。这一版本成为企业级与嵌入式应用的稳固基础。'
    },
    {
      year: 2008,
      version: '安卓基石',
      title: '成为移动端底座',
      desc: 'Google 基于 Linux 内核打造 Android 系统。Linux 由此进入数十亿台手机。同年，Linux 也在超级计算机领域占据绝对主导——全球 500 强超算几乎全部运行 Linux。'
    },
    {
      year: "2010s",
      version: '云与容器',
      title: '云时代的基础设施',
      desc: '随着云计算与容器技术（Docker、Kubernetes）兴起，Linux 成为云数据中心与 DevOps 的基石。cgroups、namespace 等内核特性直接支撑了容器革命。'
    }
  ],

  influencedBy: ['unix', 'minix', 'c'],
  influences: ['android', 'go', 'rust', 'javascript', 'freebsd']
});

/* --- systems/macos.js --- */
/* ============================================================
   macOS / Apple · 操作系统档案（统称，涵盖 Mac OS → OS X → macOS → iOS）
   事实依据：苹果公司历史、Mac OS X 2001 发布、Darwin/XNU 内核
   ============================================================ */

SYS_REGISTRY.push({
  id: 'macos',
  name: 'macOS / iOS',
  zhName: '苹果操作系统',
  born: 1984,
  creator: 'Apple Inc.',
  color: '#c9a6f0',
  paradigm: '图形界面 / Unix 底座',
  tagline: '从 GUI 大众化的先驱，到 Unix 内核上的现代移动与桌面体验。',
  type: 'os',

  rings: [
    {
      year: 1984,
      version: 'System 1',
      title: '图形界面走向大众',
      desc: '苹果发布 Macintosh 与 Mac OS System 1.0，带来窗口、图标、鼠标、下拉菜单的图形界面。其灵感源自施乐 PARC 的 Alto，但苹果首次把它做成大众化消费品。'
    },
    {
      year: "1990s",
      version: '经典 Mac OS',
      title: '探索与困境',
      desc: '经典 Mac OS 迭代多年，但在多任务、内存管理与现代架构上逐渐力不从心。苹果尝试 Copland 等下一代系统未果，最终转向 NeXT。'
    },
    {
      year: 1997,
      version: 'NeXT 回归',
      title: '乔布斯归来，收购 NeXT',
      desc: '苹果收购乔布斯创立的 NeXT，其 NeXTSTEP 系统（基于 BSD Unix 与面向对象）成为 Mac OS X 的技术底座。这次收购也把 Objective-C 带入苹果生态。'
    },
    {
      year: 2001,
      version: 'Mac OS X',
      title: '转向 Unix 架构',
      desc: '苹果发布 Mac OS X 10.0，采用 Darwin/XNU 内核（源自 BSD、Mach 微内核）。Mac 系统从此获得 Unix 的稳定性和现代架构，同时保留精美的图形界面。'
    },
    {
      year: 2007,
      version: 'iPhone OS / iOS',
      title: '移动革命',
      desc: '苹果发布 iPhone，其操作系统 iOS 基于 macOS 的 Darwin/XNU 内核，开创了触控优先的交互范式，重塑了整个移动计算产业。'
    },
    {
      year: "2010s",
      version: '统一与开放',
      title: '桌面与移动融合',
      desc: 'macOS 与 iOS 逐步融合（通用应用、Apple Silicon 芯片统一架构）。2020 年 Mac 转向自研 ARM 芯片，苹果完成从硬件到操作系统的全栈掌控。'
    }
  ],

  influencedBy: ['unix', 'smalltalk', 'objective-c'],
  influences: ['swift', 'objective-c', 'ios', 'android']
});

/* --- systems/unix.js --- */
/* ============================================================
   UNIX · 操作系统档案
   事实依据：贝尔实验室历史、ACM《The UNIX Time-Sharing System》(1974)、
            丹尼斯·里奇《C 语言程序设计》、计算机历史博物馆口述史
   ============================================================ */

SYS_REGISTRY.push({
  id: 'unix',
  name: 'UNIX',
  zhName: 'UNIX 操作系统',
  born: 1969,
  creator: 'Ken Thompson、Dennis Ritchie（贝尔实验室）',
  color: '#63c7c2',
  paradigm: '分时 / 多用户',
  tagline: '一切皆是文件——现代操作系统的活化石，与 C 语言共生演化。',
  type: 'os',
  flagship: true,

  /* ---------- 成长年轮 ---------- */
  rings: [
    {
      year: 1969,
      version: '诞生',
      title: '从一台闲置 PDP-7 开始',
      desc: 'Ken Thompson 在贝尔实验室用闲置的 PDP-7 写了一款"太空旅行"游戏，为了让游戏跑起来，他顺手做了一个操作系统雏形。它脱胎于失败的 Multics 项目，被 Brian Kernighan 戏称为 UNICS（单工版 Multics），后演变为 UNIX。第一版完全用汇编写成。'
    },
    {
      year: 1971,
      version: 'B 语言',
      title: '引入 B 语言重写部分内核',
      desc: 'Thompson 以 BCPL 为基础简化出 B 语言，并用它重写了 UNIX 的部分代码。B 语言没有类型系统，这为后来 C 语言的诞生埋下伏笔。'
    },
    {
      year: 1973,
      version: 'C 重写',
      title: '与 C 语言共生——最关键的一年',
      desc: 'Dennis Ritchie 在 B 语言基础上加入类型系统，创造出 C 语言；随后他与 Thompson 用 C 重写了 UNIX 内核。这在"系统程序必须用汇编写"的年代是革命性的——UNIX 从此获得了前所未有的可移植性。C 与 UNIX 成为一体，彼此成就。'
    },
    {
      year: 1974,
      version: '公开',
      title: '论文发表，走向世界',
      desc: 'Thompson 与 Ritchie 在 ACM 通讯发表《The UNIX Time-Sharing System》，首次向外界介绍 UNIX。因其简洁优雅的设计，各大学纷纷索取源码用于教学，UNIX 迅速在学术界流行。'
    },
    {
      year: 1978,
      version: 'V7',
      title: '第七版——传播最广的版本',
      desc: 'UNIX 第七版（Version 7）发布，成为后续众多分支的共同祖先。它确立了 UNIX 的核心哲学与编程环境，深刻影响了后来的 BSD、System V 以及无数类 UNIX 系统。'
    },
    {
      year: "1980s",
      version: '分裂与标准化',
      title: 'BSD 与 System V 之争',
      desc: '伯克利大学的 BSD 与 AT&T 的商业版 System V 形成两大流派，引发了"UNIX 战争"。这场分裂也催生了 POSIX 标准——它统一了 UNIX 的接口规范，让不同实现保持兼容。今天 macOS、Linux 都遵循 POSIX。'
    },
    {
      year: "1990s",
      version: '后继',
      title: '开源后继与商业化',
      desc: 'BSD 血统衍生出 FreeBSD、NetBSD、OpenBSD；AT&T 的商业版几经转手。而 Linux 作为"类 UNIX"的独立实现异军突起，GNU 工具链 + Linux 内核构成了今天广泛使用的自由操作系统。'
    }
  ],

  /* ---------- 影响谱系：与语言双向影响是重点 ---------- */
  influencedBy: ['assembly', 'b', 'multics'],
  influences: ['c', 'linux', 'macos', 'cpp', 'go', 'javascript', 'android', 'freebsd']
});

/* --- systems/windows.js --- */
/* ============================================================
   Windows · 操作系统档案（统称，不列具体分支版本）
   事实依据：微软 Windows 历史、Windows NT 发布记录（1993）
   ============================================================ */

SYS_REGISTRY.push({
  id: 'windows',
  name: 'Windows',
  zhName: '微软视窗',
  born: 1985,
  creator: 'Microsoft',
  color: '#5aa9f5',
  paradigm: '图形界面 / 多任务',
  tagline: '把图形界面带进千家万户，统治桌面四十年的操作系统。',
  type: 'os',

  rings: [
    {
      year: 1985,
      version: '1.0',
      title: 'DOS 上的图形外壳',
      desc: '微软发布 Windows 1.0。它最初只是 MS-DOS 之上的一个图形化程序，提供窗口、鼠标与菜单。其灵感来自施乐 PARC 与苹果 Macintosh 的图形界面探索。'
    },
    {
      year: 1990,
      version: '3.x',
      title: '真正普及的图形界面',
      desc: 'Windows 3.0/3.1 改进了界面与内存管理，成为 DOS 时代普及度最高的 Windows 版本，让个人电脑用户大规模接触图形界面。'
    },
    {
      year: 1993,
      version: 'NT 内核',
      title: '全新 32 位内核奠基',
      desc: '微软发布 Windows NT 3.1，由前 VMS 架构师 Dave Cutler 主导。NT 是全新的 32 位抢占式多任务内核，支持多处理器、硬件抽象层（HAL）与 NTFS，奠定了现代 Windows 的根基。'
    },
    {
      year: 1995,
      version: '95',
      title: '消费级里程碑',
      desc: 'Windows 95 带来开始菜单、任务栏与即插即用，成为个人电脑发展史上的里程碑。32 位、图形化、多任务——它让 PC 真正走入家庭。'
    },
    {
      year: 2001,
      version: 'XP',
      title: '消费级与商业级合流',
      desc: 'Windows XP 首次将面向家庭的 9x 系列与面向企业的 NT 系列统一到 NT 内核之上。此后所有现代 Windows 都是 NT 血统。'
    },
    {
      year: "2000s",
      version: '企业与服务',
      title: '服务器与域生态',
      desc: 'Windows Server 系列与 Active Directory 让微软在企业与数据中心市场站稳脚跟，形成完整的商业生态。'
    },
    {
      year: "2010s",
      version: '云与现代',
      title: '跨设备与云服务',
      desc: '从 Windows 8/10 到云端的 Azure，微软把操作系统与云服务、触控设备、开发者工具（Visual Studio、.NET、WSL）整合。WSL 更是把 Linux 子系统带进 Windows，体现两大生态的融合。'
    }
  ],

  influencedBy: ['dos', 'macos', 'unix'],
  influences: ['csharp', 'typescript', 'visual-basic', 'linux']
});


/* ===== 装配 ===== */
LANG_REGISTRY.sort((a, b) => parseInt(a.born, 10) - parseInt(b.born, 10));
SYS_REGISTRY.sort((a, b) => parseInt(a.born, 10) - parseInt(b.born, 10));
LANG_REGISTRY.forEach(l => { if (!l.type) l.type = "language"; });
SYS_REGISTRY.forEach(s => { s.type = "os"; s.tutorials = []; });
var ENTITIES = LANG_REGISTRY.concat(SYS_REGISTRY);
var LANGUAGES = ENTITIES;
function findEntity(id) { return ENTITIES.find(e => e.id === id); }
