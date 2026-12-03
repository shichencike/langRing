/* BASIC · 语言档案（已校准）
   依据：Wikipedia BASIC、百度百科
   关键事实：John Kemeny 与 Thomas Kurtz 1964 年 5 月 1 日在 Dartmouth 学院推出，
   基于 FORTRAN II 并受 ALGOL 60/JOSS 影响，配合分时系统 DTSS；
   1975 年 Microsoft BASIC 随微机普及；1991 年 4 月 Visual Basic 1.0 发布。*/
LANG_REGISTRY.push({
  id: 'basic',
  name: 'BASIC',
  zhName: '初学者通用符号指令码',
  born: 1964,
  creator: 'John Kemeny / Thomas Kurtz',
  color: '#e3b341',
  paradigm: '解释型 / 教学',
  tagline: '为初学者设计，让编程走出实验室、走进千家万户。',
  flagship: false,

  rings: [
    {
      year: 1964,
      version: 'Dartmouth BASIC',
      title: '人人可学',
      desc: '1964 年 5 月 1 日 Kemeny 与 Kurtz 在 Dartmouth 学院推出 BASIC，基于 FORTRAN II，配合分时系统 DTSS，让非理科学生也能编程。'
    },
    {
      year: 1975,
      version: 'Microsoft BASIC',
      title: '走进微机',
      desc: '盖茨与艾伦为 Altair 8800 移植 BASIC，随后 Microsoft BASIC 成为众多家用电脑标配，掀起个人电脑编程热潮。'
    },
    {
      year: 1985,
      version: '结构化 BASIC',
      title: '走向结构化',
      desc: 'True BASIC、QuickBASIC 等遵循 ANSI BASIC 标准，引入结构化与模块化，摆脱早期行号与 GOTO 的混乱。'
    },
    {
      year: 1991,
      version: 'Visual Basic',
      title: '可视化革命',
      desc: '1991 年 4 月微软发布 Visual Basic 1.0，把 BASIC 与可视化窗体设计、事件驱动结合，成为最流行的快速开发工具之一。'
    },
    {
      year: 2001,
      version: 'VB.NET',
      title: '融入 .NET',
      desc: 'Visual Basic .NET 迁移到 .NET 平台，成为现代 CLI 语言，延续 BASIC 系语言的生命力。'
    }
  ],

  influencedBy: ['fortran', 'algol60'],
  influences: ['visual-basic'],

  tutorials: [
    {
      id: 'basic-zero',
      title: 'BASIC 零基础完整教程',
      desc: '从 PRINT 与第一行的"你好世界"开始，掌握变量、输入、条件、循环、数组、子程序，写一个属于自己的小游戏。',
      level: '系统课程',
      chapters: [
        {
          title: '第 1 章 · 认识 BASIC',
          body: [
            'BASIC（Beginner\'s All-purpose Symbolic Instruction Code，初学者通用符号指令码）由 John Kemeny 与 Thomas Kurtz 于 1964 年 5 月 1 日在 Dartmouth 学院推出。它的目标是让非科学专业的学生也能使用计算机。',
            'BASIC 的语句大多是英语单词的缩写：PRINT（打印）、INPUT（输入）、IF...THEN（条件）、GOTO（跳转）、FOR...NEXT（循环）。标准 BASIC 最初只有 17 条语句，简单易学。',
            'BASIC 深刻影响了个人电脑的历史：1975 年 Microsoft BASIC 随微机普及，1991 年 Visual Basic 掀起可视化编程革命。本教程用 FreeBASIC（fbc）作为教学工具，它免费、跨平台、兼容经典 QBASIC 语法。'
          ],
          keyPoints: [
            '1964 年 Kemeny 与 Kurtz 在 Dartmouth 推出，为初学者设计。',
            '语句用英语单词缩写，最初仅 17 条语句。',
            '推动个人电脑普及，衍生 Visual Basic/VB.NET。'
          ]
        },
        {
          title: '第 2 章 · 环境与第一个程序',
          body: [
            '安装 FreeBASIC（freebasic.net），命令行编译器是 fbc。用 fbc hello.bas -o hello 编译，运行 ./hello。也可以用在线编译器或 QB64。',
            '经典 BASIC 用行号标识每行，如 10 PRINT "Hello"。FreeBASIC 不需要行号，但为兼容经典写法也支持。PRINT 输出内容，字符串用双引号包裹。',
            'FreeBASIC 默认是编译型，也可用 -i 进入交互模式。我们主要写 .bas 源文件。'
          ],
          code: `' hello.bas —— 第一个 BASIC 程序
PRINT "Hello, LangRings!"
PRINT "1 + 2 ="; 1 + 2
PRINT "你好，世界！"

' 编译：fbc hello.bas -o hello
' 运行：./hello`,
          codeCaption: '第一个 BASIC 程序',
          keyPoints: [
            '用 FreeBASIC（fbc）编译 .bas 源文件。',
            'PRINT 输出，字符串用双引号。',
            'BASIC 的单引号是注释符号，注释可用于解释代码。'
          ]
        },
        {
          title: '第 3 章 · 变量与类型',
          body: [
            'BASIC 的变量多为动态类型，用 LET 或直接赋值：LET x = 10 或 x = 10。变量名通常用字母开头。FreeBASIC 中可用 DIM 声明变量并指定类型。',
            '常见类型：INTEGER（整数）、SINGLE/DOUBLE（浮点）、STRING（字符串）。字符串变量后可加 $，如 name$ = "Tom"（经典写法）。',
            'BASIC 的分号与逗号影响 PRINT 的输出格式：分号紧凑连接，逗号按区域对齐。理解变量与输出格式是后续学习的基础。'
          ],
          code: `' 变量与类型
DIM age AS INTEGER
DIM score AS DOUBLE
DIM name AS STRING

age = 20
score = 95.5
name = "Alice"

PRINT "姓名："; name
PRINT "年龄："; age
PRINT "分数："; score
PRINT age, score, name   ' 逗号分区对齐`,
          codeCaption: '变量声明、赋值与输出',
          keyPoints: [
            'LET 可省略，直接 x = 10 赋值。',
            '类型：INTEGER/SINGLE/DOUBLE/STRING。',
            'PRINT 中分号紧凑、逗号分区对齐。'
          ]
        },
        {
          title: '第 4 章 · 输入与运算',
          body: [
            'INPUT 从键盘读取数据：INPUT "请输入年龄："; age，会先显示提示再等待输入。经典 BASIC 中 INPUT 后跟变量列表。',
            '算术运算符：+、-、*、/、^（乘方）、MOD（取模）。运算优先级与数学一致，括号可改变顺序。',
            'BASIC 里 / 是浮点除法，\ 是整数除法（FreeBASIC），MOD 取余数。理解这些运算符能写各种计算程序。'
          ],
          code: `' 输入与运算
DIM a AS INTEGER, b AS INTEGER
INPUT "请输入两个整数：", a, b
PRINT "和："; a + b
PRINT "差："; a - b
PRINT "积："; a * b
PRINT "商："; a / b
PRINT "整除："; a \ b
PRINT "余数："; a MOD b
PRINT "平方和："; a ^ 2 + b ^ 2`,
          codeCaption: 'INPUT 与算术运算',
          keyPoints: [
            'INPUT 提示并读取输入，可一次读多个变量。',
            '运算符：+ - * / ^ MOD，\ 为整数除法。',
            '运算优先级遵循数学规则，可用括号。'
          ]
        },
        {
          title: '第 5 章 · 条件判断',
          body: [
            'BASIC 用 IF...THEN 做判断：IF x > 0 THEN PRINT "正数"。多行形式用 IF...THEN ... ELSE ... END IF。',
            '关系运算符：=、<>（不等）、>、<、>=、<=。逻辑运算用 AND、OR、NOT。经典 BASIC 常用 IF...THEN 行号实现跳转。',
            'SELECT CASE 是多分支结构（类似 switch），CASE 列出匹配值，CASE ELSE 是默认。它让多条件判断更清晰。'
          ],
          code: `' 条件判断
DIM score AS INTEGER
INPUT "请输入分数：", score

IF score >= 90 THEN
    PRINT "优秀"
ELSEIF score >= 60 THEN
    PRINT "及格"
ELSE
    PRINT "不及格"
END IF

SELECT CASE score \ 10
    CASE 10, 9
        PRINT "A 等级"
    CASE 8, 7
        PRINT "B 等级"
    CASE ELSE
        PRINT "C 等级"
END SELECT`,
          codeCaption: 'IF / ELSEIF / END IF 与 SELECT CASE',
          keyPoints: [
            'IF...THEN...ELSE...END IF，单行或多行形式。',
            '关系：= <> > < >= <=；逻辑：AND/OR/NOT。',
            'SELECT CASE 实现多分支，CASE ELSE 是默认。'
          ]
        },
        {
          title: '第 6 章 · 循环',
          body: [
            'FOR...NEXT 是计数循环：FOR i = 1 TO 10 ... NEXT i，可加 STEP 指定步长。循环变量自动递增，到终值后退出。',
            'DO...LOOP 是条件循环：DO WHILE 条件 ... LOOP 或 DO ... LOOP UNTIL 条件。EXIT FOR/EXIT DO 可提前跳出循环。',
            '早期 BASIC 用 GOTO + IF 实现循环，现代 BASIC 推荐结构化循环。掌握 FOR 与 DO 两类循环，就能写各种重复逻辑。'
          ],
          code: `' 循环
DIM i AS INTEGER, sum AS INTEGER

' FOR 循环：1 到 10 求和
sum = 0
FOR i = 1 TO 10
    sum = sum + i
NEXT i
PRINT "1..10 和 ="; sum

' 带步长
FOR i = 1 TO 10 STEP 2
    PRINT i; " ";
NEXT i
PRINT

' DO WHILE 循环
i = 1
DO WHILE i <= 5
    PRINT "i ="; i
    i = i + 1
LOOP`,
          codeCaption: 'FOR...NEXT 与 DO...LOOP',
          keyPoints: [
            'FOR i = start TO end STEP n ... NEXT i。',
            'DO WHILE/LOOP UNTIL 是条件循环。',
            'EXIT FOR/EXIT DO 提前跳出。'
          ]
        },
        {
          title: '第 7 章 · 数组',
          body: [
            '数组用 DIM 声明：DIM a(1 TO 10) AS INTEGER 定义下标 1–10 的数组。经典 BASIC 默认下标从 0 开始，FreeBASIC 可指定范围。',
            '多维数组：DIM m(1 TO 3, 1 TO 4)。数组元素用 a(i) 访问。配合 FOR 循环遍历数组，是处理批量数据的基本方式。',
            'OPTION BASE 1 可把默认下界改为 1。数组适合存储成绩、列表等有序数据。'
          ],
          code: `' 数组
OPTION BASE 1
DIM scores(1 TO 5) AS INTEGER
DIM i AS INTEGER, sum AS INTEGER, avg AS DOUBLE

FOR i = 1 TO 5
    PRINT "请输入第"; i; "个成绩：";
    INPUT scores(i)
    sum = sum + scores(i)
NEXT i

avg = sum / 5
PRINT "总分："; sum
PRINT "平均："; avg

' 找出最高分
DIM max AS INTEGER
max = scores(1)
FOR i = 2 TO 5
    IF scores(i) > max THEN max = scores(i)
NEXT i
PRINT "最高分："; max`,
          codeCaption: '数组的输入、遍历与求最值',
          keyPoints: [
            'DIM a(1 TO 10) 声明数组，可指定下界上界。',
            'OPTION BASE 1 让默认下标从 1 开始。',
            '数组配合 FOR 循环遍历，处理批量数据。'
          ]
        },
        {
          title: '第 8 章 · 字符串处理',
          body: [
            '字符串用双引号包裹，STRING 类型存储。常用函数：LEN（长度）、LEFT$（左取）、RIGHT$（右取）、MID$（中间取）、UCASE$（转大写）、LCASE$（转小写）。',
            '字符串连接用 + 或 &。INSTR 查找子串位置。经典 BASIC 中函数名带 $ 表示返回字符串。',
            '字符串处理常用于文本解析、用户输入校验、简单加密等。掌握这些函数能写出实用的文本程序。'
          ],
          code: `' 字符串处理
DIM s AS STRING
s = "Hello, LangRings!"

PRINT "长度："; LEN(s)
PRINT "左取："; LEFT$(s, 5)
PRINT "右取："; RIGHT$(s, 8)
PRINT "中间："; MID$(s, 8, 9)
PRINT "大写："; UCASE$(s)
PRINT "小写："; LCASE$(s)
PRINT "查找 LangRings 位置："; INSTR(s, "LangRings")

DIM t AS STRING
t = LEFT$(s, 5) & " World"
PRINT "连接："; t`,
          codeCaption: '常用字符串函数',
          keyPoints: [
            'LEN/LEFT$/RIGHT$/MID$ 处理长度与截取。',
            'UCASE$/LCASE$ 转换大小写，INSTR 查找子串。',
            '& 或 + 连接字符串。'
          ]
        },
        {
          title: '第 9 章 · 子程序与函数',
          body: [
            'BASIC 用 GOSUB...RETURN 调用子程序（早期方式），现代 BASIC 用 SUB 与 FUNCTION。SUB 执行操作不返回值，FUNCTION 返回值。',
            '定义函数：FUNCTION Add(a, b) ... Add = a + b ... END FUNCTION，通过函数名返回结果。调用时 Add(3, 4)。',
            '参数传递实现代码复用与模块化。现代 BASIC 支持局部变量、递归与参数类型，比早期 GOSUB 强大得多。'
          ],
          code: `' 函数与子程序
DECLARE FUNCTION Add AS INTEGER (a AS INTEGER, b AS INTEGER)
DECLARE SUB Greet (name AS STRING)

DIM r AS INTEGER
r = Add(7, 8)
PRINT "7 + 8 ="; r
Greet("Alice")

FUNCTION Add (a AS INTEGER, b AS INTEGER) AS INTEGER
    Add = a + b
END FUNCTION

SUB Greet (name AS STRING)
    PRINT "你好，"; name; "！"
END SUB`,
          codeCaption: 'FUNCTION 与 SUB',
          keyPoints: [
            '早期用 GOSUB/RETURN，现代用 SUB/FUNCTION。',
            'FUNCTION 通过函数名返回值，SUB 不返回值。',
            'DECLARE 声明过程，支持参数与模块化。'
          ]
        },
        {
          title: '第 10 章 · 文件读写',
          body: [
            'BASIC 的文件操作用 OPEN 打开：OPEN "data.txt" FOR OUTPUT AS #1 写文件，FOR INPUT AS #1 读文件。#1 是文件号。',
            '写入用 PRINT #1, 内容，读取用 INPUT #1, 变量 或 LINE INPUT #1, 行变量。EOF(1) 判断是否到文件末尾，CLOSE #1 关闭文件。',
            '文件操作让程序持久化数据。掌握 OPEN/PRINT#/INPUT#/CLOSE，就能写数据记录与读取程序。'
          ],
          code: `' 文件写入
DIM i AS INTEGER
OPEN "data.txt" FOR OUTPUT AS #1
FOR i = 1 TO 5
    PRINT #1, i, i * i
NEXT i
CLOSE #1

' 文件读取
DIM n AS INTEGER, sq AS INTEGER
OPEN "data.txt" FOR INPUT AS #1
DO WHILE NOT EOF(1)
    INPUT #1, n, sq
    PRINT n; " 的平方是 "; sq
LOOP
CLOSE #1`,
          codeCaption: 'OPEN / PRINT # / INPUT # / CLOSE',
          keyPoints: [
            'OPEN 文件 FOR OUTPUT/INPUT AS #n。',
            'PRINT #n 写入，INPUT #n 或 LINE INPUT #n 读取。',
            'EOF(n) 判断文件结束，CLOSE #n 关闭。'
          ]
        },
        {
          title: '第 11 章 · 绘图入门',
          body: [
            'BASIC 早期就以绘图能力著称。FreeBASIC 提供 SCREEN 设置图形模式，PSET 画点，LINE 画线，CIRCLE 画圆，COLOR 设颜色。',
            '图形模式下用坐标 (x, y) 定位，原点在左上角。用循环配合 LINE/CIRCLE 能画复杂图形。',
            '绘图是 BASIC 吸引初学者的魅力所在——几行代码就能看到图形反馈，非常适合学习编程逻辑。'
          ],
          code: `' 绘图入门（FreeBASIC 图形模式）
SCREEN 13                  ' 320x200, 256 色
COLOR 15

' 画一个矩形
LINE (50, 50)-(270, 150), 4, B

' 画彩色圆
FOR i = 1 TO 10
    CIRCLE (160, 100), i * 8, i + 1
NEXT i

' 画点
PSET (160, 100), 15

SLEEP                      ' 等待按键
SYSTEM`,
          codeCaption: 'SCREEN / LINE / CIRCLE / PSET',
          keyPoints: [
            'SCREEN 设置图形模式，COLOR 设颜色。',
            'LINE 画线/矩形，CIRCLE 画圆，PSET 画点。',
            '循环配合绘图语句能生成复杂图形。'
          ]
        },
        {
          title: '第 12 章 · 综合实例：猜数字游戏',
          body: [
            '把所学组合起来：写一个猜数字游戏。程序随机生成 1–100 的数，玩家反复猜，程序提示"太大/太小"，直到猜中。',
            '这个游戏用到变量、输入、条件、循环与随机数（RND）。它涵盖了 BASIC 的核心语法，是经典的入门练习。',
            '关键在于 DO...LOOP 反复读取输入、IF 判断大小、计数器统计次数。写完可以扩展：限制次数、记录最高分。'
          ],
          code: `' 猜数字游戏
RANDOMIZE TIMER
DIM secret AS INTEGER, guess AS INTEGER, tries AS INTEGER
secret = INT(RND * 100) + 1
tries = 0

PRINT "猜一个数（1-100）："
DO
    INPUT guess
    tries = tries + 1
    IF guess < secret THEN
        PRINT "太小了！"
    ELSEIF guess > secret THEN
        PRINT "太大了！"
    ELSE
        PRINT "猜中了！用了"; tries; "次"
        EXIT DO
    END IF
LOOP`,
          codeCaption: '猜数字游戏完整代码',
          keyPoints: [
            'RANDOMIZE TIMER + RND 生成随机数。',
            'DO LOOP + IF 实现反复猜测与提示。',
            'EXIT DO 在猜中时退出，计数器统计次数。'
          ]
        },
        {
          title: '第 13 章 · Visual Basic 与现代传承',
          body: [
            '1991 年 Visual Basic 把 BASIC 与可视化窗体、事件驱动结合：拖放控件、写事件处理代码，快速构建 Windows 应用。它是 RAD（快速应用开发）的代表。',
            'VB6 曾是最流行的开发工具之一。2001 年 VB.NET 迁移到 .NET 平台，成为现代化的 CLI 语言，至今仍在维护。',
            'BASIC 的精神——易学易用、快速上手——影响了众多语言。从 GW-BASIC、QBASIC 到 Visual Basic、VB.NET，BASIC 家族陪伴了几代程序员的成长。'
          ],
          codeCaption: 'BASIC 家族谱系',
          code: `BASIC 家族主要分支：
- Dartmouth BASIC (1964)  —— 始祖
- Microsoft BASIC (1975)  —— 微机时代
- GW-BASIC / QBASIC       —— DOS 时代
- QuickBASIC / True BASIC —— 结构化
- Visual Basic (1991)     —— 可视化革命
- VB.NET (2001)           —— .NET 时代
- FreeBASIC / QB64        —— 现代开源实现`,
          keyPoints: [
            'Visual Basic 1991 结合可视化与事件驱动，开创 RAD。',
            'VB.NET 迁移到 .NET 平台，延续生命力。',
            'BASIC 家族：Dartmouth → MS-BASIC → VB → VB.NET。'
          ]
        },
        {
          title: '第 14 章 · 学习路线与总结',
          body: [
            '至此你已掌握 BASIC 的核心：变量与类型、输入输出、条件循环、数组、字符串、子程序、文件与绘图。这些概念是几乎所有编程语言的通用基础。',
            'BASIC 是绝佳的编程入门语言——它的简单让你专注于逻辑本身，而非语法细节。学好 BASIC 后，转向 Python、C 等语言会很顺畅。',
            '继续练习：写通讯录、计算器、文本冒险游戏，巩固所学。BASIC 六十年的历史证明：简单、易用、让更多人能编程，本身就是伟大的设计目标。'
          ],
          codeCaption: '练习建议与进阶方向',
          code: `推荐练习项目：
1. 通讯录（数组 + 文件）
2. 计算器（输入 + 条件 + 函数）
3. 文本冒险游戏（字符串 + 分支）
4. 简易绘图程序（循环 + 图形语句）

进阶方向：
- 从 BASIC 过渡到 Python / C
- 了解 Visual Basic .NET
- 尝试 FreeBASIC 的高级特性`,
          keyPoints: [
            'BASIC 是绝佳入门语言，概念通用、易迁移。',
            '练习：通讯录、计算器、冒险游戏、绘图。',
            '进阶：Python/C、VB.NET、FreeBASIC 高级特性。'
          ]
        }
      ]
    }
  ]
});
