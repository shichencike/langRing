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

/* --- languages/swift.js --- */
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

/* --- languages/typescript.js --- */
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
