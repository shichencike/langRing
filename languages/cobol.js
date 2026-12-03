/* COBOL · 语言档案（已校准）
   依据：Wikipedia COBOL 时间线、IBM 文档、百度百科
   关键事实：1959 年 5 月五角大楼会议成立 CODASYL 短期委员会；1960 年 4 月发布 COBOL-60；
   源自 Grace Hopper 的 FLOW-MATIC；1968 年首个 ANSI 标准；1985 重大修订；
   2002 引入面向对象；最新标准 COBOL-2023（ISO/IEC 1989:2023）。*/
LANG_REGISTRY.push({
  id: 'cobol',
  name: 'COBOL',
  zhName: '通用商业语言',
  born: 1959,
  creator: 'CODASYL 短期委员会',
  color: '#3fb950',
  paradigm: '过程式 / 商业数据处理',
  tagline: '为商业数据处理而生，语法接近英语，至今仍在金融系统服役。',
  flagship: false,

  rings: [
    {
      year: 1959,
      version: 'CODASYL',
      title: '商业语言立项',
      desc: '美国国防部召集会议成立 CODASYL 短期委员会， Jean Sammet 等人参考 Grace Hopper 的 FLOW-MATIC 设计出面向商业的通用语言。'
    },
    {
      year: 1960,
      version: 'COBOL-60',
      title: '语法接近英语',
      desc: '1960 年 4 月发布首个 COBOL 文本，采用 300 多个英语单词作保留字，语法接近自然英语，便于非数学背景的人阅读。'
    },
    {
      year: 1968,
      version: 'COBOL-68',
      title: '第一个 ANSI 标准',
      desc: 'ANSI 批准 X3.23-1968，COBOL 成为最早标准化的语言之一，模块化的功能级别提升了可移植性。'
    },
    {
      year: 1985,
      version: 'COBOL-85',
      title: '重大修订',
      desc: '融入结构化编程特性（如 END-IF、EVALUATE），修复早期版本缺陷，成为至今大量存量系统的基础。'
    },
    {
      year: 2002,
      version: 'COBOL 2002',
      title: '面向对象',
      desc: '引入面向对象、XML 支持与 Unicode，试图让语言适配现代开发，但采用有限。'
    },
    {
      year: 2023,
      version: 'COBOL 2023',
      title: '最新标准',
      desc: 'ISO/IEC 1989:2023 发布，增强与现代系统的互操作性，延续这门语言在金融、保险核心系统的生命力。'
    }
  ],

  influencedBy: ['flowmatic', 'fortran'],
  influences: ['basic'],

  tutorials: [
    {
      id: 'cobol-zero',
      title: 'COBOL 零基础完整教程',
      desc: '从四部结构讲起，掌握数据描述、记录与文件、算术与流程控制，理解这门仍支撑全球金融系统的英语式语言。',
      level: '系统课程',
      chapters: [
        {
          title: '第 1 章 · 认识 COBOL',
          body: [
            'COBOL（Common Business-Oriented Language，通用商业语言）诞生于 1959–1960 年，是面向商业数据处理的高级语言。它的设计目标是用接近英语的语法描述数据与处理过程，让业务人员也能读懂程序。',
            'COBOL 擅长"数据繁多、运算简单"的场景：统计报表、财务会计、工资单、保险、银行业务。它采用 300 多个英语保留字，有极强的文件处理与十进制运算能力。',
            '虽然诞生已六十余年，COBOL 至今仍在大量银行与政府核心系统服役。2002 版加入面向对象，2023 年发布最新标准。本教程用免费的 GnuCOBOL（cobc）编译运行示例。'
          ],
          keyPoints: [
            '1959–1960 年由 CODASYL 制定，语法接近英语。',
            '专为商业数据处理设计，文件与十进制运算能力强。',
            '至今在金融/保险核心系统服役，最新标准 COBOL 2023。'
          ]
        },
        {
          title: '第 2 章 · 环境与四部结构',
          body: [
            '安装 GnuCOBOL（cobc）。 Ubuntu 上可用 sudo apt install gnucobol。用 cobc --version 验证。COBOL 源文件常用 .cob 或 .cbl 扩展名。',
            'COBOL 程序有严格的四部（DIVISION）结构：IDENTIFICATION DIVISION（标识部，给程序命名）、ENVIRONMENT DIVISION（环境部，描述软硬件环境）、DATA DIVISION（数据部，定义数据）、PROCEDURE DIVISION（过程部，写处理逻辑）。',
            '每部下面有节（SECTION）与段（PARAGRAPH）。层次结构用层号（01、05、77 等）表示数据层级。COBOL 代码 traditionally 写在固定列位置，但 GnuCOBOL 也支持自由格式。'
          ],
          code: `       IDENTIFICATION DIVISION.
       PROGRAM-ID. HELLO.
       PROCEDURE DIVISION.
           DISPLAY "Hello, LangRings!"
           STOP RUN.

       编译：cobc -x hello.cob -o hello
       运行：./hello`,
          codeCaption: '最小 COBOL 程序：四部结构的简化版',
          keyPoints: [
            '用 GnuCOBOL（cobc）编译 .cob 源文件。',
            '四部：IDENTIFICATION / ENVIRONMENT / DATA / PROCEDURE。',
            'PROGRAM-ID 给程序命名，DISPLAY 输出，STOP RUN 结束。'
          ]
        },
        {
          title: '第 3 章 · 标识部与数据部基础',
          body: [
            'IDENTIFICATION DIVISION 必须包含 PROGRAM-ID 段，给程序命名。还可写 AUTHOR、DATE-WRITTEN 等说明性段落（现代多为可选）。',
            'DATA DIVISION 定义所有数据。FILE SECTION 描述文件记录，WORKING-STORAGE SECTION 描述内存工作变量。层号 01 是记录的根，77 是独立数据项。',
            '数据项的 PIC（PICTURE）子句定义类型与格式：PIC 9(3) 是 3 位数字，PIC X(20) 是 20 个字符，PIC 9(3)V99 是带两位小数的定点数。VALUE 子句给初值。'
          ],
          code: `       IDENTIFICATION DIVISION.
       PROGRAM-ID. DATADEMO.
       DATA DIVISION.
       WORKING-STORAGE SECTION.
       01  WS-NAME     PIC X(20) VALUE "LangRings".
       01  WS-COUNT    PIC 9(3)  VALUE ZERO.
       01  WS-PRICE    PIC 9(3)V99 VALUE 12.50.
       PROCEDURE DIVISION.
           DISPLAY "Name: " WS-NAME
           DISPLAY "Count: " WS-COUNT
           DISPLAY "Price: " WS-PRICE
           STOP RUN.`,
          codeCaption: '数据定义：PIC 与 VALUE',
          keyPoints: [
            'PROGRAM-ID 是标识部必需段。',
            'DATA DIVISION 用层号 01/77 定义数据项。',
            'PIC 定义类型：9=数字，X=字符，V=隐含小数点。'
          ]
        },
        {
          title: '第 4 章 · 算术运算',
          body: [
            'COBOL 的算术动词有 ADD、SUBTRACT、MULTIPLY、DIVIDE 和 COMPUTE。前四个是动词式语法，COMPUTE 用数学表达式更直观。',
            'ADD A TO B 表示 B = B + A；ADD A B GIVING C 表示 C = A + B。COMPUTE C = A + B * 2 用熟悉的表达式形式。ROUNDED 控制舍入，ON SIZE ERROR 处理溢出。',
            'COBOL 的定点十进制运算精确（不像二进制浮点），这是它在金融领域受信赖的重要原因。理解 PIC 的小数位与 COMPUTE 的舍入规则，是写好商业计算的关键。'
          ],
          code: `       IDENTIFICATION DIVISION.
       PROGRAM-ID. ARITH.
       DATA DIVISION.
       WORKING-STORAGE SECTION.
       01  A PIC 9(3) VALUE 10.
       01  B PIC 9(3) VALUE 3.
       01  C PIC 9(4).
       01  D PIC 9(3)V99.
       PROCEDURE DIVISION.
           COMPUTE C = A + B * 2
           DISPLAY "C = " C
           COMPUTE D = A / B
           DISPLAY "D = " D
           ADD A TO B
           DISPLAY "B = " B
           SUBTRACT 2 FROM B
           DISPLAY "B = " B
           STOP RUN.`,
          codeCaption: 'COMPUTE / ADD / SUBTRACT',
          keyPoints: [
            '算术动词：ADD/SUBTRACT/MULTIPLY/DIVIDE/COMPUTE。',
            'COMPUTE 用数学表达式；GIVING 指定结果存放处。',
            '定点十进制运算精确，适合金融计算。'
          ]
        },
        {
          title: '第 5 章 · 条件与分支',
          body: [
            'COBOL 用 IF ... THEN ... ELSE ... END-IF 做条件判断。关系符号有 =、>、<，也可用 IS GREATER THAN 等英语写法。逻辑运算用 AND、OR、NOT。',
            'IF 可以嵌套，必须用 END-IF 明确结束（COBOL-85 引入，避免悬垂问题）。权限分级、条件处理都靠 IF 实现。',
            'EVALUATE 是多分支语句（类似其他语言的 switch），可对多个条件组合判断，WHEN 列出匹配情况，WHEN OTHER 是默认分支。它比嵌套 IF 更清晰。'
          ],
          code: `       IDENTIFICATION DIVISION.
       PROGRAM-ID. BRANCH.
       DATA DIVISION.
       WORKING-STORAGE SECTION.
       01  SCORE PIC 9(3) VALUE 85.
       PROCEDURE DIVISION.
           IF SCORE >= 90 THEN
               DISPLAY "优秀"
           ELSE
               IF SCORE >= 60 THEN
                   DISPLAY "及格"
               ELSE
                   DISPLAY "不及格"
               END-IF
           END-IF

           EVALUATE TRUE
               WHEN SCORE >= 90  DISPLAY "等级 A"
               WHEN SCORE >= 60  DISPLAY "等级 B"
               WHEN OTHER        DISPLAY "等级 C"
           END-EVALUATE
           STOP RUN.`,
          codeCaption: 'IF / END-IF 与 EVALUATE',
          keyPoints: [
            'IF ... THEN ... ELSE ... END-IF，END-IF 明确结束。',
            'EVALUATE 实现多分支，WHEN OTHER 是默认情况。',
            '关系可用符号或英语，逻辑用 AND/OR/NOT。'
          ]
        },
        {
          title: '第 6 章 · 循环与 PERFORM',
          body: [
            'COBOL 的循环主要通过 PERFORM 实现。PERFORM 段落名 执行某个段落；PERFORM ... UNTIL 条件 反复执行直到条件成立；PERFORM VARYING 变量 FROM 初值 BY 步长 UNTIL 条件 是计数循环。',
            'PERFORM 还可指定次数：PERFORM para-name TIMES。段落是 PROCEDURE DIVISION 里带标签的代码块。',
            '理解 PERFORM 是掌握 COBOL 流程的关键——它既是"调用子程序"，又是"循环"，取决于是否有 UNTIL/VARYING/TIMES 子句。'
          ],
          code: `       IDENTIFICATION DIVISION.
       PROGRAM-ID. LOOP.
       DATA DIVISION.
       WORKING-STORAGE SECTION.
       01  I PIC 9(3).
       01  SUM PIC 9(5) VALUE ZERO.
       PROCEDURE DIVISION.
           PERFORM VARYING I FROM 1 BY 1 UNTIL I > 10
               COMPUTE SUM = SUM + I
           END-PERFORM
           DISPLAY "1..10 和 = " SUM

           MOVE 3 TO I
           PERFORM UNTIL I <= 0
               DISPLAY "倒计时: " I
               SUBTRACT 1 FROM I
           END-PERFORM
           STOP RUN.`,
          codeCaption: 'PERFORM VARYING 与 PERFORM UNTIL',
          keyPoints: [
            'PERFORM 既可调用段落，也可实现循环。',
            'PERFORM VARYING ... UNTIL 是计数循环。',
            'UNTIL 在每次执行前判断条件，END-PERFORM 结束。'
          ]
        },
        {
          title: '第 7 章 · 字符串处理',
          body: [
            'COBOL 有丰富的字符串动词：MOVE 赋值、STRING 拼接、UNSTRING 拆分、INSPECT 检查/替换、REFERENCE MODIFICATION 取子串。',
            '字符串用 PIC X(n) 定义，定长且右补空格。FUNCTION LENGTH 取长度，FUNCTION TRIM 去空格。STRING ... DELIMITED BY SIZE 拼接字符串。',
            '商业数据大量是文本（姓名、地址、编号），字符串处理是 COBOL 的日常工作。INSPECT 可统计字符出现次数或替换字符，非常实用。'
          ],
          code: `       IDENTIFICATION DIVISION.
       PROGRAM-ID. STRDEMO.
       DATA DIVISION.
       WORKING-STORAGE SECTION.
       01  FIRST   PIC X(10) VALUE "Hello".
       01  SECOND  PIC X(10) VALUE "World".
       01  RESULT  PIC X(25).
       01  CNT     PIC 9(3).
       PROCEDURE DIVISION.
           STRING FIRST DELIMITED BY "  "
                  " " DELIMITED BY SIZE
                  SECOND DELIMITED BY "  "
                  INTO RESULT
           DISPLAY "拼接: " RESULT

           MOVE "banana" TO RESULT
           INSPECT RESULT TALLYING CNT FOR ALL "a"
           DISPLAY "a 的个数: " CNT

           DISPLAY "首字符: " RESULT(1:1)
           STOP RUN.`,
          codeCaption: 'STRING / INSPECT / 子串',
          keyPoints: [
            'STRING 拼接、UNSTRING 拆分、INSPECT 检查替换。',
            'PIC X(n) 定长字符串，右补空格。',
            'RESULT(1:1) 是引用修改，取子串（起始位:长度）。'
          ]
        },
        {
          title: '第 8 章 · 表（数组）与下标',
          body: [
            'COBOL 的"表"（table）就是数组，用 OCCURS 子句定义：01 TABLE PIC 9(3) OCCURS 10 TIMES. 定义 10 个元素。用下标 TABLE(1)、TABLE(I) 访问。',
            '多维表用多个 OCCURS，或用下标 (I, J)。表常用于查找、汇总、排序等业务数据处理。',
            'SEARCH 动词可在表中查找元素，配合 INDEXED BY 定义索引，SET 设置索引值。理解 OCCURS 与下标，是处理批量数据的关键。'
          ],
          code: `       IDENTIFICATION DIVISION.
       PROGRAM-ID. TABLEDEMO.
       DATA DIVISION.
       WORKING-STORAGE SECTION.
       01  SCORES.
           05  SCORE PIC 9(3) OCCURS 5 TIMES.
       01  I PIC 9(2).
       01  SUM PIC 9(4) VALUE ZERO.
       PROCEDURE DIVISION.
           MOVE 80 TO SCORE(1)
           MOVE 90 TO SCORE(2)
           MOVE 75 TO SCORE(3)
           MOVE 88 TO SCORE(4)
           MOVE 92 TO SCORE(5)

           PERFORM VARYING I FROM 1 BY 1 UNTIL I > 5
               COMPUTE SUM = SUM + SCORE(I)
           END-PERFORM
           DISPLAY "总分: " SUM
           DISPLAY "平均: " FUNCTION ROUNDED(SUM / 5)
           STOP RUN.`,
          codeCaption: 'OCCURS 定义表与下标访问',
          keyPoints: [
            'OCCURS n TIMES 定义数组（表），下标从 1 开始。',
            'SCORE(I) 访问元素，可多维 OCCURS。',
            'SEARCH + INDEXED BY 用于表查找。'
          ]
        },
        {
          title: '第 9 章 · 记录与结构化数据',
          body: [
            'COBOL 用层号定义层次化的记录。01 是记录根，05、10 等是下级字段，数字越大层级越深。这种结构非常适合描述业务记录（如员工档案：姓名、部门、薪资）。',
            '组项（group item）是包含下级项的字段，可整体 MOVE；基本项（elementary item）有 PIC，是最底层数据。REDEFINES 让同一内存用不同结构解释，常用于节省内存。',
            '层次化数据描述是 COBOL 的精髓——它让复杂业务数据结构清晰可读，这也是 COBOL 擅长处理商业数据的原因之一。'
          ],
          code: `       IDENTIFICATION DIVISION.
       PROGRAM-ID. RECORDDEMO.
       DATA DIVISION.
       WORKING-STORAGE SECTION.
       01  EMPLOYEE.
           05  EMP-NAME.
               10  FIRST-NAME  PIC X(10) VALUE "Alice".
               10  LAST-NAME   PIC X(10) VALUE "Smith".
           05  EMP-DEPT       PIC X(15) VALUE "Engineering".
           05  EMP-SALARY     PIC 9(5)V99 VALUE 8500.00.
       PROCEDURE DIVISION.
           DISPLAY "姓名: " FIRST-NAME " " LAST-NAME
           DISPLAY "部门: " EMP-DEPT
           DISPLAY "薪资: " EMP-SALARY
           DISPLAY "整条记录: " EMPLOYEE
           STOP RUN.`,
          codeCaption: '层次化记录与组项',
          keyPoints: [
            '层号 01/05/10 定义数据层次，数字越大层级越深。',
            '组项可整体 MOVE，基本项有 PIC。',
            'REDEFINES 让同一内存有多种结构解释。'
          ]
        },
        {
          title: '第 10 章 · 文件读写（核心）',
          body: [
            'COBOL 的文件处理能力的它立足商业领域的根本。ENVIRONMENT DIVISION 的 INPUT-OUTPUT SECTION 用 SELECT ... ASSIGN TO 把逻辑文件名映射到实际文件。',
            'DATA DIVISION 的 FILE SECTION 用 FD（File Description）描述文件，01 记录描述其结构。OPEN INPUT/OUTPUT 打开文件，READ 读取，WRITE 写入，CLOSE 关闭。',
            'MOVE 数据到记录区后 WRITE，读文件时 AT END 处理文件结束。顺序文件是最常用形式，COBOL 也支持索引与相对文件。'
          ],
          code: `       IDENTIFICATION DIVISION.
       PROGRAM-ID. FILEDEMO.
       ENVIRONMENT DIVISION.
       INPUT-OUTPUT SECTION.
       FILE-CONTROL.
           SELECT OUTFILE ASSIGN TO "data.txt"
               ORGANIZATION IS LINE SEQUENTIAL.
       DATA DIVISION.
       FILE SECTION.
       FD  OUTFILE.
       01  OUT-REC PIC X(30).
       WORKING-STORAGE SECTION.
       01  I PIC 9(2).
       PROCEDURE DIVISION.
           OPEN OUTPUT OUTFILE
           PERFORM VARYING I FROM 1 BY 1 UNTIL I > 3
               MOVE I TO OUT-REC
               WRITE OUT-REC
           END-PERFORM
           CLOSE OUTFILE
           DISPLAY "文件写入完成"
           STOP RUN.`,
          codeCaption: 'SELECT / FD / OPEN / WRITE / CLOSE',
          keyPoints: [
            'SELECT ... ASSIGN TO 映射逻辑文件到实际文件。',
            'FD 描述文件，01 描述记录结构。',
            'OPEN/READ/WRITE/CLOSE 完成文件生命周期。'
          ]
        },
        {
          title: '第 11 章 · 子程序与模块化',
          body: [
            'COBOL 用 CALL 调用独立编译的子程序。子程序是另一个 PROGRAM-ID，通过 USING 传递参数（BY REFERENCE 传引用，BY VALUE 传值）。LINKAGE SECTION 描述传入的参数。',
            'CALL "SUBPROG" USING ARG1 ARG2 调用子程序；子程序用 PROCEDURE DIVISION USING ... 接收。GOBACK 返回调用者。',
            '嵌套程序（CONTAINS）把子程序写在主程序内部。模块化让大型商业系统可分工开发、复用代码，是 COBOL 工程化的重要手段。'
          ],
          code: `       IDENTIFICATION DIVISION.
       PROGRAM-ID. MAINPROG.
       DATA DIVISION.
       WORKING-STORAGE SECTION.
       01  NUM1 PIC 9(3) VALUE 7.
       01  NUM2 PIC 9(3) VALUE 8.
       01  RES  PIC 9(4).
       PROCEDURE DIVISION.
           CALL "ADDER" USING NUM1 NUM2 RES
           DISPLAY "结果: " RES
           STOP RUN.

       IDENTIFICATION DIVISION.
       PROGRAM-ID. ADDER.
       DATA DIVISION.
       LINKAGE SECTION.
       01  A PIC 9(3).
       01  B PIC 9(3).
       01  C PIC 9(4).
       PROCEDURE DIVISION USING A B C.
           COMPUTE C = A + B
           GOBACK.`,
          codeCaption: 'CALL ... USING 与 LINKAGE SECTION',
          keyPoints: [
            'CALL 调用子程序，USING 传参（默认传引用）。',
            'LINKAGE SECTION 描述传入参数。',
            'PROCEDURE DIVISION USING 接收参数，GOBACK 返回。'
          ]
        },
        {
          title: '第 12 章 · 报表与打印',
          body: [
            'COBOL 为报表生成提供了强大支持。REPORT SECTION 与 RD（Report Description）描述报表格式，GENERATE 生成报表行，报表writer 自动处理分页、标题、小计。',
            '传统上 COBOL 大量用于打印工资单、账单、统计报表。报表栏目用 COLUMN NUMBER、PIC、LINE NUMBER 定义，自动对齐。',
            '虽然现代系统多用 Web 展示，但理解 COBOL 报表能力有助于维护存量系统。简单的报表也可直接用 DISPLAY 配合 PIC 格式实现。'
          ],
          code: `       IDENTIFICATION DIVISION.
       PROGRAM-ID. REPORTDEMO.
       DATA DIVISION.
       WORKING-STORAGE SECTION.
       01  HDR PIC X(30) VALUE
           "===== 销售报表 =====".
       01  LINE-1.
           05  NAME-F  PIC X(10) VALUE "产品".
           05  FILLER  PIC X(3)  VALUE "  |".
           05  QTY-F   PIC 9(5)  VALUE 120.
       PROCEDURE DIVISION.
           DISPLAY HDR
           DISPLAY LINE-1
           DISPLAY "------------------------------"
           STOP RUN.`,
          codeCaption: '用 PIC 排版简单报表',
          keyPoints: [
            'REPORT SECTION/RD 提供专业报表生成能力。',
            'GENERATE 触发生成报表行，自动分页与小计。',
            '简单报表可用 DISPLAY + PIC 格式对齐。'
          ]
        },
        {
          title: '第 13 章 · 调试与最佳实践',
          body: [
            '调试 COBOL：用 DISPLAY 输出中间值，编译时加 -g 配合 gdb，或用 -ftrace 跟踪。GnuCOBOL 的 -Wall 开启警告，帮助发现未初始化数据等问题。',
            '最佳实践：变量命名有层次（如 WS- 前缀表示工作区），每个 IF/ PERFORM 用明确的 END-IF/END-PERFORM，PIC 定义精确的小数位，文件操作检查状态。',
            'COBOL 代码冗长但可读性强。清晰的命名、规范的缩进、明确的结束标记，是维护大型存量系统的关键素养。'
          ],
          codeCaption: '编译与调试命令',
          code: `# 编译（开启警告与调试）
cobc -x -g -Wall -ftrace program.cob -o program

# 运行
./program

# 常见注意点：
# - 变量先 MOVE 初值再使用
# - IF/PERFORM/EVALUATE 显式写 END-xxx
# - PIC 小数位要匹配业务精度
# - 文件 READ 后检查 AT END / FILE STATUS`,
          keyPoints: [
            'cobc -g -Wall -ftrace 辅助调试与警告。',
            '显式 END-IF/END-PERFORM，变量先初始化。',
            'PIC 精度匹配业务，文件操作检查状态。'
          ]
        },
        {
          title: '第 14 章 · 现代 COBOL 与学习路线',
          body: [
            '现代 COBOL（2002/2014/2023）加入面向对象、XML、Unicode、动态容量表等特性，努力与当代系统集成。GnuCOBOL 让你在 Linux 上免费体验，还有商用编译器 Micro Focus 等。',
            'COBOL 仍支撑全球大量金融、保险、政府核心系统，维护 These 系统需要大量 COBOL 人才，市场价值不低。理解 COBOL 也是理解现代金融基础设施的窗口。',
            '学习路线：掌握四部结构与 PIC → 熟练 PERFORM 与文件操作 → 了解表与子程序 → 接触 OO COBOL 与现代化工具。坚持动手写示例，你会发现这门"古老"语言逻辑清晰、严谨可靠。'
          ],
          codeCaption: '生态、就业与进阶',
          code: `# 安装 GnuCOBOL
sudo apt install gnucobol        # Debian/Ubuntu

# 更多资源：
# - GnuCOBOL 官方文档
# - IBM COBOL 企业编译器文档
# - Micro Focus COBOL 现代化方案
#
# 进阶主题：
# - OO COBOL（2002+）
# - 索引文件 vs 顺序文件
# - 与 C/数据库集成
# - 大型机 z/OS 环境`,
          keyPoints: [
            'COBOL 2023 是最新标准，GnuCOBOL 可免费实践。',
            '金融/政府核心系统仍大量使用 COBOL，人才需求稳定。',
            '进阶：OO COBOL、索引文件、数据库集成。'
          ]
        }
      ]
    }
  ]
});
