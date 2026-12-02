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
