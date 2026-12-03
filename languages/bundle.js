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
  },
  "flowmatic": {
    "name": "FLOW-MATIC",
    "born": 1956
  },
  "algol60": {
    "name": "ALGOL 60",
    "born": 1960
  }
};


/* 操作系统档案基础：注册表。各 OS 档案在其后加载并 push。 */
var SYS_REGISTRY = [];


/* ===== 编程语言档案 ===== */

/* --- languages/assembly.js --- */
/* Assembly · 语言档案（已校准）
   依据：Wikipedia "Assembly language"、技术发展史料
   关键事实：Kathleen Booth 于 1947 在伦敦 Birkbeck 学院 ARC2 上奠定汇编理论基础；
   1948 年 EDSAC 的 "initial orders"（David Wheeler）是首个实用汇编器；
   1955 年 Stan Poley 为 IBM 650 编写 SOAP。*/
LANG_REGISTRY.push({
  id: 'assembly',
  name: 'Assembly',
  zhName: '汇编语言',
  born: 1947,
  creator: 'Kathleen Booth / David Wheeler 等',
  color: '#8b949e',
  paradigm: '低级语言 / 面向机器',
  tagline: '人类与机器之间最早的助记符桥梁，至今仍在底层发光。',
  flagship: false,

  rings: [
    {
      year: 1947,
      version: '概念萌芽',
      title: '助记符取代二进制',
      desc: 'Kathleen Booth 在 Birkbeck 学院为 ARC2 计算机设计符号化记法，用简短助记符代替二进制操作码，被视为汇编语言的起源。'
    },
    {
      year: 1948,
      version: 'initial orders',
      title: '第一个实用汇编器',
      desc: '剑桥 EDSAC 的引导程序内置 "initial orders"，David Wheeler 用单字母助记符编写，被 IEEE 计算机学会认定为首个汇编器。'
    },
    {
      year: 1955,
      version: 'SOAP',
      title: '符号汇编走向实用',
      desc: 'Stan Poley 为 IBM 650 编写 SOAP（Symbolic Optimal Assembly Program），汇编开始具备符号地址与优化能力。'
    },
    {
      year: 1971,
      version: '微处理器时代',
      title: '进入芯片',
      desc: 'Intel 4004 等微处理器普及，汇编成为开发固件、驱动与早期个人电脑软件的主力工具。'
    },
    {
      year: 1978,
      version: 'x86 崛起',
      title: '架构方言分化',
      desc: 'Intel 8086 奠定 x86 指令集，此后 x86、ARM、MIPS、RISC-V 各自形成汇编方言——汇编始终与 CPU 架构绑定。'
    },
    {
      year: 2011,
      version: 'RISC-V 开源',
      title: '开放指令集新篇',
      desc: 'RISC-V 等开放指令集兴起，汇编在嵌入式、内核、编译器后端与性能关键代码中继续不可替代。'
    }
  ],

  influencedBy: [],
  influences: ['c', 'fortran'],

  tutorials: [
    {
      id: 'assembly-zero',
      title: '汇编语言零基础完整教程',
      desc: '从二进制与寄存器讲起，掌握 x86-64 汇编的核心指令、寻址、栈与函数调用，并入门 ARM，学会读懂机器真正的语言。',
      level: '系统课程',
      chapters: [
        {
          title: '第 1 章 · 认识汇编语言',
          body: [
            '汇编语言（Assembly language）是机器指令的符号化表示。CPU 真正执行的是二进制操作码，而汇编用 MOV、ADD、JMP 这类助记符（mnemonic）代替难以记忆的 0 和 1。汇编器（assembler）负责把助记符翻译成机器码。',
            '汇编是"低级语言"——这里的"低"指贴近硬件，而非能力弱。它几乎一对一地对应机器指令，因此能精确控制寄存器、内存和每条指令，但也意味着代码与具体 CPU 架构绑定，不可移植。',
            '汇编诞生于 1947 年前后，是编程世界的起点。今天它主要用于操作系统内核、设备驱动、嵌入式与实时系统、编译器后端、逆向工程和性能关键代码（如加密、图像编解码）。学好汇编，能让你真正理解高级语言在机器层发生了什么。'
          ],
          keyPoints: [
            '汇编用助记符表示机器指令，由汇编器翻译为二进制。',
            '贴近硬件、可精确控制，但与 CPU 架构强绑定。',
            '起源约 1947 年，如今用于内核、驱动、嵌入式与性能优化。'
          ],
          note: '不同架构的汇编语法不同。本教程以 x86-64 + NASM 语法（Linux）为主，最后介绍 ARM。'
        },
        {
          title: '第 2 章 · 计算机模型：CPU、内存与寄存器',
          body: [
            '写汇编前要先建立机器模型。CPU 从内存取指令并执行；程序计数器（RIP/PC）指向下一条指令；寄存器是 CPU 内部的高速存储单元，访问速度远快于内存。',
            'x86-64 有 16 个 64 位通用寄存器：RAX、RBX、RCX、RDX、RSI、RDI、RBP、RSP 以及 R8–R15。其中 RAX 常作累加器与返回值，RCX/RDI/RSI 常用于传参，RSP 指向栈顶，RIP 是程序计数器（不可直接写）。',
            '寄存器的子集可以单独访问：RAX 的低 32 位是 EAX，低 16 位是 AX，低 8 位是 AL。理解这种分层，是读懂汇编指令的关键。内存则以字节为单位编址，每个地址对应一个字节。'
          ],
          keyPoints: [
            'CPU 取指执行，RIP 指向下一条指令。',
            'x86-64 有 16 个 64 位通用寄存器，RSP 指向栈顶。',
            'EAX/AX/AL 是 RAX 的低 32/16/8 位；内存按字节编址。'
          ]
        },
        {
          title: '第 3 章 · 第一个汇编程序',
          body: [
            '一个可运行的汇编程序包含两部分：指令（生成机器码）和伪指令/汇编器指令（指导汇编过程，如 section、global、db）。我们用 NASM 汇编、用 ld 链接，在 Linux x86-64 上运行。',
            '程序通过系统调用输出文本。把系统调用号放入 RAX（write 是 1），参数依次放入 RDI（文件描述符 1=标准输出）、RSI（缓冲区地址）、RDX（长度），然后执行 syscall。',
            '用 `$ nasm -felf64 hello.asm -o hello.o` 汇编，再用 `$ ld hello.o -o hello` 链接，最后 `./hello` 运行。退出时把退出码放入 RDI、系统调用号 60 放入 RAX，再执行 syscall。'
          ],
          code: `section .data
    msg db "Hello, LangRings!", 10   ; 10 是换行符
    len equ $ - msg                 ; 计算字符串长度

section .text
    global _start

_start:
    ; write(1, msg, len)
    mov rax, 1              ; 系统调用号：write
    mov rdi, 1              ; 文件描述符：stdout
    mov rsi, msg            ; 缓冲区地址
    mov rdx, len            ; 字节数
    syscall

    ; exit(0)
    mov rax, 60             ; 系统调用号：exit
    xor rdi, rdi            ; 退出码 0
    syscall`,
          codeCaption: 'Linux x86-64 下的 Hello World',
          keyPoints: [
            'section .data 放数据，section .text 放指令，global 声明入口。',
            '系统调用：号入 RAX，参数入 RDI/RSI/RDX，执行 syscall。',
            'db 定义字节，equ 定义常量，$ 表示当前地址。'
          ]
        },
        {
          title: '第 4 章 · 数据表示与寄存器操作',
          body: [
            '计算机内部一切都是二进制。8 位为一个字节，常用十六进制（0x 前缀）书写二进制数据，因为一个十六进制位正好对应 4 个二进制位。',
            'MOV 是最常用的数据传送指令：MOV 目标, 源。它把源操作数的值复制到目标，源可以是立即数、寄存器或内存，目标可以是寄存器或内存，但不能两个都是内存。',
            '立即数前加 `$`？不——NASM 中立即数直接写数字或 0x 前缀。XCHG 交换两个操作数；LEA 计算地址（常用于快速算术）。标志位由算术指令自动设置，供条件跳转使用。'
          ],
          code: `section .text
    global _start
_start:
    mov rax, 42             ; 立即数 → 寄存器
    mov rbx, 0x2A           ; 十六进制的 42
    mov rcx, rax            ; 寄存器 → 寄存器

    mov eax, 0xFFFFFFFF     ; 只写 RAX 低 32 位，高 32 位清零
    lea rdx, [rax + rbx*2]  ; 地址计算常用于算术：rdx = rax + 2*rbx

    xchg rax, rbx           ; 交换两个寄存器的值

    mov rax, 60
    xor rdi, rdi
    syscall`,
          codeCaption: 'MOV / LEA / XCHG 的使用',
          keyPoints: [
            '十六进制 0x 前缀便于书写二进制数据。',
            'MOV 目标, 源：源与目标不能同时为内存。',
            '写 32 位寄存器会清零高 32 位；LEA 可做快速算术。'
          ]
        },
        {
          title: '第 5 章 · 寻址方式',
          body: [
            '寻址方式决定"操作数在哪里"。常见几种：立即寻址（操作数就在指令里，如 42）、寄存器寻址（在寄存器里，如 rax）、直接内存寻址（[地址]）。',
            'x86-64 最强的是基址+变址寻址：[基址 + 变址*比例 + 位移]，例如 [rsi + rdi*4 + 8]，非常适合访问数组——基址是数组首地址，变址是下标，比例是元素大小。',
            '方括号 [] 表示"取该地址处的内容"，类似 C 语言的 *p。理解了寻址方式，就能把高级语言里的数组、结构体、指针一一映射到汇编。'
          ],
          code: `section .data
    arr dq 10, 20, 30, 40, 50     ; dq = 定义 64 位整数

section .text
    global _start
_start:
    mov rsi, arr            ; rsi = 数组首地址
    mov rdi, 3              ; 下标 3
    mov rax, [rsi + rdi*8]  ; 第 4 个元素 = 40（每个元素 8 字节）

    mov rbx, [arr]          ; 直接寻址：第一个元素 = 10
    lea rcx, [arr + 8]      ; LEA 取地址：rcx = 第二个元素的地址

    mov rax, 60
    xor rdi, rdi
    syscall`,
          codeCaption: '数组访问的基址+变址寻址',
          keyPoints: [
            '立即 / 寄存器 / 直接内存 / 基址变址是核心寻址方式。',
            '[基址 + 变址*比例 + 位移] 适合访问定长数组元素。',
            '[] 取内存内容，LEA 取地址本身。'
          ]
        },
        {
          title: '第 6 章 · 算术与逻辑运算',
          body: [
            'ADD/SUB 做加减，INC/DEC 增减 1，IMUL 做有符号乘法，IDIV 做有符号除法。MUL/DIV 是无符号版本。乘法结果可能占两个寄存器（RDX:RAX），除法要求被除数放在 RDX:RAX。',
            '逻辑指令 AND/OR/XOR/NOT 按位运算。XOR 自身（xor rax, rax）是清零的经典技巧，比 mov rax, 0 更短更快。移位指令 SHL/SHR 左移右移，等价于乘除 2 的幂。',
            '这些运算会更新标志寄存器：ZF（结果为零）、SF（符号）、CF（进位）、OF（溢出）。条件跳转正是根据这些标志决定走向。'
          ],
          code: `section .text
    global _start
_start:
    mov rax, 7
    add rax, 3              ; rax = 10
    sub rax, 2              ; rax = 8
    imul rax, 5             ; rax = 40

    xor rbx, rbx            ; rbx = 0（高效清零）
    or  rbx, 0b1010         ; rbx = 10（二进制立即数）
    and rbx, 0b0110         ; rbx = 2

    shl rax, 1              ; 左移一位 = 乘 2，rax = 80
    shr rax, 2              ; 右移两位 = 除 4，rax = 20

    mov rax, 60
    xor rdi, rdi
    syscall`,
          codeCaption: '算术、逻辑与移位运算',
          keyPoints: [
            'ADD/SUB/IMUL/IDIV 完成四则运算，除法注意 RDX:RAX。',
            'xor rax, rax 是高效清零惯用法。',
            '运算更新 ZF/SF/CF/OF 标志，供条件跳转使用。'
          ]
        },
        {
          title: '第 7 章 · 比较与条件跳转',
          body: [
            'CMP 比较两个数，本质是做减法但不保存结果，只设置标志位。随后用条件跳转（Jcc）根据标志决定流程：JE/JZ（相等/为零）、JNE/JNZ（不等）、JG/JL（大于/小于，有符号）、JA/JB（高于/低于，无符号）。',
            '无条件跳转 JMP 直接改 RIP。标签（label）是代码中的标记，形如 loop:，跳转时写 jmp loop。汇编没有高级语言的 if/else 语法，全靠 CMP + 条件跳转组合实现。',
            '有符号与无符号比较要用不同的跳转指令：JG/JL 针对有符号数，JA/JB 针对无符号数。选错会导致难以发现的错误。'
          ],
          code: `section .text
    global _start
_start:
    mov rax, 15
    mov rbx, 20
    cmp rax, rbx            ; 比较 rax 与 rbx
    jg  greater             ; 有符号：rax > rbx 则跳转
    ; rax <= rbx 的分支
    jmp done
greater:
    ; rax > rbx 的分支
    mov rcx, 1
done:
    cmp rcx, 0
    jne nonzero
    xor rcx, rcx
nonzero:
    mov rax, 60
    xor rdi, rdi
    syscall`,
          codeCaption: 'CMP + Jcc 实现条件分支',
          keyPoints: [
            'CMP 只设标志不改操作数；Jcc 根据标志跳转。',
            'JE/JNE 判等，JG/JL 有符号大小，JA/JB 无符号大小。',
            '汇编用标签 + 跳转实现 if/else 逻辑。'
          ]
        },
        {
          title: '第 8 章 · 循环',
          body: [
            '汇编的循环由条件跳转 + 标签构成。最经典的是用 RCX 作计数器配合 LOOP 指令：LOOP label 每执行一次自动 RCX 减 1，若不为零则跳转。',
            '不过现代代码更常用显式 CMP + JNE，因为它更灵活、可预测性更好。while 循环是"判断在前"，do-while 是"判断在后"，for 循环则初始化计数器、判断、递增三件套。',
            '计算 1 到 N 的和是练手好例子：用 RAX 累加、RCX 计数，每次 ADD 后 DEC/LOOP，直到计数归零。'
          ],
          code: `section .text
    global _start
_start:
    ; 计算 1+2+...+10，结果存入 rax
    xor rax, rax            ; 累加和
    mov rcx, 10             ; 计数器
sum_loop:
    add rax, rcx            ; 累加当前计数
    loop sum_loop           ; rcx--，非零则继续

    ; 此时 rax = 55
    ; 也可用显式写法：
    xor rbx, rbx
    mov rcx, 10
while_loop:
    cmp rcx, 0
    jle while_done          ; while (rcx > 0)
    add rbx, rcx
    dec rcx
    jmp while_loop
while_done:

    mov rax, 60
    xor rdi, rdi
    syscall`,
          codeCaption: 'LOOP 与显式 while 循环',
          keyPoints: [
            'LOOP 自动递减 RCX 并在非零时跳转。',
            '显式 CMP + Jcc 更灵活，是现代代码常用写法。',
            'while 先判断后执行，do-while 先执行后判断。'
          ]
        },
        {
          title: '第 9 章 · 栈与函数调用',
          body: [
            '栈是一块后进先出（LIFO）的内存区域，RSP 始终指向栈顶。x86-64 栈向低地址增长：PUSH 使 RSP 减 8 并写入数据，POP 读取数据并使 RSP 加 8。',
            '调用函数用 CALL label：它把返回地址压栈并跳到函数。函数末尾 RET 弹出返回地址并跳回。这就是函数调用的底层机制。',
            'System V AMD64 调用约定（Linux/macOS）规定：整数参数依次放 RDI、RSI、RDX、RCX、R8、R9，返回值放 RAX。调用方需保证调用前 RSP 16 字节对齐。Windows x64 约定不同（前四个参数是 RCX、RDX、R8、R9）。'
          ],
          code: `section .text
    global _start
_start:
    mov rdi, 7              ; 第一个参数
    mov rsi, 3              ; 第二个参数
    call add_two            ; 调用函数，返回值在 rax
    ; rax = 10

    mov rax, 60
    xor rdi, rdi
    syscall

; int add_two(int a, int b)
add_two:
    push rbp                ; 保存调用者帧指针
    mov rbp, rsp            ; 建立栈帧
    mov rax, rdi            ; a
    add rax, rsi            ; a + b
    pop rbp                 ; 恢复帧指针
    ret                     ; 返回`,
          codeCaption: 'CALL/RET 与 System V 调用约定',
          keyPoints: [
            '栈向低地址增长，RSP 指向栈顶，PUSH/POP 成对使用。',
            'CALL 压入返回地址，RET 弹出并返回。',
            'Linux x86-64：参数 RDI/RSI/RDX/RCX/R8/R9，返回值 RAX。'
          ]
        },
        {
          title: '第 10 章 · 数组与字符串',
          body: [
            '汇编没有"数组类型"，数组就是一段连续内存。用基址寄存器指向首元素，用变址寄存器作下标，比例因子对应元素大小（字节 1、字 2、双字 4、四字 8）。',
            '字符串是以字节为单位的字符序列。C 风格字符串用 0 结尾（NUL），但汇编里也可像第 3 章那样显式记录长度。遍历字符串时逐字节读取，遇到 0 或达到长度即停止。',
            '字符串长度统计、大小写转换、复制是经典练习。把 AL 当作当前字符，用 cmp 判断范围（如 97–122 是小写 a–z），加减 32 可实现大小写转换。'
          ],
          code: `section .data
    text db "Hello, World!", 0

section .text
    global _start
_start:
    ; 统计以 0 结尾的字符串长度，结果存入 rax
    mov rsi, text           ; rsi = 字符串地址
    xor rax, rax            ; 长度计数
strlen_loop:
    cmp byte [rsi + rax], 0 ; 当前字节是否为 0
    je strlen_done
    inc rax
    jmp strlen_loop
strlen_done:
    ; rax = 13

    ; 把小写转大写：a..z 减 32
    mov rsi, text
    xor rcx, rcx
toupper_loop:
    mov al, [rsi + rcx]
    cmp al, 0
    je toupper_done
    cmp al, 'a'
    jb  next_char
    cmp al, 'z'
    ja  next_char
    sub al, 32
    mov [rsi + rcx], al
next_char:
    inc rcx
    jmp toupper_loop
toupper_done:

    mov rax, 60
    xor rdi, rdi
    syscall`,
          codeCaption: '求字符串长度与大小写转换',
          keyPoints: [
            '数组是连续内存，基址+变址*元素大小访问元素。',
            'C 风格字符串以 0 结尾；也可显式存储长度。',
            '逐字节遍历，用 cmp 判断字符范围再转换。'
          ]
        },
        {
          title: '第 11 章 · 宏与汇编器指令',
          body: [
            '宏（macro）是 NASM 提供的文本替换机制，用 %macro 定义、%endmacro 结束。宏能减少重复代码、提高可读性，且不产生运行时开销——汇编器在汇编阶段展开它。',
            '条件汇编（%if、%ifdef）与 %define/%equ 常量让代码更灵活。%include 可引入其他文件。这些是汇编器指令（以 % 开头），不是 CPU 指令，不会生成机器码。',
            '宏要谨慎命名、避免副作用（如修改隐含寄存器）。它是源码组织工具，不改变汇编"贴近机器"的本质。'
          ],
          code: `section .data
    msg db "Sum = ", 0

%macro  WRITE_STRING 1       ; 参数：字符串地址
    push rsi
    push rdx
    push rax
    mov rsi, %1
    mov rdx, 0
.len_loop:
    cmp byte [rsi + rdx], 0
    je  .len_done
    inc rdx
    jmp .len_loop
.len_done:
    mov rax, 1
    mov rdi, 1
    syscall
    pop rax
    pop rdx
    pop rsi
%endmacro

section .text
    global _start
_start:
    WRITE_STRING msg
    mov rax, 60
    xor rdi, rdi
    syscall`,
          codeCaption: '用 %macro 定义输出宏',
          keyPoints: [
            '%macro/%endmacro 定义文本替换宏，汇编期展开无运行时开销。',
            '%define/%equ 定义常量，%if 条件汇编，%include 引入文件。',
            '宏是源码组织工具，注意避免副作用。'
          ]
        },
        {
          title: '第 12 章 · 与 C 交互及内联汇编',
          body: [
            '实际工程中，汇编常与 C 混用。C 模块编译后与汇编模块链接，双方遵守同一调用约定即可互相调用。汇编函数用 global 导出，C 函数用 extern 声明。',
            'GCC 还支持内联汇编（asm volatile），在 C 中嵌入少量汇编，用于访问特殊指令或做极致优化。但内联汇编语法复杂（AT&T 与 Intel 两种），容易出错。',
            '现代编译器（GCC/Clang）的优化能力很强，多数情况下生成的代码不比手写汇编差。汇编的价值在于编译器碰不到的地方：特殊寄存器、特权指令、精确时序。'
          ],
          codeCaption: '汇编与 C 的边界',
          keyPoints: [
            '汇编与 C 通过统一的调用约定互相调用。',
            'global 导出符号，extern 声明外部符号。',
            '内联汇编用于特殊指令；编译器优化通常已足够优秀。'
          ],
          code: `; add_two.asm —— 供 C 调用的汇编函数
; C 侧声明：extern long add_two(long, long);
section .text
    global add_two
add_two:
    ; System V：参数在 rdi、rsi，返回值在 rax
    lea rax, [rdi + rsi]
    ret

; 编译链接示例：
;   nasm -felf64 add_two.asm -o add_two.o
;   gcc main.c add_two.o -o main`,
        },
        {
          title: '第 13 章 · ARM 汇编入门',
          body: [
            'ARM 是精简指令集（RISC）架构，广泛用于手机、嵌入式与苹果芯片。与 x86 不同，ARM 指令更规整，多数指令只有三操作数形式：ADD R0, R1, R2 表示 R0 = R1 + R2。',
            'ARM 有 16 个 32 位寄存器 R0–R15，其中 R13 是栈指针 SP、R14 是链接寄存器 LR（保存返回地址）、R15 是程序计数器 PC。AArch64（64 位）扩展到 X0–X30。',
            'ARM 的特色是条件执行与加载/存储架构：数据处理只能在寄存器间进行，访问内存必须用 LDR/STR。函数调用用 BL（跳转并存返回地址到 LR），返回用 RET 或 MOV PC, LR。'
          ],
          code: `// ARM 64 位（AArch64）GNU 语法示例：求两数之和
// 参数 x0、x1，返回值 x0
    .text
    .global add_two
add_two:
    add x0, x0, x1      // x0 = x0 + x1
    ret                 // 返回，结果在 x0

// 循环示例：计算 1..N 的和（N 在 x0）
sum_n:
    mov x2, #0          // 累加和
loop:
    cmp x0, #0
    ble done
    add x2, x2, x0
    sub x0, x0, #1
    b   loop
done:
    mov x0, x2
    ret`,
          codeCaption: 'AArch64 语法示例',
          keyPoints: [
            'ARM 是 RISC：三操作数指令，加载/存储分离（LDR/STR）。',
            'R0–R15 中 SP=栈指针、LR=链接寄存器、PC=程序计数器。',
            'BL 调用并存返回地址到 LR，RET 返回。'
          ]
        },
        {
          title: '第 14 章 · 调试与反汇编',
          body: [
            '写汇编离不开调试。GDB 是命令行调试器：break 设断点、run 运行、info registers 查看寄存器、x 检查内存、stepi 单步执行一条指令、continue 继续。',
            '反汇编是把机器码还原成汇编，用于分析程序或逆向工程。objdump -d 可反汇编可执行文件，gdb 的 disassemble 命令也能查看当前函数的汇编。',
            '读懂编译器生成的汇编是重要技能：写一个简单 C 函数，用 gcc -O2 -S 生成汇编，观察编译器如何优化。这是理解高级语言底层与性能的最佳途径。'
          ],
          codeCaption: '常用调试与反汇编命令',
          code: `# 汇编与链接
nasm -felf64 hello.asm -o hello.o
ld hello.o -o hello

# GDB 调试
gdb ./hello
(gdb) break _start        # 设断点
(gdb) run                 # 运行
(gdb) info registers      # 查看寄存器
(gdb) x/8gx \\$rsp         # 查看栈顶 8 个四字
(gdb) stepi               # 单步执行一条指令
(gdb) continue            # 继续运行

# 反汇编
objdump -d hello | less
# 查看 C 编译出的汇编
gcc -O2 -S demo.c -o demo.s`,
          keyPoints: [
            'GDB：break/run/info registers/stepi/x 是核心调试命令。',
            'objdump -d 与 gdb disassemble 用于反汇编。',
            'gcc -O2 -S 观察编译器输出，是学习底层的好方法。'
          ]
        },
        {
          title: '第 15 章 · 综合实践与学习路线',
          body: [
            '至此你已掌握汇编的核心：数据表示、寄存器、寻址、算术逻辑、分支循环、栈与调用约定，并入门 ARM。建议通过小项目巩固：写一个打印 Fibonacci 数列的程序、实现 strlen/strcmp、用递归求阶乘。',
            '进阶方向包括：SIMD 向量指令（SSE/AVX/NEON）做并行计算、系统调用与内核编程、ABI 与链接细节、编译器后端与代码生成、逆向工程与二进制安全。',
            '记住：汇编是理解计算机的钥匙，而不是日常首选工具。把汇编与高级语言结合、在需要精确控制的场景使用它，才是正确的姿势。保持好奇，多读多写多调试，你就能真正看懂机器语言。'
          ],
          code: `; 综合练习：打印 Fibonacci 前 10 项（简化示意）
section .data
    buf times 32 db 0       ; 输出缓冲区

section .text
    global _start
_start:
    xor rax, rax            ; a = 0
    mov rbx, 1              ; b = 1
    mov rcx, 10             ; 循环 10 次
fib_loop:
    ; 这里可调用 print_number 输出 rax
    ; 然后计算下一项
    mov rdx, rax
    add rdx, rbx            ; next = a + b
    mov rax, rbx            ; a = b
    mov rbx, rdx            ; b = next
    dec rcx
    jnz fib_loop

    mov rax, 60
    xor rdi, rdi
    syscall`,
          codeCaption: 'Fibonacci 数列的汇编框架',
          keyPoints: [
            '通过小项目巩固：Fibonacci、strlen、递归阶乘。',
            '进阶：SIMD、内核、ABI、编译器后端、二进制安全。',
            '汇编是理解计算机的钥匙，与高级语言结合使用。'
          ]
        }
      ]
    }
  ]
});

/* --- languages/basic.js --- */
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

/* --- languages/clojure.js --- */
/* Clojure · 语言档案（已校准）
   依据：Clojure 官方历史、Rich Hickey 的发布公告与 ClojureScript 项目资料
   关键事实：2007 年 Rich Hickey 发布；2009 年 1.0；2012 年 core.async；
   2014 年 ClojureScript；2021 年 1.10 / 1.11。*/
LANG_REGISTRY.push({
  id: "clojure",
  name: "Clojure",
  zhName: "Clojure 语言",
  born: 2007,
  creator: "Rich Hickey",
  color: "#63b132",
  paradigm: "函数式 / Lisp / JVM / 不可变",
  tagline: "运行在 JVM 上的现代 Lisp，以不可变数据与函数式组合为核心，把并发编程重新变得简单可控。",
  flagship: false,

  rings: [
    {
      year: 2007,
      version: "首次发布",
      title: "现代 Lisp 登场",
      desc: "Rich Hickey 发布 Clojure，运行在 JVM 上，强调不可变数据、函数式编程与软件事务内存，为 Lisp 注入现代工程理念。"
    },
    {
      year: 2009,
      version: "Clojure 1.0",
      title: "第一个稳定版",
      desc: "Clojure 1.0 发布，确立了核心语法、持久数据结构与并发模型，语言的基本形态从此稳定下来。"
    },
    {
      year: 2011,
      version: "1.2 / 1.3",
      title: "协议与记录",
      desc: "Clojure 引入 protocols 与 records，提供高效的多态机制，同时改进数值类型与性能，工程能力显著增强。"
    },
    {
      year: 2012,
      version: "core.async",
      title: "异步并发",
      desc: "core.async 库发布，借鉴 CSP 思想，用通道与 go 宏把异步流程写成看似同步的代码，并发表达更直观。"
    },
    {
      year: 2014,
      version: "ClojureScript",
      title: "走向浏览器",
      desc: "ClojureScript 走向成熟，把 Clojure 编译成 JavaScript，让开发者能用同一套语言编写前端与后端应用。"
    },
    {
      year: 2018,
      version: "1.9 / spec",
      title: "规格描述",
      desc: "Clojure 1.9 带来 spec 库，用声明式的方式描述数据结构与函数契约，支持校验、生成测试数据与文档。"
    },
    {
      year: 2021,
      version: "1.10 / 1.11",
      title: "持续完善",
      desc: "Clojure 1.10 与 1.11 改进错误信息、预条件与数据阅读器，增强交互体验与开发效率，生态保持活跃。"
    }
  ],

  influencedBy: ["lisp", "scheme", "java", "haskell"],
  influences: ["scala", "kotlin"],

  tutorials: [
    {
      id: "clojure-zero",
      title: "Clojure 零基础完整教程",
      desc: "从第一个括号表达式到函数式集合处理、不可变数据、解构、宏与并发，循序渐进掌握这门 JVM 上的现代 Lisp。",
      level: "系统课程",
      chapters: [
        {
          title: "第 1 章 · 认识 Clojure",
          body: [
            "Clojure 由 Rich Hickey 于 2007 年发布，是一门运行在 JVM 上的现代 Lisp。它继承了 Lisp 简洁统一的语法与强大的宏系统，同时结合了函数式编程与 Java 生态。",
            "Clojure 的核心理念是简单与可控：数据默认不可变，状态变化被显式表达，函数尽量没有副作用。这些设计让并发程序更容易推理，也让代码更容易测试与组合。",
            "2012 年的 core.async 与 2014 年成熟的 ClojureScript 扩展了它的版图，让同一门语言可以覆盖服务端、浏览器与数据处理等多种场景。"
          ],
          keyPoints: [
            "2007 年由 Rich Hickey 发布，运行在 JVM 上。",
            "继承 Lisp 语法与宏，强调函数式与不可变数据。",
            "不可变与显式状态管理让并发更易推理。",
            "core.async 与 ClojureScript 拓展了应用场景。"
          ]
        },
        {
          title: "第 2 章 · 环境与第一个程序",
          body: [
            "学习 Clojure 最方便的方式是安装 Clojure CLI 工具，安装后用 clj 命令启动 REPL。REPL 即交互式解释器，可以立刻输入表达式并看到结果，是学习 Lisp 的最佳伙伴。",
            "Clojure 代码以 .clj 为扩展名，由一个个表达式组成。表达式用括号包围，采用前缀写法：操作符在前，参数在后。例如加法写成括号里先写加号再写两个数字。",
            "运行脚本用 clj 文件名，也可以把代码粘贴进 REPL 逐行执行。println 用来输出，注释用分号开头。所有表达式都有返回值，这是 Lisp 的一个重要特征。"
          ],
          code: `; 在 REPL 中逐行输入并观察结果
(+ 1 2)
(* 3 4)

(println "Hello, LangRings!")
(println "1 + 2 =" (+ 1 2))

; 一行多个表达式用 progn 包起来
(progn
  (println "第一行")
  (println "第二行"))`,
          codeCaption: "REPL 中的第一个表达式与 println",
          keyPoints: [
            "用 clj 命令启动 REPL，边写边看结果。",
            "Clojure 采用前缀表达式，操作符写在括号最前。",
            "源文件扩展名是 .clj，注释以分号开头。",
            "所有表达式都有返回值，println 返回 nil。"
          ]
        },
        {
          title: "第 3 章 · 基本类型与字面量",
          body: [
            "Clojure 的基本类型包括整数、浮点数、字符串、布尔值与字符。字符串用双引号，字符用反斜杠加字母表示。关键字以冒号开头，是不可变的标识符，常用作映射的键。",
            "符号也是一种基本类型，用来表示变量名或函数名。nil 表示空值，在条件判断中视为假，其余所有值都为真，包括零与空字符串。理解这一点能避开许多判断误区。",
            "用 class 或 type 函数可以查看值的类型。Clojure 的整数支持任意精度，需要精确计算时可以使用大整数后缀，避免溢出问题。"
          ],
          code: `(println 42)
(println 3.14159)
(println "你好，Clojure")
(println true)
(println :name)
(println 'symbol)

(println (class 42))
(println (type "hello"))
(println (nil? nil))
(println (boolean 0))`,
          codeCaption: "数字、字符串、关键字与符号",
          keyPoints: [
            "关键字以冒号开头，常用作映射的键。",
            "符号表示变量或函数名，引用符号需要加单引号。",
            "nil 在条件中是假，零与空字符串都为真。",
            "用 class 或 type 查看值的类型。"
          ]
        },
        {
          title: "第 4 章 · 函数与 defn",
          body: [
            "定义函数使用 defn，后面依次是函数名、参数向量与函数体。函数体可以有多个表达式，最后一个表达式的值作为返回值，Clojure 没有显式的 return 语句。",
            "函数可以接受可变参数，用 & 符号收集剩余参数为序列。还可以给参数加前置条件，用冒号 pre 加映射来声明约束，帮助尽早发现错误。",
            "def 用来定义全局绑定，defn 本质上是 def 加 fn 的语法糖。匿名函数用 fn 定义，也可以用井号加括号的简写形式，其中百分号代表参数。"
          ],
          code: `(defn square [x]
  (* x x))

(defn greet [name]
  (str "你好，" name "！"))

(defn sum-all [& nums]
  (reduce + nums))

(println (square 5))
(println (greet "Clojure"))
(println (sum-all 1 2 3 4))

(println ((fn [x] (* x 3)) 7))
(println (#(* % %) 6))`,
          codeCaption: "defn、可变参数与匿名函数",
          keyPoints: [
            "defn 定义函数，最后一个表达式作为返回值。",
            "用 & 收集可变参数为序列。",
            "fn 定义匿名函数，井号加括号是简写形式。",
            "str 函数把多个值拼接成字符串。"
          ]
        },
        {
          title: "第 5 章 · 运算符与表达式",
          body: [
            "Clojure 的算术运算采用前缀形式，运算符可以接受任意多个参数。加法、减法、乘法与除法都是普通的在函数，因此可以作为参数传递，也可以被高阶函数组合。",
            "除法对整数会返回精确分数，想要浮点数可以用 float 转换，或在数字后加小数点。取余用 mod 或 rem，两者对负数的处理略有差别。",
            "比较运算同样支持链式写法，例如判断三个数递增只需把小于号放在最前面。逻辑运算用 and 与 or，它们返回参与运算的值而不是单纯的布尔值。"
          ],
          code: `(println (+ 1 2 3 4))
(println (- 10 3 2))
(println (* 2 3 4))
(println (/ 7 2))
(println (float (/ 7 2)))
(println (mod 7 3))
(println (< 1 2 3))
(println (= 1 1 1))
(println (and true 42))
(println (or nil "默认值"))`,
          codeCaption: "前缀算术、精确分数与链式比较",
          keyPoints: [
            "运算符是函数，采用前缀写法且支持多参数。",
            "整数相除返回精确分数，float 可转成浮点数。",
            "比较运算符支持链式调用。",
            "and 与 or 返回实际参与运算的值。"
          ]
        },
        {
          title: "第 6 章 · 条件与判断",
          body: [
            "if 是最基本的条件表达式，写法是括号里先写 if，再写条件、真分支与可选的假分支。Clojure 的 if 是表达式，会返回分支的值，因此可以直接嵌入其他表达式。",
            "when 适合只有真分支的场景，它会把多个表达式隐式包在 do 里。cond 用于多分支判断，写作条件与结果成对出现，最后用冒号 else 兜底。",
            "case 适合对常量做离散匹配，条件分支由常量值组成。if-not、when-not 与 if-let、when-let 则分别提供取反和绑定后判断的便利。"
          ],
          code: `(defn grade [score]
  (cond
    (>= score 90) "优秀"
    (>= score 60) "及格"
    :else "不及格"))

(println (grade 85))
(println (grade 95))

(when true
  (println "when 的真分支")
  (println "可以写多个表达式"))

(defn classify [x]
  (case x
    :a "第一个"
    :b "第二个"
    "其他"))
(println (classify :b))

(println (if-let [v (some #(when (> % 3) %) [1 2 4])]
          v
          "没有找到"))`,
          codeCaption: "if、cond、when 与 case",
          keyPoints: [
            "if 是表达式，返回分支的值。",
            "when 把多个表达式隐式包进 do。",
            "cond 用条件与结果成对描述多分支。",
            "case 适合常量值的离散匹配。"
          ]
        },
        {
          title: "第 7 章 · 局部绑定与循环",
          body: [
            "let 用来创建局部绑定，写法是 let 后跟一个向量，向量里交替出现名称与表达式。绑定在整个 let 体内有效，名字不能重复，这有助于避免遮蔽带来的混乱。",
            "Clojure 没有传统意义上的可变循环变量，重复执行通常依靠 loop 与 recur。recur 会重新绑定循环变量并跳回 loop 开头，编译器要求它出现在尾部位置。",
            "doseq 用于遍历序列并产生副作用，dotimes 执行固定次数。大多数情况下，map、filter 与 reduce 这样的序列函数比显式循环更符合 Clojure 的风格。"
          ],
          code: `(let [x 10
             y 20]
  (println (+ x y)))

(println (loop [i 1 acc 0]
           (if (> i 10)
             acc
             (recur (inc i) (+ acc i)))))

(doseq [i (range 5)]
  (println "第" i "次"))

(dotimes [i 3]
  (println "dotimes:" i))

(println (reduce + (range 1 11)))`,
          codeCaption: "let、loop/recur 与 doseq",
          keyPoints: [
            "let 创建不可变的局部绑定。",
            "loop 与 recur 实现尾递归式循环。",
            "recur 必须出现在尾部位置。",
            "优先使用序列函数而非显式循环。"
          ]
        },
        {
          title: "第 8 章 · 集合：向量、列表、映射与集合",
          body: [
            "向量用方括号表示，支持按下标快速访问，是最常用的序列类型。列表用括号表示，通常用于函数调用与宏展开，取头尾用 first 与 rest。",
            "映射用花括号表示，存储键值对，关键字作键时可以用关键字当函数取值。集合也用花括号但带井号前缀，元素唯一且不保证顺序。映射与集合是组织结构化数据的常用工具。",
            "这些集合默认都是不可变的，类似操作会返回新的集合而非修改原对象。conj 添加元素、assoc 关联键值、dissoc 移除键、get 取值，是日常最常用的操作。"
          ],
          code: `(def v [1 2 3])
(def l '(1 2 3))
(def m {:name "Clojure" :born 2007})
(def s #{1 2 3})

(println (nth v 0))
(println (first l))
(println (:name m))
(println (get m :born))
(println (contains? s 2))

(println (conj v 4))
(println (assoc m :creator "Rich Hickey"))
(println (dissoc m :born))
(println (count v))`,
          codeCaption: "四种核心集合与常用操作",
          keyPoints: [
            "向量用方括号，列表用括号，映射用花括号。",
            "集合用井号加花括号，元素唯一。",
            "集合不可变，操作返回新值而非修改原值。",
            "关键字可作函数从映射中取值。"
          ]
        },
        {
          title: "第 9 章 · 序列处理",
          body: [
            "序列库是 Clojure 最强大的部分之一。map 对每个元素应用函数，filter 保留满足条件的元素，remove 则相反，take 与 drop 从序列头尾截取。",
            "reduce 把序列归约为单个值，可以带初始值。这些函数都返回惰性序列，只有在真正需要结果时才计算，因此可以写出流水线式的数据处理代码。",
            "线程宏把嵌套调用改写成线性流程：箭头宏把值作为第一个参数传递，双箭头宏把值插入到最后一个参数位置。它们极大提升了多层变换的可读性。"
          ],
          code: `(println (map inc [1 2 3]))
(println (filter odd? (range 10)))
(println (remove odd? [1 2 3 4]))
(println (take 5 (range)))
(println (reduce + 0 (range 1 11)))

(def data [{:name "A" :score 80}
           {:name "B" :score 95}
           {:name "C" :score 70}])

(println (->> data
              (filter #(>= (:score %) 75))
              (map :name)
              (vec)))

(println (-> [1 2 3]
             (conj 4)
             (map inc)
             vec))`,
          codeCaption: "map/filter/reduce 与线程宏",
          keyPoints: [
            "map、filter、reduce 是序列处理三件套。",
            "惰性序列只在需要时计算，支持流水线组合。",
            "单箭头把值作为第一个参数传入。",
            "双箭头把值插入到最后一个参数位置。"
          ]
        },
        {
          title: "第 10 章 · 不可变数据与持久结构",
          body: [
            "Clojure 的集合默认不可变，看似修改的操作其实返回新集合。这并非简单复制，底层使用持久化数据结构，新旧版本共享大部分结构，因此效率很高。",
            "不可变性带来巨大好处：值可以安全地在线程间共享，函数没有隐藏的状态副作用，缓存与撤销也变得容易。eq 比较的是结构内容，而不是对象地址。",
            "如果确实需要可变状态，可以使用 atom、ref 或 volatile。它们把变化显式隔离出来，让程序中哪些部分会变化一目了然，这是 Clojure 管理状态的基本思路。"
          ],
          code: `(def a [1 2 3])
(def b (conj a 4))
(println "a =" a)
(println "b =" b)
(println (identical? a b))
(println (= a [1 2 3]))

(def m {:x 1})
(def m2 (assoc m :y 2))
(println m)
(println m2)

(def counter (atom 0))
(swap! counter inc)
(swap! counter + 5)
(println @counter)`,
          codeCaption: "持久数据结构与 atom 可变引用",
          keyPoints: [
            "集合不可变，操作返回共享结构的新版本。",
            "持久化数据结构避免整体复制，性能良好。",
            "不可变值天然线程安全，便于推理与测试。",
            "需要可变状态时使用 atom 并显式修改。"
          ]
        },
        {
          title: "第 11 章 · 解构",
          body: [
            "解构让代码可以从集合中优雅地取出需要的部分。向量解构用方括号按顺序绑定元素，映射解构用花括号按键名绑定值，还能用冒号 keys 一次绑定多个键。",
            "函数参数也支持解构，这让函数签名本身就能说明期望的数据结构。剩余参数用 & 配合变量名接收，默认绑定用冒号 or 指定缺省值，键名与局部变量可以一一对应。",
            "嵌套解构可以处理层级数据，把深层字段直接绑定为局部名字。解构是 Clojure 提升代码可读性的重要工具，用好了能大幅减少样板代码。"
          ],
          code: `(let [[a b & rest] [1 2 3 4]]
  (println a b rest))

(defn greet [{:keys [name age]}]
  (str "你好，" name "，今年" age "岁"))
(println (greet {:name "小明" :age 20}))

(let [{:keys [x y] :or {y 10}} {:x 5}]
  (println x y))

(defn describe [[first-name last-name]]
  (str first-name "·" last-name))
(println (describe ["张" "三"]))`,
          codeCaption: "向量解构、映射解构与参数解构",
          keyPoints: [
            "向量解构按顺序绑定，可用 & 接收剩余元素。",
            "映射解构用冒号 keys 批量绑定键。",
            "冒号 or 为缺失的键提供默认值。",
            "函数参数支持解构，使签名更清晰。"
          ]
        },
        {
          title: "第 12 章 · 命名空间与组织代码",
          body: [
            "命名空间用 ns 声明，是组织 Clojure 代码的基本单位。通常每个文件对应一个命名空间，文件名把点号换成路径分隔符，便于工具定位。",
            "require 用来加载其他命名空间，可以加别名方便调用。use 会把符号直接引入当前命名空间，但由于可能造成名字冲突，现代 Clojure 更推荐 require 加别名。",
            "冒号 refer 可以选择性引入特定符号，冒号 only 则限定范围。命名空间的变量是全局绑定，但通过私有标记与合理拆分，仍然可以保持良好的模块边界。"
          ],
          code: `(ns langrings.demo
  (:require [clojure.string :as str]))

(println (str/upper-case "hello"))
(println (str/join "," ["a" "b" "c"]))
(println (str/split "a,b,c" #","))
(println (str/trim "  空格  "))

(ns-publics 'langrings.demo)
(println (find-ns 'clojure.string))`,
          codeCaption: "ns、require 别名与 clojure.string",
          keyPoints: [
            "ns 声明命名空间，通常一文件一名。",
            "require 加载命名空间，as 指定别名。",
            "现代 Clojure 推荐 require 加别名而非 use。",
            "clojure.string 提供常用字符串函数。"
          ]
        },
        {
          title: "第 13 章 · 宏",
          body: [
            "宏是 Clojure 最具特色的能力，它在编译期接收代码并返回新的代码。由于代码本身就是数据结构，宏可以对代码做变换，这是普通函数做不到的。",
            "定义宏使用 defmacro。宏体内常用反引号生成代码模板，用波浪号插入求值的表达式，波浪号加艾特符号则把序列展开到模板中。",
            "线程宏、when、doseq 等许多核心语法其实是宏。编写宏要克制：能用函数解决的就不要写宏，宏主要用于引入新语法或消除重复样板。"
          ],
          code: `(defmacro unless [test & body]
  \`(if (not ~test)
     (do ~@body)))

(println (unless false (println "条件为假，执行这里")))
(println (unless true (println "不会执行")))

(defmacro my-when [test & body]
  \`(if ~test
     (do ~@body)
     nil))

(println (my-when true 1 2 3))
(println (macroexpand '(unless false (println "hi"))))`,
          codeCaption: "defmacro、语法引用与宏展开",
          keyPoints: [
            "宏在编译期变换代码，接收的是代码数据。",
            "defmacro 定义宏，反引号生成代码模板。",
            "波浪号插入求值结果，波浪号加艾特展开序列。",
            "能用函数解决就不要写宏。"
          ]
        },
        {
          title: "第 14 章 · 并发与状态",
          body: [
            "Clojure 的并发模型建立在不可变值之上。atom 提供独立的、同步更新的可变引用，swap! 用函数计算新值，compare-and-set 保证多线程下的原子性。",
            "ref 配合 dosync 与 alter 实现软件事务内存，把多个引用的一致性修改放在一个事务里，冲突时自动重试。agent 则适合异步的独立状态更新。",
            "future 把任务放到线程池异步执行，解引用时等待结果。core.async 用通道与 go 宏实现 CSP 风格的并发，让异步流程写起来像同步代码。"
          ],
          code: `(def counter (atom 0))
(dotimes [_ 100]
  (swap! counter inc))
(println "计数：" @counter)

(def account (ref 100))
(dosync
  (alter account + 50)
  (alter account - 20))
(println "余额：" @account)

(def task (future
            (Thread/sleep 50)
            (+ 1 2)))
(println "异步结果：" @task)

(println "比较并设置：" (compare-and-set! counter 100 200))
(println "最终值：" @counter)`,
          codeCaption: "atom、ref 事务、future 与原子更新",
          keyPoints: [
            "atom 用 swap! 做原子的函数式更新。",
            "ref 与 dosync 提供软件事务内存。",
            "future 异步执行任务，解引用等待结果。",
            "不可变值让状态变化显式且可控。"
          ]
        },
        {
          title: "第 15 章 · ClojureScript 与学习路线",
          body: [
            "ClojureScript 把 Clojure 编译成 JavaScript，可以运行在浏览器与 Node.js 中。它与 Clojure 共享语法与大部分核心库，让前后端能够使用同一门语言。",
            "通过 JavaScript 互操作可以调用浏览器 API 与 npm 包，React 生态也有对应的封装。除了 JVM 与浏览器，Clojure 还有运行在 .NET 上的变体，生态相当多元。",
            "学习路线建议：先熟悉 REPL 与基本语法，再掌握函数与序列处理，然后理解不可变与解构，接着学习宏与命名空间，最后进入并发和 ClojureScript。多写小练习是掌握 Lisp 的最好方式。"
          ],
          code: `; ClojureScript 片段：编译后运行在 JavaScript 环境
(println "Hello from ClojureScript")

(defn square [x] (* x x))
(println (mapv square [1 2 3 4]))

(def data [{:name "Clojure" :born 2007}
           {:name "Groovy" :born 2003}])
(println (->> data
              (sort-by :born)
              (mapv :name)))

; 调用 JavaScript 的 console.log
(.log js/console "浏览器控制台输出")`,
          codeCaption: "ClojureScript 风格代码与集合处理",
          keyPoints: [
            "ClojureScript 把 Clojure 编译为 JavaScript。",
            "与 Clojure 共享语法和大部分核心库。",
            "可通过 js/ 前缀与 JavaScript 互操作。",
            "学习路线：REPL → 函数序列 → 不可变 → 宏 → 并发。"
          ]
        }
      ]
    }
  ]
});

/* --- languages/cobol.js --- */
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

/* --- languages/dart.js --- */
/* Dart · 语言档案（已校准）
   依据：Dart 官方时间线、Wikipedia、Dart 语言演进公告
   关键事实：2011 年 Google 公布 Dart（Lars Bak 等主导）；
   2013 年 Dart 1.0；2015 年 Dart 2.0 转向；
   2018 年 Flutter 发布带动 Dart 复兴；2021 年 Dart 2.12 空安全；
   2023 年 Dart 3.0 引入 Records 与 Patterns。*/
LANG_REGISTRY.push({
  id: "dart",
  name: "Dart",
  zhName: "Dart 语言",
  born: 2011,
  creator: "Google（Lars Bak 等）",
  color: "#0175c2",
  paradigm: "面向对象 / 跨平台 / JIT 与 AOT",
  tagline: "从 Web 实验到 Flutter 基石，一门兼具开发效率与原生性能现代语言。",
  flagship: false,

  rings: [
    {
      year: 2011,
      version: "Dart 公布",
      title: "正式亮相",
      desc: "Google 公布 Dart 语言，由 Lars Bak 等人主导设计，目标是打造一门结构清晰、可编译为高效代码、能替代 JavaScript 的 Web 编程语言。"
    },
    {
      year: 2013,
      version: "Dart 1.0",
      title: "首个稳定版",
      desc: "Dart 1.0 发布，语言与核心库趋于稳定，配套推出 dart2js 编译器与编辑器工具，开发者可以真正用它编写并发布 Web 应用。"
    },
    {
      year: 2015,
      version: "Dart 2.0 转向",
      title: "战略重塑",
      desc: "Google 宣布对 Dart 进行重大转向：弱化直接取代 JavaScript 的目标，转而强调类型安全与编译到多端，为后来的 Flutter 崛起埋下伏笔。"
    },
    {
      year: 2018,
      version: "Flutter 发布",
      title: "复兴与爆发",
      desc: "Flutter 框架发布，以 Dart 为开发语言，一套代码同时构建 iOS 与 Android 原生界面。热重载与优异性能让 Dart 人气迅速攀升。"
    },
    {
      year: 2021,
      version: "Dart 2.12",
      title: "空安全落地",
      desc: "Dart 2.12 带来稳定的空安全（null safety），类型系统默认非空，从根源上减少空引用崩溃，大幅提升大型应用的可靠性。"
    },
    {
      year: 2023,
      version: "Dart 3.0",
      title: "记录与模式",
      desc: "Dart 3.0 引入记录类型（Records）、模式匹配（Patterns）与增强的枚举，语言表达力再上台阶，并强制要求空安全。"
    },
    {
      year: 2024,
      version: "Dart 3.x",
      title: "持续演进",
      desc: "Dart 3 系列持续迭代，改进宏系统、Web 与原生互操作，并强化对 WebAssembly 等新目标的编译支持，生态稳步扩张。"
    }
  ],

  influencedBy: ["java", "cpp", "javascript", "kotlin"],
  influences: ["kotlin", "swift"],

  tutorials: [
    {
      id: "dart-zero",
      title: "Dart 零基础完整教程",
      desc: "从变量与函数到类、泛型、异步与 Flutter 生态，用系统化的路径掌握这门支撑跨平台开发的现代语言。",
      level: "系统课程",
      chapters: [
        {
          title: "第 1 章 · 认识 Dart",
          body: [
            "Dart 是 Google 于 2011 年公布的开源编程语言，由 Lars Bak 等人主导设计，目标是成为 Web 与移动应用开发的通用语言。它采用类 C 语法、面向对象模型和可选类型，学习曲线平缓，熟悉 Java 或 JavaScript 的开发者能快速上手。",
            "Dart 最初试图直接挑战 JavaScript，但真正让它走向大众的是 2018 年发布的 Flutter 框架。Flutter 用 Dart 同时构建 iOS 与 Android 原生界面，一套代码多端运行，让 Dart 从边缘语言跃升为主流选择，生态随之迅速壮大。",
            "Dart 兼具即时编译（JIT）与提前编译（AOT）：开发时用 JIT 支持热重载，快速迭代；发布时用 AOT 编译为原生机器码，性能稳定。语言本身持续现代化，2021 年加入空安全，2023 年的 Dart 3 引入记录类型与模式匹配。"
          ],
          codeCaption: "本章为概念介绍，无需运行代码",
          keyPoints: [
            "2011 年由 Google 公布，Lars Bak 等人是核心设计者。",
            "2018 年 Flutter 的发布让 Dart 真正走向主流。",
            "JIT 支持热重载，AOT 提供稳定的原生性能。",
            "2021 年空安全、2023 年记录与模式匹配是重要里程碑。"
          ],
          note: "先建立整体认知，下一章开始动手写第一行代码。"
        },
        {
          title: "第 2 章 · 环境与第一个程序",
          body: [
            "学习 Dart 最快捷的方式是安装 Dart SDK，它自带 dart 命令行工具与编译器。安装完成后在终端输入 dart --version 验证。编辑器推荐 VS Code 配合 Dart 与 Flutter 插件，能获得语法高亮、补全与调试支持。",
            "Dart 程序的入口是 main 函数，用 void main() 定义。输出使用 print 函数，它把内容打印到控制台。每条语句以分号结尾，代码块用花括号包裹。注释支持双斜杠单行注释与斜杠星号多行注释。",
            "运行方式有两种：dart run 文件.dart 直接解释执行，适合开发调试；dart compile exe 文件.dart 编译成可执行文件，适合发布。两种方式的运行结果一致，但性能与启动速度不同。"
          ],
          code: `void main() {
  print("Hello, LangRings!");
  print("1 + 2 = " + (1 + 2).toString());
  // 上面的写法也可改用字符串插值，见第 5 章
}

// 运行：dart run hello.dart
// 编译：dart compile exe hello.dart -o hello`,
          codeCaption: "第一个 Dart 程序",
          keyPoints: [
            "安装 Dart SDK 后可用 dart --version 验证环境。",
            "程序入口是 void main()，输出用 print()。",
            "语句以分号结尾，双斜杠开始单行注释。",
            "dart run 用于开发，dart compile exe 用于发布。"
          ]
        },
        {
          title: "第 3 章 · 变量与基本类型",
          body: [
            "Dart 是强类型语言，每个变量都有类型。常用基本类型包括 int（整数）、double（双精度浮点）、num（数字父类）、String（字符串）与 bool（布尔）。声明变量时写类型加变量名，也可以用 var 让编译器自动推断类型。",
            "final 与 const 都用于声明不可重新赋值的变量。final 在首次使用时初始化，值运行时确定；const 是编译期常量，必须在声明时赋值且内容必须能在编译期算出。合理区分两者是写出高效 Dart 代码的基本功。",
            "从 Dart 2.12 起类型系统默认非空，变量必须初始化才能使用。如果确实需要表达可空，就在类型后加问号，例如 String?。dynamic 与 Object? 能容纳任意值，但会放弃静态检查，应谨慎使用。"
          ],
          code: `void main() {
  int age = 30;
  double height = 1.75;
  String name = "Dart";
  bool isFun = true;
  var city = "北京";          // 推断为 String
  dynamic anything = 42;      // 动态类型，慎用

  print(name);
  print(age + 10);
  print(height);
  print(isFun ? "好玩" : "一般");
  print(city);

  const double pi = 3.14159;
  final DateTime now = DateTime.now();
  print(pi);
  print(now);
}`,
          codeCaption: "变量声明与基本类型",
          keyPoints: [
            "基本类型有 int、double、num、String 与 bool。",
            "var 自动推断类型；final 运行时赋值，const 是编译期常量。",
            "默认非空，可空类型写作 String? 并需初始化。",
            "dynamic 放弃静态检查，只在确实需要时使用。"
          ]
        },
        {
          title: "第 4 章 · 运算符与表达式",
          body: [
            "Dart 的算术运算符包括加、减、乘、除、取余与整除。普通除法斜杠的结果一定是 double，即使两数能整除；整除用双斜杠加波浪线的运算符，结果是 int。理解这一点能避免许多类型不匹配的问题。",
            "比较运算符用于判断大小与相等，逻辑运算符与、或、非用于组合布尔表达式。Dart 用两个等号判断值相等，字符串与集合都能按内容比较。赋值运算符还可与算术运算结合，形成简写形式。",
            "条件运算符由问号与冒号组成，能在一行内完成二选一。空感知运算符双问号在左侧为 null 时返回右侧值，问号点则只在对象非空时访问成员。这些运算符与空安全配合，能写出简洁又安全的代码。"
          ],
          code: `void main() {
  int a = 7;
  int b = 3;
  print(a + b);        // 10
  print(a / b);        // 2.3333... 结果是 double
  print(a ~/ b);       // 2 整除
  print(a % b);        // 1 取余

  print(a > b && b > 0);
  print(a == 7 ? "等于 7" : "不等于 7");

  String? nickname;
  print(nickname ?? "默认昵称");
  print(nickname?.length ?? -1);

  int count = 0;
  count += 5;
  print(count);
}`,
          codeCaption: "运算符与表达式示例",
          keyPoints: [
            "普通除法斜杠返回 double，整除用特殊运算符。",
            "两个等号比较值相等，逻辑运算用与、或、非组合。",
            "条件运算符用问号与冒号完成二选一。",
            "双问号提供默认值，问号点实现安全访问。"
          ]
        },
        {
          title: "第 5 章 · 字符串与插值",
          body: [
            "Dart 的字符串既可用双引号也可用单引号包裹，两者功能相同，选择其一保持一致即可。字符串可以拼接，也能用反斜杠转义特殊字符。三引号能定义跨多行的字符串，适合写大段文本或模板。",
            "字符串插值是把表达式的值嵌入文本，写法是美元符号后接变量名，复杂表达式则用美元符号加花括号包裹。插值让字符串构造变得直观，是 Dart 日常开发中最常用的特性之一。",
            "字符串提供丰富的方法，例如获取长度、去除首尾空白、大小写转换、分隔与替换。原始字符串在前加字母 r，忽略转义字符，常用于写正则表达式与路径。"
          ],
          code: `void main() {
  String name = "LangRings";
  String greet = "你好, " + name;
  String line = "1 + 2 = \${1 + 2}";
  String multi = """
第一行
第二行
""";
  String raw = r"C:\\Users\\test";

  print(greet);
  print(line);
  print("长度: \${greet.length}");
  print(multi.trim());
  print(raw);
  print("a,b,c".split(","));
}`,
          codeCaption: "字符串定义、插值与常用方法",
          keyPoints: [
            "单双引号都可用于字符串，三引号定义多行文本。",
            "美元符号加变量名实现插值，复杂表达式用花括号。",
            "length、trim、split 等是常用字符串方法。",
            "原始字符串加字母 r 前缀，忽略转义。"
          ]
        },
        {
          title: "第 6 章 · 控制流语句",
          body: [
            "顺序、分支与循环构成程序的基本结构。if 语句根据条件选择分支，可配合 else if 与 else 处理多种情况。switch 语句适合对离散值做多路选择，每个 case 通常以 break 结束，default 处理未匹配的情况。",
            "循环有 for、while 与 do while 三种。for 适合已知次数的计数循环；while 先判断条件再执行；do while 至少执行一次再判断。循环体内可用 break 提前退出，用 continue 跳过本次。",
            "for in 循环能直接遍历可迭代对象的每个元素，写起来比下标循环更简洁。编写循环时要确保条件最终会变化，避免死循环；同时留意循环变量的作用范围。"
          ],
          code: `void main() {
  int score = 85;
  if (score >= 90) {
    print("优秀");
  } else if (score >= 60) {
    print("及格");
  } else {
    print("不及格");
  }

  for (var i = 1; i <= 5; i++) {
    print("i = " + i.toString());
  }

  var i = 0;
  while (i < 3) {
    print("while " + i.toString());
    i++;
  }

  for (var n in [10, 20, 30]) {
    if (n == 20) continue;
    print("遍历: " + n.toString());
  }

  switch (score ~/ 10) {
    case 9:
    case 10:
      print("A");
      break;
    default:
      print("其他");
  }
}`,
          codeCaption: "分支与循环结构",
          keyPoints: [
            "if/else if/else 处理多分支，switch 适合离散值选择。",
            "for、while、do while 是三种基本循环。",
            "break 退出循环，continue 跳过本次迭代。",
            "for in 直接遍历可迭代对象的元素。"
          ]
        },
        {
          title: "第 7 章 · 函数",
          body: [
            "函数用返回类型、函数名与参数列表定义，函数体写在花括号内。只有单个表达式的函数可用箭头语法简写，省略花括号与 return。main 函数就是程序入口，它也可接收命令行参数。",
            "Dart 支持两种可选参数：命名参数用花括号包裹，调用时用参数名冒号传值，可指定默认值；位置参数用方括号包裹，按顺序传入。参数是函数与外部世界交互的接口，合理设计能让调用更清晰。",
            "函数是一等公民，可以赋值给变量、作为参数传递或作为返回值。匿名函数称为闭包，能捕获外部作用域的变量。理解闭包是掌握回调与异步编程的重要前提。"
          ],
          code: `int add(int a, int b) => a + b;

void greet(String name, {String prefix = "你好"}) {
  print(prefix + ", " + name);
}

void describe(String name, [int? age]) {
  if (age == null) {
    print(name);
  } else {
    print(name + " 今年 " + age.toString() + " 岁");
  }
}

void main() {
  print(add(3, 4));
  greet("小明", prefix: "早上好");
  describe("小红", 18);

  var square = (int x) => x * x;
  print(square(5));
}`,
          codeCaption: "函数定义、可选参数与闭包",
          keyPoints: [
            "单表达式函数可用箭头语法简写。",
            "命名参数用花括号并可设默认值，位置参数用方括号。",
            "函数是一等公民，可赋值、传递与返回。",
            "匿名函数即闭包，能捕获外部变量。"
          ]
        },
        {
          title: "第 8 章 · 列表、集合与映射",
          body: [
            "集合类型是组织数据的核心工具。List 是有序列表，用方括号字面量创建，通过下标访问元素，下标从零开始。Set 是无序且不重复的集合，用花括号创建，适合去重与集合运算。Map 是键值对映射，同样用花括号但需写出键值。",
            "列表与集合都支持增删元素、查询长度与判断是否包含某值。映射通过键读写值，可用 forEach 遍历所有键值对，也可用 containsKey 判断键是否存在。泛型参数让集合元素类型明确，获得静态检查保护。",
            "Dart 的集合支持函数式风格操作：map 把每个元素映射为新值，where 按条件过滤，reduce 或 fold 把元素归约为单个结果。这些方法返回一个新的可迭代对象，链式调用能写出清晰的数据处理流程。"
          ],
          code: `void main() {
  List<int> nums = [1, 2, 3, 4, 5];
  nums.add(6);
  print(nums);
  print(nums[0]);
  print(nums.length);
  print(nums.map((n) => n * n).toList());

  Set<String> tags = {"Dart", "Flutter", "Dart"};
  print(tags);   // 重复元素被去除

  Map<String, int> scores = {"Alice": 90, "Bob": 80};
  scores["Carol"] = 95;
  print(scores["Alice"]);
  print(scores.containsKey("Bob"));
  scores.forEach((k, v) => print(k + ": " + v.toString()));

  var total = nums.reduce((a, b) => a + b);
  print("总和: " + total.toString());
}`,
          codeCaption: "List、Set 与 Map 的使用",
          keyPoints: [
            "List 有序可下标访问，Set 去重，Map 存储键值对。",
            "泛型参数明确元素类型，提供静态检查。",
            "map、where、reduce 支持函数式数据处理。",
            "forEach 与 containsKey 是映射的常用方法。"
          ]
        },
        {
          title: "第 9 章 · 类与对象",
          body: [
            "Dart 是面向对象语言，类用 class 关键字定义，包含属性与方法。构造函数用于初始化对象，Dart 提供语法糖形式的构造：在参数列表中直接写 this.属性名，就能在声明参数的同时完成赋值，省去手写函数体。",
            "每个实例都有自己独立的属性，方法则被所有实例共享。用点号访问对象的属性与方法。toString 方法可重写，便于打印对象的可读描述；override 注解标明该函数重写了父类或接口成员，能帮助编译器检查。",
            "命名构造函数让一个对象能从多个角度被创建，例如用构造函数表达从 JSON 解析而来。常量构造函数配合 const 关键字可创建编译期常量对象，提升性能并保证不可变。"
          ],
          code: `class Person {
  String name;
  int age;

  Person(this.name, this.age);

  void introduce() {
    print("我是 " + name + ", 今年 " + age.toString() + " 岁");
  }

  @override
  String toString() => "Person(name: " + name + ", age: " + age.toString() + ")";
}

void main() {
  var p = Person("张三", 20);
  p.introduce();
  print(p);

  var q = Person("李四", 25);
  q.introduce();
}`,
          codeCaption: "类的定义、构造函数与对象",
          keyPoints: [
            "class 定义类，this.属性名 是构造函数语法糖。",
            "每个对象有独立属性，方法由实例共享。",
            "重写 toString 可获得可读的对象描述。",
            "命名构造函数支持从多种来源创建对象。"
          ]
        },
        {
          title: "第 10 章 · 继承、接口与混入",
          body: [
            "继承用 extends 关键字实现，子类获得父类的属性与方法，并可重写方法改变行为。重写时加 override 注解，既表明意图又让编译器校验签名一致。继承适合表达「是一种」的关系，例如狗是一种动物。",
            "Dart 没有单独的接口关键字，每个类都可作为接口被 implements 实现。实现接口时必须提供其所有成员。abstract 关键字定义抽象类，它不能被实例化，常用来声明一组必须由子类实现的方法契约。",
            "混入（mixin）用 mixin 定义、用 with 混入，是 Dart 复用代码的独特机制。它让一个类获得额外能力而不必纳入继承链，例如让鸭子既能叫又会游泳。合理使用混入可以避免深层继承带来的复杂性。"
          ],
          code: `abstract class Animal {
  void speak();
}

class Dog extends Animal {
  @override
  void speak() => print("汪汪");
}

mixin Swimmer {
  void swim() => print("会游泳");
}

class Duck extends Animal with Swimmer {
  @override
  void speak() => print("嘎嘎");
}

void main() {
  Dog().speak();
  var duck = Duck();
  duck.speak();
  duck.swim();
}`,
          codeCaption: "继承、抽象类与混入",
          keyPoints: [
            "extends 实现继承，override 注解标明重写。",
            "每个类都能作为接口，用 implements 实现。",
            "abstract 定义不能被实例化的抽象类。",
            "mixin 与 with 提供灵活的横向代码复用。"
          ]
        },
        {
          title: "第 11 章 · 空安全",
          body: [
            "空安全是 Dart 2.12 引入的重要特性。默认情况下类型不可为空，变量必须在使用前初始化，编译器会帮你发现漏掉初始化的情况。这从根源上消除了大量空引用错误，让程序更健壮。",
            "确实需要表达「可能没有值」时，在类型后加问号声明可空类型，例如 String?。访问可空变量前必须处理为空的情况，可用 if 判空后用，也可用双问号提供默认值，或用问号点做安全调用。",
            "流分析会自动提升类型：一个可空局部变量在被赋非空值后，编译器知道它此刻非空，允许直接调用成员。感叹号后缀可强制断言非空，但如果你判断错误就会抛异常，应谨慎使用。late 关键字则承诺变量稍后初始化。"
          ],
          code: `void main() {
  String? nickname;          // 可为 null
  print(nickname ?? "未设置");
  nickname = "小明";
  print(nickname.length);    // 流分析提升为非空

  String? maybe;
  print(maybe?.length ?? -1);

  late String lazyName;      // 延迟初始化
  lazyName = "延迟初始化的值";
  print(lazyName);
}`,
          codeCaption: "可空类型、流分析与延迟初始化",
          keyPoints: [
            "默认非空，变量使用前必须初始化。",
            "问号声明可空类型，双问号给默认值，问号点安全调用。",
            "流分析会提升已确认非空变量的类型。",
            "感叹号强制断言非空，late 承诺稍后初始化。"
          ]
        },
        {
          title: "第 12 章 · 泛型与异常处理",
          body: [
            "泛型把类型作为参数传递，让类、函数与接口能适配多种数据类型又保留静态检查。List<int> 只能装整数，List<String> 只能装字符串。定义泛型函数时在函数名后写尖括号包裹的类型参数，调用时编译器自动推断。",
            "异常用于处理程序运行时的意外情况。try 块包裹可能出错的代码，catch 捕获异常并处理，on 子句可针对特定异常类型，finally 无论是否出错都会执行，适合释放资源。",
            "Dart 的所有异常都是非检查型，不强制捕获。主动抛出异常用 throw 关键字。设计良好的代码应在边界处（如解析外部输入）做好异常处理，而不是用异常代替正常的流程控制。"
          ],
          code: `T first<T>(List<T> list) => list.first;

void main() {
  List<String> names = ["Alice", "Bob"];
  print(first(names));

  try {
    int value = int.parse("abc");
    print(value);
  } on FormatException catch (e) {
    print("格式错误: " + e.message);
  } catch (e) {
    print("其他错误: " + e.toString());
  } finally {
    print("清理工作完成");
  }

  try {
    throw StateError("故意抛出");
  } catch (e) {
    print("已捕获: " + e.toString());
  }
}`,
          codeCaption: "泛型函数与异常处理",
          keyPoints: [
            "泛型在尖括号中声明类型参数，保留静态检查。",
            "try/catch/on/finally 构成完整的异常处理结构。",
            "throw 主动抛出异常，finally 总会执行。",
            "在输入边界处理异常，不滥用异常控制流程。"
          ]
        },
        {
          title: "第 13 章 · Future 与异步编程",
          body: [
            "Dart 是单线程模型，耗时操作不能阻塞主线程。Future 表示一个尚未完成的计算结果，它会在未来某个时刻给出值或错误。异步函数用 async 标记，返回 Future；在其中用 await 等待另一个 Future 完成，代码写法像同步但不会阻塞。",
            "await 只能在 async 函数内使用，它会暂停当前函数、把控制权交还事件循环，等结果就绪后继续执行。主函数也可声明为 async，这让它能直接 await 异步结果，非常适合作为程序入口。",
            "多个互不依赖的异步任务可用 Future.wait 并发执行，显著缩短总耗时。Future.then 提供回调风格的写法，但 async/await 的可读性更好。处理网络请求、文件读写与定时器时，异步是必备技能。"
          ],
          code: `Future<int> fetchScore() async {
  await Future.delayed(Duration(seconds: 1));
  return 95;
}

void main() async {
  print("开始");
  int score = await fetchScore();
  print("分数: " + score.toString());

  var futures = [fetchScore(), fetchScore(), fetchScore()];
  var results = await Future.wait(futures);
  print("并发结果: " + results.toString());

  fetchScore().then((value) => print("回调得到: " + value.toString()));
  await Future.delayed(Duration(seconds: 1));
}`,
          codeCaption: "async、await 与 Future.wait",
          keyPoints: [
            "Future 表示未来的结果，async 函数返回 Future。",
            "await 暂停函数而不阻塞线程，只能在 async 中使用。",
            "Future.wait 并发执行多个独立任务。",
            "then 提供回调风格，async/await 可读性更佳。"
          ]
        },
        {
          title: "第 14 章 · Stream 异步流",
          body: [
            "Stream 是一连串异步产生的数据序列，与 Future 只给单个结果不同，Stream 能持续推送多个值。它广泛用于事件处理、文件分块读取与实时数据推送。监听 Stream 后，每个新数据都会触发回调。",
            "生成 Stream 有两种常见方式：用 StreamController 手动添加数据，或声明 async* 生成器函数，在其中用 yield 逐个产出值。async* 函数返回一个 Stream，写法上类似同步生成器但天然异步。",
            "消费 Stream 可用 listen 注册回调，也可用 await for 循环逐个接收，后者代码更像同步风格。listen 返回订阅对象，不再需要时可取消。理解 Stream 是掌握 Flutter 事件流与实时应用的关键。"
          ],
          code: `Stream<int> counter(int max) async* {
  for (var i = 1; i <= max; i++) {
    await Future.delayed(Duration(milliseconds: 100));
    yield i;
  }
}

void main() async {
  await for (var n in counter(3)) {
    print("收到: " + n.toString());
  }

  var subscription = counter(2).listen(
    (n) => print("监听: " + n.toString()),
    onDone: () => print("流结束"),
  );
  await Future.delayed(Duration(seconds: 1));
  await subscription.cancel();
}`,
          codeCaption: "async* 生成器与 Stream 消费",
          keyPoints: [
            "Stream 推送多个异步值，Future 只给单个结果。",
            "async* 配合 yield 定义异步生成器。",
            "listen 注册回调，await for 以同步风格消费。",
            "订阅可取消，避免资源泄漏。"
          ]
        },
        {
          title: "第 15 章 · 综合实战与学习路线",
          body: [
            "把前面的知识组合起来：定义一个任务类，用列表管理多条任务，用方法完成添加与标记，最后打印结果。这个小程序涵盖了类、集合、方法、插值与字符串拼接，是对基础阶段的完整回顾。",
            "Dart 的真正舞台是 Flutter。Flutter 提供丰富的组件库、热重载开发体验与跨平台构建能力，一份代码可产出 iOS、Android、Web 与桌面应用。掌握 Dart 基础后，下一步就是学习 Flutter 的组件与状态管理。",
            "进阶方向包括：理解并发与 Isolate、熟悉 package 生态与 pub 依赖管理、学习代码生成与序列化、关注 Dart 3 的记录与模式匹配。持续阅读官方文档与源码，是把语言用好的长期路径。"
          ],
          code: `class Task {
  String title;
  bool done = false;

  Task(this.title);

  @override
  String toString() {
    String mark = done ? "[x]" : "[ ]";
    return mark + " " + title;
  }
}

class TaskManager {
  final List<Task> _tasks = [];
  int get count => _tasks.length;

  void add(String title) => _tasks.add(Task(title));

  void complete(String title) {
    for (var t in _tasks) {
      if (t.title == title) t.done = true;
    }
  }

  void show() {
    for (var t in _tasks) print(t);
  }
}

void main() {
  var manager = TaskManager();
  manager.add("学习 Dart");
  manager.add("构建 Flutter 应用");
  manager.complete("学习 Dart");
  manager.show();
  print("任务数: \${manager.count}");
}`,
          codeCaption: "综合实战：简易任务管理器",
          keyPoints: [
            "综合运用类、集合、插值与字符串拼接。",
            "私有属性以下划线开头，getter 提供只读访问。",
            "Flutter 是 Dart 最重要的应用生态。",
            "进阶方向：Isolate、pub 生态与 Dart 3 新特性。"
          ]
        }
      ]
    }
  ]
});

/* --- languages/elixir.js --- */
/* Elixir · 语言档案（已校准）
   依据：Elixir 官方历史、Hex 包仓库发布记录、Phoenix 官方时间线
   关键事实：2012 年 José Valim 创建 Elixir，构建在 Erlang VM（BEAM）之上；
   2014 年 Phoenix 框架发布；2016 年 1.3；2021 年 1.12；2024 年 1.17。
   函数式、并发、容错，擅长 Web 开发与数据管道。*/
LANG_REGISTRY.push({
  id: "elixir",
  name: "Elixir",
  zhName: "灵药语言",
  born: 2012,
  creator: "José Valim",
  color: "#6e4a7e",
  paradigm: "函数式 / 动态类型 / 并发 / Actor 模型",
  tagline: "站在 Erlang VM 的肩膀上，用优雅的函数式语法写出高并发、高容错的系统。",
  flagship: false,

  rings: [
    {
      year: 2012,
      version: "Elixir 0.1",
      title: "语言诞生",
      desc: "José Valim 创建 Elixir，构建在成熟的 Erlang VM（BEAM）之上，目标是保留 Erlang 的并发与容错能力，同时提供更现代化、更友好的语法与工具链。"
    },
    {
      year: 2014,
      version: "Phoenix 1.0",
      title: "Web 框架问世",
      desc: "Chris McCord 发布 Phoenix 框架，借助 BEAM 的并发能力提供高性能的通道与实时功能，让 Elixir 在 Web 开发领域迅速获得关注。"
    },
    {
      year: 2016,
      version: "Elixir 1.3",
      title: "语法与工具成熟",
      desc: "Elixir 1.3 发布，引入 with 表达式、更完善的 Enum 与 Stream 支持，语言在错误处理和惰性求值方面更加得心应手，工程实践趋于稳定。"
    },
    {
      year: 2019,
      version: "Elixir 1.9",
      title: "发布体验改善",
      desc: "Elixir 1.9 引入 mix release，开发者无需额外依赖就能把应用打包成自包含的发布包，部署流程大幅简化，生产环境使用更加便捷。"
    },
    {
      year: 2021,
      version: "Elixir 1.12",
      title: "实用特性增强",
      desc: "Elixir 1.12 带来 then 等便捷函数、改进的编译器诊断与更好的类型规范支持，日常数据流水线写法更加流畅，开发体验持续提升。"
    },
    {
      year: 2023,
      version: "Elixir 1.15",
      title: "工具链精进",
      desc: "Elixir 1.15 继续改进编译器、错误提示与静态分析能力，类型系统的 groundwork 逐步推进，语言在保持简洁的同时变得更可靠。"
    },
    {
      year: 2024,
      version: "Elixir 1.17",
      title: "持续进化",
      desc: "Elixir 1.17 发布，编译器与类型相关工具进一步完善，错误信息更清晰，生态中的 Phoenix、LiveView 与 Nx 等库也同步走向成熟。"
    }
  ],

  influencedBy: ["erlang", "ruby", "haskell"],
  influences: ["ruby"],

  tutorials: [
    {
      id: "elixir-zero",
      title: "Elixir 零基础完整教程",
      desc: "从变量与模式匹配到函数、集合、管道、结构体与并发编程，系统掌握这门运行在 Erlang VM 上的现代函数式语言。",
      level: "系统课程",
      chapters: [
        {
          title: "第 1 章 · 认识 Elixir",
          body: [
            "Elixir 由 José Valim 于 2012 年创建，构建在成熟的 Erlang VM（也叫 BEAM）之上。它保留了 Erlang 引以为傲的并发、分布式与容错能力，同时提供一套更现代、更接近 Ruby 的友好语法。",
            "Elixir 是一门函数式语言：数据不可变，函数是一等公民，程序通过模式匹配与管道组合来表达。它运行在虚拟机上，代码可以被编译成字节码，并与 Erlang 生态的库无缝互操作。",
            "Elixir 擅长高并发 Web 服务、实时通信与数据管道，Phoenix 与 LiveView 是它的明星框架。本教程从零开始，不要求任何函数式或 Erlang 基础，最后会带你认识并发与生态。"
          ],
          keyPoints: [
            "2012 年由 José Valim 创建，运行在 Erlang VM（BEAM）上。",
            "函数式、数据不可变，强调模式匹配与管道组合。",
            "继承 Erlang 的并发、分布式与容错能力。",
            "Phoenix 与 LiveView 让它在 Web 与实时应用领域大放异彩。"
          ],
          code: `# Elixir 中几乎一切都是表达式，用 IO.inspect 查看结果
IO.inspect(1 + 2)
IO.inspect(:ok)
IO.inspect("hello")
IO.inspect([1, 2, 3])`,
          codeCaption: "用 IO.inspect 观察表达式的值"
        },
        {
          title: "第 2 章 · 环境与第一个程序",
          body: [
            "安装 Elixir 后，可以用 elixir -v 确认版本，用 iex 进入交互式 shell，边写边看结果。脚本文件通常以 .exs 为扩展名，直接用 elixir hello.exs 运行，不需要先编译。",
            "新建 hello.exs，用 IO.puts 输出一行文本。Elixir 的注释以井号开头，行尾不需要分号。变量名用小写字母加下划线，函数与模块名也有各自的命名约定。",
            "字符串插值写作井号加大括号，可以在字符串里嵌入表达式的结果。IO.puts 会自动换行，而 IO.write 不会。掌握这几个基础操作，就能开始写代码并观察结果了。"
          ],
          code: `# hello.exs —— 用 elixir hello.exs 运行
IO.puts("Hello, LangRings!")
name = "José"
IO.puts("你好，#{name}！")
IO.puts("1 + 2 = #{1 + 2}")

# IO.write 不自动换行
IO.write("这一行不换行")
IO.puts("接上一行")`,
          codeCaption: "第一个 Elixir 脚本",
          keyPoints: [
            "用 elixir 命令运行 .exs 脚本，用 iex 交互式练习。",
            "井号开头是注释，语句末尾不需要分号。",
            "IO.puts 自动换行，IO.write 不换行。",
            "字符串插值写作井号加大括号，可嵌入表达式。"
          ]
        },
        {
          title: "第 3 章 · 基本数据类型",
          body: [
            "Elixir 的常见基本类型有整数、浮点数、布尔值、原子、字符串与 nil。整数任意精度，浮点数用小数点表示。布尔值 true 和 false 本质上也是原子，nil 表示空值。",
            "原子以冒号开头，如 :ok 和 :error，常用来表示状态或标签，比较时非常高效。字符串用双引号创建，底层是 UTF-8 编码的二进制，可以用 is_binary 判断。",
            "用 is_integer、is_float、is_atom、is_boolean 等函数可以检查类型。Elixir 是动态类型语言，变量的类型随赋值的值而定，但值本身一旦创建就不可变。"
          ],
          code: `IO.inspect(42)
IO.inspect(3.14159)
IO.inspect(true)
IO.inspect(nil)
IO.inspect(:ok)
IO.inspect("hello")

IO.inspect(is_integer(42))
IO.inspect(is_float(3.14))
IO.inspect(is_atom(:ok))
IO.inspect(is_binary("hello"))`,
          codeCaption: "基本数据类型与类型判断",
          keyPoints: [
            "整数、浮点数、布尔值、原子、字符串与 nil 是基本类型。",
            "原子以冒号开头，适合表示状态与标签。",
            "字符串是 UTF-8 二进制，用 is_binary 判断。",
            "变量无需声明类型，值本身不可变。"
          ]
        },
        {
          title: "第 4 章 · 运算符与模式匹配",
          body: [
            "Elixir 支持加减乘除、乘方与取模等算术运算。斜杠运算符总返回浮点数，需要整数除法时用 div，取余用 rem，乘方用两个星号。比较与逻辑运算也一应俱全。",
            "等号在 Elixir 中不是赋值，而是匹配运算符。它会尝试让左右两边相等，成功时把变量绑定到对应的值。如果变量已经绑定，再次匹配就要求新值与旧值相同。",
            "用下划线可以匹配任何值但不绑定，用列表或元组模式还能一次性解构多个值。模式匹配贯穿 Elixir 的函数定义、case 分支与 with 表达式，是理解这门语言的关键。"
          ],
          code: `IO.inspect(7 / 2)
IO.inspect(div(7, 2))
IO.inspect(rem(7, 3))
IO.inspect(2 ** 10)
IO.inspect(5 > 3 and 2 < 4)
IO.inspect(not false)

x = 1
{x, y} = {1, 2}
IO.inspect(x)
IO.inspect(y)

[first | rest] = [1, 2, 3]
IO.inspect(first)
IO.inspect(rest)`,
          codeCaption: "运算符与等号匹配",
          keyPoints: [
            "斜杠运算返回浮点数，整数除法用 div，取余用 rem。",
            "等号是匹配运算符，会让左右两边尝试匹配。",
            "下划线可忽略值，元组与列表模式可一次性解构。",
            "模式匹配是 Elixir 代码组织的核心思想。"
          ]
        },
        {
          title: "第 5 章 · 函数与守卫",
          body: [
            "函数必须定义在模块里，用 def 定义公有函数，用 defp 定义私有函数。简短函数可以用逗号加 do: 的写法，多行函数则用 do ... end 块。函数名通常用小写字母加下划线。",
            "Elixir 允许对同一个函数定义多个子句，调用时按书写顺序尝试匹配。配合守卫 when 可以限定匹配条件，例如负数与正数分别处理，这让分支逻辑变得非常清晰。",
            "函数参数可以有默认值，用两个反斜杠加默认值表示。调用函数时省略对应参数即可使用默认值。函数还能多重定义以支持不同参数个数，这些能力让接口设计更加灵活。"
          ],
          code: `defmodule MathUtil do
  def square(x), do: x * x

  def abs(x) when x < 0, do: -x
  def abs(x), do: x

  def add(a, b \\\\ 0), do: a + b
end

IO.inspect(MathUtil.square(5))
IO.inspect(MathUtil.abs(-3))
IO.inspect(MathUtil.abs(7))
IO.inspect(MathUtil.add(3))
IO.inspect(MathUtil.add(3, 4))`,
          codeCaption: "模块中的函数、多子句与守卫",
          keyPoints: [
            "def 定义公有函数，defp 定义私有函数。",
            "同一函数可定义多个子句，按顺序匹配。",
            "when 守卫可限定匹配条件，让分支更清晰。",
            "参数默认值用两个反斜杠表示，调用时可省略。"
          ]
        },
        {
          title: "第 6 章 · 条件与分支",
          body: [
            "Elixir 提供 if、unless、case、cond 与 with 等条件结构。if 和 unless 适合简单二选一，写法可以用关键字形式，也可以用 do ... end 块，条件为真时执行 then 分支。",
            "case 对一个表达式做模式匹配，用箭头列出各个分支，下划线兜底。cond 则从多个条件中选第一个为真的分支，适合没有统一匹配对象、需要逐个判断的场景。",
            "with 用于串联一系列可能失败的操作，只有全部匹配成功才执行 do 块，否则把失败值交给 else 分支处理。它是 Elixir 中组织复杂错误处理的常用工具。"
          ],
          code: `score = 85

label = if score >= 60, do: "及格", else: "不及格"
IO.puts(label)

grade = case score do
  n when n >= 90 -> "优秀"
  n when n >= 60 -> "及格"
  _ -> "不及格"
end
IO.puts(grade)

cond do
  score >= 90 -> IO.puts("等级 A")
  score >= 60 -> IO.puts("等级 B")
  true -> IO.puts("等级 C")
end`,
          codeCaption: "if、case 与 cond",
          keyPoints: [
            "if 与 unless 适合简单二选一，支持关键字写法。",
            "case 按模式匹配选择分支，下划线用于兜底。",
            "cond 选择第一个为真的条件，适合多重判断。",
            "with 串联可能失败的操作，交给 else 处理失败。"
          ]
        },
        {
          title: "第 7 章 · 列表与元组",
          body: [
            "列表用方括号表示，可以存放任意类型的值。列表底层是链表，访问头部很快，随机访问较慢。用竖线可以把列表拆成头与尾，也可以把一个值接到列表前面构造新列表。",
            "元组用花括号表示，是连续存储的有序集合，按索引访问很快，但修改时会复制整个元组。关键字列表本质上是一个由二元元组组成的列表，常用来传递选项。",
            "Elixir 标准库提供了 length、hd、tl、elem、tuple_size 等函数，以及 ++ 和 -- 运算符合并或剔除列表元素。理解列表与元组的不同特性，有助于写出高效代码。"
          ],
          code: `list = [1, 2, 3]
tuple = {:ok, "hello"}

IO.inspect(list)
IO.inspect(tuple)
IO.inspect([0 | list])
IO.inspect(length(list))
IO.inspect(hd(list))
IO.inspect(tl(list))
IO.inspect(elem(tuple, 1))
IO.inspect(tuple_size(tuple))
IO.inspect(list ++ [4])
IO.inspect(list -- [2])`,
          codeCaption: "列表与元组的常用操作",
          keyPoints: [
            "列表底层是链表，擅长顺序遍历与头部操作。",
            "元组按索引连续存储，随机访问快，修改会复制。",
            "竖线可拆分或构造列表，++ 与 -- 合并或剔除元素。",
            "length、hd、tl、elem 是常用的基础函数。"
          ]
        },
        {
          title: "第 8 章 · 映射与关键字列表",
          body: [
            "映射（Map）是键值对的集合，用百分号加大括号创建。键可以是任何类型，但日常最常用原子作键，此时可以写成 name: 这样的简写形式。取值用方括号加键名或点号。",
            "Map 模块提供 get、put、delete、keys、values 等函数。更新已有键时可以用更新语法，它要求被更新的键必须存在，能在拼写错误时尽早暴露问题。",
            "关键字列表是由二元元组构成的列表，键必须是原子且可以有重复。它常用于函数选项参数，因为有序且小巧；映射则更适合存储结构化数据，两者各有适用场景。"
          ],
          code: `person = %{name: "José", age: 30}
IO.inspect(person.name)
IO.inspect(person[:name])
IO.inspect(Map.get(person, :city, "未知"))

person = Map.put(person, :city, "Tokyo")
person = %{person | age: 31}
IO.inspect(person)

opts = [color: "red", size: 10]
IO.inspect(Keyword.get(opts, :color))
IO.inspect(Keyword.fetch!(opts, :size))
IO.inspect(Keyword.keys(opts))`,
          codeCaption: "映射与关键字列表",
          keyPoints: [
            "映射用百分号加大括号创建，原子键可写简写形式。",
            "Map.get 可设默认值，更新语法要求键必须存在。",
            "关键字列表是二元元组列表，键必须是原子。",
            "映射适合结构化数据，关键字列表适合选项参数。"
          ]
        },
        {
          title: "第 9 章 · 枚举与管道",
          body: [
            "Enum 模块是处理集合的瑞士军刀，提供 map、filter、reduce、sort、group_by 等大量函数。它们接受一个集合和一个函数作为参数，返回新的集合或汇总结果，不会修改原数据。",
            "管道运算符把左边表达式的结果作为右边函数的第一个参数传进去。连续的变换可以写成一条流水线，从上到下阅读，比层层嵌套的函数调用清晰得多。",
            "捕获运算符可以把函数简写为井号加括号加序号的形式，例如把乘二写成对第一个参数的运算。管道、Enum 与捕获运算符配合使用，是 Elixir 最有代表性的数据处理的写法。"
          ],
          code: `[1, 2, 3, 4, 5]
|> Enum.map(&(&1 * &1))
|> Enum.filter(&(&1 > 5))
|> Enum.sum()
|> IO.inspect()

total = Enum.reduce([1, 2, 3, 4], 0, fn x, acc -> acc + x end)
IO.inspect(total)

IO.inspect(Enum.sort([3, 1, 2]))
IO.inspect(Enum.group_by([1, 2, 3, 4], &rem(&1, 2)))`,
          codeCaption: "Enum 与管道组成数据流水线",
          keyPoints: [
            "Enum 提供 map、filter、reduce 等丰富函数。",
            "管道把左侧结果作为右侧函数的第一个参数。",
            "捕获运算符可简写匿名函数，如 &(&1 * 2)。",
            "Enum 函数返回新值，不会修改原始数据。"
          ]
        },
        {
          title: "第 10 章 · 字符串与字符列表",
          body: [
            "Elixir 的字符串是 UTF-8 编码的二进制，用双引号创建，可以用 String 模块处理。String.length 按字素簇计数，能正确处理中文等字符，区别于按字节计算的 byte_size。",
            "常用的字符串函数有 upcase、downcase、trim、split、replace、contains? 与 slice 等。它们都返回新字符串，因为 Elixir 中的数据不可变。字符串可以用尖括号连接。",
            "字符列表是单引号括起来的整数列表，每个元素是字符的码点，主要用于与 Erlang 老代码互操作。用 String.to_charlist 和 List.to_string 可以在两者之间转换。"
          ],
          code: `s = "Hello, LangRings!"
IO.puts(String.upcase(s))
IO.puts(String.downcase(s))
IO.inspect(String.length("你好世界"))
IO.inspect(byte_size("你好世界"))
IO.inspect(String.split("a,b,c", ","))
IO.puts(String.replace("foo", "o", "0"))
IO.puts(String.trim("  hi  "))
IO.inspect(String.contains?(s, "Lang"))
IO.inspect(String.to_charlist("abc"))
IO.puts(List.to_string([104, 105]))`,
          codeCaption: "String 模块与字符列表",
          keyPoints: [
            "字符串是 UTF-8 二进制，字符串函数都返回新值。",
            "String.length 按字符计数，byte_size 按字节计数。",
            "split、replace、trim 是常用字符串操作。",
            "字符列表是码点列表，用于与 Erlang 代码互操作。"
          ]
        },
        {
          title: "第 11 章 · 模块与属性",
          body: [
            "模块用 defmodule 定义，是函数与数据结构的组织单位。模块名以大写字母开头，通常用点号分层，例如 MyApp.Utils。文件名与模块名不必一致，但保持一致的命名便于维护。",
            "模块属性用艾特符号定义，例如 @moduledoc 写模块文档，@doc 写函数文档。属性可以在编译时作为常量使用，也可以积累注解信息，是 Elixir 元编程的重要基础。",
            "ExDoc 工具可以读取这些文档注释生成网页文档，在 iex 中也能用 h 帮助函数查看函数说明。良好的模块划分与文档习惯，会让大型项目的代码更清晰，也让文档工具给出更好的提示。"
          ],
          code: `defmodule Circle do
  @moduledoc "圆的计算工具"
  @pi 3.14159

  @doc "计算面积"
  def area(r), do: @pi * r * r

  @doc "计算周长"
  def perimeter(r), do: 2 * @pi * r
end

IO.inspect(Circle.area(2))
IO.inspect(Circle.perimeter(2))
IO.inspect(Circle.__info__(:attributes))`,
          codeCaption: "模块、文档属性与常量属性",
          keyPoints: [
            "defmodule 定义模块，模块名用点号分层。",
            "@moduledoc 与 @doc 为模块和函数添加文档。",
            "模块属性可作为编译期常量使用。",
            "ExDoc 能根据文档属性生成项目文档。"
          ]
        },
        {
          title: "第 12 章 · 递归与高阶函数",
          body: [
            "因为数据不可变且没有传统循环，Elixir 常用递归处理重复任务。递归函数需要明确的终止条件，每次调用处理一部分数据，再把剩余部分交给自己，这与列表的头尾结构天然契合。",
            "匿名函数用 fn ... end 定义，用点号加括号调用，例如 f.(1)。捕获运算符能把已有函数转成可传递的值。把函数作为参数或返回值，这样的函数称为高阶函数。",
            "Enum.reduce 把集合归约为单个值，是递归的常用替代。尾递归写法能让虚拟机优化调用栈，避免深递归导致栈溢出，编写递归时要有意识地让最后一步是递归调用。"
          ],
          code: `defmodule Factorial do
  def of(0), do: 1
  def of(n) when n > 0, do: n * of(n - 1)
end

IO.inspect(Factorial.of(6))

add = fn a, b -> a + b end
IO.inspect(add.(3, 4))

[1, 2, 3]
|> Enum.map(&(&1 * 2))
|> IO.inspect()

[1, 2, 3]
|> Enum.reduce(0, add)
|> IO.inspect()`,
          codeCaption: "递归、匿名函数与高阶函数",
          keyPoints: [
            "递归需要终止条件，与列表头尾结构天然契合。",
            "匿名函数用 fn 定义，用点号加括号调用。",
            "接收函数为参数的函数称为高阶函数。",
            "尾递归可被虚拟机优化，避免栈溢出。"
          ]
        },
        {
          title: "第 13 章 · 结构体与协议",
          body: [
            "结构体是映射之上的一层约定，用 defstruct 定义字段与默认值，用百分号加模块名创建。结构体保证字段集合固定，访问不存在的字段会在编译期报错，适合描述领域模型。",
            "结构体的更新同样使用更新语法，但字段必须已定义。与普通映射不同，结构体不参与字典式协议，除非显式实现，这让数据在函数边界处更明确、更可靠。",
            "协议定义了一组函数，不同类型可以分别实现，类似其他语言的接口。defprotocol 定义协议，defimpl 为具体类型实现。Elixir 标准库的 String.Chars 与 Inspect 都是协议。"
          ],
          code: `defmodule User do
  defstruct name: "匿名", age: 0
end

u = %User{name: "小红", age: 20}
IO.inspect(u)
IO.inspect(u.name)
u = %{u | age: 21}
IO.inspect(u)

defprotocol Area do
  def area(shape)
end

defimpl Area, for: Map do
  def area(%{width: w, height: h}), do: w * h
end

IO.inspect(Area.area(%{width: 3, height: 4}))`,
          codeCaption: "结构体定义与协议实现",
          keyPoints: [
            "defstruct 定义结构体，用百分号加模块名创建。",
            "结构体字段固定，拼写错误会在编译期暴露。",
            "协议定义函数契约，defimpl 为类型提供实现。",
            "String.Chars 与 Inspect 是标准库中的协议。"
          ]
        },
        {
          title: "第 14 章 · 并发与消息传递",
          body: [
            "Elixir 的并发建立在 BEAM 的轻量级进程之上，这些进程由虚拟机调度，创建成本极低，一台机器同时运行数十万个也不稀奇。进程之间不共享内存，只通过发送消息通信。",
            "spawn 创建一个新进程，send 发送消息，receive 接收消息。每个进程都有自己的邮箱，消息按到达顺序处理。这种隔离模型让并发程序更少出现竞态条件，也更容易推理。",
            "Task 模块封装了一次性异步任务，用 async 启动、await 等待结果。GenServer 则是通用服务器行为，用一组回调管理状态与消息，是构建长期运行服务的基础抽象。"
          ],
          code: `pid = spawn(fn ->
  receive do
    {:hello, from} -> send(from, :world)
  end
end)

send(pid, {:hello, self()})

receive do
  msg -> IO.inspect(msg)
after
  1000 -> IO.puts("等待超时")
end

task = Task.async(fn -> 1 + 2 end)
IO.inspect(Task.await(task))`,
          codeCaption: "spawn、消息传递与 Task",
          keyPoints: [
            "BEAM 进程轻量，由虚拟机调度，不共享内存。",
            "spawn 创建进程，send 与 receive 完成通信。",
            "每个进程有独立邮箱，消息按顺序处理。",
            "Task 封装异步任务，GenServer 管理长期状态。"
          ]
        },
        {
          title: "第 15 章 · 异常处理与生态",
          body: [
            "Elixir 用 try/rescue 处理异常，raise 抛出一个运行时异常。由于函数式风格更倾向让错误显式地体现在返回值中，日常代码更常用 {:ok, value} 与 {:error, reason} 这样的元组约定。",
            "with 表达式配合模式匹配，能把一连串返回标签元组的操作串起来，只在全部成功时继续，失败时进入 else 分支统一处理。这让错误路径清晰且不易遗漏。",
            "生态方面，Mix 是构建工具，Hex 是包仓库，ExUnit 是测试框架，Phoenix 与 LiveView 负责 Web 与实时界面，Nx 则面向数值计算与机器学习。建议先练熟 Enum 与管道，再深入并发。"
          ],
          code: `try do
  raise "示例异常"
rescue
  e in RuntimeError -> IO.puts("捕获异常：#{e.message}")
end

result = with {:ok, n} <- Map.fetch(%{a: 21}, :a) do
  n * 2
else
  :error -> 0
end
IO.inspect(result)

case Integer.parse("3.14") do
  {n, _rest} -> IO.inspect(n)
  :error -> IO.puts("不是数字")
end`,
          codeCaption: "异常处理、with 与标签元组",
          keyPoints: [
            "try/rescue 处理异常，raise 抛出运行时异常。",
            "常用 {:ok, value} 与 {:error, reason} 表达结果。",
            "with 串联成功路径，else 统一处理失败。",
            "Mix、Hex、ExUnit、Phoenix 构成主要生态。"
          ]
        }
      ]
    }
  ]
});

/* --- languages/erlang.js --- */
/* Erlang · 语言档案（已校准）
   依据：Erlang 官方历史、Ericsson 技术报告、OTP 发布记录
   关键事实：1986 年由 Joe Armstrong、Robert Virding、Mike Williams 在 Ericsson 内部创造；
   1991 年对外开源；1996 年 OTP 框架发布；2019 年 OTP 22；2024 年 OTP 27。
   为电信行业设计的并发容错语言，Actor 模型的经典代表。*/
LANG_REGISTRY.push({
  id: "erlang",
  name: "Erlang",
  zhName: "爱立信并发语言",
  born: 1986,
  creator: "Joe Armstrong / Robert Virding / Mike Williams（Ericsson）",
  color: "#a90533",
  paradigm: "函数式 / 并发 / 容错 / Actor 模型",
  tagline: "为电信系统而生的并发容错语言，用轻量级进程与消息传递构建永不停机的服务。",
  flagship: false,

  rings: [
    {
      year: 1986,
      version: "Erlang 内部版本",
      title: "在 Ericsson 诞生",
      desc: "Joe Armstrong、Robert Virding 与 Mike Williams 在 Ericsson 创造出 Erlang，目标是解决电信设备中对高并发、热升级与极高可靠性的严苛需求。"
    },
    {
      year: 1991,
      version: "Erlang 0.9",
      title: "对外发布",
      desc: "Erlang 对外公开并走向开源，独特的函数式语法、轻量级进程与消息传递机制开始被外部开发者认识，逐渐积累起最早的社区。"
    },
    {
      year: 1996,
      version: "OTP 1.0",
      title: "OTP 框架发布",
      desc: "Open Telecom Platform（OTP）框架发布，提供 GenServer、Supervisor 等标准行为模式与监督树，让构建容错系统的最佳实践变得可复用。"
    },
    {
      year: 2008,
      version: "OTP R12",
      title: "迈入多核时代",
      desc: "OTP 引入对称多处理支持，Erlang 调度器能够充分利用多核 CPU，让这门为并发而生的语言在硬件多核化浪潮中继续保持优势。"
    },
    {
      year: 2014,
      version: "OTP 17",
      title: "引入 Map 类型",
      desc: "OTP 17 发布，带来原生 Map 数据类型与更完善的映射语法，补足了长期以来记录与元组在灵活键值存储上的短板。"
    },
    {
      year: 2019,
      version: "OTP 22",
      title: "持续现代化",
      desc: "OTP 22 发布，改进编译器、网络与加密相关组件，并持续优化运行时，让老牌语言在现代基础设施上保持竞争力。"
    },
    {
      year: 2024,
      version: "OTP 27",
      title: "持续进化",
      desc: "OTP 27 发布，进一步改进文档、工具链与运行时性能。Erlang 依旧是构建高可用分布式系统的可靠选择，并支撑着大量新兴语言。"
    }
  ],

  influencedBy: ["prolog", "lisp", "ml"],
  influences: ["elixir", "go", "rust"],

  tutorials: [
    {
      id: "erlang-zero",
      title: "Erlang 零基础完整教程",
      desc: "从变量绑定与模式匹配到函数、列表、进程、OTP 行为模式与分布式，系统掌握这门为高并发与容错而生的语言。",
      level: "系统课程",
      chapters: [
        {
          title: "第 1 章 · 认识 Erlang",
          body: [
            "Erlang 于 1986 年由 Joe Armstrong、Robert Virding 与 Mike Williams 在 Ericsson 创造，最初是为了编写电信交换机的控制软件。它追求极致的可靠性与并发能力，曾支撑达到多个九的可用性目标。",
            "Erlang 是函数式语言，变量一旦绑定就不能改变，没有可变状态与共享内存。并发由轻量级进程承担，进程间只通过消息传递通信，这让程序结构清晰，也天然适合分布式部署。",
            "OTP 框架是 Erlang 的另一大支柱，其中的监督树与 GenServer 让容错系统有章可循。本教程从零起步，不要求函数式或通信行业背景，最终会带你上手 OTP 与简单并发程序。"
          ],
          keyPoints: [
            "1986 年由 Joe Armstrong 等人在 Ericsson 创造。",
            "为电信行业设计，追求高并发与极高可靠性。",
            "变量只绑定一次，进程间通过消息传递通信。",
            "OTP 框架提供监督树与 GenServer 等成熟模式。"
          ],
          code: `%% 在 erl shell 中直接输入表达式，用句点结束
1 + 2.
{ok, hello}.
[1, 2, 3].
self().`,
          codeCaption: "在 erl shell 中观察表达式",
          note: "在本教程中，代码若以模块形式给出，请用 erlc 编译后再用 erl 运行；若是 shell 表达式，则直接在 erl 提示符后输入。"
        },
        {
          title: "第 2 章 · 环境与第一个程序",
          body: [
            "安装 Erlang/OTP 后，用 erl 进入交互式 shell，用 q(). 退出。shell 中每条表达式以句点加回车结束，q(). 中的句点是语法的一部分，初学时最容易漏掉。",
            "写程序要创建 .erl 文件，用 -module 声明模块名，用 -export 声明对外函数，编译用 erlc hello.erl，运行可用 erl -noshell -s hello start -s init stop。",
            "io:format 用来格式化输出，波浪号加 s 对应字符串，波浪号加 p 打印任意 Erlang 项，波浪号加 n 表示换行。参数用列表包裹，这是 Erlang 输出的基本写法。"
          ],
          code: `-module(hello).
-export([start/0]).

start() ->
    io:format("Hello, LangRings!~n"),
    Name = "José",
    io:format("你好，~s！~n", [Name]),
    io:format("1 + 2 = ~p~n", [1 + 2]).`,
          codeCaption: "第一个 Erlang 模块",
          keyPoints: [
            "erl 进入 shell，q(). 退出，表达式以句点结束。",
            "模块用 -module 与 -export 声明，erlc 负责编译。",
            "erl -noshell -s 模块 函数 可直接运行程序。",
            "io:format 的 ~s、~p、~n 分别输出字符串、任意项与换行。"
          ]
        },
        {
          title: "第 3 章 · 数据类型与变量",
          body: [
            "Erlang 的基本类型包括整数、浮点数、原子、字符串、元组与列表。原子以小写字母开头，用来表示固定标签，如 ok 与 error；需要特殊字符时可以用单引号包起来。",
            "字符串本质上是整数列表，每个元素是字符的 Unicode 码点，因此列表操作对字符串同样适用。元组用花括号包裹，适合固定数量字段；列表用方括号，适合可变长度序列。",
            "变量以大写字母开头，如 X 或 Total。变量只能绑定一次，再次用等号匹配时要求新值与旧值相等，否则匹配失败。这种单赋值特性让 Erlang 程序没有隐藏的状态变化。"
          ],
          code: `N = 42,
Pi = 3.14159,
Flag = true,
Atom = ok,
Str = "hello",
Tuple = {x, 1},
List = [1, 2, 3],
io:format("~p ~p ~p ~p ~p ~p ~p~n", [N, Pi, Flag, Atom, Str, Tuple, List]).`,
          codeCaption: "基本类型与变量绑定",
          keyPoints: [
            "整数、浮点数、原子、字符串、元组与列表是常见类型。",
            "原子以小写字母开头，表示固定的标签或状态。",
            "字符串是整数列表，可用列表函数处理。",
            "变量大写开头且只能绑定一次，等号是匹配操作。"
          ]
        },
        {
          title: "第 4 章 · 运算符与模式匹配",
          body: [
            "Erlang 支持常见的算术、比较与逻辑运算符。除法运算符返回浮点数，整数除法用 div，取余用 rem。比较时要注意等于用双等号，严格比较用三个等号。",
            "等号是匹配运算符而不是简单赋值。左侧是模式，右侧是值，匹配成功时把模式中的变量绑定到对应的部分。若变量已绑定，则要求值与之前一致。",
            "模式可以出现在函数头、case 分支与 receive 子句中。用元组或列表模式能一次解构多个字段，用下划线可忽略不需要的值，这是 Erlang 代码最鲜明的风格。"
          ],
          code: `io:format("~p~n", [7 / 2]),
io:format("~p~n", [7 div 2]),
io:format("~p~n", [7 rem 3]),
{X, Y} = {1, 2},
io:format("X=~p Y=~p~n", [X, Y]),
[Head | Tail] = [1, 2, 3],
io:format("Head=~p Tail=~p~n", [Head, Tail]),
3 = 1 + 2,
io:format("匹配成功~n").`,
          codeCaption: "运算符与模式匹配",
          keyPoints: [
            "斜杠返回浮点数，整数除法用 div，取余用 rem。",
            "等号是匹配运算符，左侧是模式，右侧是值。",
            "下划线可忽略值，元组与列表模式可解构数据。",
            "模式匹配广泛用于函数头、case 与 receive。"
          ]
        },
        {
          title: "第 5 章 · 列表与元组",
          body: [
            "列表由方括号表示，底层是链表，头部访问与递归处理都很高效。用竖线可以把列表拆成头与尾，也可以把元素接到列表前面构造新列表，这是处理列表的基本手法。",
            "元组由花括号表示，元素连续存放，按索引访问很快，常用作固定结构的小型记录。element 取指定位置元素，tuple_size 取元组大小，setelement 返回更新后的新元组。",
            "lists 模块提供了大量列表函数：append 或双加号拼接、seq 生成区间、reverse 反转、nth 按序取值、flatten 展平嵌套列表。掌握它们能大幅减少手写递归。"
          ],
          code: `L = [1, 2, 3],
T = {ok, "hello"},
io:format("~p~n", [L ++ [4]]),
io:format("~p~n", [L -- [2]]),
io:format("~p~n", [hd(L)]),
io:format("~p~n", [tl(L)]),
io:format("~p~n", [length(L)]),
io:format("~p~n", [lists:seq(1, 5)]),
io:format("~p~n", [element(2, T)]),
io:format("~p~n", [tuple_size(T)]).`,
          codeCaption: "列表与元组的常用操作",
          keyPoints: [
            "列表底层是链表，用竖线拆分或构造头尾。",
            "元组按索引连续存储，适合固定字段结构。",
            "双加号拼接列表，双减号剔除元素。",
            "lists 模块提供 seq、reverse、flatten 等实用函数。"
          ]
        },
        {
          title: "第 6 章 · 模块与函数",
          body: [
            "Erlang 代码组织在模块中，文件名与模块名必须一致。每个模块用 -module 声明名称，用 -export 列出对外可见的函数及其参数个数，例如 foo/1 表示一个参数的函数。",
            "函数由若干子句构成，子句之间用分号隔开，最后一个子句用句点结束。调用时按书写顺序匹配第一个成功的子句，因此更特殊的模式要写在更通用的模式之前。",
            "守卫用 when 关键字附加在函数头，可以比较数值或检查类型。私有函数不需要导出，只能在模块内部调用。同一模块内的函数之间用逗号分隔定义，互不共享可变状态。"
          ],
          code: `-module(math_util).
-export([square/1, my_abs/1, add/2]).

square(X) ->
    X * X.

my_abs(X) when X < 0 ->
    -X;
my_abs(X) ->
    X.

add(A, B) ->
    A + B.`,
          codeCaption: "模块、函数子句与守卫",
          keyPoints: [
            "文件名与 -module 声明的模块名必须一致。",
            "-export 列出对外函数及参数个数，如 add/2。",
            "函数子句用分号隔开，按顺序匹配第一个成功者。",
            "when 守卫可附加额外的匹配条件。"
          ]
        },
        {
          title: "第 7 章 · 条件分支",
          body: [
            "Erlang 用 case、if 与函数子句实现分支。case 对一个表达式进行模式匹配，每个分支是一个模式加箭头，末尾可用下划线兜底。分支之间用分号，整体以 end 结束。",
            "if 由一系列守卫组成，选择第一个为真的分支，所有守卫都为假时会抛异常，因此通常写一个 true 分支作为兜底。if 更适合基于数值范围判断的场景。",
            "函数子句本身就是一种分支方式，很多情况下比 case 更简洁。由于模式匹配可以深入元组与列表内部，Erlang 的分支代码往往在解构数据的同时完成判断。"
          ],
          code: `-module(grades).
-export([grade/1, describe/1]).

grade(Score) when Score >= 90 ->
    a;
grade(Score) when Score >= 60 ->
    b;
grade(_) ->
    c.

describe(X) ->
    case X of
        {ok, Value} -> {got, Value};
        error -> failed;
        Other -> {other, Other}
    end.`,
          codeCaption: "函数子句与 case 分支",
          keyPoints: [
            "case 对表达式做模式匹配，下划线用于兜底。",
            "分支之间用分号，整个 case 以 end 结束。",
            "if 选择第一个守卫为真的分支，常设 true 兜底。",
            "函数子句常比 case 更简洁，是常用的分支方式。"
          ]
        },
        {
          title: "第 8 章 · 递归与尾递归",
          body: [
            "Erlang 没有可变变量与传统循环，重复任务靠递归完成。递归函数先写终止条件，再写递推关系，每个子句处理一部分数据，这与列表的头尾结构配合得非常自然。",
            "普通递归会在调用栈上累积未完成的运算，数据很大时可能消耗大量内存。尾递归则把中间结果作为参数传给下一次调用，虚拟机可以复用栈帧，实现常量空间的循环。",
            "编写尾递归的要点是让递归调用成为函数体的最后一个动作，并用一个累加器参数保存中间结果。lists:foldl 等库函数背后正是这种模式，是 Erlang 的常用优化手段。"
          ],
          code: `-module(factorial).
-export([of/1, tail/1]).

of(0) ->
    1;
of(N) when N > 0 ->
    N * of(N - 1).

tail(N) ->
    tail(N, 1).

tail(0, Acc) ->
    Acc;
tail(N, Acc) when N > 0 ->
    tail(N - 1, Acc * N).`,
          codeCaption: "普通递归与尾递归阶乘",
          keyPoints: [
            "Erlang 用递归代替传统循环，必须有终止条件。",
            "普通递归会累积调用栈，深递归可能耗尽内存。",
            "尾递归把中间结果放进累加器，可被虚拟机优化。",
            "递归调用是函数体最后一步时才算尾递归。"
          ]
        },
        {
          title: "第 9 章 · 高阶函数与列表处理",
          body: [
            "fun 用来定义匿名函数，可以以变量形式传递。它用 end 结束，参数写在 fun 之后的括号里。高阶函数就是接收函数作为参数或返回函数的函数，Erlang 的列表处理大量采用这种风格。",
            "lists:map 对列表每个元素应用函数并返回新列表，lists:filter 保留满足条件的元素，lists:foldl 从左到右把列表归约为一个值。这三者覆盖了绝大多数日常数据处理需求。",
            "列表推导也是一种简洁的数据生成方式，用方括号加竖线描述元素与生成器，还能附加过滤条件。它比手写递归更短，也让数据变换的意图一目了然。"
          ],
          code: `-module(list_demo).
-export([main/0]).

main() ->
    Double = fun(X) -> X * 2 end,
    io:format("~p~n", [lists:map(Double, [1, 2, 3])]),
    Even = fun(X) -> X rem 2 =:= 0 end,
    io:format("~p~n", [lists:filter(Even, [1, 2, 3, 4])]),
    io:format("~p~n", [lists:foldl(fun(X, Acc) -> Acc + X end, 0, [1, 2, 3, 4])]),
    io:format("~p~n", [X * X || X <- [1, 2, 3, 4], X rem 2 =:= 0]).`,
          codeCaption: "fun、map、filter、foldl 与列表推导",
          keyPoints: [
            "fun 定义匿名函数，可作为值传递。",
            "lists:map 变换元素，lists:filter 筛选元素。",
            "lists:foldl 把列表归约为单个值。",
            "列表推导用生成器和过滤条件简洁地生成列表。"
          ]
        },
        {
          title: "第 10 章 · 字符串与二进制",
          body: [
            "Erlang 的字符串本质是整数列表，因此可以按列表方式遍历与匹配，但每个字符占一个数，存储效率不高。处理大量文本时，使用二进制更节省内存，也更贴近底层字节。",
            "二进制用双尖括号表示，双尖括号加字符串字面量可以直接创建二进制。byte_size 返回字节数，binary_to_list 与 list_to_binary 完成两者之间的转换。",
            "string 模块提供了 uppercase、lowercase、split、trim 等现代化字符串函数，能正确处理 Unicode。处理 UTF-8 文本时要注意码点与字节的区别，必要时用 unicode 模块转换。"
          ],
          code: `-module(text_demo).
-export([main/0]).

main() ->
    S = "hello",
    io:format("~p~n", [S]),
    io:format("~s~n", [string:uppercase(S)]),
    Bin = <<"hello">>,
    io:format("~p~n", [Bin]),
    io:format("~p~n", [byte_size(Bin)]),
    io:format("~p~n", [binary_to_list(Bin)]),
    io:format("~p~n", [list_to_binary("world")]).`,
          codeCaption: "字符串列表与二进制",
          keyPoints: [
            "字符串是整数列表，可用列表函数处理。",
            "二进制用双尖括号表示，存储文本更高效。",
            "byte_size 返回字节数，可转换为列表或二进制。",
            "string 模块提供 Unicode 友好的字符串函数。"
          ]
        },
        {
          title: "第 11 章 · 记录与映射",
          body: [
            "记录用 -record 定义，是元组之上的语法糖，可以有字段名与默认值。访问字段时用变量名加井号加记录名再加字段名，编译后其实就是元组索引，效率很高但字段集合固定。",
            "映射用井号加花括号创建，键与值之间用双箭头，字段不必预先声明。maps:get 按键取值，更新已有键用单箭头加冒号，要求键必须存在，能在拼写错误时及时报错。",
            "映射支持任意键类型，也能用模式匹配提取字段，在需要灵活结构时比记录更合适。现代 Erlang 代码中映射已成为主流，记录则多见于老代码或需要极致性能的场景。"
          ],
          code: `-module(data_demo).
-export([main/0]).

-record(user, {name = "匿名", age = 0}).

main() ->
    U = #user{name = "小红", age = 20},
    io:format("~p~n", [U]),
    io:format("~s~n", [U#user.name]),
    M = #{name => "小明", age => 21},
    io:format("~p~n", [maps:get(name, M)]),
    M2 = M#{age := 22},
    io:format("~p~n", [M2]).`,
          codeCaption: "记录与映射的定义和使用",
          keyPoints: [
            "记录用 -record 定义，字段固定且可设默认值。",
            "映射用井号加花括号创建，键可以是任意类型。",
            "maps:get 取值，单箭头加冒号可更新已有键。",
            "映射更灵活，是现代 Erlang 的常用数据结构。"
          ]
        },
        {
          title: "第 12 章 · 进程与消息传递",
          body: [
            "Erlang 的进程由虚拟机管理，不依赖操作系统线程，创建和切换的开销极小。每个进程拥有独立堆与邮箱，进程之间不共享内存，唯一通信方式是发送消息。",
            "spawn 创建新进程并返回一个进程标识符。感叹号是发送操作符，把消息放入对方邮箱。receive 从自己的邮箱中取消息，用模式匹配挑选要处理的那一封。",
            "receive 可以带 after 子句设置超时，避免永久等待。消息模式能解构元组，配合自进程标识符可以实现请求与响应，这是许多 OTP 行为模式的底层基础。"
          ],
          code: `-module(process_demo).
-export([main/0]).

main() ->
    Self = self(),
    Pid = spawn(fun() ->
        receive
            {hello, From} -> From ! {world, self()}
        end
    end),
    Pid ! {hello, Self},
    receive
        {world, Sender} -> io:format("收到来自 ~p 的消息~n", [Sender])
    after 1000 ->
        io:format("等待超时~n")
    end.`,
          codeCaption: "spawn、消息发送与接收",
          keyPoints: [
            "Erlang 进程轻量，由虚拟机调度，不共享内存。",
            "spawn 创建进程，感叹号发送消息。",
            "receive 用模式匹配从邮箱取消息。",
            "after 子句设置超时，避免无限等待。"
          ]
        },
        {
          title: "第 13 章 · 错误处理与容错",
          body: [
            "Erlang 把错误分为 error、exit 与 throw 三类。try ... of ... catch ... after ... end 可以捕获异常，catch 中写明异常类别与原因的模式，after 中的清理代码总会被执行。",
            "Erlang 的容错哲学是「让它崩溃」：进程出错后立即退出，由监督者负责重启。监督进程通过 link 或 monitor 感知子进程退出，并按预设策略恢复，而不是在出错处层层捕获。",
            "监督树把这些关系组织成层级结构，配合重启策略与强度设置，系统可以自动从局部故障中恢复。这种设计让 Erlang 系统长时间运行仍然稳定，是 OTP 的核心价值。"
          ],
          code: `-module(error_demo).
-export([main/0]).

main() ->
    try safe_div(10, 0) of
        Value -> io:format("结果：~p~n", [Value])
    catch
        error:badarith -> io:format("除数不能为零~n")
    end,
    spawn(fun() -> exit(normal) end),
    io:format("主进程继续运行~n").

safe_div(A, B) ->
    A / B.`,
          codeCaption: "try/catch 与进程崩溃隔离",
          keyPoints: [
            "异常分为 error、exit 与 throw，try/catch 可捕获。",
            "after 中的清理代码无论是否异常都会执行。",
            "Erlang 主张让出错进程崩溃，由监督者重启。",
            "监督树是构建高可用系统的核心机制。"
          ]
        },
        {
          title: "第 14 章 · OTP 与 GenServer",
          body: [
            "OTP 是 Open Telecom Platform 的缩写，是随 Erlang 一起提供的一整套库与行为模式。gen_server、gen_event 与 supervisor 等行为把常见并发结构标准化，开发者只需实现回调。",
            "GenServer 代表一个长期运行、持有状态的服务进程。实现时要导出 start_link 与若干回调：init 初始化状态，handle_call 处理同步请求，handle_cast 处理异步消息。",
            "返回值里的状态会传给下一次回调，从而在不使用可变变量的前提下保存状态。配合监督树，GenServer 崩溃后会自动重启，业务代码因此可以把精力集中在逻辑本身。"
          ],
          code: `-module(counter).
-behaviour(gen_server).
-export([start_link/0, inc/0, value/0]).
-export([init/1, handle_call/3, handle_cast/2, handle_info/2,
         terminate/2, code_change/3]).

start_link() ->
    gen_server:start_link({local, ?MODULE}, ?MODULE, [], []).

inc() ->
    gen_server:call(?MODULE, inc).

value() ->
    gen_server:call(?MODULE, value).

init([]) ->
    {ok, 0}.

handle_call(inc, _From, State) ->
    {reply, State + 1, State + 1};
handle_call(value, _From, State) ->
    {reply, State, State}.

handle_cast(_Msg, State) ->
    {noreply, State}.

handle_info(_Info, State) ->
    {noreply, State}.

terminate(_Reason, _State) ->
    ok.

code_change(_OldVsn, State, _Extra) ->
    {ok, State}.`,
          codeCaption: "一个完整的 GenServer 计数器",
          keyPoints: [
            "OTP 用行为模式标准化常见并发结构。",
            "GenServer 持有状态，通过回调处理请求。",
            "init 初始化状态，handle_call 处理同步调用。",
            "回调返回的新状态会传给下一次调用。"
          ]
        },
        {
          title: "第 15 章 · 分布式与学习路线",
          body: [
            "Erlang 生来面向分布式系统。节点是有名称的 Erlang 运行时实例，用 -sname 或 -name 启动。节点之间可以互相连接，进程无论在本地还是远程，发送消息的语法完全一致。",
            "rpc:call 可以在远程节点执行函数调用，net_adm:ping 检查节点是否可达。热代码升级允许在不停止系统的情况下替换模块，这是电信设备不间断运行需求留下的珍贵能力。",
            "生态方面，rebar3 是主流构建工具，hex 托管第三方包，Common Test 与 EUnit 负责测试，Riak 与 RabbitMQ 等知名系统验证了 Erlang 在分布式领域的实力。建议先精通模式匹配与递归，再深入 OTP。"
          ],
          code: `%% 启动命名节点：erl -sname demo
node().
%% 连接其他节点后测试连通性
net_adm:ping('other@host').
%% 在远程节点调用 erlang:node/0
rpc:call('other@host', erlang, node, []).
%% 查看当前节点上注册的进程名
registered().`,
          codeCaption: "在 shell 中体验节点与远程调用",
          keyPoints: [
            "节点是有名称的 Erlang 运行时，可用 -sname 启动。",
            "本地与远程进程的消息发送语法完全相同。",
            "rpc:call 可在远程节点执行函数调用。",
            "rebar3、hex 与 Common Test 构成主要生态。"
          ]
        }
      ]
    }
  ]
});

/* --- languages/fortran.js --- */
/* Fortran · 语言档案（已校准）
   依据：Wikipedia Fortran 时间线、科普中国、ANSI/ISO 标准记录
   关键事实：John Backus 1957 年在 IBM 推出 FORTRAN I；
   FORTRAN 66（ANSI X3.9-1966）是首个标准；
   FORTRAN 77 原计划 1977，实际 1978 年 4 月由 ANSI 正式公布（X3.9-1978）；
   Fortran 90(1991)、95(1997)、2003(ISO 2004)、2008(2010)、2018、2023。*/
LANG_REGISTRY.push({
  id: 'fortran',
  name: 'Fortran',
  zhName: '公式翻译语言',
  born: 1957,
  creator: 'John Backus / IBM',
  color: '#7c5cff',
  paradigm: '过程式 / 科学计算',
  tagline: '第一个被广泛使用的高级语言，为科学计算而生，至今仍是超算基石。',
  flagship: false,

  rings: [
    {
      year: 1957,
      version: 'FORTRAN I',
      title: '公式直接翻译',
      desc: 'John Backus 团队在 IBM 推出 FORTRAN I，让数学公式可直接写成代码，由编译器翻译为机器指令，被认为是第一个成功商用高级语言。'
    },
    {
      year: 1966,
      version: 'FORTRAN 66',
      title: '第一个标准',
      desc: 'ANSI 公布 X3.9-1966（FORTRAN 66），成为世界上最早标准化的编程语言之一，初步解决可移植性问题。'
    },
    {
      year: 1978,
      version: 'FORTRAN 77',
      title: '结构化扩展',
      desc: '原计划 1977 年发布，实际于 1978 年 4 月由 ANSI 正式公布。加入字符处理与结构化控制，成为数十年科学计算的事实标准。'
    },
    {
      year: 1991,
      version: 'Fortran 90',
      title: '现代化转型',
      desc: '引入数组整体运算、模块、派生类型、动态数组与自由源代码格式，让传统 Fortran 焕发现代气息。'
    },
    {
      year: 2004,
      version: 'Fortran 2003',
      title: '面向对象支持',
      desc: 'ISO/IEC 1539-1:2004 发布，引入面向对象、泛型、可分配多态与 C 互操作，大幅增强现代工程能力。'
    },
    {
      year: 2018,
      version: 'Fortran 2018',
      title: '并行与互操作',
      desc: '强化 coarray 并行编程、与 C 的互操作，继续巩固其在高性能计算（HPC）领域的地位。'
    },
    {
      year: 2023,
      version: 'Fortran 2023',
      title: '持续演进',
      desc: 'ISO/IEC 1539-1:2023 发布，加入简化语法、增强的数组与并行特性，是最新版本标准。'
    }
  ],

  influencedBy: ['assembly'],
  influences: ['basic', 'c', 'cobol'],

  tutorials: [
    {
      id: 'fortran-zero',
      title: 'Fortran 零基础完整教程',
      desc: '从第一行代码到数组、子程序、模块与科学计算实践，用现代 Fortran（90/2003）掌握这门超算常青语言。',
      level: '系统课程',
      chapters: [
        {
          title: '第 1 章 · 认识 Fortran',
          body: [
            'Fortran（FORmula TRANslation，公式翻译）由 John Backus 于 1957 年在 IBM 推出，是第一个被广泛使用的高级编程语言。它的诞生目标是让科学家用接近数学公式的方式写程序，而不必面对晦涩的机器码。',
            'Fortran 在科学计算、气象、航空航天、物理模拟、数值线性代数领域统治至今。顶级超级计算机的性能测试（如 LINPACK 基准）程序大量用 Fortran 编写，数组运算与编译器优化是它的强项。',
            '版本演进：FORTRAN 66（首个标准）、FORTRAN 77（1978）、Fortran 90（现代化）、95、2003（面向对象）、2008、2018、2023。本教程采用现代自由格式（.f90），而非早期的固定格式打孔卡写法。'
          ],
          keyPoints: [
            '1957 年 John Backus 在 IBM 推出，是最早成功的高级语言。',
            '长期主导科学计算与高性能计算（HPC）。',
            '现代 Fortran（90/2003+）支持数组运算、模块与面向对象。'
          ]
        },
        {
          title: '第 2 章 · 环境与第一个程序',
          body: [
            '安装 gfortran（GCC 的 Fortran 编译器），它免费且跨平台。用 gfortran --version 验证。编辑器推荐 VS Code 配合 Fortran 插件。',
            '现代 Fortran 使用自由源代码格式，源文件通常以 .f90 为扩展名。program 开始、end program 结束，print 语句输出。注释用感叹号 !。',
            '编译并运行：gfortran hello.f90 -o hello，然后 ./hello。Fortran 大小写不敏感，变量名 Hello 与 hello 是同一个。'
          ],
          code: `! hello.f90 —— 第一个 Fortran 程序
program hello
    implicit none
    print *, "Hello, LangRings!"
    print *, "1 + 2 =", 1 + 2
end program hello

! 编译：gfortran hello.f90 -o hello
! 运行：./hello`,
          codeCaption: '第一个 Fortran 程序',
          keyPoints: [
            '用 gfortran 编译 .f90 自由格式源文件。',
            'program/end program 定义主程序，print * 输出。',
            '! 是注释，Fortran 大小写不敏感。'
          ]
        },
        {
          title: '第 3 章 · 变量与基本类型',
          body: [
            'Fortran 是强类型静态语言。基本类型：integer（整数）、real（实数）、complex（复数）、logical（逻辑）、character（字符）。声明写在程序开头、可执行语句之前。',
            'implicit none 强制所有变量必须先声明——这是现代 Fortran 的最佳实践，能捕获拼写错误。没有它，以 i–n 开头的变量会被隐式当作整数，隐患很大。',
            '用 :: 声明时可带初始化，如 integer :: count = 0。参数用 parameter 定义常量。字符长度用 len，如 character(len=20) :: name。'
          ],
          code: `program types
    implicit none
    integer :: n = 42
    real :: pi = 3.14159
    complex :: z = (1.0, 2.0)
    logical :: ok = .true.
    character(len=12) :: msg = "Fortran rules"
    integer, parameter :: MAX = 100

    print *, "n =", n
    print *, "pi =", pi
    print *, "z =", z
    print *, "ok =", ok
    print *, "msg =", msg
    print *, "MAX =", MAX
end program types`,
          codeCaption: '基本数据类型与声明',
          keyPoints: [
            '五种基本类型：integer/real/complex/logical/character。',
            'implicit none 强制显式声明，是现代 Fortran 必写。',
            'parameter 定义常量，character(len=n) 定义定长字符串。'
          ]
        },
        {
          title: '第 4 章 · 运算符与表达式',
          body: [
            '算术运算符：+、-、*、/、**（乘方），优先级 ** 最高。注意 Fortran 中 ** 结合性是从右到左，2**3**2 = 2**(3**2) = 512。',
            '关系运算符有两种写法：现代写法 ==、/=、<、<=、>、>=，以及老式写法 .eq.、.ne.、.lt.、.le.、.gt.、.ge.。逻辑运算符：.and.、.or.、.not.、.eqv.、.neqv.。',
            '混合类型运算会按规则转换，但要注意整数除法：7/2 = 3（截断），要得到 3.5 需写成 7.0/2.0。这是初学者最常踩的坑。'
          ],
          code: `program ops
    implicit none
    print *, "2**10 =", 2**10
    print *, "2**3**2 =", 2**3**2      ! 512，右结合
    print *, "7/2 =", 7/2              ! 整数除法：3
    print *, "7.0/2.0 =", 7.0/2.0      ! 实数除法：3.5
    print *, "5 > 3 =", 5 > 3
    print *, ".true. .and. .false. =", .true. .and. .false.
end program ops`,
          codeCaption: '运算符与表达式',
          keyPoints: [
            '** 是乘方且右结合；整数除法会截断。',
            '关系/逻辑运算符有符号与点号两种写法。',
            '想要实数结果，操作数至少要有一个写成实数。'
          ]
        },
        {
          title: '第 5 章 · 输入与输出',
          body: [
            'print *, 是最简单的输出（列表导向输出），write(*,*) 更通用。read(*,*) 从键盘读取输入。星号 * 表示默认格式。',
            '格式化输出用 write 加格式串，如 write(*,"(F8.2)") x 表示用 8 位宽度、2 位小数的实数格式输出。格式控制能精确对齐表格数据。',
            'do 循环配合 write 可以打印整齐的表格。格式描述符：I（整数）、F（实数定点）、E（科学计数）、A（字符）、X（空格）。'
          ],
          code: `program io
    implicit none
    integer :: age
    real :: score
    print *, "请输入年龄和分数："
    read *, age, score
    print *, "你输入的是：", age, score

    ! 格式化输出
    write(*,"(A, I3)") "年龄:", age
    write(*,"(A, F6.2)") "分数:", score
    write(*,"(F8.3, 2X, E12.4)") 3.14159, 12345.0
end program io`,
          codeCaption: '输入输出与格式化',
          keyPoints: [
            'print */write(*,*) 列表导向输出，read(*,*) 读取输入。',
            '格式描述符 I/F/E/A/X 控制精确排版。',
            'F8.2 表示宽度 8、小数 2 位的实数格式。'
          ]
        },
        {
          title: '第 6 章 · 选择结构',
          body: [
            'if 语句支持单行与块两种形式。块形式：if (条件) then ... else if (条件) then ... else ... end if。逻辑值 .true. 时执行对应分支。',
            'select case 适合多分支选择：select case (变量)，各 case 列出取值或范围，case default 处理其余。它比长串 else if 更清晰。',
            'Fortran 的条件是表达式而非 goto 组合，配合块结构可读性好。注意 then 前不要漏写，end if 要配对。'
          ],
          code: `program choice
    implicit none
    integer :: score
    print *, "输入分数："
    read *, score

    if (score >= 90) then
        print *, "优秀"
    else if (score >= 60) then
        print *, "及格"
    else
        print *, "不及格"
    end if

    select case (score / 10)
    case (10, 9)
        print *, "A 等级"
    case (8, 7)
        print *, "B 等级"
    case (6)
        print *, "C 等级"
    case default
        print *, "D 等级"
    end select
end program choice`,
          codeCaption: 'if 与 select case',
          keyPoints: [
            '块 if 以 end if 结束，else if 实现多分支。',
            'select case 适合离散值/范围的多路选择。',
            'case default 处理未匹配的情况。'
          ]
        },
        {
          title: '第 7 章 · 循环结构',
          body: [
            'Fortran 有三种循环：do 计数循环、do while 条件循环、以及无限 do 配合 exit。计数循环 do i = 开始, 结束, 步长，end do 结束；步长省略默认为 1。',
            'do while (条件) 在条件为真时反复执行。循环内可用 exit 跳出、cycle 跳过本次，类似其他语言的 break 与 continue。',
            '带标签的 do 可以控制嵌套循环的退出。理解循环变量的作用域与循环后的值（循环结束通常是终值+步长）对数值算法很重要。'
          ],
          code: `program loops
    implicit none
    integer :: i, s = 0

    ! 计数循环：1 到 10 求和
    do i = 1, 10
        s = s + i
    end do
    print *, "1..10 和 =", s          ! 55

    ! 带步长：1,3,5,7,9
    do i = 1, 10, 2
        print *, i
    end do

    ! do while
    i = 1
    do while (i <= 5)
        print *, "i =", i
        i = i + 1
    end do

    ! exit 与 cycle
    do i = 1, 10
        if (mod(i,2) == 0) cycle      ! 跳过偶数
        if (i > 7) exit               ! 提前退出
        print *, "奇数:", i
    end do
end program loops`,
          codeCaption: 'do / do while / exit / cycle',
          keyPoints: [
            'do i = start, end, step 是计数循环，end do 结束。',
            'do while 在条件为真时循环；exit 跳出，cycle 跳过本次。',
            '步长默认为 1，mod 可取余。'
          ]
        },
        {
          title: '第 8 章 · 数组（Fortran 的强项）',
          body: [
            '数组是 Fortran 的核心优势。声明：integer :: a(10) 表示 10 个元素的数组，下标默认从 1 开始（不像 C 从 0 开始）。可自定义下界：integer :: b(0:9)。',
            'Fortran 支持数组整体运算（这是它领先时代的能力）：a = b + c 直接对整段数组逐元素相加，无需手写循环。切片 a(1:5) 取子数组，a(::2) 隔一个取一个。',
            '多维数组 integer :: m(3,4) 按列优先存储（与 C 的行优先相反）。注意 Fortran 列优先：内存中第一维变化最快，处理大型矩阵时要考虑缓存局部性。'
          ],
          code: `program arrays
    implicit none
    integer :: a(5) = [1, 2, 3, 4, 5]
    integer :: b(5), c(5)
    integer :: m(2,3)
    integer :: i, j

    b = [10, 20, 30, 40, 50]
    c = a + b                    ! 数组整体相加
    print *, "c =", c            ! 11 22 33 44 55

    print *, "a(2:4) =", a(2:4)   ! 切片：2 3 4
    print *, "a(::2) =", a(::2)   ! 步长切片：1 3 5

    ! 二维数组（列优先）
    do j = 1, 3
        do i = 1, 2
            m(i,j) = i*10 + j
        end do
    end do
    print *, "m =", m

    print *, "sum =", sum(a), " max =", maxval(a)
end program arrays`,
          codeCaption: '数组整体运算与切片',
          keyPoints: [
            '下标默认从 1 开始，可自定义下界 a(0:9)。',
            '数组整体运算 a=b+c 与切片 a(1:5)、a(::2) 是 Fortran 特色。',
            '多维数组列优先存储；sum/maxval 等内置函数直接作用于数组。'
          ]
        },
        {
          title: '第 9 章 · 子程序与函数',
          body: [
            'Fortran 用 subroutine（子程序）和 function（函数）封装过程。函数通过函数名返回结果，子程序通过参数返回结果。参数在括号内声明，用 intent(in)/intent(out)/intent(inout) 标明意图。',
            '现代 Fortran 把过程放进 module（模块）里，调用方用 use 引入，编译器可做接口检查，避免参数不匹配的错误。这是强烈推荐的做法。',
            'intent 属性能让编译器帮你发现错误：intent(in) 的参数不可修改。函数结果类型用 real :: f 或在函数体内声明，递归函数加 recursive 关键字。'
          ],
          code: `module mathmod
    implicit none
contains
    function square(x) result(y)
        real, intent(in) :: x
        real :: y
        y = x * x
    end function square

    subroutine factorial(n, result)
        integer, intent(in) :: n
        integer, intent(out) :: result
        integer :: i
        result = 1
        do i = 2, n
            result = result * i
        end do
    end subroutine factorial
end module mathmod

program procs
    use mathmod
    implicit none
    integer :: f
    print *, "square(4) =", square(4.0)
    call factorial(5, f)
    print *, "5! =", f
end program procs`,
          codeCaption: '模块中的函数与子程序',
          keyPoints: [
            'function 用函数名返回，subroutine 用参数返回，call 调用子程序。',
            'intent(in/out/inout) 声明参数意图，便于编译检查。',
            '过程放进 module，用 use 引入以获得接口检查。'
          ]
        },
        {
          title: '第 10 章 · 派生类型与模块',
          body: [
            '派生类型（type）类似 C 的结构体，用 type :: 名字 ... end type 定义，用 % 访问成员。它让 Fortran 能组织复杂数据。',
            '模块（module）不仅放过程，也能放类型、常量与变量，实现数据封装与复用。public/private 控制可见性，实现信息隐藏。',
            '用 type 定义向量、复数、粒子等数据结构，配合类型绑定过程（Fortran 2003 的面向对象特性）可写出模块化、可扩展的科学程序。'
          ],
          code: `module geom
    implicit none
    type :: Point
        real :: x = 0.0
        real :: y = 0.0
    end type Point
contains
    function distance(a, b) result(d)
        type(Point), intent(in) :: a, b
        real :: d
        d = sqrt((a%x - b%x)**2 + (a%y - b%y)**2)
    end function distance
end module geom

program derived
    use geom
    implicit none
    type(Point) :: p1, p2
    p1 = Point(0.0, 0.0)
    p2%x = 3.0
    p2%y = 4.0
    print *, "距离 =", distance(p1, p2)   ! 5.0
end program derived`,
          codeCaption: '派生类型 Point 与模块',
          keyPoints: [
            'type 定义派生类型，% 访问成员，类似结构体。',
            'module 封装类型与过程，public/private 控制可见性。',
            'Fortran 2003 起支持类型绑定过程（面向对象）。'
          ]
        },
        {
          title: '第 11 章 · 字符串与字符处理',
          body: [
            'character(len=n) 定义定长字符串，长度固定，不足补空格。可用 character(:), allocatable 定义可分配长度字符串（Fortran 2003），自动适应长度。',
            '字符串操作包括：连接 //、取子串 s(2:5)、比较、以及内置函数 len/trim/adjustl/index。trim 去掉尾部空格，常与 // 搭配。',
            '从文件读取文本、解析数据行是 Fortran 常见任务。理解定长与可变长字符串、trim 去空格，是正确处理文本的关键。'
          ],
          code: `program strings
    implicit none
    character(len=12) :: a = "Hello"
    character(len=12) :: b = "World"
    character(:), allocatable :: c

    print *, "[" // a // "]"            ! 定长，尾部有空格
    print *, "[" // trim(a) // "]"       ! 去尾部空格

    c = trim(a) // ", " // trim(b)       ! 自动分配长度
    print *, c

    print *, "子串:", a(1:5)
    print *, "长度:", len(trim(c))
    print *, "World 位置:", index(c, "World")
end program strings`,
          codeCaption: '字符串连接、截取与处理',
          keyPoints: [
            '定长字符串尾部补空格，trim 可去除。',
            '// 连接字符串，s(2:5) 取子串。',
            'character(:), allocatable 是可变长字符串（2003+）。'
          ]
        },
        {
          title: '第 12 章 · 文件读写',
          body: [
            'Fortran 的文件操作用 open/read/write/close。open 指定 unit（文件号）、file（文件名）、status、action。unit 通常用 10、20 等，或用 newunit 自动分配。',
            '读写用 read(unit,*) 与 write(unit,*)，列表导向或格式化。逐行读取直到文件结束需要 iostat 或 end 标签处理 EOF。',
            '科学计算常把结果写入数据文件供绘图。掌握格式化写入（如 "(F10.4, 2X, F10.4)"）能输出规整的数据表。'
          ],
          code: `program files
    implicit none
    integer :: u, i, ios
    real :: x, y

    open(newunit=u, file="data.txt", status="replace", action="write")
    do i = 1, 10
        x = real(i)
        y = x*x
        write(u,"(F8.2, 2X, F10.2)") x, y
    end do
    close(u)

    ! 读回并打印
    open(newunit=u, file="data.txt", status="old", action="read")
    do
        read(u, *, iostat=ios) x, y
        if (ios /= 0) exit
        print *, x, y
    end do
    close(u)
end program files`,
          codeCaption: '文件写入与读取',
          keyPoints: [
            'open/read/write/close 完成文件操作，newunit 自动分配文件号。',
            'iostat 检测文件结束与错误，ios/=0 表示结束或异常。',
            '格式化写入可输出整齐的数据表。'
          ]
        },
        {
          title: '第 13 章 · 指针与动态内存',
          body: [
            'Fortran 的指针用 pointer 属性与 => 赋值（关联），target 标记可被指向的对象。associated 判断是否已关联。与 C 指针不同，Fortran 指针是更强的描述符，含边界与类型信息。',
            '更常用的动态内存方式是可分配数组：integer, allocatable :: a(:)，用 allocate(a(n)) 分配、deallocate(a) 释放。它比裸指针安全，是现代 Fortran 的推荐做法。',
            '可分配数组能自动管理内存、随用随分配，适合尺寸运行时才确定的科学计算数组。allocated 可检查是否已分配。'
          ],
          code: `program memory
    implicit none
    integer, allocatable :: a(:)
    integer, pointer :: p(:)
    integer, target :: t(5) = [1,2,3,4,5]
    integer :: n, i

    print *, "输入数组长度："
    read *, n
    allocate(a(n))
    do i = 1, n
        a(i) = i*i
    end do
    print *, "a =", a
    print *, "已分配:", allocated(a)
    deallocate(a)

    p => t                      ! 指针关联到 target
    print *, "p(3) =", p(3)
    print *, "已关联:", associated(p)
end program memory`,
          codeCaption: '可分配数组与指针',
          keyPoints: [
            'allocatable + allocate/deallocate 是推荐的动态内存方式。',
            'pointer 用 => 关联到 target 对象，associated 检测关联。',
            '可分配数组安全且携带边界信息，优于裸指针。'
          ]
        },
        {
          title: '第 14 章 · 科学计算实战',
          body: [
            '把所学组合起来：用高斯消元法解线性方程组，或计算定积分。Fortran 的数组整体运算与内置函数让数值算法写得简洁高效。',
            '数值计算要注意精度：real 通常是单精度，real(8)/double precision 是双精度。矩阵运算、迭代求解、收敛判据都是常见主题。',
            'LINPACK 等基准测试彰显 Fortran 在 HPC 的地位。编译器优化（如 -O3）配合数组运算，能发挥接近手写汇编的性能。'
          ],
          code: `program integrate
    implicit none
    integer, parameter :: n = 100000
    real(8) :: h, x, s, a, b
    integer :: i

    a = 0.0d0
    b = 1.0d0
    h = (b - a) / n
    s = 0.0d0

    ! 梯形法积分 sin(x) 从 0 到 1
    do i = 0, n
        x = a + i*h
        if (i == 0 .or. i == n) then
            s = s + 0.5d0*sin(x)
        else
            s = s + sin(x)
        end if
    end do
    s = s * h
    print *, "积分近似值 =", s       ! 约 0.4597
end program integrate`,
          codeCaption: '梯形法数值积分',
          keyPoints: [
            'real(8)/double precision 提供双精度，d0 表示双精度字面量。',
            '数组运算 + 编译器 -O3 优化让 Fortran 在 HPC 中高效。',
            '数值算法需关注精度、收敛与误差。'
          ]
        },
        {
          title: '第 15 章 · 与 C 互操作及学习路线',
          body: [
            'Fortran 2003 引入与 C 的互操作（iso_c_binding 模块），可安全调用 C 函数、共享数据类型，让 Fortran 数值核心与 C/C++ 系统代码结合。',
            '常用库：BLAS/LAPACK（线性代数）、FFTW（傅里叶变换）、MPI（并行）。这些久经考验的库让 Fortran 在现代 HPC 中依然强大。',
            '学习路线：掌握数组与模块 → 熟悉数值算法 → 了解并行（coarray/MPI）→ 阅读经典数值库。Fortran 六十余年积累的生态，值得深入。'
          ],
          codeCaption: '生态与进阶方向',
          code: `! 使用 iso_c_binding 与 C 互操作（示意）
program c_interop
    use iso_c_binding
    implicit none
    interface
        function c_sqrt(x) bind(C, name="sqrt") result(r)
            import :: c_double
            real(c_double), value :: x
            real(c_double) :: r
        end function c_sqrt
    end interface

    print *, "sqrt(2) =", c_sqrt(2.0_c_double)
end program c_interop`,
          keyPoints: [
            'iso_c_binding 实现 Fortran 与 C 的安全互操作。',
            'BLAS/LAPACK、FFTW、MPI 是 HPC 核心库。',
            '进阶：数值算法 → 并行编程 → 阅读经典数值库。'
          ]
        }
      ]
    }
  ]
});

/* --- languages/fsharp.js --- */
/* F# · 语言档案（已校准）
   依据：F# 官方历史、Microsoft Research 资料、.NET 发布记录
   关键事实：2002 年由 Don Syme 在 Microsoft Research 开始设计；
   2005 年发布首个版本；2010 年 F# 2.0 随 Visual Studio 2010 发布；
   2016 年 F# 4.0；2024 年 F# 8。
   .NET 平台上的函数式语言，数据科学与函数式编程的首选。*/
LANG_REGISTRY.push({
  id: "fsharp",
  name: "F#",
  zhName: "函数式夏普",
  born: 2005,
  creator: "Don Syme / Microsoft Research",
  color: "#378bba",
  paradigm: "函数式 / 静态类型 / 多范式 / .NET",
  tagline: "在 .NET 上把函数式的简洁与类型系统的严谨结合起来，是数据建模与科学计算的得力工具。",
  flagship: false,

  rings: [
    {
      year: 2002,
      version: "设计启动",
      title: "项目起源",
      desc: "Don Syme 在 Microsoft Research 开始设计一门运行在 .NET 上的函数式语言，目标是让 ML 家族的强类型与函数式思想融入主流开发平台。"
    },
    {
      year: 2005,
      version: "F# 1.0",
      title: "首个版本",
      desc: "F# 第一个公开版本发布，带来类型推断、判别联合、模式匹配与异步工作流等特性，展示了函数式风格与 .NET 生态结合的潜力。"
    },
    {
      year: 2010,
      version: "F# 2.0",
      title: "进入 Visual Studio",
      desc: "F# 2.0 随 Visual Studio 2010 正式发布，成为微软官方支持的语言之一，工具链与类库支持大幅改善，用户群体迅速扩大。"
    },
    {
      year: 2013,
      version: "F# 3.0",
      title: "类型提供者",
      desc: "F# 3.0 引入类型提供者与查询表达式，让外部数据源能够以强类型方式直接出现在代码里，极大提升了数据访问体验。"
    },
    {
      year: 2016,
      version: "F# 4.0",
      title: "生态成熟",
      desc: "F# 4.0 发布，加强与 C# 的互操作，引入更多语言特性与跨平台支持，函数式编程在 .NET 社区中变得更加普及。"
    },
    {
      year: 2020,
      version: "F# 5.0",
      title: "现代语法",
      desc: "F# 5.0 随 .NET 5 发布，加入字符串插值、改进包管理与编译器诊断，让日常代码更简洁，也降低了新语言学习门槛。"
    },
    {
      year: 2024,
      version: "F# 8",
      title: "持续进化",
      desc: "F# 8 发布，继续增强编译器、工具链与语言特性，在保持函数式内核的同时，更好地融入现代 .NET 与跨平台开发。"
    }
  ],

  influencedBy: ["ml", "haskell", "csharp"],
  influences: ["scala", "csharp"],

  tutorials: [
    {
      id: "fsharp-zero",
      title: "F# 零基础完整教程",
      desc: "从 let 绑定与类型推断到函数、列表、判别联合、模式匹配、管道、异步与 .NET 互操作，系统掌握 .NET 上的函数式语言。",
      level: "系统课程",
      chapters: [
        {
          title: "第 1 章 · 认识 F#",
          body: [
            "F# 由 Don Syme 于 2002 年在 Microsoft Research 开始设计，2005 年发布首个版本。它属于 ML 语言家族，运行在 .NET 平台上，把函数式的表达力与静态类型的严谨性带给了主流开发者。",
            "F# 强调不可变数据、类型推断、模式匹配与管道组合，同时也支持面向对象和命令式风格，是典型的多范式语言。它可以与 C# 等 .NET 语言无缝互操作，复用庞大的类库生态。",
            "F# 在数据科学、金融建模、编译器与工具开发等领域尤其受欢迎。本教程从零开始，不需要 .NET 或函数式基础，最后会带你认识异步编程、类型提供者和实际学习路线。"
          ],
          keyPoints: [
            "2002 年由 Don Syme 在 Microsoft Research 设计，2005 年发布首版。",
            "属于 ML 家族，运行在 .NET 平台上。",
            "强调不可变数据、类型推断、模式匹配与管道。",
            "多范式语言，擅长数据建模与科学计算。"
          ],
          code: `// F# 的每个表达式都有值，用 printfn 格式化输出
printfn "%d" (1 + 2)
printfn "%A" [1; 2; 3]
printfn "%s" "Hello, LangRings!"`,
          codeCaption: "用 printfn 观察表达式"
        },
        {
          title: "第 2 章 · 环境与第一个程序",
          body: [
            "安装 .NET SDK 后，dotnet fsi 可以启动 F# Interactive，直接在提示符里输入表达式并立即看到结果。脚本文件以 .fsx 为扩展名，用 dotnet fsi hello.fsx 运行，适合练习和原型开发。",
            "创建项目则使用 dotnet new console -lang F#，用 dotnet run 运行编译后的程序。F# 的注释用两个斜线，语句之间不需要分号，缩进用来表示代码块结构。",
            "let 用来绑定值或函数，是 F# 最基础的关键字。printfn 负责格式化输出，百分号 d 对应整数，百分号 s 对应字符串，百分号 A 可以打印任意值，末尾自动换行。"
          ],
          code: `// hello.fsx —— 用 dotnet fsi hello.fsx 运行
let name = "José"
printfn "Hello, LangRings!"
printfn "你好，%s！" name
printfn "1 + 2 = %d" (1 + 2)
printfn "列表是 %A" [1; 2; 3]`,
          codeCaption: "第一个 F# 脚本",
          keyPoints: [
            "dotnet fsi 启动交互式环境，.fsx 是脚本文件扩展名。",
            "项目用 dotnet new console -lang F# 创建。",
            "注释用两个斜线，缩进表示代码块，不需要分号。",
            "printfn 的 %d、%s、%A 分别输出整数、字符串与任意值。"
          ]
        },
        {
          title: "第 3 章 · 绑定与基本类型",
          body: [
            "F# 用 let 绑定值，例如 let n = 42。默认情况下绑定不可改变，这让程序更容易推理。类型由编译器自动推断，绝大多数时候不需要写出类型标注，需要时再用冒号加类型明确指定。",
            "常见类型有 int 整数、float 浮点、string 字符串、bool 布尔与 unit 单元。unit 只有一个值，写作空括号，通常出现在没有有意义返回值的函数里。",
            "字符串用双引号表示，可以用加号连接。布尔值只有 true 和 false。用 printfn 配合格式占位符可以输出不同类型的值，其中百分号 b 对应布尔值，百分号 f 对应浮点数。"
          ],
          code: `let n = 42
let pi = 3.14159
let ok = true
let msg = "hello"
let nothing = ()

printfn "%d %f %b %s" n pi ok msg
printfn "%A" nothing
printfn "%s" ("a" + "b")`,
          codeCaption: "let 绑定与基本类型",
          keyPoints: [
            "let 绑定默认不可变，类型由编译器自动推断。",
            "常见类型有 int、float、string、bool 与 unit。",
            "unit 只有一个值，写作空括号。",
            "需要时可用冒号加类型显式标注。"
          ]
        },
        {
          title: "第 4 章 · 运算符与表达式",
          body: [
            "F# 支持加减乘除、取余与乘方等运算。整数相除得到整数，浮点数相除得到浮点数。乘方运算符是两个星号，主要用于浮点数，整数幂可以用 pown 函数。",
            "比较运算符返回布尔值，逻辑与、逻辑或、逻辑非分别写作 &&、|| 与 not。相等比较用单等号，因为赋值已经由 let 承担，这与许多语言不同。",
            "F# 中一切皆表达式，if 有返回值，函数调用也有返回值。代码块的值由最后一行表达式决定，这一特性让代码可以自然地组合，而不需要到处写 return。"
          ],
          code: `printfn "%d" (7 / 2)
printfn "%f" (7.0 / 2.0)
printfn "%d" (7 % 3)
printfn "%f" (2.0 ** 10.0)
printfn "%d" (pown 2 10)
printfn "%b" (5 > 3 && 2 < 4)
printfn "%b" (not false)`,
          codeCaption: "算术、比较与逻辑运算",
          keyPoints: [
            "整数相除得整数，浮点数相除得浮点数。",
            "乘方用两个星号，整数幂可用 pown。",
            "比较相等用单等号，not 表示逻辑非。",
            "一切皆表达式，代码块的值是最后一行表达式。"
          ]
        },
        {
          title: "第 5 章 · 函数定义与柯里化",
          body: [
            "用 let 函数名 参数 = 表达式 的形式定义函数。F# 的函数默认接受一个参数，多个参数之间用空格隔开，本质上是返回函数的高阶函数，这种形式称为柯里化。",
            "柯里化带来了偏应用：只提供一部分参数，就能得到一个等待剩余参数的新函数。这让函数复用非常方便，例如先固定加法的一侧，再对不同数字使用。",
            "F# 函数名通常由小写字母与下划线组成。函数可以嵌套定义，也可以作为参数传递。递归函数需要在 let 后加 rec 关键字，否则编译器无法在函数体内引用自身。"
          ],
          code: `let square x = x * x
let add a b = a + b
let absValue x = if x < 0 then -x else x

let addOne = add 1

printfn "%d" (square 5)
printfn "%d" (add 3 4)
printfn "%d" (addOne 10)
printfn "%d" (absValue (-7))`,
          codeCaption: "函数、柯里化与偏应用",
          keyPoints: [
            "用 let 定义函数，多个参数之间用空格隔开。",
            "柯里化让偏应用变得自然，可固定部分参数。",
            "递归函数需要在 let 后加 rec 关键字。",
            "函数可嵌套定义，也能作为参数传递。"
          ]
        },
        {
          title: "第 6 章 · 条件与模式匹配",
          body: [
            "F# 用 if then elif else 表达条件分支，每个分支都必须有值，而且类型一致。由于 if 本身是表达式，可以直接把结果绑定到变量，不需要额外的赋值语句。",
            "match 表达式更强大，它把值与一系列模式逐一比较，执行第一个匹配的分支。模式可以是常量、变量、通配符、元组、列表或判别联合，用竖线引出每个分支。",
            "下划线是通配符，匹配任何值但不绑定。编译器会检查分支是否覆盖所有可能，若遗漏会给出警告。这种穷尽性检查让很多错误在编译期就被发现。"
          ],
          code: `let grade score =
    if score >= 90 then "优秀"
    elif score >= 60 then "及格"
    else "不及格"

printfn "%s" (grade 85)

let describe value =
    match value with
    | Some x -> sprintf "得到 %A" x
    | None -> "没有值"

printfn "%s" (describe (Some 42))
printfn "%s" (describe None)`,
          codeCaption: "if 表达式与 match 匹配",
          keyPoints: [
            "if 是表达式，各分支必须返回相同类型的值。",
            "match 把值与模式逐一比较，执行首个匹配分支。",
            "下划线匹配任意值但不绑定。",
            "编译器会检查模式匹配是否穷尽。"
          ]
        },
        {
          title: "第 7 章 · 列表与元组",
          body: [
            "列表用方括号加分号表示，例如 [1; 2; 3]，元素类型必须一致。空列表写作方括号。用双冒号可以把元素接到列表前面，这也是递归处理列表时拆解结构的基本方式。",
            "元组用逗号分隔的多个值表示，元素类型可以不同，常用于把几个相关值打包返回。用括号加逗号可以解构元组，例如 let (x, y) = 一个二元组。",
            "List 模块提供了 map、filter、fold、head、tail、length、sum 等常用函数。它们都不修改原列表，而是返回新列表或汇总值，符合不可变数据的设计。"
          ],
          code: `let nums = [1; 2; 3]
let pair = (1, "hello")

printfn "%A" nums
printfn "%A" pair
printfn "%A" (0 :: nums)
printfn "%d" (List.length nums)
printfn "%d" (List.head nums)
printfn "%A" (List.tail nums)
printfn "%A" (List.map (fun x -> x * x) nums)
printfn "%d" (List.sum nums)`,
          codeCaption: "列表、元组与 List 模块",
          keyPoints: [
            "列表元素类型一致，用双冒号在头部添加元素。",
            "元组元素类型可不同，用于打包多个值。",
            "List 模块提供 map、filter、fold 等函数。",
            "列表不可变，操作返回新值而不会修改原列表。"
          ]
        },
        {
          title: "第 8 章 · 记录与判别联合",
          body: [
            "记录用 type 定义，由具名字段组成，例如包含姓名与年龄的人。用花括号创建记录值，用点号访问字段。记录默认不可变，更新时用 with 语法生成一份新记录。",
            "判别联合用来描述一个值可以是几种不同形态之一，每种形态可以携带不同类型的数据。例如形状可以是圆形或矩形，各自携带不同的参数。",
            "判别联合与模式匹配配合得天衣无缝：match 的每个分支对应一种形态，并在分支里直接解构出携带的数据。这种组合让领域模型表达得非常清晰且类型安全。"
          ],
          code: `type Person = { Name: string; Age: int }

type Shape =
    | Circle of float
    | Rectangle of float * float

let person = { Name = "小红"; Age = 20 }
let older = { person with Age = 21 }

let area shape =
    match shape with
    | Circle r -> System.Math.PI * r * r
    | Rectangle (w, h) -> w * h

printfn "%s" person.Name
printfn "%A" older
printfn "%f" (area (Circle 2.0))
printfn "%f" (area (Rectangle (3.0, 4.0)))`,
          codeCaption: "记录与判别联合建模",
          keyPoints: [
            "记录由具名字段组成，用 with 语法生成更新后的新记录。",
            "判别联合描述一个值的多种可能形态。",
            "每种形态可携带不同类型的数据。",
            "判别联合与模式匹配组合可清晰表达领域模型。"
          ]
        },
        {
          title: "第 9 章 · 深入模式匹配",
          body: [
            "模式匹配可以嵌套在列表、元组与记录结构里，一次完成检查与解构。例如匹配列表时，可以用单元素模式、头尾模式与空列表模式覆盖所有情况。",
            "在 let 绑定中也能使用模式，例如用元组模式一次绑定多个变量。若模式无法匹配，会抛出运行时异常，因此 let 模式适合确定能匹配的场景。",
            "match 还支持 when 守卫，在模式匹配成功后再附加条件判断。as 模式可以给整个匹配到的值起一个名字，方便在分支中同时使用整体与局部。"
          ],
          code: `let describe value =
    match value with
    | [x] -> sprintf "单个元素 %A" x
    | first :: rest -> sprintf "首元素 %A，其余 %d 个" first (List.length rest)
    | [] -> "空列表"

let classify n =
    match n with
    | x when x > 0 -> "正数"
    | 0 -> "零"
    | _ -> "负数"

let (x, y) = (1, 2)
printfn "%d %d" x y
printfn "%s" (describe [1])
printfn "%s" (describe [1; 2; 3])
printfn "%s" (describe [])
printfn "%s" (classify 5)`,
          codeCaption: "列表模式、守卫与元组解构",
          keyPoints: [
            "模式可嵌套在列表、元组与记录结构中。",
            "let 绑定也能使用模式，一次解构多个值。",
            "when 守卫在模式匹配后再附加条件。",
            "匹配分支应覆盖所有可能，下划线用于兜底。"
          ]
        },
        {
          title: "第 10 章 · 管道与函数组合",
          body: [
            "管道运算符把左边的值作为最后一个参数传给右边的函数。连续的变换可以自上而下写成一条链，读者顺着数据流阅读，比层层嵌套的调用清晰得多。",
            "反向管道运算符把函数写在左边、值写在右边，适合强调函数作用的场景。两个大于号组成的组合运算符可以把两个函数合成一个新函数，先执行左边再执行右边。",
            "管道与 List、Array、Seq 模块配合得尤其好：先映射，再过滤，最后归约，每一步都一目了然。这是 F# 处理数据最常用、也最具辨识度的写法。"
          ],
          code: `let square x = x * x
let isEven x = x % 2 = 0

let result =
    [1; 2; 3; 4; 5]
    |> List.map square
    |> List.filter isEven
    |> List.sum

printfn "%d" result
printfn "%d" (square <| 4)

let squareTwice = square >> square
printfn "%d" (squareTwice 3)`,
          codeCaption: "管道、反向管道与函数组合",
          keyPoints: [
            "管道把左侧值作为右侧函数的最后一个参数。",
            "反向管道把函数写在左、值写在右。",
            "两个大于号可把两个函数组合成新函数。",
            "管道与集合模块配合可写出清晰的数据流水线。"
          ]
        },
        {
          title: "第 11 章 · 数组、列表与序列",
          body: [
            "数组用方括号加竖线表示，元素在内存中连续存放，支持按索引快速访问，但大小固定。列表是链式结构，擅长逐项处理与递归，两者各有适用场景。",
            "序列用 seq 表达式生成，是惰性求值的集合，只在需要时产生下一个元素，适合处理大文件或无限数据流。Array、List、Seq 三个模块都提供 map、filter、fold 等类似函数。",
            "数组索引用方括号加下标访问，从零开始。序列可以通过 Seq.toList 或 Seq.toArray 转成具体集合，转换之后就能使用相应的模块函数继续处理。"
          ],
          code: `let arr = [| 1; 2; 3 |]
let lst = [1; 2; 3]
let seqNums = seq { 1 .. 5 }

printfn "%A" arr
printfn "%d" arr.[0]
printfn "%A" (Array.map (fun x -> x * 2) arr)
printfn "%A" (lst |> List.rev)
printfn "%A" (seqNums |> Seq.filter (fun x -> x % 2 = 0) |> Seq.toList)`,
          codeCaption: "数组、列表与序列的使用",
          keyPoints: [
            "数组连续存储，支持按索引快速访问。",
            "列表是链式结构，适合递归与逐项处理。",
            "序列惰性求值，适合大数据或无限数据流。",
            "Array、List、Seq 模块提供相似的转换函数。"
          ]
        },
        {
          title: "第 12 章 · 字符串与格式化",
          body: [
            "F# 的字符串用双引号表示，底层就是 .NET 的 System.String，可以直接调用 ToUpper、ToLower、Contains、Split 与 Length 等成员，也能复用所有 .NET 字符串能力。",
            "printfn 使用格式字符串输出：百分号 s 对应字符串，百分号 d 对应整数，百分号 f 对应浮点数，百分号 b 对应布尔值，百分号 A 用结构化方式打印任意值。",
            "sprintf 与 printfn 格式相同，但不打印而是返回字符串，常用于构造消息。printf 系列函数是类型安全的，格式符与参数不匹配时编译器会报错。"
          ],
          code: `let s = "Hello, LangRings!"

printfn "%s" (s.ToUpper())
printfn "%s" (s.ToLower())
printfn "%d" s.Length
printfn "%b" (s.Contains("Lang"))
printfn "%A" (s.Split(','))
printfn "%s" (System.String.Concat("a", "b"))

let message = sprintf "%s 有 %d 个字符" s s.Length
printfn "%s" message`,
          codeCaption: "字符串成员与格式化输出",
          keyPoints: [
            "F# 字符串就是 .NET 的 System.String。",
            "ToUpper、Contains、Split 等成员可直接调用。",
            "printfn 的格式符类型安全，不匹配会编译报错。",
            "sprintf 返回格式化后的字符串。"
          ]
        },
        {
          title: "第 13 章 · 类型推断与泛型",
          body: [
            "F# 拥有强大的类型推断，编译器能根据函数体自动推导参数与返回值类型，大多数代码无需类型标注。当推断结果不符合预期时，可以用冒号加类型显式说明。",
            "泛型用单引号开头的类型变量表示，例如撇号加小写字母 a 代表任意类型。identity x = x 会被推断为从任意类型到同一类型的函数，同一个函数可用于整数、字符串或自定义类型。",
            "显式类型标注常用于公开 API、消除歧义或记录设计意图。记录与判别联合也可以带泛型参数，从而定义可复用的数据结构，例如通用的容器类型。"
          ],
          code: `let identity (x: 'a) = x
printfn "%A" (identity 42)
printfn "%A" (identity "hello")

let length (xs: 'a list) = List.length xs
printfn "%d" (length [1; 2; 3])

type Point = { X: float; Y: float }

let distance (p1: Point) (p2: Point) =
    sqrt ((p1.X - p2.X) ** 2.0 + (p1.Y - p2.Y) ** 2.0)

printfn "%f" (distance { X = 0.0; Y = 0.0 } { X = 3.0; Y = 4.0 })`,
          codeCaption: "泛型函数与显式类型标注",
          keyPoints: [
            "类型推断让大多数代码无需写出类型。",
            "单引号开头的类型变量表示泛型，如撇号加小写字母 a。",
            "显式标注可用于公开 API 或消除歧义。",
            "记录与判别联合也支持泛型参数。"
          ]
        },
        {
          title: "第 14 章 · 面向对象与 .NET 互操作",
          body: [
            "F# 虽以函数式为主，但也能定义类。用 type 类名 参数 = 开始，用 let 定义私有字段，用 member 定义属性与方法。需要变化的字段必须显式写成 let mutable。",
            "F# 可以直接使用整个 .NET 类库，例如 System.DateTime、System.Text.StringBuilder 或第三方 NuGet 包。调用方式与 C# 基本一致，只是语法略有不同。",
            "这种互操作让 F# 能渐进式引入现有项目：核心逻辑用函数式写法，需要时调用成熟的 .NET 库。理解成员访问的语法，是把 F# 用在真实工程里的关键一步。"
          ],
          code: `type Counter(initial: int) =
    let mutable current = initial

    member this.Inc() =
        current <- current + 1
        current

    member this.Value = current

let counter = Counter(10)
printfn "%d" (counter.Inc())
printfn "%d" counter.Value

let now = System.DateTime.Now
printfn "%A" now`,
          codeCaption: "定义类与调用 .NET 类型",
          keyPoints: [
            "type 可定义类，member 定义属性与方法。",
            "可变字段必须显式写作 let mutable。",
            "F# 可直接调用 .NET 类库与 NuGet 包。",
            "互操作让 F# 能渐进式融入现有项目。"
          ]
        },
        {
          title: "第 15 章 · 异步编程与学习路线",
          body: [
            "异步工作流是 F# 的招牌特性之一。用 async 花括号定义异步计算，用 do! 等待另一个异步操作，用 return 给出结果。它不依赖回调嵌套，写起来像同步代码一样直观。",
            "Async.Parallel 可以并发执行一组异步计算，Async.RunSynchronously 等待结果，Async.StartAsTask 则转为 .NET 的 Task，方便与其他语言协作。",
            "生态方面，F# Interactive 用于快速验证，Paket 与 NuGet 管理依赖，Fable 可把 F# 编译到 JavaScript，Saturn 与 Giraffe 用于 Web 开发。建议先扎实掌握函数、模式匹配与管道，再深入异步和类型提供者。"
          ],
          code: `let sleepThenValue ms value = async {
    do! Async.Sleep ms
    return value
}

let result =
    [1; 2; 3]
    |> List.map (fun x -> sleepThenValue 10 x)
    |> Async.Parallel
    |> Async.RunSynchronously

printfn "%A" result

let task = sleepThenValue 10 42 |> Async.StartAsTask
printfn "%d" task.Result`,
          codeCaption: "异步工作流与并发执行",
          keyPoints: [
            "async 花括号定义异步计算，do! 等待其他异步操作。",
            "Async.Parallel 并发执行多个异步计算。",
            "Async.StartAsTask 可转为 .NET 的 Task。",
            "Fable、Saturn 与 F# Interactive 是重要生态工具。"
          ]
        }
      ]
    }
  ]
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

/* --- languages/groovy.js --- */
/* Groovy · 语言档案（已校准）
   依据：Groovy 官方历史、Apache Groovy 发布公告、Gradle 官方资料
   关键事实：2003 年 James Strachan 与 Bob McWhirter 启动项目；2007 年 1.0；
   2012 年 Gradle 采用 Groovy 作为构建脚本语言；2015 年 2.4；2020 年 3.0；2023 年 4.0。*/
LANG_REGISTRY.push({
  id: "groovy",
  name: "Groovy",
  zhName: "Groovy 语言",
  born: 2003,
  creator: "James Strachan / Bob McWhirter",
  color: "#4298b8",
  paradigm: "动态类型 / JVM / 面向对象 / 脚本",
  tagline: "运行在 JVM 上的灵活动态语言，既像脚本一样轻快，又能无缝调用 Java，更是 Gradle 构建脚本的灵魂。",
  flagship: false,

  rings: [
    {
      year: 2003,
      version: "Groovy 项目启动",
      title: "项目诞生",
      desc: "James Strachan 与 Bob McWhirter 启动 Groovy，希望为 Java 平台带来一门像 Python 与 Ruby 那样简洁灵活的动态语言。"
    },
    {
      year: 2007,
      version: "Groovy 1.0",
      title: "第一个正式版",
      desc: "Groovy 1.0 发布，确立了与 Java 高度互操作的语法、闭包、动态能力与构建器特性，开始在生产环境中站稳脚跟。"
    },
    {
      year: 2012,
      version: "Gradle 采用 Groovy",
      title: "构建生态爆发",
      desc: "Gradle 选择 Groovy 作为构建脚本语言，借助 DSL 描述构建过程。这一决定让 Groovy 进入几乎所有 Java 项目的工具链。"
    },
    {
      year: 2015,
      version: "Groovy 2.4",
      title: "重要稳定版",
      desc: "Groovy 2.4 发布，带来静态类型检查、静态编译与性能改进，同时保持动态特性，成为被广泛使用的长期版本。"
    },
    {
      year: 2020,
      version: "Groovy 3.0",
      title: "语法现代化",
      desc: "Groovy 3.0 发布，引入 Parrot 解析器、do while 循环、Java 风格 lambda 等语法，并持续提升对最新 Java 版本的兼容。"
    },
    {
      year: 2023,
      version: "Groovy 4.0",
      title: "持续进化",
      desc: "Groovy 4.0 强化 sealed 类型、记录类与 switch 表达式等现代特性，进一步缩短与 Java 语法的距离，生态保持活跃。"
    }
  ],

  influencedBy: ["java", "ruby", "python"],
  influences: ["kotlin", "scala"],

  tutorials: [
    {
      id: "groovy-zero",
      title: "Groovy 零基础完整教程",
      desc: "从第一行 println 到变量、闭包、集合、元编程与 DSL，循序渐进掌握这门 JVM 上灵活而强大的动态语言。",
      level: "系统课程",
      chapters: [
        {
          title: "第 1 章 · 认识 Groovy",
          body: [
            "Groovy 诞生于 2003 年，由 James Strachan 与 Bob McWhirter 发起，目标是给 Java 平台带来一门更简洁、更灵活的语言。它运行在 JVM 上，语法与 Java 相似，却更加轻快。",
            "Groovy 是动态类型语言，变量可以不声明类型；它同时支持闭包、元编程与构建器，写脚本和写应用都很顺手。最重要的是，它能直接调用 Java 类库，学习成本因此大幅降低。",
            "2007 年发布 1.0 后，Groovy 逐渐被生产环境接受。2012 年 Gradle 采用它作为构建脚本语言，让几乎所有 Java 项目都间接接触到了 Groovy，这也是它最广泛的应用场景。"
          ],
          keyPoints: [
            "2003 年启动，目标是让 Java 平台拥有灵活的动态语言。",
            "运行在 JVM 上，与 Java 类库完全互操作。",
            "支持动态类型、闭包、元编程与构建器。",
            "Gradle 构建脚本让 Groovy 进入主流 Java 工具链。"
          ]
        },
        {
          title: "第 2 章 · 环境与第一个程序",
          body: [
            "安装 Groovy 很简单：从官网下载解压后把 bin 目录加入 PATH， macOS 用户也可以用 Homebrew。安装后用 groovy -v 验证版本，用 groovysh 进入交互式命令行练习。",
            "Groovy 脚本以 .groovy 为扩展名，无需定义类与 main 方法，代码从上到下直接执行。一行代码就能完成任务，这正是脚本语言最直观的地方。",
            "运行方式是 groovy hello.groovy。println 输出并换行，print 不换行。注释支持双斜杠与斜杠星号，与 Java 一致。Groovy 代码甚至可以不用分号结尾。"
          ],
          code: `// hello.groovy —— 第一个 Groovy 程序
println "Hello, LangRings!"

def name = "Groovy"
def year = 2003
println "你好，\${name}！诞生于 \${year} 年"

/* 多行注释
   分号通常可以省略 */
print "这一行不换行"
println "接上一行"`,
          codeCaption: "第一个 Groovy 脚本与字符串插值",
          keyPoints: [
            "用 groovy 命令运行 .groovy 脚本，用 groovysh 交互练习。",
            "脚本无需 main 方法，代码直接从上到下执行。",
            "println 换行，print 不换行，行尾分号可省略。",
            "双引号字符串支持 \${} 插值，是 Groovy 的常用特性。"
          ]
        },
        {
          title: "第 3 章 · 变量与基本类型",
          body: [
            "Groovy 用 def 声明变量，此时类型在运行时推断；也可以显式写出类型，例如 int、String、List。变量声明后，Groovy 会在底层自动装箱为对应的包装类型。",
            "Groovy 的数字支持 BigDecimal 字面量，例如 3.14 默认是 BigDecimal，这比浮点数更适合金额计算。整数可以用下划线分隔，例如 1_000_000，提高可读性。",
            "Groovy 一切皆对象，没有Java那种原始类型的区别。用 getClass 可以查看变量所属的类，class 属性则能拿到完整的类型名称，动态特性让类型检查发生在运行时。"
          ],
          code: `def i = 42
def d = 3.14
def s = "Groovy"
def flag = true
def nothing = null

println i.getClass().simpleName
println d.getClass().simpleName
println s.getClass().simpleName
println flag.getClass().simpleName
println nothing

int explicit = 7
String text = "显式类型"
println "explicit = \${explicit}, text = \${text}"`,
          codeCaption: "def 声明、类型推断与显式类型",
          keyPoints: [
            "def 声明变量，类型在运行时推断。",
            "Groovy 的小数字面量默认是 BigDecimal，适合精确计算。",
            "Groovy 中一切皆对象，可随时用 getClass 查看类型。",
            "也可以像 Java 一样显式声明类型。"
          ]
        },
        {
          title: "第 4 章 · 运算符与表达式",
          body: [
            "Groovy 的算术运算符与 Java 类似，但更强大：两个整数相除得到 BigDecimal，乘方用两个星号表示。取模、自增自减与复合赋值运算符都可以使用。",
            "Groovy 增加了一些实用运算符：in 判断元素是否属于集合，太空船运算符返回负零正表示比较结果，安全导航运算符可以在对象为 null 时避免空指针异常。",
            "Elvis 运算符是三目运算符的简写，当左侧为真值就取它，否则取右侧默认值，非常适合处理空值。逻辑运算依旧是 &&、|| 与感叹号。"
          ],
          code: `println 2 ** 10
println 7 / 2
println 7.intdiv(2)
println 5 % 3
println "c" in ["a", "b", "c"]
println 3 <=> 5

def user = null
println user?.name
println user?.name ?: "匿名用户"

def score = 85
println score >= 60 && score < 100`,
          codeCaption: "乘方、in、安全导航与 Elvis 运算符",
          keyPoints: [
            "乘方用两个星号，in 可判断集合是否包含元素。",
            "安全导航运算符避免 null 对象引发的空指针异常。",
            "Elvis 运算符为表达式提供简洁的默认值写法。",
            "太空船运算符用负零正三个值表示比较结果。"
          ]
        },
        {
          title: "第 5 章 · 输入与输出",
          body: [
            "println 是最常用的输出方法，它会调用对象的 toString 再打印并换行。print 不换行，printf 则支持格式化字符串，沿用 C 风格的百分号占位符。",
            "读取控制台输入可以用 System.console 的 readLine，也可以在脚本里使用 BufferedReader 包装 System.in。Groovy 的 Elvis 运算符能很方便地给空输入设置默认值。",
            "双引号字符串支持插值，单引号字符串是纯文本。三引号字符串可以保留换行与缩进，适合写多行文本。字符串插值本质是 GString，它在输出时才求值。"
          ],
          code: `print "请输入姓名："
def name = System.console()?.readLine() ?: "匿名"
println "你好，\${name}！"

def age = 25
printf("姓名：%s，年龄：%d%n", name, age)

def plain = '这里 \${name} 不会被插值'
def gstring = "这里 \${name} 会被插值"
println plain
println gstring

def multi = '''第一行
第二行'''
println multi`,
          codeCaption: "输入输出、GString 与三引号字符串",
          keyPoints: [
            "println 换行，print 不换行，printf 支持格式化。",
            "System.console 的 readLine 读取一行输入。",
            "双引号字符串会插值，单引号字符串是纯文本。",
            "三引号字符串保留换行，适合多行文本。"
          ]
        },
        {
          title: "第 6 章 · 选择结构",
          body: [
            "Groovy 的 if 语句与 Java 写法一致，条件为真时执行对应分支。Groovy 对真值判断更宽松：非空字符串、非零数字、非空集合都视为真，null 与空值视为假。",
            "switch 在 Groovy 中得到了增强，case 不仅匹配常量，还能匹配类型、范围与正则表达式。这让 switch 可以替代不少冗长的 if 判断链。",
            "Groovy 还有 Elvis 运算符与三目运算符用于简单条件取值。结合 asType 与 in 运算符，可以写出表达力很强却依然易读的条件逻辑。"
          ],
          code: `def score = 85

if (score >= 90) {
    println "优秀"
} else if (score >= 60) {
    println "及格"
} else {
    println "不及格"
}

def grade = score >= 90 ? "A" : score >= 60 ? "B" : "C"
println "等级：\${grade}"

switch (score) {
    case 90..100: println "A 档"; break
    case 60..<90: println "B 档"; break
    default: println "C 档"
}

def value = "Groovy"
switch (value) {
    case String: println "这是一个字符串"
    break
}`,
          codeCaption: "if、三目运算符与增强 switch",
          keyPoints: [
            "Groovy 的真值判断宽松，非空值通常视为真。",
            "switch 的 case 支持范围与类型匹配。",
            "三目运算符适合简单的二选一赋值。",
            "范围表达式用两个点或三个点表示。"
          ]
        },
        {
          title: "第 7 章 · 循环结构",
          body: [
            "Groovy 支持 Java 风格的 for、while 与 do while 循环，同时提供了更简洁的写法。for-in 循环可以直接遍历范围、列表或映射，代码比传统 for 紧凑得多。",
            "数字对象有 times、upto 与 downto 方法，把常见计数循环写得非常自然。每个数字都能调用这些方法，块里的 it 代表当前数字。",
            "集合的 each 方法是最常用的遍历方式，支持单参数与键值对两种形式。循环里用 break 退出、continue 跳过本轮，在闭包中它们的行为与 Java 中一致。"
          ],
          code: `for (i in 1..5) {
    print "\${i} "
}
println ""

5.times { i -> print "\${i + 1} " }
println ""

3.upto(6) { print "\${it} " }
println ""

def sum = 0
for (i in 1..10) {
    sum += i
}
println "1 到 10 的和 = \${sum}"

def list = ["a", "b", "c"]
list.eachWithIndex { item, idx ->
    println "\${idx}: \${item}"
}`,
          codeCaption: "for-in、times、upto 与 eachWithIndex",
          keyPoints: [
            "for-in 直接遍历范围与集合，写法简洁。",
            "times、upto、downto 把计数循环变成方法调用。",
            "each 与 eachWithIndex 是遍历集合的常用方法。",
            "闭包默认参数名是 it，也可显式声明。"
          ]
        },
        {
          title: "第 8 章 · 字符串与 GString",
          body: [
            "Groovy 的字符串有单引号与双引号两种：单引号是普通字符串，双引号支持插值，插值后的结果是一个 GString 对象。需要保留换行的多行文本可以用三引号。",
            "字符串方法非常丰富：toUpperCase 与 toLowerCase 转换大小写，trim 去空白，split 切分，replace 替换，contains 判断包含，startsWith 判断前缀。",
            "插值表达式里可以写任意 Groovy 代码，例如方法调用与算术运算。要注意 GString 与 String 并不总是相等，需要时可用 toString 显式转换。"
          ],
          code: `def name = "Groovy"
def gs = "你好，\${name}！1 + 2 = \${1 + 2}"
println gs.getClass().simpleName
println gs.toString()

def s = "  Hello, LangRings  "
println s.trim()
println s.toUpperCase()
println s.toLowerCase()
println s.contains("LangRings")
println s.replace("LangRings", "Groovy")
println s.split(",").size()

def multi = """第一行
第二行：\${name}"""
println multi`,
          codeCaption: "GString 插值与字符串常用方法",
          keyPoints: [
            "双引号字符串支持插值，结果是 GString。",
            "单引号字符串是纯文本，不做插值。",
            "trim、split、replace、contains 是常用方法。",
            "必要时用 toString 把 GString 转成 String。"
          ]
        },
        {
          title: "第 9 章 · 列表与映射",
          body: [
            "列表用方括号创建，可以存放任意类型的元素。索引从零开始，负索引从末尾倒数，用范围切片可以一次取出多个元素。列表支持追加、插入、排序与去重等操作。",
            "映射用方括号加键值对创建，键默认是字符串，访问时用方括号加键名或点语法。映射的遍历可以用 each，同时拿到键与值两个参数。",
            "Groovy 为集合提供了大量函数式方法：collect 变换元素，findAll 按条件筛选，inject 归约，any 与 every 做存在性判断。链式调用让数据处理非常流畅。"
          ],
          code: `def list = [1, 2, 3, 4, 5]
println list[0]
println list[-1]
println list[1..3]
list << 6
println list

println list.collect { it * it }
println list.findAll { it % 2 == 0 }
println list.inject(0) { acc, n -> acc + n }
println list.any { it > 5 }

def map = [name: "Groovy", born: 2003]
println map.name
println map["born"]
map.creator = "James Strachan"
map.each { k, v -> println "\${k} = \${v}" }`,
          codeCaption: "List 与 Map 的创建、访问与函数式处理",
          keyPoints: [
            "列表与映射都用方括号创建，语法简洁。",
            "负索引从末尾倒数，范围可用来切片。",
            "collect、findAll、inject 是常用集合方法。",
            "映射支持点语法访问，遍历时可同时拿到键值。"
          ]
        },
        {
          title: "第 10 章 · 闭包",
          body: [
            "闭包是 Groovy 最重要的特性之一，本质是一段可以当作值传递的代码块，用花括号定义。闭包可以赋值给变量、作为参数传入方法，也能从方法中返回。",
            "闭包能捕获定义处的局部变量，形成闭包。默认参数名是 it，也可以显式声明多个参数。调用闭包用 call 方法，或者像方法一样直接用括号加参数。",
            "闭包可以指定 owner 与 delegate，这让它成为实现 DSL 的关键。集合的 each、collect、findAll 等方法都接受闭包，掌握闭包就等于掌握了 Groovy 的表达力核心。"
          ],
          code: `def square = { x -> x * x }
println square(5)
println square.call(6)

def factor = 3
def multiply = { x -> x * factor }
println multiply(4)

def add = { a, b -> a + b }
println add(2, 3)

def apply = { value, func -> func(value) }
println apply(10) { it * 2 }

def result = [1, 2, 3].collect { it * 10 }
println result`,
          codeCaption: "闭包定义、捕获变量与作为参数传递",
          keyPoints: [
            "闭包用花括号定义，可赋值、传参和返回。",
            "闭包捕获外部变量，形成闭包。",
            "默认参数名是 it，也可用箭头显式声明。",
            "集合方法与闭包配合是 Groovy 的核心写法。"
          ]
        },
        {
          title: "第 11 章 · 类与对象",
          body: [
            "Groovy 可以用 class 定义类，写法比 Java 简洁：字段默认是私有的，并自动生成 getter 与 setter。构造器参数可以直接写在类声明中，编译器会生成带参构造。",
            "创建对象用 new，访问属性时可以直接用点语法，底层会自动调用 getter 或 setter。Groovy 还支持命名参数构造，让对象创建过程更清晰。",
            "Groovy 类默认实现 Comparable 等接口的行为很灵活，也支持继承、接口与抽象类。脚本文件本身会被编译成一个类，顶层语句会放进 run 方法中执行。"
          ],
          code: `class Person {
    String name
    int age

    Person(String name, int age) {
        this.name = name
        this.age = age
    }

    String introduce() {
        "我叫\${name}，今年\${age}岁。"
    }

    boolean isAdult() {
        age >= 18
    }
}

def p = new Person("小红", 20)
println p.introduce()
println p.adult
p.age = 21
println "现在 \${p.age} 岁"

def q = new Person(name: "小明", age: 16)
println q.introduce()`,
          codeCaption: "类定义、属性访问与命名参数构造",
          keyPoints: [
            "class 定义类，字段自动生成 getter 与 setter。",
            "点语法访问属性，底层调用访问器方法。",
            "Groovy 支持命名参数形式的构造调用。",
            "脚本文件本身会被编译成一个类。"
          ]
        },
        {
          title: "第 12 章 · 元编程",
          body: [
            "元编程是 Groovy 的招牌能力：可以在运行时为类添加方法、拦截方法调用、动态创建对象。这让框架能用很少的代码实现强大的功能。",
            "metaClass 是每个对象都有的元对象，通过它可以给已有类动态添加方法，即使这个类来自 Java 标准库。methodMissing 与 propertyMissing 可以统一处理不存在的方法或属性。",
            "Expando 是一种可动态增减属性的对象，适合快速构造临时数据结构。元编程功能强大，但过度使用会降低代码可读性，应当在框架或 DSL 场景中谨慎使用。"
          ],
          code: `String.metaClass.shout = { -> delegate.toUpperCase() + "!" }
println "hello".shout()

class Dynamic {
    def methodMissing(String name, args) {
        "调用了不存在的方法：\${name}"
    }
}
def d = new Dynamic()
println d.sayHello("Groovy")

def expando = new Expando()
expando.name = "LangRings"
expando.greet = { "你好，\${name}" }
println expando.greet()

println 5.times { print it }`,
          codeCaption: "metaClass、methodMissing 与 Expando",
          keyPoints: [
            "metaClass 可在运行时为类添加方法。",
            "methodMissing 统一处理不存在的方法调用。",
            "Expando 支持动态添加属性与闭包。",
            "元编程强大但应谨慎使用，避免滥用。"
          ]
        },
        {
          title: "第 13 章 · 构建器与 DSL",
          body: [
            "构建器是 Groovy 实现 DSL 的常用手段。通过 Builder 类与闭包结合，可以用接近自然语言的语法创建树形结构或配置数据，代码既简洁又直观。",
            "标准库提供 MarkupBuilder 与 JsonBuilder，分别用来生成 XML 与 JSON。闭包的 delegate 被切换到构建器上，于是里面的方法调用会被解释为节点或字段。",
            "Gradle 的构建脚本正是这种思想的典型应用：用一段 Groovy 代码描述依赖、任务与插件，比传统的 XML 配置更易读写。自定义 DSL 时通常用方法链加闭包。"
          ],
          code: `import groovy.json.JsonOutput

def data = [name: "LangRings", langs: ["Groovy", "Clojure"]]
def json = JsonOutput.toJson(data)
println JsonOutput.prettyPrint(json)

class HtmlBuilder {
    String content = ""
    def html(Closure c) {
        content += "<html>"
        c.delegate = this
        c.call()
        content += "</html>"
        content
    }
    def body(Closure c) {
        content += "<body>"
        c.call()
        content += "</body>"
    }
    def p(String text) { content += "<p>\${text}</p>" }
}

def b = new HtmlBuilder()
println b.html {
    body {
        p "你好，Groovy DSL"
    }
}`,
          codeCaption: "JsonBuilder 输出与自建简易 DSL",
          keyPoints: [
            "构建器用闭包描述树形结构，是 DSL 的核心工具。",
            "JsonBuilder 与 MarkupBuilder 分别生成 JSON 与 XML。",
            "闭包的 delegate 决定其中方法调用的去向。",
            "Gradle 构建脚本是 Groovy DSL 的经典应用。"
          ]
        },
        {
          title: "第 14 章 · 与 Java 互操作",
          body: [
            "Groovy 运行在 JVM 上，可以直接使用任何 Java 类库：import 后照常 new 对象、调用方法即可。这种无缝互操作是 Groovy 最大的实用优势之一。",
            "Groovy 集合可以传给期望 Java 接口的方法，闭包也能自动转换为 SAM 接口的实现。反过来，Groovy 类也能被 Java 代码正常引用，只是需要把 Groovy 库加入依赖。",
            "Gradle 使用 Groovy 编写构建脚本，是它最著名的应用场景。理解了 Groovy 的语法与闭包，读懂并改造 build.gradle 文件就变得轻松许多。"
          ],
          code: `import java.time.LocalDate
import java.util.ArrayList

def today = LocalDate.now()
println "今天：\${today}"
println "明年：\${today.plusYears(1)}"

def list = new ArrayList<Integer>()
list.add(3)
list.add(1)
list.add(2)
println list.sort()

def comparator = { a, b -> a <=> b } as Comparator
println comparator.compare(2, 5)

// Gradle 构建脚本片段示意
// dependencies {
//     implementation "org.codehaus.groovy:groovy:3.0.9"
// }`,
          codeCaption: "调用 Java 类库、闭包转接口与 Gradle 片段",
          keyPoints: [
            "Groovy 可直接 import 并使用 Java 类。",
            "闭包可通过 as 转换为 SAM 接口实现。",
            "Groovy 类也能被 Java 代码引用。",
            "Gradle 的 build.gradle 是 Groovy DSL 的典型应用。"
          ]
        },
        {
          title: "第 15 章 · Spock 测试与学习路线",
          body: [
            "Spock 是 Groovy 生态中最受欢迎的测试框架，它用 given、when、then 这样的自然语言标签组织测试，可读性和表达力都很出色，尤其适合行为驱动开发。",
            "Groovy 生态还包括 Grails Web 框架、Grab 依赖管理、GPars 并发库等。由于语法与 Java 接近，Java 开发者往往能在很短时间内上手 Groovy。",
            "学习路线建议：先熟悉脚本语法与集合方法，再重点攻克闭包，然后了解类与元编程，最后结合 Gradle 构建脚本与 Spock 测试实战。闭包是贯穿 Groovy 各处的红线。"
          ],
          code: `// 用普通 Groovy 代码模拟 Spock 测试数据驱动的思想
def cases = [
    [score: 95, expected: "A"],
    [score: 75, expected: "B"],
    [score: 55, expected: "C"]
]

def grade = { int score ->
    score >= 90 ? "A" : score >= 60 ? "B" : "C"
}

cases.each { c ->
    def actual = grade(c.score)
    assert actual == c.expected : "输入 \${c.score}，期望 \${c.expected}，实际 \${actual}"
    println "通过：\${c.score} -> \${actual}"
}`,
          codeCaption: "模拟 Spock 数据驱动测试与断言",
          keyPoints: [
            "Spock 用 given/when/then 组织测试，可读性强。",
            "Grails、GPars、Grab 是 Groovy 生态的重要成员。",
            "Java 开发者上手 Groovy 通常很快。",
            "学习路线：脚本 → 集合 → 闭包 → 元编程 → Gradle 与 Spock。"
          ]
        }
      ]
    }
  ]
});

/* --- languages/haskell.js --- */
/* Haskell · 语言档案（已校准）
   依据：Wikipedia Haskell 时间线、Haskell 官方报告、GHC 发布记录
   关键事实：1990 年 Haskell 1.0 公布；
   1998 年 Haskell 98 标准；2005 年 GHC 成为主流编译器；
   2010 年 Haskell 2010 标准；2020 年之后 GHC 持续演进。
   受 Miranda 与 David Turner 的函数式思想影响。*/
LANG_REGISTRY.push({
  id: "haskell",
  name: "Haskell",
  zhName: "Haskell 语言",
  born: 1990,
  creator: "Haskell 委员会（受 Miranda / David Turner 影响）",
  color: "#5e5086",
  paradigm: "纯函数式 / 静态类型 / 惰性求值",
  tagline: "以纯函数、强类型与惰性求值著称，把数学般的严谨带入日常编程。",
  flagship: false,

  rings: [
    {
      year: 1990,
      version: "Haskell 1.0",
      title: "语言诞生",
      desc: "Haskell 1.0 由 Haskell 委员会公布，统一了当时众多惰性函数式语言的研究，命名致敬逻辑学家 Haskell Curry，确立了纯函数式与惰性求值的核心设计。"
    },
    {
      year: 1998,
      version: "Haskell 98",
      title: "首个标准",
      desc: "Haskell 98 标准发布，稳定了语言核心与标准库，成为事实上的基准版本。它让不同编译器实现有了共同遵循，推动了教学与工程的普及。"
    },
    {
      year: 2005,
      version: "GHC 崛起",
      title: "主流编译器成型",
      desc: "GHC（Glasgow Haskell Compiler）因性能优异、特性丰富而成为主流实现。它提供大量扩展与优化，让 Haskell 从研究语言走向真实项目。"
    },
    {
      year: 2010,
      version: "Haskell 2010",
      title: "标准更新",
      desc: "Haskell 2010 标准发布，在 Haskell 98 基础上纳入若干成熟特性并修复设计问题，成为继 98 版之后又一个被广泛引用的语言规范。"
    },
    {
      year: 2015,
      version: "工具链成熟",
      title: "生态壮大",
      desc: "Stack 与 Cabal 等构建工具成熟，Stackage 提供稳定的包集合，Hackage 社区模块迅速增长，Haskell 的工程化开发体验显著改善。"
    },
    {
      year: 2021,
      version: "GHC 9.x",
      title: "持续演进",
      desc: "2020 年之后 GHC 持续发布 9 系列版本，改进类型系统、线性类型与编译效率。语言在保持纯函数式内核的同时不断吸收现代编程需求。"
    }
  ],

  influencedBy: ["lisp", "scheme", "ml"],
  influences: ["scala", "rust", "swift"],

  tutorials: [
    {
      id: "haskell-zero",
      title: "Haskell 零基础完整教程",
      desc: "从表达式与函数到代数数据类型、类型类、IO 与单子，用系统路径掌握这门纯函数式语言的思维方式。",
      level: "系统课程",
      chapters: [
        {
          title: "第 1 章 · 认识 Haskell",
          body: [
            "Haskell 是一门纯函数式编程语言，1990 年由 Haskell 委员会公布，名字致敬逻辑学家 Haskell Curry。它的设计统一了当时惰性函数式语言的研究成果，并深受 Miranda 及其设计者 David Turner 的影响。",
            "纯函数式意味着函数没有副作用：同样的输入永远得到同样的输出，不修改外部状态。这让程序更容易推理、测试与并行化。惰性求值则让表达式只在需要时才计算，可以自然表达无限列表等结构。",
            "Haskell 拥有强大的静态类型系统，编译器能在运行前捕获大量错误。它长期是函数式编程教学与研究的核心语言，也影响了 Scala、Rust、Swift 等现代语言的类型与抽象设计。"
          ],
          codeCaption: "本章为概念介绍，无需运行代码",
          keyPoints: [
            "1990 年公布，命名致敬逻辑学家 Haskell Curry。",
            "纯函数式强调无副作用与引用透明。",
            "惰性求值只在需要时计算，支持无限结构。",
            "强静态类型系统能在编译期发现大量错误。"
          ],
          note: "学习 Haskell 的关键是转变思维方式：从命令式步骤转向表达式与组合。"
        },
        {
          title: "第 2 章 · 环境与第一个程序",
          body: [
            "安装 GHC（Glasgow Haskell Compiler）是最常见的起点，它自带解释器 GHCi 与编译器 ghc。安装后在终端输入 ghci 进入交互环境，可直接输入表达式查看结果，非常适合边学边试。",
            "Haskell 程序由定义组成，没有其他语言中的语句序列。入口点 main 的类型是 IO 单位。putStrLn 输出一行文本，print 把值转为字符串后输出。用 -- 开始单行注释，用花括号加短横线包裹块注释。",
            "运行方式有两种：在 GHCi 中用冒号 load 加载文件并调用 main；或用 ghc 编译源文件生成可执行文件。用 ghci 加载文件后，还能单独测试文件中的任意函数。"
          ],
          code: `main :: IO ()
main = do
  putStrLn "Hello, LangRings!"
  print (1 + 2)
  putStrLn "3 * 4 = 12"
  putStrLn "欢迎来到函数式世界"

-- 运行方式：
-- GHCi 中：:load hello.hs 然后输入 main
-- 编译：ghc hello.hs -o hello && ./hello`,
          codeCaption: "第一个 Haskell 程序",
          keyPoints: [
            "GHC 提供 ghci 解释器与 ghc 编译器。",
            "入口 main 的类型是 IO 单位。",
            "putStrLn 输出文本，print 输出值的字符串形式。",
            "双短横线开始单行注释。"
          ]
        },
        {
          title: "第 3 章 · 基本类型与类型注解",
          body: [
            "Haskell 的基本类型包括 Int（有界整数）、Integer（任意精度整数）、Double（双精度浮点）、Bool（布尔）、Char（字符）与 String（字符串，即字符列表）。类型名首字母必须大写，这是语法约定。",
            "Haskell 虽能自动推断类型，但为函数写上类型注解是良好习惯。双冒号表示「具有类型」，例如 n :: Int 表明 n 是整数。类型写在表达式之后，编译器会检查注解是否与推断结果一致。",
            "let 可在表达式内部定义局部变量，where 则挂在函数定义之后。两者都能绑定名称并参与类型推断。理解类型注解与推断的关系，是读懂编译器错误信息的关键。"
          ],
          code: `main :: IO ()
main = do
  let n = 42 :: Int
  let big = 12345678901234567890 :: Integer
  let piValue = 3.14159 :: Double
  let name = "Haskell" :: String
  let flag = True :: Bool
  let initial = 'H' :: Char

  print n
  print big
  print piValue
  putStrLn name
  print flag
  print initial
  putStrLn ("字符串长度: " ++ show (length name))`,
          codeCaption: "基本类型与类型注解",
          keyPoints: [
            "Int 有界，Integer 任意精度，Double 是双精度浮点。",
            "Bool 取值 True 与 False，String 是 Char 的列表。",
            "双冒号给出类型注解，编译器检查一致性。",
            "let 在表达式内定义局部变量。"
          ]
        },
        {
          title: "第 4 章 · 函数定义与模式匹配",
          body: [
            "Haskell 的函数由等式定义：函数名加参数，等号后是函数体。多参数函数依次列出参数，箭头在类型注解中分隔参数与返回类型。柯里化让多参数函数本质上是返回函数的一元函数。",
            "模式匹配允许针对不同参数形状分别定义方程。例如阶乘对零与非零分别定义，编译器按顺序匹配第一支成立的方程。模式还能解构列表与元组，让代码直接表达数据结构。",
            "保护式用竖线引导条件，提供比模式更灵活的分支。定义函数时写出完整模式与保护式，能让编译器检查是否覆盖所有情况，减少运行时错误。"
          ],
          code: `double :: Int -> Int
double x = x * 2

add :: Int -> Int -> Int
add a b = a + b

factorial :: Int -> Int
factorial 0 = 1
factorial n = n * factorial (n - 1)

describe :: Bool -> String
describe True = "是"
describe False = "否"

grade :: Int -> String
grade n
  | n >= 90 = "优秀"
  | n >= 60 = "及格"
  | otherwise = "不及格"

main :: IO ()
main = do
  print (double 5)
  print (add 3 4)
  print (factorial 5)
  putStrLn (describe True)
  putStrLn (grade 85)`,
          codeCaption: "函数定义、模式匹配与保护式",
          keyPoints: [
            "函数由等式定义，类型注解用箭头分隔参数与结果。",
            "模式匹配针对不同参数形状分别定义方程。",
            "保护式用竖线引导条件，otherwise 兜底。",
            "多参数函数本质上是柯里化的一元函数。"
          ]
        },
        {
          title: "第 5 章 · 列表与列表推导式",
          body: [
            "列表是 Haskell 最常用的数据结构，用方括号包裹、逗号分隔元素，元素类型必须相同。head 取首元素，tail 取剩余部分，length 求长度，sum 求和。空列表写作一对方括号。",
            "range 语法用两个点表示区间，如从一到十可写成方括号内两个点。它还能指定步长，并支持无限列表。take 函数从列表中取前若干个元素，与无限列表配合十分自然。",
            "列表推导式用方括号书写，形式是表达式后接竖线，再写生成器与过滤条件。它类似数学中的集合描述法，能简洁表达映射与筛选的组合。zip 可把两个列表配对成元组列表。"
          ],
          code: `main :: IO ()
main = do
  let nums = [1, 2, 3, 4, 5] :: [Int]
  print nums
  print (head nums)
  print (tail nums)
  print (length nums)
  print (sum nums)
  print (map (* 2) nums)
  print (filter even nums)

  let evens = [x * 2 | x <- [1 .. 10], even x]
  print evens
  print (take 5 [1 ..])
  print (zip [1, 2, 3] ["a", "b", "c"])
  print (nums ++ [6, 7])`,
          codeCaption: "列表操作与列表推导式",
          keyPoints: [
            "列表元素类型一致，head/tail/length/sum 是常用函数。",
            "区间语法可表示有限或无限列表。",
            "列表推导式由表达式、生成器与过滤条件组成。",
            "zip 配对两个列表，双加号拼接列表。"
          ]
        },
        {
          title: "第 6 章 · 递归",
          body: [
            "Haskell 没有传统的循环语句，重复计算靠递归表达。递归函数在自己的定义中调用自身，必须有一个或多个基础情形停止递推。编写递归的关键是找出更小的同类子问题。",
            "列表递归通常用模式匹配区分空列表与非空列表：空列表返回结果，非空列表处理首元素后递归处理尾部。这种结构与列表的归纳定义天然对应，是函数式编程的基本功。",
            "递归虽优雅，但要注意效率。简单的斐波那契递归会重复计算，可通过累积参数或尾递归改写。Haskell 的惰性求值还让递归能定义无限结构，配合 take 只取需要的部分。"
          ],
          code: `fib :: Int -> Int
fib 0 = 0
fib 1 = 1
fib n = fib (n - 1) + fib (n - 2)

sumList :: [Int] -> Int
sumList [] = 0
sumList (x:xs) = x + sumList xs

lengthList :: [a] -> Int
lengthList [] = 0
lengthList (_:xs) = 1 + lengthList xs

powers :: Int -> [Int]
powers 0 = []
powers n = 2 ^ (n - 1) : powers (n - 1)

main :: IO ()
main = do
  print (fib 10)
  print (sumList [1 .. 100])
  print (lengthList [1, 2, 3, 4])
  print (powers 5)`,
          codeCaption: "阶乘、列表递归与无限结构",
          keyPoints: [
            "递归用基础情形终止，再拆分为更小的子问题。",
            "列表递归用空列表与首元素加尾部的模式。",
            "下划线的通配符模式可忽略不需要的值。",
            "递归配合惰性求值可表达无限序列。"
          ]
        },
        {
          title: "第 7 章 · 高阶函数与 lambda",
          body: [
            "Haskell 中函数是一等公民，可作为参数传入、作为结果返回或存入数据结构。接收函数为参数或返回函数的函数称为高阶函数。map、filter、foldl 与 foldr 都是典型的高阶函数。",
            "lambda 表达式用反斜杠引导参数，箭头后是函数体，适合定义只用一次的匿名函数。它常与 map、filter 搭配，免去专门命名一个小函数的麻烦。部分应用则让函数少接收几个参数，返回一个新函数。",
            "foldl 从左向右累积，foldr 从右向右折叠，它们把列表归约为单个值。理解 fold 是掌握函数式数据处理的关键，因为许多列表操作都能用它表达。"
          ],
          code: `applyTwice :: (a -> a) -> a -> a
applyTwice f x = f (f x)

main :: IO ()
main = do
  print (applyTwice (+ 3) 10)
  print (map (\\x -> x * x) [1, 2, 3, 4])
  print (filter (\\x -> x > 2) [1, 2, 3, 4])
  print (foldl (+) 0 [1 .. 10])
  print (foldr (+) 0 [1 .. 10])

  let add = \\a b -> a + b
  print (add 2 3)

  let plusTen = (+ 10)
  print (plusTen 5)`,
          codeCaption: "高阶函数、lambda 与 fold",
          keyPoints: [
            "函数是一等公民，可传递、返回与存储。",
            "lambda 用反斜杠与箭头定义匿名函数。",
            "map/filter 映射筛选，foldl/foldr 归约列表。",
            "部分应用让函数少接收参数返回新函数。"
          ]
        },
        {
          title: "第 8 章 · 代数数据类型与 newtype",
          body: [
            "data 关键字定义代数数据类型，构造器首字母大写。Circle 携带半径，Rectangle 携带长宽，这样的类型能精确表达问题域。多个构造器表示「或」的关系，字段表示「与」的关系。",
            "deriving 子句让编译器自动生成 Show、Eq 等类型类的实例，省去手写样板代码。Show 让值可打印，Eq 支持相等比较。模式匹配能解构带字段的构造器，取出内部数据。",
            "newtype 是 data 的轻量版本，只能有一个构造器、一个字段，且不增加运行时开销。它适合给已有类型赋予新的语义，例如区分用户输入与内部标识，同时保留底层表示。"
          ],
          code: `data Shape
  = Circle Double
  | Rectangle Double Double

area :: Shape -> Double
area (Circle r) = pi * r * r
area (Rectangle w h) = w * h

data Color = Red | Green | Blue deriving (Show, Eq)

newtype UserId = UserId Int deriving (Show, Eq)

main :: IO ()
main = do
  print (area (Circle 2))
  print (area (Rectangle 3 4))
  print (Green == Blue)
  print (UserId 7)
  print (Red)`,
          codeCaption: "代数数据类型、deriving 与 newtype",
          keyPoints: [
            "data 定义带构造器的代数数据类型。",
            "deriving 自动生成 Show、Eq 等实例。",
            "模式匹配解构构造器并取出字段。",
            "newtype 零开销地赋予类型新语义。"
          ]
        },
        {
          title: "第 9 章 · 类型类",
          body: [
            "类型类定义一组函数的接口，某个类型实现这些函数后就成为该类的实例。Eq 提供相等比较，Ord 提供排序比较，Show 提供转字符串，Num 提供数值运算。类型注解中的双箭头加类名表示约束。",
            "例如函数签名中写形如 Show a 的双箭头，表示 a 必须能转为字符串。编译器在调用处检查约束是否满足，这种机制让函数既通用又安全，类似其他语言中的接口但更灵活。",
            "也可以自定义类型类与实例，为特定类型赋予统一行为。类型类是 Haskell 抽象能力的核心，它把「有哪些操作」与「类型如何实现」解耦，使代码能在不同数据类型间复用。"
          ],
          code: `data Person = Person String Int deriving (Show, Eq)

describe :: Show a => a -> String
describe x = "值是 " ++ show x

compareInt :: Ord a => a -> a -> String
compareInt x y
  | x < y = "小于"
  | x > y = "大于"
  | otherwise = "等于"

main :: IO ()
main = do
  let p = Person "Alice" 30
  print p
  putStrLn (describe 42)
  putStrLn (describe True)
  putStrLn (compareInt 3 5)
  print (Person "Bob" 25 == Person "Bob" 25)`,
          codeCaption: "类型类约束与派生实例",
          keyPoints: [
            "类型类定义接口，实例为具体类型实现操作。",
            "Eq/Ord/Show/Num 是常用标准类型类。",
            "双箭头加类名在签名中表示类型约束。",
            "deriving 能自动为常见类型类生成实例。"
          ]
        },
        {
          title: "第 10 章 · Maybe 与 Either",
          body: [
            "Haskell 用类型表达可能失败的计算。Maybe 有两个构造器：Nothing 表示没有结果，Just 包裹一个值。它替代了其他语言中的空值，让「可能缺失」在类型层面可见，调用者被迫处理。",
            "Either 能携带错误信息，左构造器通常表示错误，右构造器表示成功。它比 Maybe 多保留了失败原因，适合解析与验证场景。case 表达式或模式匹配可分别处理两种结果。",
            "Maybe 与 Either 都是代数数据类型，因此可用 map、fmap 等函数变换内部值，而不必层层拆开。用类型而非异常表达失败，是函数式编程提升可靠性的重要手段。"
          ],
          code: `safeDiv :: Int -> Int -> Maybe Int
safeDiv _ 0 = Nothing
safeDiv a b = Just (div a b)

parseNumber :: String -> Either String Int
parseNumber s =
  case reads s of
    [(n, "")] -> Right n
    _ -> Left ("无法解析: " ++ s)

main :: IO ()
main = do
  print (safeDiv 10 2)
  print (safeDiv 10 0)
  case safeDiv 10 2 of
    Just v -> print v
    Nothing -> putStrLn "除零错误"

  print (parseNumber "42")
  print (parseNumber "abc")

  case parseNumber "42" of
    Right n -> print (n + 1)
    Left err -> putStrLn err`,
          codeCaption: "Maybe 与 Either 表达可能失败的计算",
          keyPoints: [
            "Maybe 用 Nothing 与 Just 表示可能缺失的结果。",
            "Either 用构造器区分错误与成功并携带信息。",
            "case 表达式按构造器分别处理结果。",
            "用类型表达失败可让调用者显式处理。"
          ]
        },
        {
          title: "第 11 章 · IO 与 do 记法",
          body: [
            "Haskell 把副作用隔离在 IO 类型中，纯函数无法直接读写外部世界。getLine 读取一行输入，putStrLn 输出一行文本，它们的类型都带 IO。这种设计让纯代码保持可推理，副作用边界清晰可见。",
            "do 记法把多个 IO 动作顺序写出，看起来像命令式代码。左箭头从动作中取出结果，例如 name 箭头 getLine。let 在 do 块中绑定纯值，不需要 in。每一行代表一个按顺序执行的动作。",
            "最后一个表达式决定 do 块的返回值。print 与 putStrLn 返回 IO 单位，因此 main 的类型是 IO 单位。理解 IO 不是「包含值的盒子」而是「描述动作的计算」，是掌握 Haskell IO 的关键。"
          ],
          code: `main :: IO ()
main = do
  putStrLn "请输入名字："
  name <- getLine
  putStrLn ("你好, " ++ name)

  putStrLn "请输入年龄："
  ageStr <- getLine
  let age = read ageStr :: Int
  putStrLn ("明年你 " ++ show (age + 1) ++ " 岁")

  let greeting = "感谢使用"
  putStrLn greeting`,
          codeCaption: "do 记法与基本的输入输出",
          keyPoints: [
            "IO 类型隔离副作用，纯函数无法直接访问外部世界。",
            "do 记法把多个 IO 动作顺序组织。",
            "左箭头从动作中取出结果，let 绑定纯值。",
            "main 的类型是 IO 单位。"
          ]
        },
        {
          title: "第 12 章 · 模块与导入",
          body: [
            "模块用 module 声明，后接模块名与导出列表。导出列表括号中列出的名称才对外可见，其余隐藏，实现信息封装。导入方用 import 后接模块名，可配合导入列表只引入需要的函数。",
            "Haskell 标准库被组织成多个模块，Data.List 提供列表工具，Data.Map 提供映射，Data.Char 提供字符处理。GHCi 中可用冒号 info 查看某个函数的类型与所属模块。",
            "导入时若函数名冲突，可用限定导入加别名，例如把 Data.List 限定为 L，再用 L.sort 调用。组织良好的模块能让大型程序结构清晰、依赖明确。"
          ],
          code: `import Data.List (sort, nub, intercalate)
import qualified Data.Char as C

main :: IO ()
main = do
  print (sort [3, 1, 2, 1])
  print (nub [1, 2, 1, 3, 2])
  putStrLn (intercalate ", " ["a", "b", "c"])
  print (C.toUpper 'h')
  print (map C.toUpper "haskell")
  putStrLn (C.map toUpperSafe "hello")

toUpperSafe :: Char -> Char
toUpperSafe c = C.toUpper c`,
          codeCaption: "导入标准库模块与限定导入",
          keyPoints: [
            "module 声明可配合导出列表隐藏内部实现。",
            "import 可带导入列表，只引入需要的名称。",
            "qualified 限定导入用别名避免命名冲突。",
            "Data.List 与 Data.Char 是常用标准模块。"
          ]
        },
        {
          title: "第 13 章 · Functor、Applicative 与 Monad",
          body: [
            "Functor 是能用 fmap 映射内部值的类型构造器，列表与 Maybe 都是 Functor。fmap 接收一个函数与一个容器，把函数作用到容器中的每个值，保持容器结构不变。",
            "Applicative 在 Functor 基础上提供应用带上下文函数的能力，用纯函数符与应用符组合多个带上下文的值。Monad 再进一步，用绑定运算符把返回容器的函数串联，自动处理上下文传递。",
            "do 记法本质上是绑定运算符的语法糖。Maybe 的 Monad 会在遇到 Nothing 时短路，列表的 Monad 会展开所有组合。掌握这三层抽象，能写出简洁而通用的函数式代码。"
          ],
          code: `main :: IO ()
main = do
  print (fmap (+ 1) [1, 2, 3])
  print (fmap (+ 1) (Just 5))
  print ((+) <$> Just 3 <*> Just 4)
  print (Just 3 >>= \\x -> Just (x * 2))
  print ([1, 2] >>= \\x -> [x, x * 10])
  print (return 5 :: Maybe Int)

  let result = do
        a <- Just 10
        b <- Just 3
        return (a + b)
  print result`,
          codeCaption: "fmap、applicative 与 monad 绑定",
          keyPoints: [
            "Functor 用 fmap 映射容器内部的值。",
            "Applicative 用应用符组合带上下文的函数与值。",
            "Monad 用绑定运算符串联返回容器的函数。",
            "do 记法是绑定运算符的语法糖。"
          ]
        },
        {
          title: "第 14 章 · 惰性求值与性能",
          body: [
            "Haskell 默认惰性求值：表达式只在结果真正被需要时才计算。这让无限列表成为可能，只要不访问尾部就不会计算。take 与无限区间配合，能只生成前若干个元素。",
            "惰性带来表达力，也可能造成内存占用：未计算的表达式积累成大量 thunk，最终引发空间泄漏。严格求值可在必要时强制计算，避免堆积。理解求值时机的代价，是优化 Haskell 程序的关键。",
            "尾递归与累积参数能降低栈消耗。编译器优化如严格性分析会自动发现许多可提前计算的地方。写出正确类型与清晰结构通常比过早优化更重要，先用性能分析工具定位瓶颈。"
          ],
          code: `takeN :: Int -> [a] -> [a]
takeN 0 _ = []
takeN _ [] = []
takeN n (x:xs) = x : takeN (n - 1) xs

naturals :: [Int]
naturals = [1 ..]

ones :: [Int]
ones = 1 : ones

sumTail :: Int -> [Int] -> Int
sumTail acc [] = acc
sumTail acc (x:xs) = sumTail (acc + x) xs

main :: IO ()
main = do
  print (take 5 naturals)
  print (takeN 3 [1, 2, 3, 4, 5])
  print (take 5 ones)
  print (sumTail 0 [1 .. 10000])`,
          codeCaption: "无限列表、尾递归与累积参数",
          keyPoints: [
            "惰性求值只在需要时计算，支持无限列表。",
            "take 只取所需部分，避免计算整个无限结构。",
            "大量未计算表达式可能积累成空间泄漏。",
            "尾递归配合累积参数降低栈消耗。"
          ]
        },
        {
          title: "第 15 章 · 综合实战与学习路线",
          body: [
            "把代数数据类型、列表处理与 IO 组合起来，写一个简单的任务管理器：用 Task 类型表示任务，用函数添加与完成，用 mapM_ 逐个打印。这个小程序涵盖了本教程的核心概念。",
            "进阶学习应深入类型系统：理解函子、 applicative 与单子的定律，学习 Monad Transformer 与现代替代方案，熟悉 GHC 的常用扩展。同时掌握 Cabal 或 Stack 构建项目，阅读 Hackage 上的优秀库源码。",
            "Haskell 的价值不止于写代码，更在于训练严谨的抽象思维。即使最终使用其他语言，纯函数、不可变数据与强类型带来的思考方式也会长期受益。持续练习用类型描述问题，是精进的必经之路。"
          ],
          code: `data Task = Task String Bool deriving (Show, Eq)

addTask :: String -> [Task] -> [Task]
addTask title tasks = tasks ++ [Task title False]

done :: String -> [Task] -> [Task]
done title = map mark
  where
    mark (Task t _)
      | t == title = Task t True
      | otherwise = Task t False

main :: IO ()
main = do
  let tasks0 = []
  let tasks1 = addTask "学 Haskell" tasks0
  let tasks2 = addTask "写一个小项目" tasks1
  let tasks3 = done "学 Haskell" tasks2
  mapM_ print tasks3
  putStrLn ("共 " ++ show (length tasks3) ++ " 个任务")`,
          codeCaption: "综合实战：函数式任务管理器",
          keyPoints: [
            "用代数数据类型表示领域概念。",
            "mapM_ 对列表中每个元素执行 IO 动作。",
            "where 子句定义辅助函数，保护式处理条件。",
            "进阶方向：类型类定律、构建工具与阅读开源库。"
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

/* --- languages/julia.js --- */
/* Julia · 语言档案（已校准）
   依据：Julia 官方网站 julialang.org 博客与发布记录
   关键事实：2012 年 Jeff Bezanson、Stefan Karpinski、Viral Shah、Alan Edelman 在 MIT 首次发布 0.1；
   2015 年 0.4；2018 年 1.0；2021 年 1.6 LTS；2023 年 1.9 与 1.10。
   设计目标是解决科学计算中的两语言问题。*/
LANG_REGISTRY.push({
  id: "julia",
  name: "Julia",
  zhName: "科学计算语言",
  born: 2012,
  creator: "Jeff Bezanson / Stefan Karpinski / Viral Shah / Alan Edelman（MIT）",
  color: "#9558b2",
  paradigm: "多范式 / 科学计算 / 高性能",
  tagline: "兼具脚本的灵活与 C 的性能，为科学计算而生的现代语言。",
  flagship: false,

  rings: [
    {
      year: 2012,
      version: "Julia 0.1",
      title: "首次发布",
      desc: "Jeff Bezanson、Stefan Karpinski、Viral Shah 与 Alan Edelman 在 MIT 发布首个版本，目标是解决两语言问题：既能快速开发，又能获得接近 C 的运行效率。"
    },
    {
      year: 2014,
      version: "Julia 0.3",
      title: "性能飞跃",
      desc: "类型系统与多重派发大幅改进，编译器优化让性能显著提升，社区贡献的包生态开始成形，Julia 逐渐吸引科学计算领域的关注。"
    },
    {
      year: 2015,
      version: "Julia 0.4",
      title: "生态起步",
      desc: "发布 0.4 版本，引入不可变类型改进与更成熟的标准库，并行计算能力增强，为后续 packages 系统的统一打下基础。"
    },
    {
      year: 2018,
      version: "Julia 1.0",
      title: "正式稳定",
      desc: "经过六年开发正式发布 1.0，语言 API 趋于稳定，标志 Julia 走向生产可用，用户可以放心地构建长期维护的项目与生态。"
    },
    {
      year: 2021,
      version: "Julia 1.6 LTS",
      title: "长期支持",
      desc: "首个长期支持版本发布，带来编译器与预编译体验的改进，包加载更快，适合科研与生产环境中需要长期稳定依赖的场景。"
    },
    {
      year: 2022,
      version: "Julia 1.8 LTS",
      title: "新的 LTS",
      desc: "新的长期支持版本，改进包加载速度、泛型函数与并行能力，进一步提升日常开发体验与大型项目的可维护性。"
    },
    {
      year: 2023,
      version: "Julia 1.9 / 1.10",
      title: "持续精进",
      desc: "1.9 引入包扩展与预编译缓存的改进，1.10 进一步强化性能、不稳定性与开发体验，让 Julia 在科学计算领域愈发成熟。"
    }
  ],

  influencedBy: ["python", "r", "lisp", "c"],
  influences: ["python", "r"],

  tutorials: [
    {
      id: "julia-zero",
      title: "Julia 零基础完整教程",
      desc: "从变量与类型到多重派发、元编程与高性能计算，用这门现代语言系统掌握科学计算与数据分析。",
      level: "系统课程",
      chapters: [
        {
          title: "第 1 章 · 认识 Julia",
          body: [
            "Julia 于 2012 年诞生于 MIT，由 Jeff Bezanson、Stefan Karpinski、Viral Shah 与 Alan Edelman 共同创建。它的目标是解决长期困扰科学计算的两语言问题：用一种语言既能像脚本那样快速开发，又能获得接近 C 的运行性能。",
            "Julia 是动态类型的即时编译语言，基于 LLVM 生成高效机器码。它拥有优雅的数学语法、原生复数与矩阵支持、多重派发与强大的类型系统，特别适合科学计算、数值分析与数据科学。",
            "Julia 生态包含微分方程、优化、机器学习与数据框等高质量包。本教程从零基础出发，循序渐进覆盖语法、类型、多重派发、元编程与高性能计算，帮你建立完整的知识体系。"
          ],
          code: `# Julia 一览：类型、数组与函数
x = [1, 2, 3, 4]
println(sum(x))

f(a::Int) = a^2
println(f(5))`,
          codeCaption: "Julia 初体验",
          keyPoints: [
            "2012 年诞生于 MIT，旨在解决两语言问题。",
            "即时编译，兼顾开发效率与运行性能。",
            "数学语法优雅，原生支持矩阵与复数。",
            "生态涵盖微分方程、优化与机器学习等领域。"
          ]
        },
        {
          title: "第 2 章 · 环境与 REPL",
          body: [
            "从 Julia 官网下载安装包，或用 juliaup 版本管理器安装多个版本。运行 julia -v 验证。Julia 自带交互式环境，输入表达式即时求值，按问号进入帮助模式，按分号进入 shell 模式。",
            "Julia 脚本以点 jl 为扩展名，用 julia script.jl 运行。在交互式环境中可用 include 函数加载脚本。VS Code 配合 Julia 扩展是常用的开发环境，提供补全与调试支持。",
            "包管理用 Pkg：在交互式环境中按右方括号进入包模式，用 add 安装包。Julia 首次运行会有即时编译的预热开销，后续运行会复用缓存，速度会明显加快。"
          ],
          code: `# hello.jl —— 第一个 Julia 程序
println("Hello, LangRings!")
println("1 + 2 = ", 1 + 2)

name = "Julia"
println("你好，$name")

# 注释用井号
x = 3
y = 4
println("x + y = ", x + y)`,
          codeCaption: "第一个 Julia 程序",
          keyPoints: [
            "用 julia -v 验证，julia script.jl 运行点 jl 脚本。",
            "交互式环境中问号查帮助，分号进 shell，右方括号进包模式。",
            "字符串插值用美元符号加变量名。",
            "Pkg 管理包，首次即时编译会稍慢。"
          ]
        },
        {
          title: "第 3 章 · 变量与基本类型",
          body: [
            "Julia 变量无需声明类型，赋值即创建。变量名可用 Unicode 字符，例如希腊字母，区分大小写。约定上类型名大写开头，函数与变量小写，多个单词用下划线连接。",
            "核心类型包括整数、双精度浮点、布尔、字符与字符串。用 typeof 查看类型，isa 判断归属。不可变的值语义让 Julia 的类型行为清晰且便于编译器优化。",
            "类型有层次结构：整数是整数抽象类型的子类型，整数抽象类型又是实数抽象类型的子类型。抽象类型不可实例化，具体类型可以。理解类型树是掌握多重派发的前提。"
          ],
          code: `x = 42
println(typeof(x))
y = 3.14
println(typeof(y))
println(typeof("hi"))
println(typeof('a'))
println(x isa Integer)

α = 1.5
println(α * 2)

println(Int(3.7))
println(float(3))
println(promote(1, 2.0))`,
          codeCaption: "变量、类型与 isa",
          keyPoints: [
            "变量无需声明，typeof 查看类型，isa 判断归属。",
            "整数、浮点、布尔、字符与字符串是常用具体类型。",
            "类型有层次，整数属于整数抽象类型再到实数抽象类型。",
            "支持 Unicode 变量名与显式类型转换。"
          ]
        },
        {
          title: "第 4 章 · 整数、浮点与运算",
          body: [
            "Julia 的整数与浮点是真正的数值类型，支持完整的算术运算。普通除法总返回浮点，整除与取余各有运算符，幂运算用脱字符。大整数与大浮点提供任意精度计算能力。",
            "整数溢出会静默回绕，处理极大数值时要留意边界。位运算可直接使用。比较返回布尔值，可用短路的逻辑与、逻辑或、逻辑非组合条件判断。",
            "数学函数十分丰富，涵盖平方根、指数、对数、三角与绝对值。虚数单位用 im 表示，复数写起来与数学表达几乎一致。有理数用双斜杠构造，能保持精确的分数形式。"
          ],
          code: `println(7 ÷ 2)
println(7 % 2)
println(2^10)
println(7 / 2)
println(2 + 3im)
println(1//3 + 1//3)

println(sqrt(16))
println(exp(1))
println(round(3.7))

println(true && false)
println(1 < 2 || 3 > 4)

println(big(2)^100)`,
          codeCaption: "算术、复数与高精度",
          keyPoints: [
            "普通除法返回浮点，整除与取余各有专用运算符。",
            "im 表示虚部，双斜杠构造有理数保持精确。",
            "大整数与大浮点提供任意精度计算。",
            "逻辑运算短路求值，整数溢出会回绕。"
          ]
        },
        {
          title: "第 5 章 · 字符串与字符",
          body: [
            "字符串是 UTF-8 编码的不可变序列，用双引号定义，字符用单引号定义。字符串可插值，用美元符号加变量名或括号表达式。三个双引号可定义跨行的多行字符串。",
            "常用函数包括按字符计数、取最后一个索引、大小写转换、去除首尾空白、切分、替换与包含判断。字符串索引按字节偏移，处理非 ASCII 字符时需谨慎，通常用 eachindex 遍历。",
            "正则表达式用 r 前缀加引号定义，配合 match、eachmatch 与 replace 使用。字符串连接用星号而非加号。理解字节索引与字符索引的区别，是正确处理 Unicode 文本的关键。"
          ],
          code: `s = "Hello, Julia"
println(length(s))
println(uppercase(s))
println(lowercase(s))
println(s * " 你好")

name = "世界"
println("你好，$name！")
println("1 + 1 = $(1 + 1)")

println(split("a,b,c", ","))
println(replace("banana", "a" => "o"))
println(occursin("Julia", s))

println(match(r"J.lia", s))`,
          codeCaption: "字符串插值与常用操作",
          keyPoints: [
            "字符串用双引号、字符用单引号，星号连接字符串。",
            "美元符号加变量名或括号表达式做插值。",
            "length 按字符计，字节索引需注意 Unicode。",
            "r 前缀定义正则，match 与 replace 处理匹配。"
          ]
        },
        {
          title: "第 6 章 · 数组与矩阵",
          body: [
            "数组是 Julia 的核心数据结构。向量用方括号列出元素，矩阵用空格分隔列、分号分隔行。数组是类型参数化的，其类型包含元素类型与维度信息，这让编译器能生成高效代码。",
            "数组操作函数多以感叹号结尾，表示会修改传入的参数，例如 push! 与 pop!。广播用点语法实现，让函数按元素作用。切片用范围加冒号表示，可灵活取行或列。",
            "生成器表达式可简洁地构造数组，还能附加过滤条件。星号用于真正的矩阵乘法，逐元素乘法要显式使用点乘。广播与类型稳定的数组操作是 Julia 高性能的关键所在。"
          ],
          code: `v = [1, 2, 3, 4]
println(v)
println(v[2])
push!(v, 5)
println(v)

A = [1 2 3; 4 5 6]
println(A)
println(size(A))
println(A[1, :])
println(A')

println(v .+ 10)
println(sin.(v))
println([x^2 for x in 1:5])

B = [1 2; 3 4]
println(B * B)`,
          codeCaption: "数组、矩阵与广播",
          keyPoints: [
            "向量用方括号，矩阵用空格与分号构造，索引从 1 开始。",
            "带感叹号的函数会修改原数组。",
            "点语法做广播，实现逐元素运算。",
            "星号是矩阵乘法，点乘是逐元素乘。"
          ]
        },
        {
          title: "第 7 章 · 控制结构",
          body: [
            "条件语句以 if 开始，以 end 结束，中间可用 elseif 与 else。Julia 要求条件必须是布尔值，不像某些语言允许数字或对象。三元运算符可简洁表达二选一的赋值。",
            "循环包括 for 与 while 两种，范围对象可表示连续整数序列。循环中用 break 退出、continue 跳过。嵌套循环可以写在一行，用逗号分隔不同的迭代变量。",
            "控制结构会引入局部作用域，循环变量在循环外不可访问。理解作用域规则对避免变量遮蔽很重要，当需要在循环内修改外层变量时，要显式使用 global 声明。"
          ],
          code: `x = 85
if x >= 90
    println("优秀")
elseif x >= 60
    println("及格")
else
    println("不及格")
end

println(x >= 60 ? "通过" : "未通过")

for i in 1:5
    if i % 2 == 0
        continue
    end
    println(i)
end

i = 1
while i <= 3
    println("i=", i)
    global i += 1
end

for i in 1:2, j in 1:2
    println((i, j))
end`,
          codeCaption: "if / 三元 / for / while",
          keyPoints: [
            "条件必须是布尔值，elseif 与 end 配对。",
            "三元运算符用问号与冒号。",
            "for 与 while 循环，break 退出、continue 跳过。",
            "循环体是独立作用域，修改外层变量用 global。"
          ]
        },
        {
          title: "第 8 章 · 函数",
          body: [
            "Julia 函数用 function 关键字定义，也可用简洁的赋值形式。函数体最后一个表达式的值自动返回，也可用 return 提前返回。简洁形式让数学函数写起来非常直观。",
            "参数可加类型注解，用于限定类型并提高分派精度。默认参数直接写在参数列表中，关键字参数用分号分隔。可变参数用三个点收集为元组，便于处理不定数量的输入。",
            "函数可以返回多个值，实际返回一个元组，用解构赋值接收。匿名函数用箭头语法。函数是一类对象，可以赋值给变量、作为参数传递，也可以作为其他函数的返回值。"
          ],
          code: `function add(x, y)
    x + y
end
println(add(2, 3))

square(x) = x^2
println(square(5))

function greet(name::String, prefix="你好")
    println(prefix, "，", name)
end
greet("Julia")

function area(w; h=1)
    w * h
end
println(area(3; h=4))

function divmod(a, b)
    return div(a, b), rem(a, b)
end
q, r = divmod(17, 5)
println(q, " ", r)

f = x -> x * 2
println(f(10))`,
          codeCaption: "函数定义、参数与返回值",
          keyPoints: [
            "function 定义函数，末表达式自动返回。",
            "双冒号做类型注解，分号分隔关键字参数。",
            "三个点接收可变参数，箭头定义匿名函数。",
            "可返回元组并用解构接收多个值。"
          ]
        },
        {
          title: "第 9 章 · 类型系统",
          body: [
            "Julia 的类型系统是动态的，但即时编译器能在运行时获知类型并生成专用机器码。抽象类型用 abstract type 定义，用来描述概念层次；具体类型用 struct 定义，可以实例化。",
            "类型注解主要用于分派与性能提示，并非总是强制检查。参数化类型让容器携带元素类型信息，联合类型用 Union 表示。理解这些概念是写出高效 Julia 代码的基础。",
            "类型稳定性是高性能的关键：当函数返回类型可预测时，编译器能生成高度优化的代码。用宏可检查类型是否稳定。避免在容器中混装不同类型，是保持性能的重要习惯。"
          ],
          code: `println(Int <: Integer)
println(Float64 <: Real)

abstract type Animal end
struct Dog <: Animal
    name::String
end
println(Dog("小狗") isa Animal)

v = Int[1, 2, 3]
println(typeof(v))
println(v isa Vector{Int})

println(Union{Int, String} === Union{Int, String})

bad = [1, "two"]
println(typeof(bad))`,
          codeCaption: "抽象类型、具体类型与参数化",
          keyPoints: [
            "abstract type 定义抽象类型，struct 定义具体类型。",
            "子类型符号表示类型层次，参数化类型如整数向量。",
            "Union 组合多个类型。",
            "类型稳定带来高性能，可检查并诊断。"
          ]
        },
        {
          title: "第 10 章 · 多重派发",
          body: [
            "多重派发是 Julia 的核心特性：函数根据所有参数的类型选择具体方法。同一个函数名可定义多个方法，调用时编译器按最具体的匹配选择执行哪一个，这与传统面向对象只按接收者分派不同。",
            "定义方法只需给参数加类型注解。Julia 标准库大量使用多重派发，加法对整数、浮点与矩阵有不同实现，却共享统一的接口，让代码既通用又高效。",
            "多重派发让扩展变得优雅：新增类型时只需定义新方法，无需修改原有函数。理解方法表与最具体匹配规则，是写出地道 Julia 代码的关键一步。"
          ],
          code: `describe(x::Int) = "整数: $x"
describe(x::Float64) = "浮点: $x"
describe(x::String) = "字符串: $x"
describe(x) = "其他类型"

println(describe(42))
println(describe(3.14))
println(describe("hi"))
println(describe(true))

combine(a::Int, b::Int) = a + b
combine(a::String, b::String) = a * b
println(combine(1, 2))
println(combine("a", "b"))

println(methods(describe))`,
          codeCaption: "多重派发与方法",
          keyPoints: [
            "函数按所有参数类型选择方法，即多重派发。",
            "带类型注解的参数定义不同方法。",
            "最具体匹配决定调用哪个方法。",
            "新增类型只需加方法，扩展性极佳。"
          ]
        },
        {
          title: "第 11 章 · 结构体与面向对象",
          body: [
            "struct 定义不可变具体类型，字段可带类型注解。不可变对象便于编译器优化，赋值采用值语义。可变结构体用 mutable struct 定义，其字段可以在创建后修改。",
            "字段用点号访问。通过为函数定义接受该类型的方法，可以让类型拥有行为，实现类似面向对象的封装。Julia 更推荐函数加类型加方法的组合，而非传统的类继承体系。",
            "组合优于继承：通过字段包含其他类型来复用行为。参数化结构体让类型本身泛型化。理解 Julia 独特的面向对象风格，能帮助你写出更灵活、更贴近数学模型的程序。"
          ],
          code: `struct Point{T}
    x::T
    y::T
end

p = Point(3.0, 4.0)
println(p.x, " ", p.y)
println(typeof(p))

distance(p::Point) = sqrt(p.x^2 + p.y^2)
println(distance(p))

mutable struct Counter
    n::Int
end
c = Counter(0)
c.n += 1
println(c.n)

println(Point(1, 2))`,
          codeCaption: "struct、参数化类型与方法",
          keyPoints: [
            "struct 不可变、mutable struct 可变，字段可带类型注解。",
            "参数化结构体支持泛型。",
            "通过给函数定义类型方法实现行为。",
            "Julia 倾向组合与多重派发，而非类继承。"
          ]
        },
        {
          title: "第 12 章 · 模块与包",
          body: [
            "模块定义独立的命名空间，用 module 开始、end 结束。用 export 声明对外导出的名字，外部通过 using 或 import 加载模块。模块隔离内部定义，避免不同库之间的命名冲突。",
            "包是可复用的模块集合，由 Pkg 管理。在包模式下用 add 安装，用 using 加载。项目通过项目文件与清单文件管理依赖，保证不同环境下版本一致，便于复现。",
            "标准库随 Julia 一起分发，涵盖线性代数、统计与日期等。自定义模块通常放在源码目录，并遵循包名与模块名一致的约定。理解模块与包管理，是组织大型项目的基础。"
          ],
          code: `module Geometry
export area_rect, area_circle

area_rect(w, h) = w * h
area_circle(r) = π * r^2

end

using .Geometry
println(area_rect(3, 4))
println(area_circle(1))

using Statistics
println(mean([1, 2, 3]))
println(std([1, 2, 3]))`,
          codeCaption: "模块定义与 using",
          keyPoints: [
            "module 定义命名空间，export 导出名字。",
            "using 与 import 加载模块，点号前缀表示当前文件模块。",
            "Pkg 用 add 安装项目依赖。",
            "Statistics 与 LinearAlgebra 等标准库直接可用。"
          ]
        },
        {
          title: "第 13 章 · 元编程与宏",
          body: [
            "Julia 的元编程基于表达式：代码本身可被视为数据，用冒号加括号引用表达式，用 parse 解析字符串，用 eval 执行表达式。这让程序能够生成和操作代码，是 Julia 表达力的重要来源。",
            "宏用 macro 定义，以 at 符号调用。宏在解析阶段展开，接收表达式并返回新的表达式。内置的计时、显示与断言等宏十分常用，宏也能消除重复代码或实现领域专用语言。",
            "生成函数可根据参数类型生成专门代码。元编程强大但需要谨慎，宏的卫生性用于避免变量冲突，必要时用 esc 保持变量引用正确。掌握元编程，能写出高度抽象的代码。"
          ],
          code: `ex = :(1 + 2 * 3)
println(ex)
println(eval(ex))

macro sayhello(name)
    return :(println("你好，", $name))
end
@sayhello "Julia"

x = 10
@show x
@time (1 + 1)

macro myassert(cond)
    return :($(esc(cond)) || error("断言失败"))
end
@myassert 1 < 2`,
          codeCaption: "表达式、宏与元编程",
          keyPoints: [
            "冒号加括号引用表达式，eval 执行，parse 解析。",
            "macro 定义宏，at 符号调用，在解析期展开。",
            "内置显示、计时与断言宏非常常用。",
            "宏卫生用 esc 保持变量引用正确。"
          ]
        },
        {
          title: "第 14 章 · 高性能与并行",
          body: [
            "Julia 高性能的秘诀在于即时编译、类型稳定与专用化。避免全局变量、保持类型稳定、使用边界检查与向量化提示，能显著提升性能。用计时宏对代码做基准测试是优化的第一步。",
            "多线程用线程宏并行执行循环，通过环境变量设置线程数量。异步任务用 async 宏创建，用 yield 让出控制权，通道在任务之间安全传递数据，适合 I/O 密集型场景。",
            "分布式计算用标准库添加进程并分发循环，共享数组在进程间共享数据。GPU 编程有专门的包支持。Julia 让高性能计算写起来像脚本一样简单，这是它最独特的魅力。"
          ],
          code: `using Base.Threads

@time sum(1:1_000_000)

total = Ref(0)
@threads for i in 1:1000
    total[] += 1
end
println(total[])

t = @async begin
    sleep(0.1)
    println("异步任务完成")
end
wait(t)

ch = Channel{Int}(2)
put!(ch, 1)
println(take!(ch))`,
          codeCaption: "计时、多线程与异步任务",
          keyPoints: [
            "即时编译、类型稳定与专用化是性能根基。",
            "计时宏用于基准测试。",
            "线程宏实现多线程，async 宏创建异步任务。",
            "通道在任务之间传递数据。"
          ]
        },
        {
          title: "第 15 章 · 科学计算实战",
          body: [
            "把所学组合起来解决实际问题：求解常微分方程。Julia 的微分方程生态是科学计算的旗舰，提供统一接口处理常微分、随机微分与微分代数方程，性能常优于传统工具。",
            "线性代数用标准库完成矩阵分解、特征值计算与线性方程组求解，底层直接调用优化的数学库。自写数值算法在类型稳定时也能获得接近底层语言的性能。",
            "优化用 JuMP 建模并选择求解器，机器学习用 Flux 构建模型。Julia 的生态让研究者用同一种语言完成建模、仿真、可视化与部署，真正弥合了长期存在的两语言鸿沟。"
          ],
          code: `using LinearAlgebra

A = [4.0 1.0; 1.0 3.0]
b = [1.0, 2.0]
x = A \\ b
println(x)

println(eigvals(A))

f(x) = sin(x)
n = 10_000
h = 1.0 / n
s = (f(0) + f(1)) / 2
for i in 1:n-1
    s += f(i * h)
end
println(s * h)`,
          codeCaption: "线性代数与数值积分实战",
          keyPoints: [
            "反斜杠运算符直接求解线性系统，底层调用优化数学库。",
            "LinearAlgebra 提供分解与特征值等工具。",
            "自写循环在类型稳定时接近底层语言性能。",
            "微分方程、JuMP 与 Flux 构成完整科学生态。"
          ]
        }
      ]
    }
  ]
});

/* --- languages/kotlin.js --- */
/* Kotlin · 语言档案（已校准）
   依据：JetBrains 官方博客、Kotlin 发布公告、Google I/O 官方消息
   关键事实：2011 年 JetBrains 公布 Kotlin 项目；2012 年以 Apache 2.0 开源；
   2016 年 Kotlin 1.0 发布；2017 年 Google I/O 宣布 Android 官方支持；
   2019 年成为 Android 开发首选语言；2021 年协程稳定。*/
LANG_REGISTRY.push({
  id: "kotlin",
  name: "Kotlin",
  zhName: "科特林语言",
  born: 2011,
  creator: "JetBrains",
  color: "#a97bff",
  paradigm: "多范式 / 静态类型 / 面向对象与函数式",
  tagline: "简洁、安全、与 Java 无缝互操作的现代 JVM 语言，Android 开发的官方首选。",
  flagship: false,

  rings: [
    {
      year: 2011,
      version: "项目公布",
      title: "JetBrains 亮相",
      desc: "JetBrains 公布 Kotlin 项目，目标是打造一门更简洁、更安全、能与 Java 完全互操作的 JVM 语言，名字取自圣彼得堡附近的科特林岛。"
    },
    {
      year: 2012,
      version: "开源",
      title: "开放源代码",
      desc: "Kotlin 以 Apache 2.0 许可证开源，代码托管到 GitHub，社区开始参与建设，编译器与工具链逐步走向成熟。"
    },
    {
      year: 2016,
      version: "Kotlin 1.0",
      title: "第一个稳定版",
      desc: "历经多年预览，Kotlin 1.0 正式发布，JetBrains 宣布这是可用于生产环境的稳定版本，语言特性与标准库就此定型。"
    },
    {
      year: 2017,
      version: "Android 官方支持",
      title: "Google I/O 宣布",
      desc: "Google 在 I/O 大会宣布 Android 对 Kotlin 提供官方支持，Android Studio 内置工具链，Kotlin 从此进入主流移动开发视野。"
    },
    {
      year: 2019,
      version: "首选语言",
      title: "Android 开发首选",
      desc: "Google 宣布 Kotlin 成为 Android 开发的首选语言，新项目与官方文档全面向 Kotlin 倾斜，生态迎来爆发式增长。"
    },
    {
      year: 2021,
      version: "协程稳定",
      title: "异步编程成熟",
      desc: "Kotlin 协程迎来稳定版，结构化并发与 Flow 数据流成为处理异步与响应式编程的推荐方案，语言在服务端与移动端同时发力。"
    }
  ],

  influencedBy: ["java", "scala", "csharp"],
  influences: ["dart", "swift"],

  tutorials: [
    {
      id: "kotlin-zero",
      title: "Kotlin 零基础完整教程",
      desc: "从变量与函数到类与空安全，再到 Lambda、集合与协程，用 15 章真正掌握这门简洁而强大的现代 JVM 语言。",
      level: "系统课程",
      chapters: [
        {
          title: "第 1 章 · 认识 Kotlin",
          body: [
            "Kotlin 由 JetBrains 于 2011 年公布，2016 年发布 1.0 稳定版。它运行在 JVM 上，语法比 Java 简洁得多，同时与 Java 代码完全互操作，可以平滑迁移既有项目。",
            "Kotlin 兼具面向对象与函数式特性：空安全从类型系统层面消除空指针异常，数据类与扩展函数让样板代码大幅减少，协程则让异步代码写得像同步代码一样直观。",
            "2017 年 Google 宣布 Android 官方支持，2019 年 Kotlin 成为 Android 首选语言。如今它也广泛用于服务端（Ktor、Spring Boot）、多平台（KMP）和数据工程。本教程从零开始。"
          ],
          keyPoints: [
            "2011 年由 JetBrains 公布，2016 年发布 1.0 稳定版。",
            "运行在 JVM 上，与 Java 完全互操作。",
            "空安全、数据类、扩展函数与协程是核心特色。",
            "2019 年成为 Android 开发首选语言。"
          ],
          code: `fun main() {
    val language = "Kotlin"
    println(language.uppercase())
    println(language.length)
}`,
          codeCaption: "简洁语法初体验"
        },
        {
          title: "第 2 章 · 环境与第一个程序",
          body: [
            "学习 Kotlin 最省事的方式是安装 IntelliJ IDEA 社区版，它内置 Kotlin 插件。命令行用户可安装 kotlinc 编译器，用 kotlinc -version 验证版本。",
            "Kotlin 程序的入口是 main 函数，写法是 fun main()。println 输出一行文本。与 Java 不同，Kotlin 语句末尾不需要分号，代码块用花括号包围。",
            "字符串模板是 Kotlin 的便利特性：在字符串中直接用美元符号加变量名插入值，复杂表达式则用美元符号加花括号。编译运行可用 IDEA 一键执行，或 kotlinc 编译后用 kotlin 启动。"
          ],
          code: `// Hello.kt —— 第一个 Kotlin 程序
fun main() {
    println("Hello, LangRings!")
    println("1 + 2 = \${1 + 2}")

    val name = "Kotlin"
    println("你好, \$name!")
}`,
          codeCaption: "第一个 Kotlin 程序",
          keyPoints: [
            "用 IntelliJ IDEA 或 kotlinc 编译器学习 Kotlin。",
            "程序入口是 fun main()，语句末尾无需分号。",
            "println 输出一行并换行。",
            "字符串模板用美元符号插入变量或表达式。"
          ]
        },
        {
          title: "第 3 章 · 变量与基本类型",
          body: [
            "Kotlin 用 val 声明只读变量，用 var 声明可变变量。val 声明的变量一旦赋值就不能重新赋值，优先使用 val 是 Kotlin 的最佳实践，能让代码更安全。",
            "基本类型包括 Int、Long、Float、Double、Boolean、Char、String 等，与 Java 的包装类型不同，它们没有隐式的装箱开销。类型通常在赋值时自动推断，也可以显式标注。",
            "Kotlin 不做隐式类型转换，小类型不会自动变成大类型，必须调用 toInt、toLong、toDouble 等方法显式转换。这种严格性避免了很多隐蔽的数值错误。"
          ],
          code: `fun main() {
    val n: Int = 42
    val pi: Double = 3.14159
    val ok: Boolean = true
    val msg: String = "Kotlin rules"
    val c: Char = 'K'

    println(n.javaClass.simpleName)
    println("\$n \$pi \$ok \$msg \$c")

    var count = 0
    count += 1
    println("count = \$count")

    val big = n.toLong()
    println("big = \$big")
}`,
          codeCaption: "val / var 与基本类型",
          keyPoints: [
            "val 声明只读变量，var 声明可变变量，优先用 val。",
            "类型可自动推断，也可显式标注在变量名之后。",
            "没有隐式类型转换，需用 toInt/toLong 等方法。",
            "基本类型无装箱开销，性能接近 Java 原生类型。"
          ]
        },
        {
          title: "第 4 章 · 运算符与表达式",
          body: [
            "Kotlin 的算术、比较与逻辑运算符与大多数语言相似。整数相除会得到整数商，想要小数结果需要把操作数写成浮点类型。取余运算符对负数也遵循数学上的定义。",
            "Kotlin 的运算符也是通过特定的成员函数或扩展函数实现的，例如加号对应 plus，因此可以被自定义类型重载。区间运算符两个点表示闭区间，until 表示不含终点，step 可指定步长。",
            " Elvis 运算符冒号问号是 Kotlin 的特色之一，用于给可空表达式提供默认值。范围检查用 in 与 !in，可以判断一个值是否落在区间或集合中。"
          ],
          code: `import kotlin.math.pow

fun main() {
    println(2.0.pow(10.0))
    println(7 / 2)
    println(7.0 / 2)
    println(7 % 3)
    println(5 > 3)
    println(true && false)
    println(!false)
    println(3 in 1..10)
    println(11 !in 1..10)

    val name: String? = null
    println(name ?: "匿名")
}`,
          codeCaption: "运算符、区间与 Elvis 运算符",
          keyPoints: [
            "整数相除得到整数商，浮点运算需使用浮点类型。",
            "区间用两个点或 until 表示，step 指定步长。",
            "in 与 !in 判断成员归属；幂运算用 pow 函数。",
            "Elvis 运算符冒号问号为可空值提供默认值。"
          ]
        },
        {
          title: "第 5 章 · 输入与输出",
          body: [
            "println 输出并换行，print 输出不换行。标准库的 readLine 从键盘读取一行并返回可空的 String，因为输入流可能已经结束，所以要用 Elvis 运算符提供默认值。",
            "Kotlin 承接 Java 的格式化输出能力，可以用 System.out.printf 配合占位符。百分号 s 对应字符串，百分号 d 对应整数，百分号 n 表示平台相关的换行。",
            "字符串模板让日常输出更简洁：美元符号加变量名即可插值，美元符号加花括号可以放任意表达式。注意在普通字符串中插入美元符号本身需要用反斜杠转义。"
          ],
          code: `fun main() {
    print("请输入姓名：")
    val name = readLine() ?: "匿名"
    println("你好，\$name！")

    val age = 25
    println("姓名：\$name，年龄：\$age")

    System.out.printf("格式化：%s %d%n", name, age)
    println("美元符号本身：\\$name")
}`,
          codeCaption: "输入输出与字符串模板",
          keyPoints: [
            "println 换行，print 不换行。",
            "readLine 返回可空值，用 Elvis 运算符提供默认值。",
            "System.out.printf 支持 C 风格格式化占位符。",
            "字符串模板可插入变量与表达式，美元符号需转义。"
          ]
        },
        {
          title: "第 6 章 · 选择结构",
          body: [
            "if 在 Kotlin 中既是语句也是表达式，作为表达式时会有返回值，因此可以直接把 if 的结果赋给变量。多分支用 else if，所有分支都带花括号时结构清晰。",
            "when 表达式比 if 链更适合多路分支，它按条件逐项匹配，支持多个值共用一个分支、范围判断、类型判断，也可以不带参数充当条件分支。",
            "when 必须有 else 分支，除非编译器能确认已经覆盖所有可能。因为 if 和 when 都有返回值，Kotlin 里很少需要三元运算符。"
          ],
          code: `fun main() {
    val score = 85

    if (score >= 90) {
        println("优秀")
    } else if (score >= 60) {
        println("及格")
    } else {
        println("不及格")
    }

    val grade = when (score / 10) {
        10, 9 -> "A"
        8, 7 -> "B"
        6 -> "C"
        else -> "D"
    }
    println("\$score 分是 \$grade 等级")

    val result = if (score >= 60) "通过" else "未通过"
    println(result)
}`,
          codeCaption: "if 表达式与 when 表达式",
          keyPoints: [
            "if 是表达式，可以直接把结果赋值给变量。",
            "when 支持多值、范围与类型匹配，需有 else 分支。",
            "when 可替代复杂的 if 链，可读性更好。",
            "Kotlin 没有三元运算符，用 if 表达式代替。"
          ]
        },
        {
          title: "第 7 章 · 循环结构",
          body: [
            "for 循环遍历区间、数组、集合等任何可迭代对象，写法是 for (item in collection)。配合区间与 step 可以灵活控制计数，downTo 则用于递减遍历。",
            "while 与 do...while 在条件为真时重复执行，do...while 至少执行一次。循环里用 break 跳出、continue 跳过本次，带标签的写法还能跳出外层循环。",
            "repeat 函数把重复固定次数的场景写得很简洁，它的 it 参数表示当前序号。需要索引时可以用 indices 属性或 withIndex 函数。"
          ],
          code: `fun main() {
    var sum = 0
    for (i in 1..10) {
        sum += i
    }
    println("1 到 10 的和 = \$sum")

    for (i in 1..10 step 2) {
        println("步长 2：\$i")
    }

    for (i in 5 downTo 1) {
        print("\$i ")
    }
    println()

    var i = 1
    while (i <= 5) {
        println("i = \$i")
        i++
    }

    repeat(3) { println("第 \${it + 1} 次") }
}`,
          codeCaption: "for / while / repeat 循环",
          keyPoints: [
            "for 遍历区间、数组与集合，用 in 关键字。",
            "step 指定步长，downTo 递减遍历。",
            "while 条件循环，break 跳出，continue 跳过本次。",
            "repeat 适合固定次数的重复，it 是当前序号。"
          ]
        },
        {
          title: "第 8 章 · 字符串",
          body: [
            "Kotlin 的 String 是不可变的。普通字符串用双引号创建，支持转义字符与模板插值；三引号字符串是原始字符串，内容按原样保留，常用于多行文本与正则表达式。",
            "原始字符串可用 trimMargin 去掉每行前的竖线前缀，从而既保持代码缩进又得到整洁的结果。字符串模板中的复杂表达式要用美元符号加花括号包起来。",
            "常用方法包括 uppercase、lowercase、trim、length、contains、replace、substring、split 等。这些函数大多返回新字符串，因为字符串本身不可变。"
          ],
          code: `fun main() {
    val a = "Hello"
    val b = "World"
    println(a + ", " + b)
    println(a.uppercase())
    println(a.lowercase())
    println(a.length)
    println(a[1])
    println(a.contains("ell"))
    println("  \$a  ".trim())
    println(a.replace("l", "L"))
    println(a.substring(1, 4))

    val raw = """
        |第一行
        |第二行
    """.trimMargin()
    println(raw)
}`,
          codeCaption: "普通字符串与原始字符串",
          keyPoints: [
            "字符串不可变，操作返回新字符串。",
            "三引号创建原始字符串，内容不做转义处理。",
            "trimMargin 可去除原始字符串的缩进前缀。",
            "uppercase/lowercase/trim/replace 是常用方法。"
          ]
        },
        {
          title: "第 9 章 · 数组与集合",
          body: [
            "Kotlin 用 arrayOf 创建数组，用方括号加下标访问元素，size 属性取长度。数组的元素类型固定，但可以用 Array<T> 泛型构造更复杂的数组。",
            "集合分为只读与可变两类：listOf、setOf、mapOf 创建只读集合，mutableListOf、mutableSetOf、mutableMapOf 创建可变集合。只读不等于不可变，只是没有提供修改接口。",
            "map 由键值对组成，可以用中缀函数 to 创建，读取用方括号加键名。集合与数组都能用 for 遍历，也都能使用丰富的扩展函数做变换。"
          ],
          code: `fun main() {
    val arr = arrayOf(1, 2, 3, 4, 5)
    println(arr[0])
    println(arr.size)
    println(arr.joinToString())

    val list = listOf(1, 2, 3, 4, 5)
    println(list[2])

    val mutable = mutableListOf(1, 2)
    mutable.add(3)
    mutable.removeAt(0)
    println(mutable)

    val set = setOf("a", "b", "a")
    println("集合大小 = \${set.size}")

    val map = mapOf("name" to "JetBrains", "year" to 2011)
    println(map["name"])
}`,
          codeCaption: "数组、List、Set 与 Map",
          keyPoints: [
            "arrayOf 创建数组，下标访问，size 取长度。",
            "listOf/setOf/mapOf 只读，mutable 版本可变。",
            "map 用 to 创建键值对，用方括号加键读取。",
            "joinToString 可把集合拼接为字符串。"
          ]
        },
        {
          title: "第 10 章 · 函数",
          body: [
            "用 fun 定义函数，参数写成名字加冒号加类型，返回类型写在参数列表之后。单表达式函数可以用等号简写，编译器会自动推断返回类型。",
            "Kotlin 支持默认参数与命名参数，调用时可以跳过有默认值的参数，也能按名字传参，这大大减少了对重载函数的需求。可变参数用 vararg 标记。",
            "函数是一等公民，可以作为参数传递或作为返回值。Unit 表示没有返回值，通常可以省略。局部函数可以在函数内部定义，用于封装只在一处使用的小逻辑。"
          ],
          code: `fun greet(name: String, greeting: String = "你好"): String {
    return "$greeting，$name！"
}

fun sumAll(vararg nums: Int): Int = nums.sum()

fun main() {
    println(greet("Kotlin"))
    println(greet("JetBrains", "早上好"))
    println(greet(greeting = "欢迎", name = "开发者"))
    println(sumAll(1, 2, 3, 4))

    val pair = Pair(1, "one")
    println("\${pair.first} - \${pair.second}")

    fun double(x: Int) = x * 2
    println(double(21))
}`,
          codeCaption: "函数、默认参数与命名参数",
          keyPoints: [
            "fun 定义函数，单表达式函数可用等号简写。",
            "默认参数与命名参数可减少对重载的需求。",
            "vararg 标记可变参数；Unit 表示无返回值。",
            "函数是一等公民，可传递与返回。"
          ]
        },
        {
          title: "第 11 章 · 类与对象",
          body: [
            "用 class 定义类，主构造函数直接写在类名之后。属性可以在主构造函数中用 val 或 var 声明，Kotlin 会自动生成字段与访问器，因此不需要手写 getter 和 setter。",
            "类的成员方法用 fun 定义，访问属性直接用名字。创建对象不需要 new 关键字，直接调用构造函数即可。init 块在主构造时执行，用于放置初始化逻辑。",
            "Kotlin 没有 static 关键字，静态成员通过伴生对象 companion object 定义。可见性默认是 public，还可以用 private、protected、internal 控制访问范围。"
          ],
          code: `class Person(val name: String, var age: Int) {
    init {
        println("创建对象：\$name")
    }

    fun introduce(): String = "我叫\$name，今年\$age岁。"

    fun isAdult(): Boolean = age >= 18

    companion object {
        const val SPECIES = "人类"
    }
}

fun main() {
    val p = Person("小红", 20)
    println(p.introduce())
    println(p.isAdult())
    p.age = 21
    println("\${p.name} 现在 \${p.age} 岁")
    println(Person.SPECIES)
}`,
          codeCaption: "类、主构造函数与伴生对象",
          keyPoints: [
            "主构造函数写在类名后，属性用 val/var 直接声明。",
            "创建对象不用 new；init 块在主构造时执行。",
            "自动生成访问器，无需手写 getter/setter。",
            "用 companion object 定义静态成员。"
          ]
        },
        {
          title: "第 12 章 · 继承、数据类与枚举",
          body: [
            "Kotlin 的类默认是 final，要被继承必须加 open 关键字。覆写方法同样需要显式写 override，这让继承关系一目了然，避免意外覆写。",
            "数据类用 data class 声明，编译器自动生成 equals、hashCode、toString、copy 与解构函数，非常适合表示只包含数据的模型。copy 可以方便地创建只改动部分字段的副本。",
            "枚举类用 enum class 定义，每个枚举常量都是对象，可以有属性和方法。密封类 sealed class 则用于表示受限的继承结构，常与 when 表达式配合做 exhaustive 匹配。"
          ],
          code: `open class Animal(val name: String) {
    open fun speak() = "\$name 发出声音"
}

class Dog(name: String) : Animal(name) {
    override fun speak() = "\$name 汪汪叫"
}

data class User(val name: String, val age: Int)

enum class Direction { NORTH, SOUTH, EAST, WEST }

fun main() {
    val dog: Animal = Dog("旺财")
    println(dog.speak())

    val u = User("小明", 18)
    println(u)
    println(u.copy(age = 19))
    val (n, a) = u
    println("\$n \$a")

    println(Direction.NORTH)
}`,
          codeCaption: "继承、数据类与枚举",
          keyPoints: [
            "类与方法默认 final，继承需 open，覆写需 override。",
            "data class 自动生成 equals/toString/copy 等方法。",
            "数据类支持解构，用括号声明多个变量。",
            "enum class 定义枚举，sealed class 表示受限继承。"
          ]
        },
        {
          title: "第 13 章 · 空安全",
          body: [
            "Kotlin 把可空性纳入类型系统：普通类型不可为 null，可空类型要在后面加问号。编译器会在可能为空的地方强制你处理，从根源上减少空指针异常。",
            "安全调用运算符问号点只在对象非空时调用方法，否则返回 null。Elvis 运算符冒号问号在左侧为 null 时返回右侧的默认值，两者搭配可以写出简洁又安全的代码。",
            "非空断言双叹号会强制把可空值当非空处理，一旦为 null 就抛出异常，应谨慎使用。let 函数配合安全调用能在非空时执行一段逻辑，是常见的链式写法。"
          ],
          code: `fun main() {
    val name: String? = null
    println(name?.length)
    println(name ?: "匿名")

    val len = name?.length ?: 0
    println("长度 = \$len")

    val maybe: String? = "Kotlin"
    println(maybe!!.uppercase())

    name?.let { println("名字是 \$it") }
    maybe?.let { println("大写是 \${it.uppercase()}") }

    val list: List<String>? = listOf("a", "b")
    println(list?.getOrNull(5) ?: "越界")
}`,
          codeCaption: "可空类型、安全调用与 Elvis 运算符",
          keyPoints: [
            "类型默认不可为 null，可空类型需加问号。",
            "问号点是安全调用，为 null 时不执行并返回 null。",
            "冒号问号是 Elvis 运算符，用于提供默认值。",
            "双叹号是非空断言，为 null 时抛异常，应谨慎使用。"
          ]
        },
        {
          title: "第 14 章 · Lambda 与集合函数式操作",
          body: [
            "Lambda 是匿名函数，用花括号包围，参数用箭头分隔，最后一个表达式是返回值。如果只有一个参数，可以省略声明直接用 it 访问，这让代码非常紧凑。",
            "集合的扩展函数是 Kotlin 函数式风格的精华：filter 按条件筛选，map 做映射，sorted 排序，fold 与 reduce 归约，any 与 all 做存在性判断，groupBy 分组。",
            "try...catch...finally 处理异常，try 也可作为表达式返回值。Kotlin 不检查受检异常，这简化了代码，但也要求开发者主动处理可能的错误情况。"
          ],
          code: `fun main() {
    val nums = listOf(5, 3, 8, 1, 9, 2)
    println(nums.filter { it % 2 == 0 })
    println(nums.map { it * it })
    println(nums.sorted())
    println(nums.fold(0) { acc, x -> acc + x })
    println(nums.any { it > 8 })
    println(nums.groupBy { if (it % 2 == 0) "偶" else "奇" })

    val add: (Int, Int) -> Int = { a, b -> a + b }
    println(add(3, 4))

    try {
        val x = 10 / 0
        println(x)
    } catch (e: ArithmeticException) {
        println("算术错误：\${e.message}")
    } finally {
        println("清理完成")
    }
}`,
          codeCaption: "Lambda、集合函数式操作与异常",
          keyPoints: [
            "Lambda 用花括号定义，单参数可省略并用 it 访问。",
            "filter/map/fold/groupBy 是常用集合扩展函数。",
            "函数类型写作 (Int, Int) -> Int。",
            "try/catch/finally 处理异常，try 可作为表达式。"
          ]
        },
        {
          title: "第 15 章 · 协程与学习路线",
          body: [
            "协程是 Kotlin 处理异步的强大工具，它比线程更轻量，可以在少量线程上运行大量并发任务。launch 启动一个协程并返回 Job，async 启动并返回 Deferred，用 await 获取结果。",
            "结构化并发是协程的核心理念：协程在作用域内启动，作用域会等待所有子协程完成，从而避免任务泄漏。delay 是非阻塞的等待，不会占用线程，适合高并发场景。",
            "进阶方向包括 Flow 数据流、Room 数据库、Ktor 服务端与 Kotlin Multiplatform。学习路线建议：先吃透语法与空安全，再练习集合函数式操作，然后理解类与对象模型，最后进入协程与 Android 实战。"
          ],
          code: `// 需要依赖：kotlinx-coroutines-core
import kotlinx.coroutines.*

fun main() = runBlocking {
    val job = launch {
        repeat(3) { i ->
            println("协程工作中 \$i")
            delay(100L)
        }
    }
    job.join()

    val deferred = async {
        delay(100L)
        42
    }
    println("结果 = \${deferred.await()}")
}`,
          codeCaption: "协程：launch、async 与结构化并发",
          keyPoints: [
            "协程比线程轻量，delay 是非阻塞等待。",
            "launch 返回 Job，async 返回 Deferred，await 取结果。",
            "结构化并发让作用域负责管理子协程生命周期。",
            "进阶方向：Flow、Room、Ktor 与 Kotlin Multiplatform。"
          ]
        }
      ]
    }
  ]
});

/* --- languages/lisp.js --- */
/* Lisp · 语言档案（已校准）
   依据：Wikipedia Lisp、中文维基
   关键事实：John McCarthy 1958 提出 Lisp，1960 年 4 月 1 日在 CACM 发表设计论文；
   1975 年 Sussman 与 Steele 开发 Scheme（首个词法作用域 + 尾调用优化的方言）；
   1980–1990 年代统一为 Common Lisp，1994 年 ANSI 发布 X3.226-1994 标准。*/
LANG_REGISTRY.push({
  id: 'lisp',
  name: 'Lisp',
  zhName: '列表处理语言',
  born: 1958,
  creator: 'John McCarthy',
  color: '#ff6b9d',
  paradigm: '函数式 / 符号计算',
  tagline: '函数式编程的活化石，代码即数据，括号里的宇宙。',
  flagship: false,

  rings: [
    {
      year: 1958,
      version: 'Lisp 1',
      title: '递归与列表',
      desc: 'John McCarthy 在 MIT 提出 Lisp，以列表为核心数据结构，引入递归、动态数据结构与垃圾回收雏形。'
    },
    {
      year: 1960,
      version: 'CACM 论文',
      title: '图灵完备的形式化',
      desc: 'McCarthy 发表《Recursive Functions of Symbolic Expressions...》，证明用几个简单算子和匿名函数即可构造图灵完备语言。'
    },
    {
      year: 1975,
      version: 'Scheme',
      title: '极简方言',
      desc: 'Sussman 与 Steele 开发 Scheme，首个采用词法作用域与尾调用优化的 Lisp 方言，深刻影响后续函数式语言。'
    },
    {
      year: 1994,
      version: 'Common Lisp',
      title: 'ANSI 标准化',
      desc: '整合 ZetaLisp、NIL 等众多方言，ANSI 发布 X3.226-1994 标准，成为通用 Lisp 的事实标准。'
    },
    {
      year: 2007,
      version: 'Clojure',
      title: '现代复兴',
      desc: 'Clojure 运行在 JVM 上，强调并发与不可变数据，让 Lisp 思想在大数据与后端领域焕发新生。'
    }
  ],

  influencedBy: [],
  influences: ['scheme', 'clojure', 'python', 'javascript', 'haskell'],

  tutorials: [
    {
      id: 'lisp-zero',
      title: 'Lisp 零基础完整教程',
      desc: '从 S 表达式和列表出发，掌握函数式编程、递归、高阶函数、宏与"代码即数据"，用 Racket 方言动手实践。',
      level: '系统课程',
      chapters: [
        {
          title: '第 1 章 · 认识 Lisp',
          body: [
            'Lisp（List Processing）由 John McCarthy 于 1958 年在 MIT 提出，是历史第二悠久、至今仍广泛使用的高级语言（仅次于 Fortran）。它的名字来自"列表处理"——列表既是主要数据结构，也是代码的表示形式。',
            'Lisp 开创业界众多概念：树结构、自动垃圾回收、动态类型、条件表达式、高阶函数、递归、REPL（读取-求值-打印循环）以及自举编译器。它长期是人工智能研究的主流语言。',
            'Lisp 的标志是满屏括号。所有代码都是 S 表达式（s-expression），形如 (函数 参数1 参数2)。本教程用 Racket（Scheme 家族的现代实现）作为教学方言，可直接运行示例。'
          ],
          keyPoints: [
            '1958 年 John McCarthy 提出，历史第二悠久的高级语言。',
            '开创 GC、动态类型、高阶函数、REPL 等众多概念。',
            '代码与数据都用 S 表达式表示，本教程用 Racket 方言。'
          ]
        },
        {
          title: '第 2 章 · 环境与 REPL',
          body: [
            '安装 Racket（racket-lang.org），它自带解释器 racket 与交互式 REPL racket -i。REPL 是最快的学习工具：输入表达式，立即看到结果。',
            'Racket 程序文件以 #lang racket 开头声明语言。用 racket file.rkt 运行文件。DrRacket 是配套的图形化 IDE，适合初学者。',
            '在 REPL 里输入 (+ 1 2) 会立即得到 3。这种即时反馈是 Lisp 文化的重要部分——边写边试，快速迭代。'
          ],
          code: `#lang racket

;; file.rkt —— 第一个 Racket 程序
(displayln "Hello, LangRings!")
(+ 1 2 3)                 ; => 6
(* 2 (+ 3 4))             ; => 14

;; REPL 交互示例：
;; > (+ 10 20)
;; 30
;; > (list 1 2 3)
;; '(1 2 3)`,
          codeCaption: '第一个 Racket 程序与 REPL',
          keyPoints: [
            'Racket 文件以 #lang racket 开头，用 racket 命令运行。',
            'REPL 提供即时反馈，是学习 Lisp 的利器。',
            '表达式写在括号里，前缀表示法：(操作符 参数...)。'
          ]
        },
        {
          title: '第 3 章 · S 表达式与基本运算',
          body: [
            'Lisp 的一切都是 S 表达式：原子（数字、符号、字符串）和列表（括号包裹的表达式序列）。列表形如 (a b c)，空列表 () 也叫 nil。',
            '求值规则：对列表求值时，第一个元素被当作操作符，其余是参数。(+ 1 2) 中 + 是函数，1 和 2 是参数。嵌套列表先求值内层：(1 + (2 * 3)) 写作 (* (+ 1 2) 3) 之类。',
            "前缀表示法看似别扭，实则统一且强大：函数可接受任意数量参数，如 (+ 1 2 3 4)。单引号阻止求值，写作 '(1 2 3)，表示数据列表本身。"
          ],
          code: `#lang racket
(+ 1 2 3 4)               ; => 10，可变参数
(- 10 3)                  ; => 7
(/ 10 2)                  ; => 5
(= 1 1)                   ; => #t（真）
(< 1 2 3)                 ; => #t（链式比较）

;; 引号：把列表当作数据，不求值
'(1 2 3)                  ; => '(1 2 3)
'(a b c)                  ; => '(a b c) 符号列表

;; 引用 vs 求值
(quote (+ 1 2))           ; => '(+ 1 2) 数据
`,
          codeCaption: 'S 表达式、前缀运算与引号',
          keyPoints: [
            'S 表达式 = 原子或列表；列表首元素作操作符。',
            '前缀表示法支持可变参数，如 (+ 1 2 3 4)。',
            "' 或 quote 阻止求值，把代码当作数据。"
          ]
        },
        {
          title: '第 4 章 · 变量、define 与函数',
          body: [
            'define 用于绑定变量与定义函数。(define x 10) 绑定变量； (define (square x) (* x x)) 定义函数，等价于 (define square (lambda (x) (* x x)))。',
            '函数调用就是 S 表达式：(square 5) 返回 25。Lisp 的函数是一等公民——可作为参数传递、作为返回值、存入数据结构。',
            'lambda 创建匿名函数：(lambda (x) (+ x 1))。let 创建局部变量绑定：(let ([x 1] [y 2]) (+ x y))。理解 define/lambda/let 是掌握 Lisp 的基础。'
          ],
          code: `#lang racket
(define pi 3.14159)

(define (area r)
  (* pi r r))

(define (square x) (* x x))
(square 5)                ; => 25
(area 2)                  ; => 12.566...

;; 匿名函数
((lambda (x) (+ x 1)) 10) ; => 11

;; 局部变量
(let ([x 2] [y 3])
  (+ (square x) (square y)))  ; => 13

;; 递归函数：阶乘
(define (fact n)
  (if (= n 0) 1 (* n (fact (- n 1)))))
(fact 5)                  ; => 120`,
          codeCaption: 'define、lambda、let 与递归',
          keyPoints: [
            'define 定义变量与函数；(define (f x) ...) 是语法糖。',
            'lambda 创建匿名函数，函数是一等公民。',
            'let 绑定局部变量，递归是 Lisp 的核心控制手段。'
          ]
        },
        {
          title: '第 5 章 · 列表操作',
          body: [
            '列表（list）是 Lisp 的核心数据结构。常用操作：cons（在头部添加元素）、car（取第一个元素）、cdr（取剩余部分）、list（构造列表）、append（拼接）、length（长度）、reverse（反转）。',
            '列表由"对"（cons cell）组成，每个含有 car 与 cdr。\'(1 2 3) 等价于 (cons 1 (cons 2 (cons 3 \'())))。理解 cons 结构是掌握列表的关键。',
            '访问嵌套元素用组合函数：cadr = car(cdr(x))，即第二个元素；caddr 是第三个。列表索引访问较慢（链表结构），但头部操作极快。'
          ],
          code: `#lang racket
(define lst '(1 2 3 4 5))
(car lst)                 ; => 1
(cdr lst)                 ; => '(2 3 4 5)
(cons 0 lst)              ; => '(0 1 2 3 4 5)
(list 1 2 3)              ; => '(1 2 3)
(append '(1 2) '(3 4))    ; => '(1 2 3 4)
(length lst)              ; => 5
(reverse lst)             ; => '(5 4 3 2 1)
(cadr lst)                ; => 2（第二个）
(caddr lst)               ; => 3（第三个）

;; 构造与解构
(cons 'a '())             ; => '(a)
(null? '())               ; => #t`,
          codeCaption: 'cons / car / cdr 与列表操作',
          keyPoints: [
            'cons 在头部加元素，car 取首元素，cdr 取剩余列表。',
            '列表由 cons 单元组成，以空列表 () 结尾。',
            'cadr/caddr 是 car∘cdr 的组合，取第 2/3 个元素。'
          ]
        },
        {
          title: '第 6 章 · 条件与递归',
          body: [
            'Lisp 的条件表达式：if（二分支）、cond（多分支）、when/unless。if 形如 (if 条件 真分支 假分支)，cond 形如 (cond [条件 结果] ... [else 结果])。',
            '递归是 Lisp 处理列表与树的核心范式。写递归的套路：先处理空列表（基线条件），再用 car/cdr 分解问题、递归处理剩余部分、合并结果。',
            '尾递归是关键优化：若递归调用是函数最后一个动作，编译器可复用栈帧，避免栈溢出。Scheme/Racket 保证尾调用优化，因此循环常用尾递归表达。'
          ],
          code: `#lang racket
;; cond 多分支
(define (sign x)
  (cond [(> x 0) 'positive]
        [(< x 0) 'negative]
        [else 'zero]))
(sign 5)                  ; => 'positive

;; 递归求和
(define (sum lst)
  (if (null? lst) 0
      (+ (car lst) (sum (cdr lst)))))
(sum '(1 2 3 4 5))        ; => 15

;; 尾递归求和（带累加器）
(define (sum-tail lst acc)
  (if (null? lst) acc
      (sum-tail (cdr lst) (+ acc (car lst)))))
(sum-tail '(1 2 3 4 5) 0) ; => 15

;; when / unless
(when (> 3 2) (displayln "yes"))`,
          codeCaption: 'cond、递归与尾递归',
          keyPoints: [
            'if 二分支，cond 多分支，when/unless 单分支。',
            '递归套路：基线条件 + car/cdr 分解 + 合并。',
            '尾递归被优化为循环，避免栈溢出。'
          ]
        },
        {
          title: '第 7 章 · 高阶函数',
          body: [
            '高阶函数是接受函数作为参数或返回函数的函数。Lisp 的典型代表：map（对列表每元素应用函数）、filter（筛选）、foldl/foldr（折叠归约）。',
            "map 把函数映射到列表：(map square '(1 2 3)) 得到 '(1 4 9)。filter 保留满足谓词的元素。foldl 用二元函数把列表归约为单值，如求和、求积。",
            '高阶函数让代码声明式而简洁：描述"做什么"而非"怎么做"。这种风格深刻影响了 Python、JavaScript 等现代语言的 map/filter/reduce。'
          ],
          code: `#lang racket
(define (square x) (* x x))

(map square '(1 2 3 4))    ; => '(1 4 9 16)
(filter even? '(1 2 3 4 5 6))  ; => '(2 4 6)
(foldl + 0 '(1 2 3 4 5))  ; => 15
(foldl * 1 '(1 2 3 4 5))  ; => 120

;; 返回函数的函数
(define (make-adder n)
  (lambda (x) (+ x n)))
(define add10 (make-adder 10))
(add10 5)                 ; => 15

;; 组合使用
(foldl + 0 (map square (filter odd? '(1 2 3 4 5))))
;; => 1 + 9 + 25 = 35`,
          codeCaption: 'map / filter / foldl 与闭包',
          keyPoints: [
            '高阶函数接受/返回函数；map/filter/foldl 是三大件。',
            '闭包：make-adder 返回捕获了环境参数的 lambda。',
            '声明式风格影响现代语言的 map/filter/reduce。'
          ]
        },
        {
          title: '第 8 章 · 关联表与数据结构',
          body: [
            "Lisp 常用关联表（association list）表示键值映射：'((a . 1) (b . 2))，其中元素是点对（cons pair）。assoc 按键查找，assq/assoc 用不同比较方式。",
            'Racket 还提供 hash 表（hash、hash-ref、hash-set）、向量（vector，数组式随机访问）与结构体（struct）。函数式风格偏向不可变数据，也有可变版本。',
            '选择数据结构：列表适合顺序处理与递归；向量适合按索引访问；hash 适合键值查找。理解各自特性，才能写出高效代码。'
          ],
          code: `#lang racket
;; 关联表
(define alist '((a . 1) (b . 2) (c . 3)))
(assoc 'b alist)          ; => '(b . 2)
(cdr (assoc 'b alist))    ; => 2

;; hash 表
(define h (hash 'a 1 'b 2))
(hash-ref h 'a)           ; => 1
(hash-ref h 'z #f)        ; => #f（默认值）
(define h2 (hash-set h 'c 3))  ; 返回新 hash（不可变）

;; 向量
(define v (vector 10 20 30))
(vector-ref v 1)          ; => 20

;; 结构体
(struct point (x y) #:transparent)
(define p (point 3 4))
(point-x p)               ; => 3`,
          codeCaption: '关联表、hash、向量与结构体',
          keyPoints: [
            '关联表用点对表示键值，assoc 查找。',
            'hash 提供键值映射，hash-set 返回新的不可变 hash。',
            '向量支持索引访问，struct 定义结构化数据。'
          ]
        },
        {
          title: '第 9 章 · 代码即数据与 quote',
          body: [
            "Lisp 最独特的思想：代码就是数据。'(+ 1 2) 是一个列表，也可以被程序操纵。quote 阻止求值，让列表作为数据存在。这叫同像性（homoiconicity）。",
            "eval 可对数据形式的表达式求值：(eval '(+ 1 2)) 返回 3。这开启了元编程的大门——程序可以读写、生成、转换其他程序。",
            '这种特性是 Lisp 宏的基础。理解 quote 与 eval，就理解了 Lisp 为何被称为可编程的编程语言。',
          ],
          code: `#lang racket
;; 代码作为数据
(define expr '(+ 1 2 3))
expr                      ; => '(+ 1 2 3) 是数据
(eval expr)               ; => 6，当作代码求值

;; 构造表达式
(define e2 (list '+ 10 20))
(eval e2)                 ; => 30

;; 数据变换：把表达式里所有 + 换成 *
(define (swap-op e)
  (if (list? e)
      (map (lambda (x) (if (eq? x '+) '* x)) e)
      e))
(swap-op '(+ 1 2))        ; => '(* 1 2)
(eval (swap-op '(+ 1 2))) ; => 2`,
          codeCaption: 'quote、eval 与程序变换',
          keyPoints: [
            '同像性：代码与数据共享 S 表达式表示。',
            'quote 阻止求值，eval 对数据形式表达式求值。',
            '代码可程序化生成与变换，这是元编程的基础。'
          ]
        },
        {
          title: '第 10 章 · 宏（Macro）',
          body: [
            '宏是 Lisp 最强的特性：它在编译期转换代码，能创造新的语法。define-syntax 与 syntax-rules 定义宏。宏接收的是代码（语法），返回转换后的代码。',
            '简单例子：unless 宏——(unless 条件 body...) 当条件为假时执行 body。宏展开成 (if 条件 (void) (begin body...))。宏让语言可被用户扩展。',
            '宏与函数不同：函数处理运行时的值，宏处理编译时的代码。善用宏能消除重复、封装模式、甚至嵌入领域专用语言（DSL）。但宏也需谨慎——它比函数更难调试。'
          ],
          code: `#lang racket
;; 定义一个 when-not 宏
(define-syntax-rule (when-not condition body ...)
  (if condition (void) (begin body ...)))

(when-not #f (displayln "执行了"))   ; 打印：执行了
(when-not #t (displayln "不会打印"))

;; using syntax-rules
(define-syntax swap!
  (syntax-rules ()
    [(_ a b)
     (let ([tmp a])
       (set! a b)
       (set! b tmp))]))

(define x 1)
(define y 2)
(swap! x y)
(list x y)                ; => '(2 1)`,
          codeCaption: 'define-syntax-rule 与 swap 宏',
          keyPoints: [
            '宏在编译期转换代码，可创造新语法。',
            'define-syntax-rule 定义简单宏；syntax-rules 支持模式匹配。',
            '宏处理代码、函数处理值；宏能实现 DSL。'
          ]
        },
        {
          title: '第 11 章 · 递归与树：深层数据结构',
          body: [
            "Lisp 擅长处理树形结构。二叉树可用列表表示：'(1 (2 3) 4) 或者嵌套列表。遍历、查找、变换树都以递归实现，代码自然优雅。",
            '处理嵌套列表（树）的递归：若元素是列表则递归处理，否则处理原子。这种"结构化递归"是 Lisp 的精髓。',
            '高阶函数配合递归能写出极简洁的树操作。理解递归 + 列表 + 高阶函数三者结合，就掌握了 Lisp 的思维方式。'
          ],
          code: `#lang racket
;; 树的叶子求和（嵌套列表）
(define (deep-sum tree)
  (cond [(null? tree) 0]
        [(list? tree) (+ (deep-sum (car tree))
                         (deep-sum (cdr tree)))]
        [else tree]))
(deep-sum '(1 (2 3) (4 (5))))  ; => 15

;; 统计原子个数
(define (count-atoms tree)
  (cond [(null? tree) 0]
        [(list? tree) (+ (count-atoms (car tree))
                         (count-atoms (cdr tree)))]
        [else 1]))
(count-atoms '(a (b c) d))     ; => 4

;;  flatten：展平嵌套列表
(define (flatten tree)
  (cond [(null? tree) '()]
        [(list? tree) (append (flatten (car tree))
                              (flatten (cdr tree)))]
        [else (list tree)]))
(flatten '(1 (2 3) (4 (5))))   ; => '(1 2 3 4 5)`,
          codeCaption: '嵌套列表的递归处理',
          keyPoints: [
            '树用嵌套列表表示，结构化递归自然处理。',
            '判断 list? 后递归 car/cdr，否则处理原子。',
            'deep-sum、flatten 是经典的树操作练习。'
          ]
        },
        {
          title: '第 12 章 · 函数式思维与不可变性',
          body: [
            '函数式编程强调纯函数（无副作用）、不可变数据与声明式风格。纯函数给定相同输入总是返回相同输出，不改变外部状态——这让程序更易推理、测试与并行。',
            'Lisp 虽允许可变数据（set!），但现代方言（如 Clojure）与 Racket 的函数式风格鼓励不可变。前面的 hash-set 返回新 hash 而非修改原值，正是这种思想。',
            '递归代替循环、高阶函数抽象模式、闭包封装状态，这些都是函数式工具。掌握它们会改变你思考程序的方式。'
          ],
          code: `#lang racket
;; 纯函数 vs 副作用
(define (pure-add a b) (+ a b))  ; 纯函数

(define counter 0)
(define (impure-inc!)            ; 有副作用：修改全局状态
  (set! counter (+ counter 1)))

;; 用闭包封装状态（函数式风格）
(define (make-counter)
  (let ([n 0])
    (lambda ()
      (set! n (+ n 1))
      n)))
(define c (make-counter))
(c)  ; => 1
(c)  ; => 2

;; 不可变数据流
(define numbers '(1 2 3 4 5))
(define result
  (foldl + 0 (filter even? (map square numbers))))
;; 每一步都产生新数据，不修改原列表`,
          codeCaption: '纯函数、闭包状态与不可变数据流',
          keyPoints: [
            '纯函数无副作用，相同输入总返回相同输出。',
            '闭包可封装状态，兼顾函数式风格与状态需求。',
            '不可变 + 高阶函数让数据流清晰、易并行。'
          ]
        },
        {
          title: '第 13 章 · 方言与生态',
          body: [
            'Lisp 是语言家族，主要方言：Common Lisp（通用、工业级、ANSI 标准）、Scheme（极简、学术）、Racket（Scheme 后裔、现代生态）、Clojure（JVM、并发）、Emacs Lisp（编辑器扩展）、AutoLISP（CAD）。',
            'Common Lisp 强大而庞大，SBCL 是主流实现；Racket 生态完善、教学友好；Clojure 在大数据与后端领域活跃。各方言核心思想相通，语法细节不同。',
            'Lisp 影响深远：Python 的 lambda、JavaScript 的函数式特性、Ruby 的元编程、甚至 JSON 的括号结构，都能看到 Lisp 思想的影子。'
          ],
          code: `#lang racket
;; Racket 的模块系统
(module m racket
  (provide greet)
  (define (greet name)
    (string-append "Hello, " name)))

(require 'm)
(greet "Lisp")            ; => "Hello, Lisp"

;; 语言家族一览（示意）
;; Common Lisp —— SBCL/CLISP，工业级
;; Scheme      —— R5RS/R7RS，极简学术
;; Racket      —— 现代 Scheme 后裔，教学与工程
;; Clojure     —— JVM，并发与数据
;; Emacs Lisp  —— 编辑器扩展`,
          codeCaption: 'Racket 模块与 Lisp 方言家族',
          keyPoints: [
            '主要方言：Common Lisp、Scheme、Racket、Clojure、Emacs Lisp。',
            'Common Lisp 工业级，Racket 教学友好，Clojure 现代并发。',
            'Lisp 思想深刻影响 Python/JavaScript/Ruby 等语言。'
          ]
        },
        {
          title: '第 14 章 · 综合实践与学习路线',
          body: [
            '把所学组合起来：写一个词频统计程序（用 hash 表 + 高阶函数）、实现一个简单的解释器（用 quote/eval 思想）、或用宏定义一个小型 DSL。这些都是 Lisp 的经典练习。',
            '继续深入的方向：Common Lisp 的 CLOS（对象系统）、Racket 的契约与模块、Clojure 的并发模型（STM）、宏与编译原理、美国计算机科学经典教材《SICP》。',
            'Lisp 不只是语言，更是一种思维方式。掌握递归、高阶函数、代码即数据与宏，你会用全新的视角看待所有编程语言。保持动手，多读经典代码。'
          ],
          code: `#lang racket
;; 综合：词频统计
(define text '("lisp" "is" "fun" "lisp" "is" "powerful"))
(define (word-freq words)
  (foldl (lambda (w h)
           (hash-update h w add1 0))
         (hash)
         words))
(word-freq text)
;; => '#hash((lisp . 2) (is . 2) (fun . 1) (powerful . 1))

;; 进阶方向：
;; - SICP 教材（计算机程序的构造和解释）
;; - Common Lisp / CLOS 对象系统
;; - Clojure 并发与 STM
;; - 宏与元编程、编译原理`,
          codeCaption: '词频统计与进阶方向',
          keyPoints: [
            '用 hash-update + foldl 实现词频统计。',
            '进阶：SICP、CLOS、Clojure 并发、宏与编译原理。',
            'Lisp 是一种思维方式，递归与元编程是核心。'
          ]
        }
      ]
    }
  ]
});

/* --- languages/lua.js --- */
/* Lua · 语言档案（已校准）
   依据：Lua 官方网站 lua.org 历史、PIL（《Programming in Lua》）版本记录
   关键事实：1993 年由 Roberto Ierusalimschy、Luiz Henrique de Figueiredo、
   Waldemar Celes 在巴西 PUC-Rio 创建；Lua 5.1（2006）是使用最广的版本；
   Lua 5.2（2012）、5.3（2015，引入整数与位运算）、5.4（2020，引入待关闭变量与常量）。*/
LANG_REGISTRY.push({
  id: "lua",
  name: "Lua",
  zhName: "轻量脚本语言",
  born: 1993,
  creator: "Roberto Ierusalimschy 等 / PUC-Rio（巴西）",
  color: "#2c5aa0",
  paradigm: "多范式 / 脚本 / 嵌入式",
  tagline: "小巧可嵌入的胶水语言，游戏脚本与嵌入式世界的常青树。",
  flagship: false,

  rings: [
    {
      year: 1993,
      version: "Lua 1.0",
      title: "月亮诞生",
      desc: "Roberto Ierusalimschy 等人在巴西 PUC-Rio 推出首个版本，最初是作为配置语言为工业项目开发的，后来逐渐发展为一门通用轻量脚本语言。"
    },
    {
      year: 1995,
      version: "Lua 2.x",
      title: "元表机制",
      desc: "引入元表（metatable），让表能被赋予自定义行为，大幅增强了语言的扩展性。Lua 2.5 版本发布后，开始在南美与欧洲的研究机构传播。"
    },
    {
      year: 2003,
      version: "Lua 5.0",
      title: "协程与闭包",
      desc: "加入协程、完整闭包与更完善的元表机制，性能大幅提升。这一版确立了现代 Lua 的核心面貌，为日后在游戏领域的爆发打下基础。"
    },
    {
      year: 2006,
      version: "Lua 5.1",
      title: "最广泛使用的版本",
      desc: "Lua 5.1 成为历史上使用最广的版本，被 LuaJIT 与众多商业引擎采用。魔兽世界的界面插件系统正是基于这一版本，影响极其深远。"
    },
    {
      year: 2012,
      version: "Lua 5.2",
      title: "环境与 goto",
      desc: "引入 _ENV 环境机制、goto 语句与位运算库（bit32），并调整了模块系统，让语言在保持轻量的同时具备更规范的作用域控制。"
    },
    {
      year: 2015,
      version: "Lua 5.3",
      title: "原生整数与位运算",
      desc: "引入原生整数类型与位运算符，移除 bit32 库，数学库与字符串库得到增强。整数与浮点分离让数值计算更精确可控。"
    },
    {
      year: 2020,
      version: "Lua 5.4",
      title: "待关闭变量与常量",
      desc: "引入待关闭变量（to-be-closed）与常量（const），改进泛型 for 与随机数生成器，进一步强化资源管理与安全编程能力。"
    }
  ],

  influencedBy: ["c", "scheme", "python"],
  influences: ["javascript", "ruby", "python"],

  tutorials: [
    {
      id: "lua-zero",
      title: "Lua 零基础完整教程",
      desc: "从第一行代码到表、函数、元表、协程与模块，用这门轻量语言掌握脚本编程与嵌入式开发的完整体系。",
      level: "系统课程",
      chapters: [
        {
          title: "第 1 章 · 认识 Lua",
          body: [
            "Lua 在葡萄牙语中意为「月亮」，1993 年诞生于巴西里约热内卢天主教大学，由 Roberto Ierusalimschy、Luiz Henrique de Figueiredo 与 Waldemar Celes 共同设计。它最初是作为配置语言为工业项目开发的，后来发展成一门通用轻量脚本语言。",
            "Lua 的设计目标是小巧、可嵌入、易扩展。整个解释器只有几万行 C 代码，编译后体积不到一兆，却提供闭包、协程、元表等现代特性。它常作为胶水语言嵌入 C 与 C++ 程序，为宿主提供脚本能力。",
            "Lua 在游戏与嵌入领域应用极广：魔兽世界的界面插件、Roblox 的 Luau、Redis 脚本、OpenResty、LÖVE 游戏框架都使用它。本教程从零基础出发，覆盖语法、表、函数、元表、协程与工程实践。"
          ],
          code: `-- 一览：表、函数与闭包
local t = {name = "Lua", born = 1993}
print(t.name, t.born)

local function greet(who)
    return "你好，" .. who
end
print(greet("Lua 读者"))`,
          codeCaption: "Lua 初体验",
          keyPoints: [
            "1993 年诞生于巴西 PUC-Rio，设计目标是轻量与可嵌入。",
            "常作为胶水语言嵌入 C 与 C++ 宿主程序。",
            "游戏（魔兽世界、Roblox）与嵌入式领域应用广泛。",
            "具备闭包、协程、元表等现代语言特性。"
          ]
        },
        {
          title: "第 2 章 · 环境与第一个程序",
          body: [
            "学习 Lua 最简单的方式是安装官方解释器。在 Linux 上可用包管理器安装 lua5.4，macOS 用 Homebrew，Windows 可用 LuaDist 或 WSL。运行 lua -v 验证版本，REPL 交互式环境适合边写边试。",
            "Lua 程序以 .lua 为扩展名。注释用两个连字符，多行注释用长括号包裹。语句之间不必写分号，换行即可分隔。print 函数把参数打印到标准输出，是初学者最直接的观察工具。",
            "运行脚本用 lua hello.lua。Lua 是动态类型语言，变量无需声明类型，但大小写敏感。全局变量无需声明即可使用，不过现代实践推荐尽量用 local 声明局部变量，避免污染全局命名空间。"
          ],
          code: `-- hello.lua —— 第一个 Lua 程序
print("Hello, LangRings!")
print("1 + 2 =", 1 + 2)

-- 单行注释；多行注释用 --[[ ... ]]
local name = "Lua"
print("你好，" .. name)   -- .. 是字符串连接`,
          codeCaption: "第一个 Lua 程序",
          keyPoints: [
            "用 lua -v 验证解释器，lua hello.lua 运行脚本。",
            "两个连字符开始单行注释，长括号包裹多行注释。",
            "Lua 大小写敏感，语句无需分号结尾。",
            "优先用 local 声明局部变量，避免滥用全局变量。"
          ]
        },
        {
          title: "第 3 章 · 变量与基本类型",
          body: [
            "Lua 有八种基本类型：nil、boolean、number、string、function、table、userdata 与 thread。number 在 5.3 之前统一为双精度浮点，5.3 起区分整数与浮点数。用 type 函数可查看任意值的类型。",
            "变量默认是全局的，用 local 声明才是局部。未初始化的变量值为 nil。nil 在布尔上下文中为假，其余所有值（包括 0 与空字符串）都为真，这与许多语言不同，需要特别注意。",
            "字符串可用双引号或单引号包裹（两者等价），长字符串用双方括号界定。字符串是不可变的，两个点号用于连接。Lua 会在数字与字符串间自动转换，但过度依赖隐式转换容易埋下隐患。"
          ],
          code: `-- 基本类型与 type 函数
print(type(nil))        -- nil
print(type(true))       -- boolean
print(type(42))         -- number
print(type(3.14))       -- number
print(type("Lua"))      -- string
print(type(print))      -- function
print(type({}))         -- table

local a = 10
print("a =", a, "b =", b)   -- b 是 nil

local long = [[
这是长字符串
可以跨多行
]]
print(long)`,
          codeCaption: "八种基本类型与局部变量",
          keyPoints: [
            "八种类型：nil/boolean/number/string/function/table/userdata/thread。",
            "只有 nil 和 false 为假，0 与空字符串都为真。",
            "local 声明局部变量，未初始化变量值为 nil。",
            "字符串可用引号或双方括号，两个点号用于连接。"
          ]
        },
        {
          title: "第 4 章 · 运算符与表达式",
          body: [
            "Lua 支持算术运算符加、减、乘、除、取模与幂，以及 5.3 起的整除与位运算。幂运算是右结合的，2 的 3 次方的 2 次方等于 2 的 9 次方，也就是 512。理解结合性对数学表达式很重要。",
            "关系运算符包括等于、不等于、小于、大于、小于等于、大于等于，注意不等号写作波浪号加等号，而不是感叹号加等号。逻辑运算符为 and、or、not，采用短路求值。",
            "Lua 的逻辑运算返回操作数本身而非布尔值：a and b 在 a 为真时返回 b，a or b 在 a 为假时返回 b。利用这一特性可以简洁地设置默认值，是地道 Lua 代码中极常见的写法。"
          ],
          code: `print(2 ^ 10)          -- 1024
print(7 // 2)          -- 3，整除（5.3+）
print(7 % 2)           -- 1
print(2^3^2)           -- 512，右结合

print(1 == 1.0)        -- true
print(1 ~= 2)          -- true，注意不等号写法
print(nil == false)    -- false

-- and/or 返回操作数，可做默认值
local name = nil
print(name or "默认名字")
print(true and 100)
print(false or 0)
print(not nil)`,
          codeCaption: "算术、关系与逻辑运算",
          keyPoints: [
            "整除、幂（右结合）与位运算是 5.3 引入的。",
            "不等号写作波浪号加等号，不是感叹号加等号。",
            "and/or 短路求值并返回操作数，常用于设置默认值。",
            "nil 和 false 为假，其余一切皆为真。"
          ]
        },
        {
          title: "第 5 章 · 字符串",
          body: [
            "Lua 字符串是字节序列，可包含任意二进制数据。可用引号或双方括号定义，长括号形式不解析转义，适合写多行文本与模式。字符串长度用井号操作符获取，字符串本身不可变。",
            "字符串库提供丰富函数：大小写转换、截取子串、重复、反转、格式化输出，以及查找、匹配与替换。这些函数都以 string 为前缀，调用时也可写成冒号形式，如 s:sub(1, 5)。",
            "Lua 的模式匹配不同于正则表达式，但足够强大：百分号加 d 表示数字，加 a 表示字母，加 s 表示空白，配合加号、星号与问号等量词。捕获组用圆括号，替换时可传入函数实现动态处理。"
          ],
          code: `local s = "Hello, Lua"
print(#s)                       -- 10
print(string.upper(s))          -- HELLO, LUA
print(string.sub(s, 1, 5))      -- Hello
print(string.rep("ab", 3))      -- ababab
print(string.format("%d + %d = %d", 1, 2, 3))

-- 模式匹配
local text = "订单号：A123，B456"
for code in string.gmatch(text, "%u%d+") do
    print("匹配到:", code)
end
print(string.gsub("hello world", "world", "Lua"))`,
          codeCaption: "字符串库与模式匹配",
          keyPoints: [
            "字符串可用引号或双方括号定义，长度用井号。",
            "string.format/string.sub/string.rep 是常用函数。",
            "模式匹配用百分号加字母与量词表达。",
            "string.gmatch 迭代匹配，string.gsub 执行替换。"
          ]
        },
        {
          title: "第 6 章 · 表：Lua 的核心",
          body: [
            "表是 Lua 唯一的数据结构，既是数组又是字典。用花括号构造：一串数字构成数组，带键的形式构成字典。数组下标从 1 开始，这与其他多数语言从 0 开始不同，是初学者最容易踩的坑。",
            "访问字段用方括号或点号，当键是合法标识符时两者等价。给不存在的键赋值即插入元素，赋 nil 即删除。表是引用类型，赋值与传参传递的是引用而非副本，修改会互相影响。",
            "表可作数组、集合、记录与队列。构造器支持数组部分与哈希部分混用。用 pairs 遍历所有键值对，用 ipairs 只遍历从 1 开始的连续数组部分。理解表，就理解了 Lua 的一半。"
          ],
          code: `-- 数组
local arr = {10, 20, 30, 40}
print(arr[1], arr[4])      -- 10  40，下标从 1 开始
print(#arr)                -- 4

-- 字典
local person = {name = "小张", age = 18, city = "深圳"}
print(person.name, person["age"])

-- 增删改
person.job = "工程师"
person.city = nil
print(person.job, person.city)

-- 遍历
for i, v in ipairs(arr) do
    print(i, v)
end
for k, v in pairs(person) do
    print(k, v)
end`,
          codeCaption: "表的数组与字典用法",
          keyPoints: [
            "表是 Lua 唯一的数据结构，可当数组或字典。",
            "数组下标从 1 开始，井号加表名取数组长度。",
            "点号访问等价于方括号访问，赋 nil 表示删除。",
            "ipairs 遍历连续数组，pairs 遍历所有键。"
          ]
        },
        {
          title: "第 7 章 · 函数",
          body: [
            "函数用 function 关键字定义，可以返回多个值。调用时接收变量不足会丢弃多余值，变量过多则用 nil 补齐。多返回值常用于同时返回结果与状态，标准库中的查找函数就是典型例子。",
            "Lua 函数是第一类值，可赋值给变量、作为参数传递、作为返回值。它支持闭包：内部函数可访问外部函数的局部变量，即使外部函数已经返回。这是 Lua 强大表达力的重要来源。",
            "函数参数默认是局部的，可用 local function 声明局部函数。可变参数用三个点表示，可打包成表处理。函数定义与调用时，若参数是单个表或字符串，括号可以省略，写法更简洁。"
          ],
          code: `-- 基本函数与多返回值
local function divmod(a, b)
    return a // b, a % b
end
local q, r = divmod(17, 5)
print(q, r)                  -- 3  2

-- 闭包：计数器
local function counter()
    local n = 0
    return function()
        n = n + 1
        return n
    end
end
local c = counter()
print(c(), c(), c())         -- 1  2  3

-- 可变参数
local function sum(...)
    local s = 0
    for _, v in ipairs({...}) do
        s = s + v
    end
    return s
end
print(sum(1, 2, 3, 4))       -- 10

print "字符串参数可省略括号"`,
          codeCaption: "多返回值、闭包与可变参数",
          keyPoints: [
            "函数可返回多个值，接收不足补 nil，多余丢弃。",
            "函数是第一类值，可作为实参、返回值与表元素。",
            "闭包能捕获外层局部变量，让状态得以保留。",
            "可变参数用三个点，打包成表后可遍历。"
          ]
        },
        {
          title: "第 8 章 · 控制结构",
          body: [
            "条件语句以 if 条件 then 开始，以 end 结束，中间可用 elseif 与 else 分支。Lua 没有 switch 语句，常用 elseif 链或表驱动的分支。注意只有 false 与 nil 为假，其他一切皆为真。",
            "循环有三种：while 条件循环、repeat 直到型循环（至少执行一次）、数值 for 循环。数值 for 的写法是从初值到终值可带步长，步长省略时默认为 1，循环变量在循环体内是局部的。",
            "循环内可用 break 跳出。泛型 for 配合迭代器遍历集合，如 pairs 与 ipairs。Lua 5.2 起支持 goto 语句，配合标签可以模拟 continue。合理选择循环形式能让代码更清晰高效。"
          ],
          code: `local score = 85
if score >= 90 then
    print("优秀")
elseif score >= 60 then
    print("及格")
else
    print("不及格")
end

local i = 1
while i <= 5 do
    print("i =", i)
    i = i + 1
end

local j = 1
repeat
    print("j =", j)
    j = j + 1
until j > 3

for k = 1, 10, 2 do
    io.write(k, " ")
end
print()

local t = {"a", "b", "c"}
for idx, val in ipairs(t) do
    print(idx, val)
end`,
          codeCaption: "if / while / repeat / for",
          keyPoints: [
            "if 以 end 结束，elseif 实现多分支，没有 switch。",
            "repeat 循环至少执行一次，条件为真时结束。",
            "数值 for 的步长可省略，循环变量是局部的。",
            "泛型 for 配合 ipairs 与 pairs 遍历表。"
          ]
        },
        {
          title: "第 9 章 · 表作为数组、集合与栈",
          body: [
            "Lua 用表模拟数组，但下标从 1 开始，且出现空洞时长度操作符的结果未定义。因此增删元素要小心：插入用 table.insert，删除用 table.remove，它们会自动维护数组的连续性。",
            "集合可用表实现：把元素作为键、值设为 true。并集、交集与差集只需遍历键即可完成。这是 Lua 中极常见的技巧，因为表查找基于哈希，效率很高，适合做成员判定与去重。",
            "栈直接用尾部插入与删除实现，遵循后进先出。队列若用头部删除会有搬移开销，通常用两个索引维护。理解表在不同数据结构角色下的用法，是写出高效 Lua 代码的关键。"
          ],
          code: `local a = {10, 20, 30}
table.insert(a, 40)          -- 尾部追加
table.insert(a, 2, 15)       -- 在位置 2 插入
print(table.concat(a, ","))
table.remove(a, 1)           -- 删除第一个
print(table.concat(a, ","))

local set = {}
for _, v in ipairs({1, 2, 2, 3}) do set[v] = true end
print(set[2], set[4])

local stack = {}
table.insert(stack, "a")
table.insert(stack, "b")
print(table.remove(stack))   -- b，后进先出`,
          codeCaption: "数组、集合与栈的实现",
          keyPoints: [
            "table.insert/remove 维护数组连续性，concat 拼接。",
            "集合用表键表示，查找是哈希级效率。",
            "长度操作符对有空洞的数组未定义，增删要谨慎。",
            "栈用尾部插入删除，队列应避免头部删除。"
          ]
        },
        {
          title: "第 10 章 · 元表与元方法",
          body: [
            "元表是 Lua 的扩展机制，可为表定义运算符重载与默认行为。用 setmetatable 设置，用 getmetatable 获取。元方法在键不存在时被调用，常用于实现继承、默认值与拦截读写。",
            "常见元方法包括重载算术运算的加法等、定义字符串表示的 tostring、相等比较、让表可被调用的 call，以及拦截读写的 index 与 newindex。运算符元方法只在操作数类型不匹配时触发。",
            "面向对象、运算符重载与只读表都可通过元表实现。当 index 指向另一张表时，键不存在就会到那张表查找，这是原型式继承的基石。理解元表，才算真正掌握 Lua 的精髓。"
          ],
          code: `-- 用 __index 设置默认值
local defaults = {color = "红", size = 10}
local obj = setmetatable({}, {
    __index = defaults,
    __tostring = function(self)
        return "对象(color=" .. self.color .. ")"
    end
})
print(obj.color)
print(tostring(obj))

-- 重载加法：向量相加
local mt = {}
mt.__add = function(a, b)
    return setmetatable({a[1] + b[1], a[2] + b[2]}, mt)
end
mt.__tostring = function(v)
    return "(" .. v[1] .. "," .. v[2] .. ")"
end
local v1 = setmetatable({1, 2}, mt)
local v2 = setmetatable({3, 4}, mt)
print(v1 + v2)          -- (4,6)`,
          codeCaption: "__index、__tostring 与运算符重载",
          keyPoints: [
            "setmetatable 设置元表，__index 处理不存在的键。",
            "__add 等元方法可重载运算符，__tostring 定制输出。",
            "__index 指向表可实现原型继承与默认值。",
            "元表是 Lua 实现面向对象与扩展语义的基础。"
          ]
        },
        {
          title: "第 11 章 · 模块与包",
          body: [
            "Lua 5.1 用 module 函数定义模块，现已不推荐。5.2 起推荐把模块写成返回一张表的文件。require 加载模块时会执行文件并把返回值缓存起来，因此同一模块只会加载一次，状态得以共享。",
            "模块文件通常放在 package.path 指定的目录。require 会依次尝试把模块名中的点替换成路径分隔符来查找文件。自定义路径可修改 package.path，第三方包则通过 LuaRocks 安装管理。",
            "一个模块就是把需要导出的函数与常量放进表并返回。用 local 隐藏内部实现，只暴露必要接口。理解 require 的缓存机制与路径规则，是组织大型 Lua 项目的基础能力。"
          ],
          code: `-- mathutil.lua —— 一个模块文件
local M = {}

function M.square(x) return x * x end
function M.cube(x) return x * x * x end

local version = "1.0"    -- 内部局部，不导出
function M.info()
    return "mathutil v" .. version
end

return M`,
          codeCaption: "定义一个 Lua 模块",
          keyPoints: [
            "模块是返回一张表的 .lua 文件，require 加载并缓存结果。",
            "package.loaded 保证同一模块只执行一次。",
            "用 local 隐藏内部细节，只导出必要函数。",
            "package.path 决定搜索路径，LuaRocks 管理第三方包。"
          ]
        },
        {
          title: "第 12 章 · 面向对象编程",
          body: [
            "Lua 没有类的语法，但可用表加元表模拟面向对象。方法写成函数并约定第一个参数为 self，用冒号调用时会自动传入 self。构造函数通常是一个返回新表并设置元表的函数。",
            "继承通过让子类的 index 元方法指向父类实现。调用方法时若子类没有，就到父类查找。self 的灵活绑定让方法可被任意对象复用，这是基于原型的实现方式，与类继承有所不同。",
            "完整实现包含构造函数、方法定义、继承与访问控制。许多知名框架都采用这种模式。理解其背后的表与元表机制，比记住固定写法更重要，能让你灵活设计自己的对象体系。"
          ],
          code: `-- 基类 Animal
local Animal = {}
Animal.__index = Animal

function Animal.new(name)
    local obj = {name = name}
    return setmetatable(obj, Animal)
end
function Animal:speak()
    return self.name .. " 发出声音"
end

-- 子类 Dog 继承 Animal
local Dog = setmetatable({}, {__index = Animal})
Dog.__index = Dog
function Dog.new(name)
    local obj = Animal.new(name)
    return setmetatable(obj, Dog)
end
function Dog:speak()
    return self.name .. " 汪汪叫"
end

local a = Animal.new("动物")
local d = Dog.new("小狗")
print(a:speak())
print(d:speak())`,
          codeCaption: "用元表实现类与继承",
          keyPoints: [
            "表加元表与 __index 模拟类与方法查找。",
            "冒号语法自动传入 self 作为第一个参数。",
            "构造函数返回设置好元表的新对象。",
            "子类 __index 指向父类即实现继承。"
          ]
        },
        {
          title: "第 13 章 · 协程",
          body: [
            "协程是协作式多线程，由程序显式控制切换。Lua 的协程通过 create 创建，resume 启动或恢复，yield 挂起。它不占用系统线程，切换开销极小，适合实现生成器与协作式调度。",
            "协程常用于生成器、迭代器与异步流程：生产者 yield 出值，消费者 resume 获取。wrap 函数返回一个普通函数，每次调用就恢复协程并返回值，用起来更像标准迭代器。",
            "协程有挂起、运行、正常与死亡四种状态，status 函数可查询。注意协程间并不并行，只在 resume 与 yield 点切换；它适合 I/O 等待与状态机，不适合 CPU 密集型任务。"
          ],
          code: `local co = coroutine.create(function(a, b)
    print("协程开始", a, b)
    local x = coroutine.yield("第一次挂起")
    print("收到:", x)
    coroutine.yield("第二次挂起")
    return "结束"
end)

print(coroutine.status(co))
print(coroutine.resume(co, 1, 2))
print(coroutine.status(co))
print(coroutine.resume(co, "数据"))
print(coroutine.resume(co))
print(coroutine.status(co))

local gen = coroutine.wrap(function()
    for i = 1, 3 do coroutine.yield(i) end
end)
print(gen(), gen(), gen())`,
          codeCaption: "协程的创建、挂起与恢复",
          keyPoints: [
            "create 创建、resume 恢复、yield 挂起协程。",
            "resume 返回是否出错以及传入的值。",
            "coroutine.wrap 返回可调用的函数形式。",
            "协程是协作式的，不并行，适合生成器与异步流程。"
          ]
        },
        {
          title: "第 14 章 · 错误处理",
          body: [
            "Lua 用 error 抛出错误，用 pcall（受保护调用）捕获。pcall 返回状态与结果，第一个值为 true 表示成功，为 false 表示失败，其后是错误信息。xpcall 可附带自定义错误处理函数。",
            "assert 在条件为假时抛错，常用于参数检查。Lua 5.4 引入待关闭变量与更好的回溯信息。错误处理是编写健壮脚本的关键，尤其是在宿主环境中运行的插件，不能让脚本崩溃拖垮宿主。",
            "约定上，库函数可用 nil 加错误信息表示失败，更轻量也更易组合；异常场景才用 error 加 pcall。调试时可借助 debug.traceback 获取完整调用栈，快速定位问题所在。"
          ],
          code: `local ok, result = pcall(function()
    error("故意抛出的错误")
end)
print(ok, result)

local ok2, v = pcall(function()
    return 10 * 2
end)
print(ok2, v)

local n = -5
assert(n >= 0, "n 不能为负数")

local function safeDiv(a, b)
    if b == 0 then return nil, "除数不能为零" end
    return a / b
end
print(safeDiv(10, 0))`,
          codeCaption: "pcall、assert 与错误约定",
          keyPoints: [
            "pcall 捕获错误，返回状态与结果或错误信息。",
            "assert 在条件为假时抛错，适合参数校验。",
            "xpcall 可传入自定义错误处理函数。",
            "库函数常用 nil 加错误信息表示失败，避免异常开销。"
          ]
        },
        {
          title: "第 15 章 · 嵌入、生态与实战",
          body: [
            "Lua 体积小、C API 简洁，极易嵌入宿主程序。宿主通过执行字符串、取全局变量、调用函数来与脚本交互。游戏引擎、Redis、OpenResty 都内嵌 Lua 作为扩展语言，让核心保持稳定而逻辑灵活可变。",
            "生态方面：LuaJIT 提供即时编译与外部函数接口，LuaRocks 是包管理器，LÖVE 是二维游戏框架，OpenResty 把 Lua 嵌入 Nginx 做高性能 Web。Roblox 使用 Luau 这一衍生方言。",
            "实战建议：用 local 管理作用域、用表组织数据、用元表实现抽象、用协程处理异步、用 pcall 保护边界。把热路径交给宿主或 LuaJIT，把业务逻辑留给 Lua，是典型的嵌入架构。"
          ],
          code: `-- 综合示例：统计词频并排序输出
local text = "lua is small lua is fast lua is embedded"
local freq = {}
for word in string.gmatch(text, "%a+") do
    freq[word] = (freq[word] or 0) + 1
end

local words = {}
for word, count in pairs(freq) do
    table.insert(words, {word, count})
end
table.sort(words, function(a, b) return a[2] > b[2] end)

for _, item in ipairs(words) do
    print(item[1], item[2])
end`,
          codeCaption: "词频统计综合示例",
          keyPoints: [
            "Lua 可嵌入 C 与 C++ 宿主，通过 C API 交互。",
            "LuaJIT、LuaRocks、LÖVE、OpenResty 是重要生态。",
            "Roblox 使用 Lua 的衍生方言 Luau。",
            "典型架构是热路径交给宿主，业务逻辑用 Lua。"
          ]
        }
      ]
    }
  ]
});

/* --- languages/matlab.js --- */
/* MATLAB · 语言档案（已校准）
   依据：MATLAB 官方历史、MathWorks 发布说明、LINPACK 发展史
   关键事实：1970 年代 Cleve Moler 编写 Fortran 数值辅助程序；
   1984 年 MathWorks 成立并发布 MATLAB 1.0；1990 年代工具箱生态成形；
   2004 年 MATLAB 7（R14）；2020 年后以 R202x 版本持续更新。
   定位：矩阵计算、工程仿真与科学可视化的标准环境。*/
LANG_REGISTRY.push({
  id: "matlab",
  name: "MATLAB",
  zhName: "矩阵实验室",
  born: 1984,
  creator: "Cleve Moler / MathWorks",
  color: "#e16737",
  paradigm: "数值计算 / 矩阵语言 / 命令式与函数式",
  tagline: "以矩阵为核心的科学计算环境，把复杂的数值算法浓缩成简洁表达式，是工程与科研的必备工具。",
  flagship: false,

  rings: [
    {
      year: 1979,
      version: "LINPACK Fortran 例程",
      title: "源于数值计算",
      desc: "Cleve Moler 为提高学生使用 LINPACK 与 EISPACK 数值库的效率，编写了一批 Fortran 辅助程序。这些交互式例程是 MATLAB 的直接前身，矩阵计算的思想由此奠基。"
    },
    {
      year: 1984,
      version: "MATLAB 1.0",
      title: "正式诞生",
      desc: "Cleve Moler 与 Jack Little、Steve Bangert 共同创立 MathWorks，并发布 MATLAB 1.0。它把 Fortran 例程用 C 语言重写，加入可编程语法与绘图功能，从此走向商业化。"
    },
    {
      year: 1992,
      version: "MATLAB 4 / 工具箱",
      title: "工具箱生态成形",
      desc: "MATLAB 4 带来更完善的图形与句柄图形系统，各个专业领域的工具箱相继出现。信号处理、控制系统、图像处理等工具箱让不同学科的工程师都能直接用上现成算法。"
    },
    {
      year: 2004,
      version: "MATLAB 7 (R14)",
      title: "迈向现代",
      desc: "MATLAB 7 发布，引入新版编辑器、匿名函数、函数句柄与更强大的数组类型。这一代版本在易用性与语言表达力上大幅提升，巩固了它在工程计算中的地位。"
    },
    {
      year: 2016,
      version: "R2016b",
      title: "隐式扩展与字符串",
      desc: "R2016b 引入隐式扩展，让不同尺寸的数组可以直接按元素运算，代码更接近数学写法；同时推出 string 字符串类型与实时脚本，改善了文本处理与交互式教学体验。"
    },
    {
      year: 2020,
      version: "R2020a",
      title: "智能与云端",
      desc: "这一时期的 MATLAB 深度整合人工智能、深度学习与云计算工具箱，实时编辑器支持在文档里混合代码、输出与说明，让算法探索和成果分享都更加顺畅。"
    },
    {
      year: 2024,
      version: "R2024b",
      title: "持续进化",
      desc: "MATLAB 保持每年两次的发布节奏，不断优化性能、图形渲染与工具箱覆盖。它仍是高校教学、工业研发与科学仿真中的主力语言之一。"
    }
  ],

  influencedBy: ["fortran", "c", "cobol"],
  influences: ["python", "r", "julia"],

  tutorials: [
    {
      id: "matlab-zero",
      title: "MATLAB 零基础完整教程",
      desc: "从第一行 disp 到矩阵运算、流程控制、函数与绘图，再到文件读写和 Simulink 生态，循序渐进掌握这门以矩阵为第一公民的工程计算语言。",
      level: "系统课程",
      chapters: [
        {
          title: "第 1 章 · 认识 MATLAB",
          body: [
            "MATLAB 的名字来自 Matrix Laboratory，意为矩阵实验室。它最初是 Cleve Moler 为方便学生调用 LINPACK 与 EISPACK 数值库而写的 Fortran 辅助程序，后来由 MathWorks 公司商业化，于 1984 年推出首个版本。",
            "MATLAB 把矩阵作为最基本的数据对象，标量只是特殊的一乘一矩阵。它的语法贴近数学书写习惯，一条语句就能完成整段向量化计算，因此在信号处理、控制系统与数值仿真中大受欢迎。",
            "MATLAB 还是一个完整的开发环境：命令窗口、编辑器、工作区与专业工具箱集成在一起。本教程从零开始，先讲变量与矩阵，再讲流程控制、函数与绘图，最后认识 Simulink 与学习路线。"
          ],
          keyPoints: [
            "名字源自矩阵实验室，一切数据都以矩阵为核心。",
            "诞生于 Fortran 数值计算辅助程序，1984 年商业化。",
            "语法贴近数学书写，向量化计算是最大特色。",
            "集开发环境、绘图与专业工具箱于一体。"
          ],
          code: `% 矩阵是 MATLAB 的核心
A = [1 2; 3 4];
b = [5; 6];
x = A \\ b;
disp(x);`,
          codeCaption: "用一条语句求解线性方程组"
        },
        {
          title: "第 2 章 · 环境与第一个程序",
          body: [
            "安装 MATLAB 后，主界面由命令窗口、左侧当前文件夹、右侧工作区和下方命令历史组成。命令窗口适合即时试验，编辑器用来写脚本，两者配合可以边写边看结果。",
            "新建脚本文件 hello.m，用 disp 输出文本，用 fprintf 做格式化输出。文件名必须以字母开头且不含空格，运行时在命令窗口输入文件名即可，末尾的分号用来抑制输出。",
            "MATLAB 语句从上到下执行，不需要 main 函数。注释以百分号开头，选中代码按 F9 可以单独运行选中的部分，这是调试时非常实用的技巧。"
          ],
          code: `% hello.m —— 第一个 MATLAB 脚本
disp('Hello, LangRings!');
x = 1 + 2;
fprintf('1 + 2 = %d\\n', x);
name = 'Matz';
fprintf('你好, %s!\\n', name);`,
          codeCaption: "第一个 MATLAB 脚本",
          keyPoints: [
            "命令窗口用于即时试验，编辑器用于编写脚本。",
            "脚本文件名以字母开头，运行时直接输入文件名。",
            "分号可以抑制语句输出，百分号开头是注释。",
            "选中代码按 F9 可单独执行，便于调试。"
          ]
        },
        {
          title: "第 3 章 · 变量与基本类型",
          body: [
            "MATLAB 变量无需声明类型，赋值即创建，变量名区分大小写且以字母开头。默认数值类型是双精度浮点数 double，此外还有单精度 single、整数类型、逻辑值 logical 与字符 char。",
            "用 who 查看当前变量名单，用 whos 查看名称、尺寸、字节数与类型。clear 可以清除变量，clc 清空命令窗口，这两个命令在日常调试中会被反复使用。",
            "字符用单引号包围，本质上是一个字符数组。从 R2016b 起还有 string 字符串类型，它用双引号包围，支持更自然的拼接与比较，处理文本时更加方便。"
          ],
          code: `x = 42;
y = 3.14;
flag = true;
ch = 'A';
txt = "MATLAB 字符串";
whos
clear y
who`,
          codeCaption: "变量、类型与工作区查看",
          keyPoints: [
            "变量无需声明，赋值即创建，且区分大小写。",
            "默认数值类型是双精度 double。",
            "who 列出变量，whos 显示尺寸与类型等详情。",
            "clear 清除变量，clc 清空命令窗口。"
          ]
        },
        {
          title: "第 4 章 · 矩阵与数组基础",
          body: [
            "创建矩阵用方括号，同一行元素用空格或逗号分隔，不同行用分号分隔。标量是特殊矩阵，向量是只有一行或一列的矩阵，理解这一点就理解了大半 MATLAB 语法。",
            "索引从 1 开始，与多数编程语言不同。A(2,3) 表示第二行第三列，冒号表示整行或整列，A(2,:) 取第二行，A(:,3) 取第三列。end 关键字代表最后一个索引。",
            "冒号运算符还能生成等差数列，1:5 得到一到五。linspace 按数量生成等距向量，zeros、ones、eye 则创建常用的特殊矩阵，它们是初始化数组的常用手段。"
          ],
          code: `A = [1 2 3; 4 5 6; 7 8 9];
row = A(2, :);
col = A(:, 3);
elem = A(2, 3);
last = A(end, end);
v = 1:5;
w = linspace(0, 1, 5);
Z = zeros(2, 3);
disp(row); disp(col); disp(w);`,
          codeCaption: "矩阵创建与索引",
          keyPoints: [
            "方括号创建矩阵，空格分隔同行元素，分号换行。",
            "索引从 1 开始，冒号代表整行或整列。",
            "end 表示最后一个索引，可简化边界访问。",
            "冒号、linspace、zeros 是常用的构造工具。"
          ]
        },
        {
          title: "第 5 章 · 运算符与表达式",
          body: [
            "MATLAB 区分矩阵运算与逐元素运算。星号是标准矩阵乘法，反斜杠是左除，用来求解线性方程组；而在运算符前加一个点，例如点乘与点除，就变成对元素逐个计算。",
            "加减法对矩阵与逐元素是一致的，乘方运算同样分矩阵幂与逐元素幂。两个整数相除默认得到浮点数，这与某些语言不同，因为 MATLAB 默认类型是 double。",
            "关系运算符返回逻辑矩阵，可以与逻辑与、或、非组合。把逻辑矩阵作为索引，就能按条件取出元素，这种逻辑索引是筛选数据最直观的方式。"
          ],
          code: `A = [1 2; 3 4];
B = [5 6; 7 8];
C = A + B;
D = A * B;
E = A .* B;
F = A \\ B;
g = 2 ^ 10;
h = 7 / 2;
idx = A > 2;
disp(D); disp(E); disp(F);`,
          codeCaption: "矩阵运算与逐元素运算的区别",
          keyPoints: [
            "星号是矩阵乘法，点星号是逐元素乘法。",
            "反斜杠为左除，可直接求解线性方程组。",
            "默认数值类型是双精度浮点数。",
            "关系运算产生逻辑矩阵，可用于逻辑索引。"
          ]
        },
        {
          title: "第 6 章 · 输入与输出",
          body: [
            "input 函数从命令窗口读取数据，第二个参数传入字母 s 时把输入当作文本。disp 直接显示变量内容，fprintf 则支持格式化输出，百分号 d 对应整数，百分号 f 对应浮点数。",
            "sprintf 把格式化结果存成字符串而不直接打印，适合拼接提示文本。格式化串里可以指定宽度与精度，例如保留两位小数，让输出整齐美观。",
            "save 把工作区变量保存为 mat 文件，load 再读回来。处理外部数据时常用 readtable 与 writetable，它们能直接读写带表头的表格文件。"
          ],
          code: `name = input('请输入姓名：', 's');
age = input('请输入年龄：');
fprintf('%s 今年 %d 岁\\n', name, age);
s = sprintf('圆周率约为 %.4f', pi);
disp(s);
save('data.mat', 'name', 'age');
clear name age
load('data.mat');
disp(name);`,
          codeCaption: "输入输出与工作区保存",
          keyPoints: [
            "input 加参数 s 表示把输入当作字符串读取。",
            "disp 直接显示，fprintf 支持格式化输出。",
            "sprintf 生成字符串而不打印。",
            "save 与 load 用于保存和恢复工作区变量。"
          ]
        },
        {
          title: "第 7 章 · 选择结构",
          body: [
            "if 语句以 end 结尾，条件成立时执行对应分支，elseif 实现多分支，else 处理其余情况。条件表达式结果是逻辑值，非零数值在用作条件时也视为真。",
            "switch 语句根据表达式的值匹配 case，case 后可以是一个值或由花括号包围的多个候选值，otherwise 处理所有未匹配的情况，适合离散取值的分派。",
            "MATLAB 没有三元运算符，但可以把简单判断写成逻辑表达式。注意代码缩进虽不影响语法，却极大影响可读性，养成缩进习惯非常重要。"
          ],
          code: `score = 85;
if score >= 90
    disp('优秀');
elseif score >= 60
    disp('及格');
else
    disp('不及格');
end

switch score / 10
    case {9, 10}
        disp('A');
    case {8, 7}
        disp('B');
    otherwise
        disp('C');
end`,
          codeCaption: "if 与 switch 选择结构",
          keyPoints: [
            "if 块以 end 结束，elseif 实现多分支判断。",
            "switch 的 case 可用花括号列出多个候选值。",
            "otherwise 处理所有未被匹配的分支。",
            "条件应为逻辑值，非零数值也视为真。"
          ]
        },
        {
          title: "第 8 章 · 循环结构",
          body: [
            "for 循环让计数器依次取遍一个向量，最常见的写法是 for i = 1:n。循环体以 end 结尾，配合步长可以写成 1:2:10，表示每次递增二。",
            "while 循环在条件为真时反复执行，适合迭代次数事先未知的场景。break 立即退出循环，continue 跳过本次迭代直接进入下一轮，含义与其他语言一致。",
            "MATLAB 强项在于向量化：能用 sum、cumsum、矩阵运算完成的事，尽量不写循环。循环在 MATLAB 中相对较慢，把思路转化为整块数组运算往往能带来数量级的加速。"
          ],
          code: `s = 0;
for i = 1:10
    s = s + i;
end
fprintf('1 到 10 的和 = %d\\n', s);

i = 1;
while i <= 5
    fprintf('i = %d\\n', i);
    i = i + 1;
end

v = 1:10;
total = sum(v);
fprintf('向量化结果 = %d\\n', total);`,
          codeCaption: "for、while 与向量化对比",
          keyPoints: [
            "for 让计数器遍历向量，可用步长控制递增。",
            "while 在条件为真时持续执行。",
            "break 退出循环，continue 跳过本次迭代。",
            "向量化运算通常远快于显式循环。"
          ]
        },
        {
          title: "第 9 章 · 数组与矩阵运算",
          body: [
            "size 返回矩阵各维度长度，length 返回最长维度，numel 返回元素总数。sum、mean、max、min 等统计函数可以指定作用维度，默认按列计算。",
            "转置运算符是单引号，reshape 在不改变元素顺序的前提下重排尺寸。冒号把矩阵拉直成列向量，这在需要统一处理所有元素时非常方便。",
            "find 返回满足条件的元素位置，而更常用的是直接用逻辑矩阵索引取值。例如 A(A>4) 一次取出所有大于四的元素，代码简洁且易于理解。"
          ],
          code: `A = [1 2 3; 4 5 6];
[m, n] = size(A);
colSum = sum(A, 1);
rowMean = mean(A, 2);
B = A';
C = reshape(A, 3, 2);
flat = A(:);
idx = find(A > 4);
vals = A(A > 4);
fprintf('尺寸 %d x %d，共 %d 个元素\\n', m, n, numel(A));`,
          codeCaption: "矩阵尺寸、统计与逻辑索引",
          keyPoints: [
            "size 返回各维长度，numel 返回元素总数。",
            "sum、mean 等函数可指定按行或按列计算。",
            "单引号转置，reshape 改变尺寸但不改变元素。",
            "逻辑索引能按条件直接提取元素。"
          ]
        },
        {
          title: "第 10 章 · 字符串与元胞数组",
          body: [
            "字符数组用单引号创建，支持 upper、lower、length 等函数，strsplit 按分隔符切分，strjoin 把片段重新连接。字符串 string 类型用双引号创建，拼接与比较更直观。",
            "元胞数组用花括号创建，每个单元可以存放不同类型的数据，用花括号索引取出实际内容。它适合把文本、数字与矩阵混合组织在一起。",
            "结构体用点号定义字段，例如 st.name 与 st.age，可以按名字组织相关信息。处理表格数据时，table 类型更进一步，兼具列名与列式访问能力。"
          ],
          code: `s = 'Hello, MATLAB';
disp(upper(s));
disp(length(s));
parts = strsplit(s, ',');
disp(strjoin(parts, '-'));

txt = "MATLAB 字符串";
disp(txt + " 很好用");

c = {'apple', 3.14, true};
disp(c{1});

st.name = '小明';
st.age = 20;
fprintf('%s 今年 %d 岁\\n', st.name, st.age);`,
          codeCaption: "字符、字符串、元胞与结构体",
          keyPoints: [
            "字符数组用单引号，string 类型用双引号。",
            "strsplit 切分字符串，strjoin 重新拼接。",
            "元胞数组可混合类型，用花括号索引取内容。",
            "结构体用点号访问字段，适合组织记录。"
          ]
        },
        {
          title: "第 11 章 · 函数",
          body: [
            "函数以 function 开头，格式为 function 输出 = 函数名(输入)，并以 end 结尾。函数文件名通常与函数名一致，函数内部变量是局部变量，不会污染基础工作区。",
            "脚本文件也可以包含函数，但函数必须放在文件末尾，且脚本中的函数只能被该脚本及同文件其他函数调用。多个函数可以依次写在同一文件里，第一个是主函数。",
            "匿名函数用 at 符号加括号定义，适合快速创建简单函数并作为参数传递。nargin 与 nargout 能查询实际传入和请求的参数个数，varargin 支持可变数量的输入。"
          ],
          code: `r = 3;
a = circleArea(r);
fprintf('半径 %d 的圆面积 = %.2f\\n', r, a);

f = @(x) x ^ 2 + 1;
disp(f(4));

function area = circleArea(radius)
    area = pi * radius ^ 2;
end`,
          codeCaption: "局部函数与匿名函数",
          keyPoints: [
            "function 定义函数，变量默认是局部的。",
            "脚本内的函数必须写在文件末尾。",
            "at 符号定义匿名函数，便于快速传参。",
            "nargin、varargin 处理可变输入。"
          ]
        },
        {
          title: "第 12 章 · 脚本、作用域与调试",
          body: [
            "脚本直接操作基础工作区的变量，适合把一系列命令串起来执行；函数拥有独立工作区，只能通过输入输出交换数据。理解这一点，就能避免许多难以察觉的变量冲突。",
            "global 声明全局变量，让不同函数共享同一份数据，但要谨慎使用，因为它破坏了函数的独立性。persistent 变量则在函数调用之间保持值，适合计数或缓存。",
            "调试时可以设置断点、单步执行并查看工作区数值。try catch 结构能捕获运行错误，在 catch 块中记录原因，让程序在异常情况下仍能给出友好提示。"
          ],
          code: `global GLOBAL_COUNT
GLOBAL_COUNT = 0;
increment();
increment();
fprintf('计数 = %d\\n', GLOBAL_COUNT);

try
    x = 10 / 0;
catch err
    fprintf('捕获错误：%s\\n', err.message);
end

function increment()
    global GLOBAL_COUNT
    GLOBAL_COUNT = GLOBAL_COUNT + 1;
end`,
          codeCaption: "全局变量与异常捕获",
          keyPoints: [
            "脚本共享基础工作区，函数拥有独立工作区。",
            "global 共享数据，persistent 在调用间保持值。",
            "breakpoint 与单步执行是常用调试手段。",
            "try catch 用于捕获并报告运行错误。"
          ]
        },
        {
          title: "第 13 章 · 绘图与可视化",
          body: [
            "plot 是最基本的二维绘图函数，传入 x 与 y 向量即可画线。第三个参数可以指定线型与颜色，例如蓝色实线或红色虚线，LineWidth 属性控制线宽。",
            "hold on 让多张图叠加在同一坐标系，xlabel、ylabel、title 添加标签与标题，legend 显示图例，grid on 打开网格。figure 则新建图形窗口。",
            "subplot 把窗口切成网格，分别绘制多张子图。MATLAB 还支持三维曲线、曲面与等高线，配合工具箱可以做出出版级质量的图形。"
          ],
          code: `x = linspace(0, 2*pi, 100);
figure;
plot(x, sin(x), 'b-', 'LineWidth', 2);
hold on;
plot(x, cos(x), 'r--', 'LineWidth', 2);
xlabel('x');
ylabel('y');
title('正弦与余弦曲线');
legend('sin(x)', 'cos(x)');
grid on;

subplot(1, 2, 1);
plot(x, sin(x));
subplot(1, 2, 2);
plot(x, cos(x));`,
          codeCaption: "二维绘图与子图布局",
          keyPoints: [
            "plot 绘制二维曲线，可指定颜色与线型。",
            "hold on 叠加图形，legend 显示图例。",
            "xlabel、ylabel、title 添加说明，grid on 显示网格。",
            "subplot 在一个窗口内排列多张子图。"
          ]
        },
        {
          title: "第 14 章 · 文件读写与数据导入",
          body: [
            "readtable 把带表头的表格文件读成 table 类型，列可以通过点号访问，writetable 则把 table 写回文件。对于纯数值文件，load 与 save 操作 mat 格式最快捷。",
            "fopen 打开文件并返回文件标识，fprintf 配合标识把格式化文本写入文件，最后用 fclose 关闭。务必成对打开与关闭，否则可能造成数据未刷新。",
            "处理大规模数据时还可以用 datastore，它按块读取而不把整份数据装入内存。理解不同格式的取舍，是写出健壮数据脚本的关键。"
          ],
          code: `T = readtable('scores.csv');
disp(T(1:3, :));
avg = mean(T.Score);
fprintf('平均分 = %.2f\\n', avg);

T.Result = T.Score >= 60;
writetable(T, 'out.csv');

fid = fopen('note.txt', 'w');
fprintf(fid, 'hello %s\\n', 'MATLAB');
fclose(fid);`,
          codeCaption: "表格文件与文本文件读写",
          keyPoints: [
            "readtable 与 writetable 处理带表头的表格文件。",
            "table 的列可用点号按列名访问。",
            "fopen 与 fclose 必须成对使用。",
            "datastore 适合按块读取大规模数据。"
          ]
        },
        {
          title: "第 15 章 · 工具箱、Simulink 与学习路线",
          body: [
            "工具箱是 MATLAB 生态的核心，信号处理、控制系统、图像处理、优化与人工智能等数十个工具箱提供大量经过验证的函数。Simulink 则通过框图建模，对动态系统进行多域仿真。",
            "学习路线建议：先熟练矩阵索引与逻辑索引，再掌握脚本、函数与可视化，然后针对自己的专业深入一个工具箱，最后用 Simulink 做系统级建模。",
            "MATLAB 与 Python、C 与 Java 都能互操作，可以把 MATLAB 算法集成到更大的工程系统里。坚持向量化思维，你的代码会既简洁又高效。"
          ],
          code: `% 一阶系统的阶跃响应
t = linspace(0, 5, 200);
tau = 1;
y = 1 - exp(-t / tau);
figure;
plot(t, y, 'LineWidth', 2);
grid on;
title('一阶系统阶跃响应');
xlabel('时间 t'); ylabel('输出 y');

% 多项式拟合对比
p = polyfit(t, y, 3);
hold on;
plot(t, polyval(p, t), 'r--');`,
          codeCaption: "用 MATLAB 做仿真与拟合",
          keyPoints: [
            "工具箱提供各领域经过验证的算法函数。",
            "Simulink 用框图建模并仿真动态系统。",
            "进阶路线：矩阵索引 → 函数绘图 → 专业工具箱 → Simulink。",
            "MATLAB 可与 Python、C、Java 等语言互操作。"
          ]
        }
      ]
    }
  ]
});

/* --- languages/objective-c.js --- */
/* Objective-C · 语言档案（已校准）
   依据：Brad Cox 与 Tom Love 的 Objective-C 史料、NeXT/OpenStep 时间线、Apple 开发者文档
   关键事实：1984 年在 C 上加入 Smalltalk 式消息；1988 年著作《Object-Oriented Programming》出版；
   1996 年 NeXT 采用；2007 年 iPhone 引爆移动开发；2014 年 Swift 出现后逐步让位。*/
LANG_REGISTRY.push({
  id: "objective-c",
  name: "Objective-C",
  zhName: "Objective-C 语言",
  born: 1984,
  creator: "Brad Cox / Tom Love",
  color: "#3b6ea8",
  paradigm: "面向对象 / 动态消息 / C 超集",
  tagline: "在 C 语言上嫁接 Smalltalk 式消息机制，曾撑起整个 iOS 开发黄金时代，如今仍守护着庞大的存量世界。",
  flagship: false,

  rings: [
    {
      year: 1984,
      version: "Objective-C",
      title: "消息机制诞生",
      desc: "Brad Cox 与 Tom Love 在 C 语言基础上加入 Smalltalk 风格的面向对象消息机制，创造了 Objective-C，兼顾 C 的高效与对象的灵活。"
    },
    {
      year: 1988,
      version: "《Object-Oriented Programming》",
      title: "第一本系统著作",
      desc: "Cox 与 Love 合著的《Object-Oriented Programming: An Evolutionary Approach》出版，系统阐述这门语言的思想，让更多人认识它。"
    },
    {
      year: 1996,
      version: "NeXT / OpenStep",
      title: "进入工业视野",
      desc: "NeXT 公司采用 Objective-C 作为主要开发语言，并以 OpenStep 框架构建了成熟的面向对象开发环境，为后来的 Mac OS X 埋下伏笔。"
    },
    {
      year: 2001,
      version: "Mac OS X / Cocoa",
      title: "成为苹果主力",
      desc: "苹果收购 NeXT 后推出 Mac OS X，Objective-C 与 Cocoa 框架成为 macOS 应用开发的主力组合，语法与运行时生态逐步成熟。"
    },
    {
      year: 2007,
      version: "iPhone SDK",
      title: "引爆移动开发",
      desc: "iPhone 发布并开放 SDK，Objective-C 成为 iOS 应用开发的唯一主流语言，App Store 的爆发让它迎来最辉煌的时代。"
    },
    {
      year: 2014,
      version: "Swift",
      title: "新语言登场",
      desc: "苹果发布 Swift，以更现代、更安全的语法逐步取代 Objective-C。新项目开始转向 Swift，老语言进入以维护为主的阶段。"
    },
    {
      year: 2024,
      version: "存量与共存",
      title: "仍未退场",
      desc: "大量现存 iOS 与 macOS 项目仍由 Objective-C 编写，它与 Swift 可以混编共存。读懂它依然是维护 legacy 代码的重要能力。"
    }
  ],

  influencedBy: ["c", "smalltalk", "cpp"],
  influences: ["swift"],

  tutorials: [
    {
      id: "objective-c-zero",
      title: "Objective-C 零基础完整教程",
      desc: "从第一行 NSLog 到消息语法、Foundation 集合、类与属性、协议与 Block，循序渐进掌握这门撑起早期 iOS 生态的语言。",
      level: "系统课程",
      chapters: [
        {
          title: "第 1 章 · 认识 Objective-C",
          body: [
            "Objective-C 诞生于 1984 年，由 Brad Cox 与 Tom Love 在 C 语言基础上加入 Smalltalk 式的面向对象消息机制而成。它把 C 的高效与对象的灵活结合起来，是一种既贴近底层又支持动态特性的语言。",
            "它的语法用方括号发送消息，例如向对象发出一条指令，这让它看起来与 C++ 或 Java 截然不同。对象之间的交互被表达为消息传递，运行时才决定调用哪个方法，这种动态性带来了极大的灵活性。",
            "2007 年 iPhone 发布后，Objective-C 随着 iOS 开发迅速走红，成为 App Store 早期最重要的语言。2014 年 Swift 出现后它逐步让位，但大量存量代码与维护工作仍离不开它。"
          ],
          keyPoints: [
            "1984 年由 Brad Cox 与 Tom Love 在 C 上加入 Smalltalk 消息机制创造。",
            "语法核心是方括号消息传递，运行时才决定调用的方法。",
            "2007 年随 iPhone 引爆移动开发，是早期 iOS 的主力语言。",
            "2014 年 Swift 出现后逐步让位，但存量项目仍需维护。"
          ]
        },
        {
          title: "第 2 章 · 环境与第一个程序",
          body: [
            "学习 Objective-C 最常见的方式是使用 macOS 上的 Xcode，它自带 Clang 编译器与 Cocoa 框架。在 Linux 上也能通过 GNUstep 或 clang 加 Foundation 练习，只是生态不如苹果平台完整。",
            "源文件以 .m 为扩展名，头文件用 .h。用 #import 引入 Foundation 框架，它比 include 更智能，能防止重复引入。main 函数通常放在 @autoreleasepool 中，以管理对象的自动释放池。",
            "NSLog 是最常用的输出函数，它会自动附带时间戳并换行。可以用命令行 clang 加 -framework Foundation 编译，也可以直接在 Xcode 里点运行按钮。"
          ],
          code: `#import <Foundation/Foundation.h>

int main(int argc, const char * argv[]) {
    @autoreleasepool {
        NSLog(@"Hello, LangRings!");
    }
    return 0;
}`,
          codeCaption: "第一个 Objective-C 程序",
          keyPoints: [
            "源文件用 .m 扩展名，#import 可防止头文件重复引入。",
            "main 函数放在 @autoreleasepool 中管理自动释放池。",
            "NSLog 输出时自动换行并附带时间等信息。",
            "编译需要链接 Foundation 框架。"
          ]
        },
        {
          title: "第 3 章 · 变量与基本类型",
          body: [
            "Objective-C 是 C 的超集，因此 C 的基本类型都能直接使用：int、float、double、char 等。此外它还有 BOOL 类型，取值 YES 与 NO，以及 NSInteger 这类与平台位数无关的整数类型。",
            "它额外提供 id 类型，可以指向任何对象。对象一律用指针表示，例如 NSString 后面跟一个星号。常见对象类型包括 NSString、NSNumber、NSArray 与 NSDictionary，它们都来自 Foundation 框架。",
            "用 @ 符号可以创建字面量：@42 是 NSNumber，@ 后跟双引号是字符串，@[...] 是数组，@{...} 是字典。这些字面量让代码比传统构造函数简洁得多。"
          ],
          code: `#import <Foundation/Foundation.h>

int main(int argc, const char * argv[]) {
    @autoreleasepool {
        int age = 28;
        double pi = 3.14159;
        BOOL isStudent = YES;
        NSString *name = @"小明";
        NSNumber *num = @42;

        NSLog(@"%d %.5f %@ %@", age, pi, name, num);
        NSLog(@"BOOL: %@", isStudent ? @"YES" : @"NO");
    }
    return 0;
}`,
          codeCaption: "基本类型、对象指针与字面量",
          keyPoints: [
            "Objective-C 是 C 的超集，C 的基本类型都能直接使用。",
            "BOOL 取值为 YES 与 NO，对象通常用指针表示。",
            "id 可指向任何对象，是动态类型的体现。",
            "@42、@[...]、@{...} 是创建对象的字面量语法。"
          ]
        },
        {
          title: "第 4 章 · 运算符与表达式",
          body: [
            "Objective-C 的算术运算符与 C 完全一致：加减乘除、取模、自增自减。两个整数相除会得到整数结果，想要小数需要把其中一个操作数转换成浮点类型。位运算与复合赋值也都能直接使用。",
            "比较运算符返回 BOOL，逻辑运算用 &&、|| 与感叹号。还有三元运算符，可以按条件在两个表达式之间选择，常用来在 NSLog 中根据判断输出不同文本。",
            "Objective-C 没有运算符重载，但 Foundation 类提供大量语义化方法。注意对象比较要用 isEqual: 系列方法，而 == 比较的只是指针地址，这是初学者最容易踩的坑。"
          ],
          code: `#import <Foundation/Foundation.h>

int main(int argc, const char * argv[]) {
    @autoreleasepool {
        int a = 7, b = 3;
        NSLog(@"加: %d", a + b);
        NSLog(@"整数除: %d", a / b);
        NSLog(@"浮点除: %.2f", (float)a / b);
        NSLog(@"取模: %d", a % b);
        BOOL ok = (a > b) && (b != 0);
        NSLog(@"逻辑结果: %@", ok ? @"成立" : @"不成立");
    }
    return 0;
}`,
          codeCaption: "算术、比较与逻辑运算",
          keyPoints: [
            "整数相除得到整数，想要小数需转换为浮点类型。",
            "逻辑运算符是 &&、|| 与感叹号，返回 BOOL。",
            "三元运算符可按条件在两个值之间选择。",
            "对象内容比较用 isEqual:，== 只比较指针地址。"
          ]
        },
        {
          title: "第 5 章 · 输入与输出",
          body: [
            "NSLog 支持格式化字符串：百分号 d 输出整数，百分号 f 输出浮点数，百分号 @ 输出对象，百分号 c 输出字符。它自动换行并附带时间信息，调试时非常方便。",
            "如果需要读取输入，可以回到 C 标准库的 scanf 或 fgets，再把得到的字符数组用 stringWithUTF8String 转成 NSString，就能在 Objective-C 代码里继续处理。",
            "printf 也能用，但 NSLog 更符合 Cocoa 习惯。字符串拼接可以用 stringByAppendingString，或者用 stringWithFormat 把格式化与拼接合二为一，后者是日常最常用的写法。"
          ],
          code: `#import <Foundation/Foundation.h>

int main(int argc, const char * argv[]) {
    @autoreleasepool {
        NSString *name = @"LangRings";
        int year = 1984;
        NSLog(@"格式化：%@ 诞生于 %d 年", name, year);

        NSString *line = [NSString stringWithFormat:@"%@-%d", name, year];
        NSLog(@"拼接结果：%@", line);
        NSLog(@"长度：%lu", (unsigned long)[line length]);
    }
    return 0;
}`,
          codeCaption: "NSLog 格式化与字符串拼接",
          keyPoints: [
            "NSLog 的百分号 @ 用于输出 Objective-C 对象。",
            "NSLog 自动换行并附带时间戳，适合调试。",
            "stringWithFormat 把格式化与拼接合二为一。",
            "读取输入可借助 C 标准库再转成 NSString。"
          ]
        },
        {
          title: "第 6 章 · 选择结构",
          body: [
            "if 语句的写法与 C 相同：条件为真时执行对应分支，else 处理其余情况。Objective-C 中向 nil 发送消息会安全地返回零值而不会崩溃，这让很多判空逻辑变得简单。",
            "switch 语句适合离散值的多分支判断，每个 case 后需要 break，否则会贯穿到下一个分支。用 switch 处理枚举类型时，代码意图比长串 if 更清晰。",
            "处理字符串条件时通常用 if 加 isEqualToString:，因为 switch 并不支持对象内容的直接匹配。先判断对象是否为 nil，再调用方法，能避免很多隐蔽的错误。"
          ],
          code: `#import <Foundation/Foundation.h>

int main(int argc, const char * argv[]) {
    @autoreleasepool {
        int score = 85;
        if (score >= 90) {
            NSLog(@"优秀");
        } else if (score >= 60) {
            NSLog(@"及格");
        } else {
            NSLog(@"不及格");
        }

        NSString *lang = @"Objective-C";
        if ([lang isEqualToString:@"Swift"]) {
            NSLog(@"这是 Swift");
        } else {
            NSLog(@"这是 %@", lang);
        }

        switch (score / 10) {
            case 10:
            case 9:  NSLog(@"A"); break;
            case 8:  NSLog(@"B"); break;
            default: NSLog(@"其他");
        }
    }
    return 0;
}`,
          codeCaption: "if、字符串比较与 switch",
          keyPoints: [
            "if / else if / else 语法与 C 一致。",
            "向 nil 发送消息安全返回零值，不会崩溃。",
            "字符串内容比较使用 isEqualToString:。",
            "switch 的 case 需要 break，否则会贯穿执行。"
          ]
        },
        {
          title: "第 7 章 · 循环结构",
          body: [
            "Objective-C 支持 C 风格的 for、while 与 do while 循环。for 循环常用于已知次数的遍历，while 适合条件驱动的场景，do while 则保证循环体至少执行一次。",
            "快速枚举写作 for (id obj in collection)，是遍历 NSArray 与 NSDictionary 的推荐写法。遍历过程中不能修改集合本身，否则会触发异常。",
            "break 跳出整个循环，continue 进入下一轮。遍历字典时快速枚举得到的是键，再通过键取值；也可以用 enumerateKeysAndObjectsUsingBlock 配合块同时拿到键和值。"
          ],
          code: `#import <Foundation/Foundation.h>

int main(int argc, const char * argv[]) {
    @autoreleasepool {
        for (int i = 1; i <= 5; i++) {
            NSLog(@"第 %d 次", i);
        }

        NSArray *items = @[@"C", @"Smalltalk", @"Objective-C"];
        for (NSString *item in items) {
            NSLog(@"语言：%@", item);
        }

        int sum = 0, i = 1;
        while (i <= 10) {
            sum += i;
            i++;
        }
        NSLog(@"1 到 10 的和 = %d", sum);
    }
    return 0;
}`,
          codeCaption: "for、快速枚举与 while",
          keyPoints: [
            "for 与 while 的语法沿用 C 语言。",
            "快速枚举 for-in 是遍历集合的推荐写法。",
            "遍历过程中不要修改集合，否则会抛异常。",
            "break 跳出循环，continue 进入下一轮。"
          ]
        },
        {
          title: "第 8 章 · 字符串 NSString",
          body: [
            "NSString 是不可变字符串，一旦创建就不能修改；NSMutableString 是可变版本。NSString 支持 UTF-8 等多种编码，处理中文没有任何问题。",
            "常用方法包括 length 取长度、uppercaseString 转大写、substringFromIndex 截取子串、stringByReplacingOccurrencesOfString 做替换，以及 hasPrefix 判断前缀。",
            "比较内容一定要用 isEqualToString:，不要用 ==，后者只比较两个对象在内存中的地址是否相同。stringWithFormat 则可以像 NSLog 一样把多个值拼成字符串。"
          ],
          code: `#import <Foundation/Foundation.h>

int main(int argc, const char * argv[]) {
    @autoreleasepool {
        NSString *s = @"Hello, LangRings";
        NSLog(@"长度：%lu", (unsigned long)[s length]);
        NSLog(@"大写：%@", [s uppercaseString]);
        NSLog(@"前缀匹配：%@", [s hasPrefix:@"Hello"] ? @"YES" : @"NO");
        NSLog(@"截取：%@", [s substringFromIndex:7]);

        NSString *r = [s stringByReplacingOccurrencesOfString:@"LangRings"
                                                   withString:@"Objective-C"];
        NSLog(@"替换后：%@", r);

        NSMutableString *m = [NSMutableString stringWithString:@"Hello"];
        [m appendString:@" World"];
        NSLog(@"可变字符串：%@", m);
    }
    return 0;
}`,
          codeCaption: "NSString 与 NSMutableString 常用方法",
          keyPoints: [
            "NSString 不可变，NSMutableString 可变。",
            "length、uppercaseString、substringFromIndex 是常用方法。",
            "stringByReplacingOccurrencesOfString 用于替换子串。",
            "比较内容用 isEqualToString:，不要用 ==。"
          ]
        },
        {
          title: "第 9 章 · 数组与字典",
          body: [
            "NSArray 是有序对象集合，只能存放对象，基本类型需要先装箱成 NSNumber。可以用 arrayWithObjects 或 @[...] 字面量创建，用 objectAtIndex: 或方括号下标取值。",
            "NSDictionary 是键值对集合，键通常是字符串，值可以是任何对象。用 @{...} 创建，通过方括号加键名或 objectForKey: 取值。作为键的对象需要遵守 NSCopying 协议。",
            "NSMutableArray 与 NSMutableDictionary 是可变版本，支持 addObject: 与 setObject:forKey: 修改内容。遍历时可用 for-in 快速枚举，也可用 enumerate 系列方法配合块。"
          ],
          code: `#import <Foundation/Foundation.h>

int main(int argc, const char * argv[]) {
    @autoreleasepool {
        NSArray *arr = @[@"C", @"Smalltalk", @"Objective-C"];
        NSLog(@"首项：%@，总数：%lu", arr[0], (unsigned long)[arr count]);

        NSDictionary *dict = @{@"name": @"Objective-C", @"year": @1984};
        NSLog(@"名称：%@，年份：%@", dict[@"name"], dict[@"year"]);

        NSMutableArray *mutable = [NSMutableArray arrayWithArray:arr];
        [mutable addObject:@"Swift"];
        for (NSString *item in mutable) {
            NSLog(@"遍历：%@", item);
        }

        NSMutableDictionary *md = [NSMutableDictionary dictionary];
        [md setObject:@"Rich Hickey" forKey:@"creator"];
        NSLog(@"创建者：%@", md[@"creator"]);
    }
    return 0;
}`,
          codeCaption: "NSArray 与 NSDictionary 的使用",
          keyPoints: [
            "NSArray 与 NSDictionary 只能存放对象，基本类型需装箱。",
            "@[...] 与 @{...} 是创建集合的字面量。",
            "可变集合支持 addObject: 与 setObject:forKey:。",
            "字典的键需遵守 NSCopying 协议。"
          ]
        },
        {
          title: "第 10 章 · 函数与方法",
          body: [
            "Objective-C 既支持 C 风格的函数，也支持面向对象的方法。函数用 C 语法定义，方法则写在 @implementation 中，通过消息语法调用。",
            "方法声明以减号或加号开头：减号表示实例方法，加号表示类方法。返回值类型写在括号内，后面依次是方法名、参数类型与参数名，参数之间用冒号分隔。",
            "方法可以带多个参数，每个参数都有标签，例如 initWithName:age:。这种命名方式让调用处读起来像一句自然的话，是 Objective-C 语法最鲜明的特征。"
          ],
          code: `#import <Foundation/Foundation.h>

int add(int a, int b) {
    return a + b;
}

@interface Calculator : NSObject
- (int)multiplyA:(int)a byB:(int)b;
+ (NSString *)language;
@end

@implementation Calculator
- (int)multiplyA:(int)a byB:(int)b {
    return a * b;
}
+ (NSString *)language {
    return @"Objective-C";
}
@end

int main(int argc, const char * argv[]) {
    @autoreleasepool {
        NSLog(@"函数相加：%d", add(3, 4));
        Calculator *c = [[Calculator alloc] init];
        NSLog(@"方法相乘：%d", [c multiplyA:6 byB:7]);
        NSLog(@"类方法：%@", [Calculator language]);
    }
    return 0;
}`,
          codeCaption: "C 函数、实例方法与类方法",
          keyPoints: [
            "C 函数沿用传统语法，方法写在 @implementation 中。",
            "减号声明实例方法，加号声明类方法。",
            "多参数方法的每个参数都有标签，调用时读起来像句子。",
            "实例方法用对象调用，类方法用类名调用。"
          ]
        },
        {
          title: "第 11 章 · 类与对象",
          body: [
            "类分为 @interface 与 @implementation 两部分：前者声明接口与实例变量，后者实现具体方法。所有类最终都继承自 NSObject，它提供内存管理与运行时能力。",
            "创建对象分两步：alloc 分配内存，init 完成初始化，合起来写作 alloc 后接 init。自定义初始化方法通常以 init 开头，并在失败时返回 nil。",
            "self 表示当前对象，super 表示父类，在初始化方法里常见先调用 [super init]。Objective-C 的方法在运行时动态派发，这正是它灵活性的来源。"
          ],
          code: `#import <Foundation/Foundation.h>

@interface Person : NSObject {
    NSString *_name;
    NSInteger _age;
}
- (instancetype)initWithName:(NSString *)name age:(NSInteger)age;
- (void)introduce;
@end

@implementation Person
- (instancetype)initWithName:(NSString *)name age:(NSInteger)age {
    self = [super init];
    if (self) {
        _name = name;
        _age = age;
    }
    return self;
}
- (void)introduce {
    NSLog(@"我叫%@，今年%ld岁", _name, (long)_age);
}
@end

int main(int argc, const char * argv[]) {
    @autoreleasepool {
        Person *p = [[Person alloc] initWithName:@"小红" age:20];
        [p introduce];
    }
    return 0;
}`,
          codeCaption: "类的声明、实现与对象创建",
          keyPoints: [
            "@interface 声明接口，@implementation 实现方法。",
            "所有类都继承自 NSObject。",
            "创建对象用 alloc 加 init，自定义初始化方法以 init 开头。",
            "self 指当前对象，super 指父类。"
          ]
        },
        {
          title: "第 12 章 · 属性与点语法",
          body: [
            "属性用 @property 声明，编译器会自动生成 getter 与 setter。属性带有若干特性：nonatomic 或 atomic 决定线程安全，copy、strong、weak 决定内存语义。",
            "点语法是访问属性的语法糖，对象加点号取属性等价于调用 getter，赋值等价于调用 setter。它是编译器提供的便利写法，本质仍是消息发送。",
            "strong 表示强引用，只要还有一个强引用对象就不会被释放；weak 表示弱引用，对象释放后会自动置为 nil，常用来避免循环引用。copy 则常用于字符串与 Block。"
          ],
          code: `#import <Foundation/Foundation.h>

@interface Person : NSObject
@property (nonatomic, copy) NSString *name;
@property (nonatomic, assign) NSInteger age;
@end

@implementation Person
@end

int main(int argc, const char * argv[]) {
    @autoreleasepool {
        Person *p = [[Person alloc] init];
        p.name = @"小明";
        p.age = 21;

        NSLog(@"%@ 今年 %ld 岁", p.name, (long)p.age);
        NSLog(@"等价于消息：%@", [p name]);
    }
    return 0;
}`,
          codeCaption: "属性声明与点语法",
          keyPoints: [
            "@property 让编译器自动生成访问器方法。",
            "nonatomic 提升性能，atomic 保证线程安全。",
            "点语法本质上是调用 getter 与 setter 的语法糖。",
            "strong 是强引用，weak 是弱引用，可避免循环引用。"
          ]
        },
        {
          title: "第 13 章 · 协议与分类",
          body: [
            "协议用 @protocol 定义，声明一组方法，类遵守协议后需要实现这些方法。协议类似 Java 的接口，常用于委托模式，把事件回调交给代理对象处理。",
            "分类用 @interface 类名加括号定义，可以在不继承、不修改原始类的前提下为它添加方法。分类是 Objective-C 非常有特色的扩展机制。",
            "id 后跟尖括号加协议名，表示任何遵守该协议的对象。委托属性通常声明为 weak，以避免委托双方互相强引用形成循环引用，这是 Cocoa 开发中的常见约定。"
          ],
          code: `#import <Foundation/Foundation.h>

@protocol Greeting <NSObject>
- (NSString *)greet;
@end

@interface Person : NSObject <Greeting>
@property (nonatomic, copy) NSString *name;
@end

@implementation Person
- (NSString *)greet {
    return [NSString stringWithFormat:@"你好，我是%@", self.name];
}
@end

@interface NSString (LangRings)
- (NSString *)lr_shout;
@end

@implementation NSString (LangRings)
- (NSString *)lr_shout {
    return [[self uppercaseString] stringByAppendingString:@"!"];
}
@end

int main(int argc, const char * argv[]) {
    @autoreleasepool {
        id<Greeting> p = [[Person alloc] init];
        [(Person *)p setName:@"小明"];
        NSLog(@"%@", [p greet]);
        NSLog(@"%@", [@"hello" lr_shout]);
    }
    return 0;
}`,
          codeCaption: "协议、遵守协议与分类扩展",
          keyPoints: [
            "@protocol 声明方法契约，类似其他语言的接口。",
            "类在 @interface 后加尖括号表示遵守协议。",
            "分类可在不修改原始类的情况下添加方法。",
            "委托属性用 weak 修饰以避免循环引用。"
          ]
        },
        {
          title: "第 14 章 · 内存管理与 Block",
          body: [
            "ARC 即自动引用计数，由编译器在合适位置插入 retain 与 release，开发者不必手动管理内存。开启 ARC 后，strong、weak 等所有权修饰符决定了对象的生命周期。",
            "Block 是一段可以捕获上下文变量的代码，用脱字符定义，能够作为参数传递。Block 默认捕获的是变量的值副本，如果想修改外部变量，需要加 __block 修饰符。",
            "使用 Block 时要注意循环引用：如果对象持有一个 Block，而 Block 又捕获了该对象，双方就会互相强引用。通常用 __weak 声明弱引用来打破这种循环。"
          ],
          code: `#import <Foundation/Foundation.h>

int main(int argc, const char * argv[]) {
    @autoreleasepool {
        __block int counter = 0;
        void (^countBlock)(void) = ^{
            counter++;
            NSLog(@"计数：%d", counter);
        };
        countBlock();
        countBlock();

        int factor = 3;
        int (^multiply)(int) = ^(int x) {
            return x * factor;
        };
        NSLog(@"结果：%d", multiply(7));

        NSArray *arr = @[@1, @2, @3];
        [arr enumerateObjectsUsingBlock:^(id obj, NSUInteger idx, BOOL *stop) {
            NSLog(@"下标 %lu 是 %@", (unsigned long)idx, obj);
        }];
    }
    return 0;
}`,
          codeCaption: "Block、__block 与集合遍历",
          keyPoints: [
            "ARC 由编译器自动插入引用计数管理代码。",
            "Block 可捕获上下文变量，用脱字符定义。",
            "修改捕获的外部变量需要 __block 修饰。",
            "Block 捕获对象时要用 __weak 避免循环引用。"
          ]
        },
        {
          title: "第 15 章 · Foundation 与学习路线",
          body: [
            "Foundation 提供字符串、集合、日期与文件路径等基础能力；Cocoa 与 Cocoa Touch 则提供界面与系统服务。理解框架的层次划分，比死记具体 API 更重要。",
            "Xcode 的 Interface Builder 可以可视化搭建界面，Auto Layout 负责适配不同屏幕。Swift 是现代替代方案，新项目优先考虑它，但读懂 Objective-C 仍是维护存量代码的关键能力。",
            "学习路线建议：先掌握 C 基础与消息语法，再熟悉 Foundation 常用类，然后理解属性、协议与 Block，最后动手写一个完整的小应用，在实践中体会运行时与内存管理。"
          ],
          code: `#import <Foundation/Foundation.h>

int main(int argc, const char * argv[]) {
    @autoreleasepool {
        NSDate *now = [NSDate date];
        NSDateFormatter *fmt = [[NSDateFormatter alloc] init];
        fmt.dateFormat = @"yyyy-MM-dd HH:mm:ss";
        NSLog(@"现在：%@", [fmt stringFromDate:now]);

        NSArray *nums = @[@3, @1, @2];
        NSArray *sorted = [nums sortedArrayUsingSelector:@selector(compare:)];
        NSLog(@"排序后：%@", sorted);

        NSString *path = @"/tmp/langrings.txt";
        NSLog(@"文件名：%@", [path lastPathComponent]);
    }
    return 0;
}`,
          codeCaption: "Foundation 的日期、排序与路径处理",
          keyPoints: [
            "Foundation 提供基础数据类型与系统服务。",
            "Cocoa 与 Cocoa Touch 构建在 Foundation 之上。",
            "新项目推荐 Swift，Objective-C 主要用于维护存量代码。",
            "学习路线：C 基础 → 消息语法 → Foundation → 属性协议 Block → 实战。"
          ]
        }
      ]
    }
  ]
});

/* --- languages/perl.js --- */
/* Perl · 语言档案（已校准）
   依据：Wikipedia Perl 时间线、perl.org 官方历史、CPAN 史料
   关键事实：1987 年 Larry Wall 发布 Perl 1.0；
   1994 年 Perl 5.0；1995 年 CPAN 出现；
   2015 年 Perl 5.22；2020 年 Perl 5.32；2024 年 Perl 5.40。
   注：Perl 6 已更名为 Raku，与 Perl 5 是不同语言。*/
LANG_REGISTRY.push({
  id: "perl",
  name: "Perl",
  zhName: "Perl 语言",
  born: 1987,
  creator: "Larry Wall",
  color: "#0298c3",
  paradigm: "多范式 / 脚本 / 文本处理",
  tagline: "实用提取与报表语言，以强大的正则与文本处理能力著称的脚本先驱。",
  flagship: false,

  rings: [
    {
      year: 1987,
      version: "Perl 1.0",
      title: "初版发布",
      desc: "Larry Wall 发布 Perl 1.0，最初是作为 Unix 上的文本处理与报表生成工具。它融合 C、sed、awk 与 shell 的习惯，迅速成为系统管理员的利器。"
    },
    {
      year: 1994,
      version: "Perl 5.0",
      title: "现代 Perl 成型",
      desc: "Perl 5.0 发布，引入模块系统、引用与面向对象能力，语言从脚本工具进化为可构建大型应用的通用语言，社区生态由此爆发式增长。"
    },
    {
      year: 1995,
      version: "CPAN",
      title: "模块生态诞生",
      desc: "CPAN（Comprehensive Perl Archive Network）建立，集中托管数以万计的 Perl 模块。它让代码复用变得空前简单，成为 Perl 长盛不衰的核心武器。"
    },
    {
      year: 2015,
      version: "Perl 5.22",
      title: "稳定迭代",
      desc: "Perl 5.22 发布，带来新的语言特性与大量修复。同期 Perl 6 仍在独立演进，社区逐步明确 Perl 5 与 Perl 6 是两条不同的发展路线。"
    },
    {
      year: 2020,
      version: "Perl 5.32",
      title: "持续维护",
      desc: "Perl 5.32 发布，继续改进正则、Unicode 支持与性能。Perl 5 坚持每年发布的节奏，展现出惊人的稳定性与长期维护能力。"
    },
    {
      year: 2024,
      version: "Perl 5.40",
      title: "历久弥新",
      desc: "Perl 5.40 发布，引入多项语法增强与弃用清理。Perl 5 至今仍在活跃维护，而 Perl 6 早已在 2019 年更名为 Raku，成为独立语言。"
    }
  ],

  influencedBy: ["c", "lisp", "unix"],
  influences: ["ruby", "php", "python", "javascript"],

  tutorials: [
    {
      id: "perl-zero",
      title: "Perl 零基础完整教程",
      desc: "从标量、数组、哈希到正则、模块、引用与面向对象，系统掌握这门文本处理能力极强的脚本语言。",
      level: "系统课程",
      chapters: [
        {
          title: "第 1 章 · 认识 Perl",
          body: [
            "Perl 由 Larry Wall 于 1987 年发布，全称是实用提取与报表语言。它最初是 Unix 系统管理员处理文本与生成报表的工具，融合了 C、awk、sed 与 shell 的诸多习惯，以「 There Is More Than One Way To Do It 」为哲学，鼓励灵活表达。",
            "Perl 的黄金时代在九十年代 Web 初期，大量动态网站用 CGI 脚本写成，CPAN 模块库更是精益求精。今天 Perl 仍在系统运维、日志分析、生物信息等领域广泛使用，被称作 Unix 生态里的「瑞士军刀」。",
            "需要分清两条脉络：Perl 5 是持续维护至今的主流版本，本教程全部基于它；Perl 6 是重写路线，2019 年更名为 Raku，与 Perl 5 并不兼容，应视为另一门语言。"
          ],
          codeCaption: "本章为概念介绍，无需运行代码",
          keyPoints: [
            "1987 年由 Larry Wall 发布，全称实用提取与报表语言。",
            "CPAN 模块库是 Perl 生态的核心竞争力。",
            "Perl 5 与更名为 Raku 的 Perl 6 是不同语言。",
            "擅长文本处理、系统运维与快速脚本开发。"
          ],
          note: "Perl 强调灵活，本教程会同时给出推荐写法与常见陷阱。"
        },
        {
          title: "第 2 章 · 环境与第一个程序",
          body: [
            "多数 Unix 与 Linux 系统预装 Perl，用 perl -v 可查看版本。编写脚本时以 shebang 行开头，指明解释器路径；保存后赋予执行权限即可运行，也可直接用 perl 命令加脚本名执行。",
            "Perl 程序由一系列语句组成，语句以分号结尾。print 是最常用的输出函数，把内容送到标准输出。注释以井号开头，直到行尾。Perl 不强制缩进，但良好的排版对可读性至关重要。",
            "从一开始就启用 strict 与 warnings 两个编译指令是强烈推荐的习惯。strict 要求变量先声明、限制裸字符串，warnings 会提示潜在问题。它们能把许多隐蔽错误提前暴露，是写出可靠 Perl 的基石。"
          ],
          code: `#!/usr/bin/env perl
use strict;
use warnings;

print "Hello, LangRings!\\n";
print "1 + 2 = ", 1 + 2, "\\n";
print "多参数输出 ", 3 * 4, " 完成\\n";

# 这是单行注释
# 运行：perl hello.pl`,
          codeCaption: "第一个 Perl 脚本",
          keyPoints: [
            "用 perl -v 检查环境，shebang 行指明解释器。",
            "语句以分号结尾，井号开始单行注释。",
            "print 可接收多个参数，依次输出。",
            "始终启用 use strict 与 use warnings。"
          ]
        },
        {
          title: "第 3 章 · 标量、数组与哈希",
          body: [
            "Perl 有三种基本数据结构。标量用美元符号加变量名表示，可存放数字或字符串；数组用 at 符号，存放有序元素列表；哈希用百分号，存放键值对。变量名区分大小写，声明用 my 创建词法作用域变量。",
            "访问数组元素用 at 符号加变量名与方括号下标，下标从零开始；scalar 作用于数组可得到元素个数。访问哈希值用美元符号加变量名与花括号包裹的键。数组与哈希在标量上下文中会自动给出长度信息。",
            "列表可直接用圆括号字面量赋值，哈希用键箭头值的形式初始化，也可用逗号分隔的键值对。理解标量、列表与哈希三种上下文，是掌握 Perl 数据操作的关键一步。"
          ],
          code: `use strict;
use warnings;

my $name = "Perl";
my $count = 42;
my @colors = ("red", "green", "blue");
my %scores = (Alice => 90, Bob => 80, Carol => 95);

print $name, "\\n";
print $colors[0], "\\n";
print "颜色数量: ", scalar(@colors), "\\n";
print "Alice 得分: ", $scores{Alice}, "\\n";
print "全部颜色: @colors\\n";`,
          codeCaption: "标量、数组与哈希的基本用法",
          keyPoints: [
            "标量用美元符号，数组用 at 符号，哈希用百分号。",
            "my 声明词法作用域变量，变量名区分大小写。",
            "数组下标从零开始，scalar 可得元素个数。",
            "哈希用键箭头值初始化，按花括号键访问。"
          ]
        },
        {
          title: "第 4 章 · 运算符与表达式",
          body: [
            "Perl 的算术运算符与 C 类似，支持加减乘除、取余与幂运算。除法总是按浮点数进行。字符串拼接使用点号，重复字符串用字母 x。数值比较与字符串比较使用不同的运算符，这是新手最容易混淆的地方。",
            "数值比较用双等号、不等号、大小于等符号；字符串比较则用 eq、ne、lt、gt 等字母运算符。把字符串当数字比较或反之，都会得到错误结果，务必根据数据类型选择正确的一组。",
            "太空船运算符能一次比较两值并返回负一、零或一，常用于排序。逻辑运算用 and、or、not 或双与号、双竖线。三元运算符由问号与冒号构成，可在表达式内完成选择。"
          ],
          code: `use strict;
use warnings;

my $a = 7;
my $b = 3;
print $a + $b, "\\n";
print $a / $b, "\\n";
print $a % $b, "\\n";
print $a ** 2, "\\n";
print "拼接: ", "ab" . "cd", "\\n";
print "重复: ", "x" x 3, "\\n";

print "数值相等\\n" if $a == 7;
print "字符串相等\\n" if "perl" eq "perl";
my $order = $a <=> $b;
print "比较结果: $order\\n";
my $msg = $a > $b ? "大于" : "不大于";
print $msg, "\\n";`,
          codeCaption: "算术、比较与逻辑运算符",
          keyPoints: [
            "除法按浮点计算，点号拼接，字母 x 重复字符串。",
            "数值比较用符号，字符串比较用 eq/ne/lt/gt。",
            "太空船运算符返回负一、零或一，便于排序。",
            "三元运算符由问号与冒号构成。"
          ]
        },
          {
          title: "第 5 章 · 控制结构",
          body: [
            "Perl 的条件语句由 if、elsif 与 else 组成，条件写在圆括号内，分支写在花括号内。unless 是 if 的反义，条件为假时执行。语句修饰符形式允许把条件写在语句末尾，适合简单判断，代码更紧凑。",
            "循环有 for、foreach 与 while。for 适合计数循环，foreach 直接遍历列表元素，while 在条件为真时持续执行。循环内可用 last 退出、next 跳过本次、redo 重做本次，分别对应其他语言的 break 与 continue。",
            " foreach 遍历数组时，若不指定变量则默认使用特殊变量 dollar 下划线。掌握三种循环与三种控制词，能从容处理绝大多数重复任务，也是后续学习 map 与 grep 的基础。"
          ],
          code: `use strict;
use warnings;

my $score = 85;
if ($score >= 90) {
    print "优秀\\n";
} elsif ($score >= 60) {
    print "及格\\n";
} else {
    print "不及格\\n";
}

print "是偶数\\n" if $score % 2 == 0;
print "不是高分\\n" unless $score >= 90;

for (my $i = 1; $i <= 5; $i++) {
    print "i = $i\\n";
}

my @items = ("苹果", "香蕉", "梨");
foreach my $item (@items) {
    next if $item eq "香蕉";
    print "水果: $item\\n";
}

my $n = 0;
while ($n < 3) {
    print "while $n\\n";
    $n++;
}`,
          codeCaption: "条件判断与三种循环",
          keyPoints: [
            "if/elsif/else 构成分支，unless 条件为假时执行。",
            "语句修饰符把简单条件写在语句末尾。",
            "for 计数、foreach 遍历、while 按条件循环。",
            "last 退出、next 跳过、redo 重做本次循环。"
          ]
        },
        {
          title: "第 6 章 · 子程序与作用域",
          body: [
            "子程序用 sub 关键字定义，参数通过特殊数组 at 下划线接收。调用时传入的实参会自动放入该数组，通常用列表赋值取出命名参数。return 返回结果，省略时返回最后一条表达式的值。",
            "用 my 声明的词法变量只在当前代码块内可见，是最推荐的作用域方式。our 声明包级全局变量，local 则在当前作用域内临时覆盖全局变量的值，退出后自动恢复。优先使用 my 能显著降低命名冲突风险。",
            "Perl 的子程序也可作为回调函数传递，引用写法是在子程序名前加反斜杠。原型能约束参数个数与类型，但现代 Perl 通常不依赖原型。理解参数传递与作用域，是写出可维护脚本的前提。"
          ],
          code: `use strict;
use warnings;

sub add {
    my ($a, $b) = @_;
    return $a + $b;
}

sub greet {
    my ($name, $prefix) = @_;
    $prefix //= "你好";
    print "$prefix, $name\\n";
}

sub sum_all {
    my $total = 0;
    $total += \$_ for @_;
    return $total;
}

print add(3, 4), "\\n";
greet("小明");
greet("小红", "早上好");
print "总和: ", sum_all(1, 2, 3, 4), "\\n";

{
    my $inner = "块内可见";
    print $inner, "\\n";
}
# print $inner;  # 这里不可见，会报错`,
          codeCaption: "子程序、参数与词法作用域",
          keyPoints: [
            "sub 定义子程序，参数通过 at 下划线数组接收。",
            "my 词法变量优先，our 是包变量，local 临时覆盖。",
            "return 可省略，默认返回最后表达式的值。",
            "双斜杠等号运算符在左侧未定义时提供默认值。"
          ]
        },
        {
          title: "第 7 章 · 字符串与正则入门",
          body: [
            "Perl 的字符串可用单引号或双引号包裹。单引号内容原样保留，只有反斜杠转义单引号与自身有效；双引号则支持变量插值与转义序列，如换行符。掌握两者的差别，能避免大量输出格式问题。",
            "正则匹配是 Perl 的看家本领。绑定运算符由波浪线构成，左边是待匹配字符串，右边是斜杠包裹的正则表达式。标量表量词表示零或多次，加号表示一次或多次，问号表示零或一次，点号匹配任意字符。",
            "替换运算符以 s 开头，格式为 s/模式/替换/，默认只替换第一处，加上 g 修饰符则全局替换。常用字符串函数还包括 length、uc、lc、substr 与 index，它们与正则配合能完成绝大多数文本处理任务。"
          ],
          code: `use strict;
use warnings;

my $single = '原样 $name 不插值';
my $name = "Perl";
my $double = "你好, $name\\n";

print $single, "\\n";
print $double;

my $text = "Perl 6 was renamed to Raku in 2019.";
if ($text =~ /Perl/) {
    print "找到 Perl\\n";
}
if ($text =~ /\\d+/) {
    print "文本中含有数字\\n";
}

my $changed = $text;
$changed =~ s/Raku/Perl 6/;
print $changed, "\\n";
print "长度: ", length($text), "\\n";
print "大写: ", uc($name), "\\n";`,
          codeCaption: "字符串、正则匹配与替换",
          keyPoints: [
            "单引号不插值，双引号支持变量与转义序列。",
            "绑定运算符用波浪线连接字符串与正则。",
            "量词星号、加号、问号分别表示不同重复次数。",
            "s/模式/替换/ 完成替换，加 g 全局替换。"
          ]
        },
        {
          title: "第 8 章 · 正则进阶",
          body: [
            "字符类用方括号表示可选字符集合，预定义类如反斜杠 d 表示数字、反斜杠 w 表示单词字符、反斜杠 s 表示空白。捕获组用圆括号包裹，匹配结果依次存入数字变量，可在后续代码中直接引用。",
            "修饰符写在结尾斜杠之后：i 忽略大小写，g 全局匹配，m 多行模式，s 让点号匹配换行符。在列表上下文中使用全局匹配，可一次性取出所有符合的结果，非常适合解析结构化文本。",
            "非贪婪匹配在量词后加问号，让匹配尽可能短。先行断言与后行断言可实现复杂的边界判断。正则能力强大但可读性差，建议配合注释与 x 修饰符拆分书写，必要时使用命名捕获组。"
          ],
          code: `use strict;
use warnings;

my $log = "user=alice age=30 user=bob age=25";
while ($log =~ /user=(\\w+)\\s+age=(\\d+)/g) {
    print "用户: $1, 年龄: $2\\n";
}

my $line = "Name: Alice; Age: 30";
if ($line =~ /^Name: (\\w+); Age: (\\d+)$/) {
    print "姓名: $1, 年龄: $2\\n";
}

my $s = "a1 b2 c3";
$s =~ s/(\\d)/[$1]/g;
print $s, "\\n";

my $html = "<b>标题</b>";
$html =~ s/<[^>]+>//g;
print "去标签: $html\\n";

print "匹配 Yes\\n" if "YES" =~ /yes/i;`,
          codeCaption: "捕获组、修饰符与高级替换",
          keyPoints: [
            "反斜杠 d/w/s 分别表示数字、单词字符与空白。",
            "圆括号捕获结果存入数字变量 $1、$2 等。",
            "修饰符 i/g/m/s 改变匹配行为。",
            "方括号取反与量词问号可实现灵活匹配。"
          ]
        },
        {
          title: "第 9 章 · 文件读写",
          body: [
            "Perl 用 open 函数打开文件，模式大于号表示写入、小于号表示读取、双大于号表示追加。三参数形式把文件句柄、模式与文件名分开，比旧式写法更安全，应优先使用。open 失败时用 die 终止并输出错误信息。",
            "写入用 print 加文件句柄，读取用尖括号运算符包裹句柄，逐行返回内容。chomp 函数去掉行尾换行符，是处理文本行时的常用步骤。操作完成后用 close 关闭句柄，释放系统资源。",
            "特殊变量 dollar 感叹号保存最近一次系统错误信息，常用于 open 失败提示。逐行处理文件是 Perl 最典型的任务，配合正则与哈希，能高效完成日志分析、数据抽取与报表生成。"
          ],
          code: `use strict;
use warnings;

my $file = "data.txt";

open(my $out, ">", $file) or die "无法写入: $!";
print $out "第一行\\n";
print $out "第二行\\n";
close($out);

open(my $in, "<", $file) or die "无法读取: $!";
while (my $line = <$in>) {
    chomp $line;
    print "读到的行: $line\\n";
}
close($in);

my @lines;
open(my $again, "<", $file) or die $!;
@lines = <$again>;
close($again);
print "共 ", scalar(@lines), " 行\\n";`,
          codeCaption: "文件写入与逐行读取",
          keyPoints: [
            "open 的三参数形式更安全，模式大于号写入、小于号读取。",
            "尖括号句柄逐行读取，chomp 去掉行尾换行。",
            "特殊变量 dollar 感叹号保存系统错误信息。",
            "操作结束后用 close 关闭文件句柄。"
          ]
        },
        {
          title: "第 10 章 · 哈希深入",
          body: [
            "哈希是 Perl 最重要的数据结构之一。keys 函数返回所有键的列表，values 返回所有值，each 每次返回一对键值。遍历哈希通常用 foreach 配合 sort keys，保证输出顺序稳定，便于阅读与测试。",
            "exists 函数判断某个键是否存在，即使对应的值为 undef 也能正确判断；直接访问哈希值无法区分「不存在」与「值为空」。delete 函数删除指定键。这些操作让哈希成为灵活的数据容器。",
            "哈希常用于计数与分组统计：把单词作为键、出现次数作为值，遇到一次就加一。切片语法可一次访问多个键对应的值。理解哈希的上下文行为，是写出简洁 Perl 数据处理代码的关键。"
          ],
          code: `use strict;
use warnings;

my %scores = (Alice => 90, Bob => 80, Carol => 95);

foreach my $name (sort keys %scores) {
    print "$name: $scores{$name}\\n";
}

print "Bob 存在\\n" if exists $scores{Bob};
delete $scores{Bob};
print "删除后 Bob 存在? ", (exists $scores{Bob} ? "是" : "否"), "\\n";

my $text = "perl perl ruby perl php ruby";
my %freq;
foreach my $word (split /\\s+/, $text) {
    $freq{$word}++;
}
foreach my $w (sort keys %freq) {
    print "$w 出现 $freq{$w} 次\\n";
}

my @two = @scores{"Alice", "Carol"};
print "切片: @two\\n";`,
          codeCaption: "哈希遍历、存在判断与计数统计",
          keyPoints: [
            "keys、values、each 用于遍历哈希。",
            "exists 区分不存在的键与空值，delete 删除键。",
            "哈希适合计数与分组，键自增即可累计次数。",
            "哈希切片可一次访问多个键的值。"
          ]
        },
        {
          title: "第 11 章 · 列表处理：map、grep 与 sort",
          body: [
            "map 对列表中每个元素执行一段代码，收集所有返回值组成新列表。它适合做批量转换，例如把一组数字全部翻倍。grep 则按条件筛选元素，保留判断为真的那些，类似其他语言中的 filter。",
            "sort 默认按字符串排序，若要数值排序需提供比较块。使用太空船运算符可升序排列，交换两侧操作数则降序。比较块中特殊变量 a 与 b 代表正在比较的两个元素，由 Perl 自动提供。",
            "这些函数支持链式组合：先 grep 过滤，再 map 转换，最后 sort 排序。默认变量 dollar 下划线代表当前元素，让代码极为紧凑。合理使用它们能大幅提升数据处理的表达力与效率。"
          ],
          code: `use strict;
use warnings;

my @nums = (1, 2, 3, 4, 5, 6);

my @doubled = map { \$_ * 2 } @nums;
my @evens   = grep { \$_ % 2 == 0 } @nums;
my @asc     = sort { \$a <=> \$b } @nums;
my @desc    = sort { \$b <=> \$a } @nums;

print "原数组: @nums\\n";
print "加倍: @doubled\\n";
print "偶数: @evens\\n";
print "升序: @asc\\n";
print "降序: @desc\\n";

my @names = sort { length(\$a) <=> length(\$b) }
            qw(Perl Ruby Python Go);
print "按长度: @names\\n";`,
          codeCaption: "map、grep 与 sort 的组合使用",
          keyPoints: [
            "map 转换每个元素并收集返回值。",
            "grep 按条件筛选元素，类似 filter。",
            "sort 配合太空船运算符实现数值排序。",
            "默认变量 dollar 下划线代表当前元素。"
          ]
        },
        {
          title: "第 12 章 · 模块与 CPAN",
          body: [
            "use 语句在编译期加载模块并导入其函数。Perl 自带大量核心模块，无需额外安装。use strict 与 use warnings 本质上也是加载编译指令模块，是每段脚本的标准开头。",
            "CPAN 是 Perl 的模块仓库，收录数以万计的模块。传统安装方式是用 cpan 或 cpanm 命令，例如 cpanm List::Util。导入函数时可在 use 后加导入列表，qw 操作符能简洁地写出多个函数名。",
            "模块让 Perl 从脚本语言成长为可构建大型系统的平台。编写自己的模块时，文件放在 lib 目录、包名与路径对应，最后以真值一结束。善用 CPAN 是提升开发效率最直接的方式。"
          ],
          code: `use strict;
use warnings;
use List::Util qw(sum max min shuffle);

my @nums = (3, 1, 4, 1, 5, 9);
print "和: ", sum(@nums), "\\n";
print "最大: ", max(@nums), "\\n";
print "最小: ", min(@nums), "\\n";

my @mixed = shuffle(@nums);
print "打乱: @mixed\\n";

my @found = grep { \$_ > 3 } @nums;
print "大于 3: @found\\n";

# 安装第三方模块：cpanm List::Util
# 核心模块通常已随 Perl 一起安装`,
          codeCaption: "use 加载模块与 List::Util 实践",
          keyPoints: [
            "use 在编译期加载模块并可导入函数列表。",
            "CPAN 是庞大模块库，用 cpanm 安装。",
            "qw 操作符简洁写出多个裸函数名。",
            "核心模块随 Perl 分发，无需额外安装。"
          ]
        },
        {
          title: "第 13 章 · 引用与复杂数据结构",
          body: [
            "引用是 Perl 中实现复杂数据结构的基础。在数组或哈希前加反斜杠可获得其引用，引用是标量，能存入数组或哈希，从而构造嵌套结构。解引用时根据目标类型使用不同的花括号或方括号形式。",
            "数组引用用方括号解引用，哈希引用用花括号解引用。箭头运算符能简洁地访问嵌套结构的元素，例如从数组引用中取出内部数组的元素。匿名结构用方括号创建数组引用、花括号创建哈希引用，无需先命名变量。",
            "引用让 Perl 能表达矩阵、树的节点与配置对象。配合 Storable 或 JSON 模块，可把复杂结构序列化保存。理解引用是掌握 Perl 面向对象与高级数据处理的必经之路。"
          ],
          code: `use strict;
use warnings;

my @arr = (1, 2, 3);
my %hash = (a => 1, b => 2);
my $aref = \\@arr;
my $href = \\%hash;

print "数组引用首元素: $aref->[0]\\n";
print "哈希引用 a: $href->{a}\\n";

my $matrix = [ [1, 2], [3, 4], [5, 6] ];
print "矩阵元素: ", $matrix->[1][0], "\\n";
for my $row (@$matrix) {
    print "行: @$row\\n";
}

my $person = {
    name => "Alice",
    age  => 30,
    tags => ["perl", "dev"],
};
print "姓名: $person->{name}\\n";
print "第一个标签: $person->{tags}[0]\\n";`,
          codeCaption: "引用、箭头运算符与匿名结构",
          keyPoints: [
            "反斜杠取引用，引用是标量，可构造嵌套结构。",
            "箭头运算符简洁访问嵌套元素。",
            "方括号创建匿名数组引用，花括号创建匿名哈希引用。",
            "解引用时用 at 符号或百分号加花括号。"
          ]
        },
        {
          title: "第 14 章 · 面向对象基础",
          body: [
            "Perl 的面向对象建立在包与引用之上。包名就是类名，new 构造函数接收类名，用 bless 把一个哈希引用绑定到该类，使其变成对象。对象本质是带类标记的引用，方法则是包里的子程序。",
            "调用方法用箭头语法：对象箭头方法名。Perl 会把对象作为第一个参数传入方法，因此方法内部先取出 self，再用哈希引用的形式访问属性。这种约定简单而灵活，是 Perl 对象模型的核心。",
            "继承通过特殊数组 at 下划线 ISA 声明父类列表。子类可重写同名方法实现多态。现代 Perl 也推荐使用 Moose 或 Moo 等模块，它们提供声明式属性、类型约束与角色，大幅简化面向对象开发。"
          ],
          code: `use strict;
use warnings;

{
    package Animal;
    sub new {
        my ($class, %args) = @_;
        return bless { name => $args{name} }, $class;
    }
    sub speak {
        my ($self) = @_;
        print $self->{name}, " 发出声音\\n";
    }
}

{
    package Dog;
    our @ISA = ("Animal");
    sub speak {
        my ($self) = @_;
        print $self->{name}, " 汪汪叫\\n";
    }
}

my $animal = Animal->new(name => "动物");
$animal->speak();

my $dog = Dog->new(name => "旺财");
$dog->speak();
print "是 Animal 吗? ", ($dog->isa("Animal") ? "是" : "否"), "\\n";`,
          codeCaption: "bless 构造函数、方法与继承",
          keyPoints: [
            "包名即类名，bless 把引用绑定为对象。",
            "方法第一个参数是对象，用箭头语法调用。",
            "at 下划线 ISA 数组声明父类，实现继承。",
            "Moose/Moo 提供现代声明式面向对象能力。"
          ]
        },
        {
          title: "第 15 章 · 综合实战与学习路线",
          body: [
            "把正则、哈希与文件操作组合起来，就能写出实用的日志分析脚本：逐行读取文件，用正则提取关键字段，用哈希累计统计，最后按次数排序输出。这正是 Perl 最擅长的工作场景。",
            "进阶学习应掌握：引用构成的复杂数据结构、CPAN 上常用的模块、正则表达式的深入技巧、以及 Moose/Moo 面向对象框架。同时了解 Perl 5 与 Raku 的区别，避免混淆两者的语法。",
            "虽然 Perl 已不像九十年代那样流行，但它在运维、文本处理与遗留系统中依然不可替代。大量成熟脚本与模块仍在运行，掌握 Perl 能让你轻松维护和扩展这些系统，理解脚本语言设计的诸多经典思想。"
          ],
          code: `use strict;
use warnings;

my $log = <<'END';
ERROR disk full
WARN  high load
ERROR disk full
INFO  all good
END

my %count;
my @errors;
foreach my $line (split /\\n/, $log) {
    next unless $line =~ /^(ERROR|WARN|INFO)\\s+(.+)$/;
    my ($level, $msg) = ($1, $2);
    $count{$level}++;
    push @errors, $msg if $level eq "ERROR";
}

foreach my $level (sort keys %count) {
    print "$level: $count{$level} 次\\n";
}
print "错误详情: @errors\\n";

# 学习路线：引用 → CPAN → 正则 → Moose/Moo → Raku 对比`,
          codeCaption: "综合实战：日志级别统计",
          keyPoints: [
            "综合运用正则、哈希计数与列表筛选。",
            "heredoc 用双小于号加标记书写多行文本。",
            "按级别计数并按次数排序输出。",
            "进阶：引用、CPAN、正则与 Moose/Moo 框架。"
          ]
        }
      ]
    }
  ]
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

/* --- languages/prolog.js --- */
/* Prolog · 语言档案（已校准）
   依据：Prolog 起源史料、日本第五代计算机计划、ISO/IEC 13211-1 标准
   关键事实：1972 年由 Alain Colmerauer 与 Philippe Roussel 在马赛大学实现；
   1980 年代日本第五代计算机计划推动其发展；1985 年 Quintus Prolog；
   1995 年 ISO 标准发布。至今用于专家系统、定理证明与自然语言处理。
   定位：以关系与规则描述知识、靠逻辑推理回答问题的声明式语言。*/
LANG_REGISTRY.push({
  id: "prolog",
  name: "Prolog",
  zhName: "逻辑编程语言",
  born: 1972,
  creator: "Alain Colmerauer / Philippe Roussel",
  color: "#8e44ad",
  paradigm: "逻辑编程 / 声明式 / 符号推理",
  tagline: "用事实与规则描述知识，让计算机通过逻辑推理回答问题，是人工智能与符号计算的经典语言。",
  flagship: false,

  rings: [
    {
      year: 1972,
      version: "首个 Prolog 实现",
      title: "逻辑成为语言",
      desc: "Alain Colmerauer 与 Philippe Roussel 在马赛大学实现首个 Prolog 系统。它把一阶逻辑的推理机制变成可编程的语言，用事实和规则直接表达知识。"
    },
    {
      year: 1982,
      version: "第五代计算机计划",
      title: "迎来高光时刻",
      desc: "日本启动第五代计算机计划，选择 Prolog 作为核心语言，投入大量资源研发并行推理机。这让它从学术圈走进大众视野，也催生了众多实现与工具。"
    },
    {
      year: 1985,
      version: "Quintus Prolog",
      title: "走向工程实用",
      desc: "Quintus Prolog 发布，以高性能与完善的开发环境著称，成为商业应用的首选实现。它证明了逻辑编程语言同样可以胜任大型专家系统。"
    },
    {
      year: 1995,
      version: "ISO/IEC 13211-1",
      title: "国际标准确立",
      desc: "国际标准化组织发布 Prolog 核心标准，统一了语法与关键内置谓词的语义。不同实现之间的可移植性因此大幅改善，语言进入稳定成熟期。"
    },
    {
      year: 2005,
      version: "SWI-Prolog 生态",
      title: "开源与工具链",
      desc: "SWI-Prolog 等开源实现持续壮大，提供约束求解、语法分析、Web 接口与丰富库。活跃的社区让 Prolog 在教学和研究中保持易用与开放。"
    },
    {
      year: 2024,
      version: "持续应用",
      title: "推理传统延续",
      desc: "Prolog 的思想仍活跃在专家系统、定理证明、自然语言处理与程序分析中。它的统一与回溯机制也深刻影响了后续逻辑与函数式语言的设计。"
    }
  ],

  influencedBy: ["lisp"],
  influences: ["haskell", "ruby"],

  tutorials: [
    {
      id: "prolog-zero",
      title: "Prolog 零基础完整教程",
      desc: "从事实与规则出发，循序渐进掌握统一、回溯、递归、列表处理、剪枝与否定，再到专家系统、语法分析和高阶编程，理解逻辑编程的独特思维。",
      level: "系统课程",
      chapters: [
        {
          title: "第 1 章 · 认识 Prolog",
          body: [
            "Prolog 名字来自 Programming in Logic，1972 年由 Alain Colmerauer 与 Philippe Roussel 在马赛大学实现。它把一阶逻辑的推理机制变成可编程的语言，用事实与规则直接表达知识。",
            "与命令式语言不同，写 Prolog 更像是在告诉计算机「已知什么」，然后向它提问。解释器通过统一与回溯自动搜索答案，程序员不必亲手编写每一步搜索过程。",
            "Prolog 曾在第五代计算机计划中大放异彩，至今仍用于专家系统、定理证明与自然语言处理。本教程从零开始，带你建立逻辑编程的思维方式。"
          ],
          keyPoints: [
            "名字意为用逻辑编程，1972 年诞生于马赛大学。",
            "用事实与规则描述知识，而非编写操作步骤。",
            "统一与回溯由解释器自动完成。",
            "在人工智能与符号推理领域有长久影响。"
          ],
          code: `% 事实：描述已知关系
parent(alice, bob).
parent(bob, carol).

% 规则：由已知关系推导新关系
grandparent(X, Z) :- parent(X, Y), parent(Y, Z).

% 查询示例：?- grandparent(alice, Who).`,
          codeCaption: "事实、规则与一句话查询"
        },
        {
          title: "第 2 章 · 环境与第一个程序",
          body: [
            "推荐使用 SWI-Prolog，它跨平台且自带图形化的 IDE。安装后在命令行输入 swipl 进入解释器，用 consult 加文件名加载程序，例如 consult(family) 会读取 family.pl。",
            "程序由若干子句组成，每条子句以句点结束。事实写成 parent(alice, bob). 这样的形式，表示 alice 是 bob 的父辈。注释以百分号开头。",
            "在解释器里输入查询并以句点结尾，Prolog 会给出变量取值；按分号可以要求更多答案，按回车则接受当前答案。这种交互式提问是学习的最佳方式。"
          ],
          code: `% 保存为 family.pl 后用 consult(family). 加载
likes(mary, wine).
likes(john, mary).
likes(john, wine).

% 解释器中的查询示例：
% ?- likes(john, What).
% What = mary ;
% What = wine.`,
          codeCaption: "第一个 Prolog 程序与交互查询",
          keyPoints: [
            "SWI-Prolog 是常用的跨平台实现。",
            "用 consult 加载以点结尾的 .pl 文件。",
            "事实写成形如关系(参数). 的子句。",
            "查询后按分号可以枚举更多答案。"
          ]
        },
        {
          title: "第 3 章 · 事实、规则与查询",
          body: [
            "事实描述一个确定成立的关系，例如 parent(alice, bob)。规则用 :- 连接头部与体部，读作「如果体部成立，那么头部成立」，体部中多个目标用逗号连接，表示同时满足。",
            "变量以大写字母或下划线开头，例如 X 与 Name；以小写开头的标识符是原子，也就是固定常量。这个大小写约定是 Prolog 语法的基本规则。",
            "查询本质上是向知识库提出一个目标。解释器尝试用事实直接匹配，或用规则把目标展开成更小的目标，直到全部由事实满足。"
          ],
          code: `male(alice).
parent(alice, bob).
parent(bob, carol).

father(X, Y) :- parent(X, Y), male(X).
grandparent(X, Z) :- parent(X, Y), parent(Y, Z).
sibling(X, Y) :- parent(P, X), parent(P, Y), X \\= Y.

% ?- grandparent(alice, Who).`,
          codeCaption: "事实、规则与变量约定",
          keyPoints: [
            "事实描述成立的关系，规则由 :- 连接头与体。",
            "体部多个目标用逗号连接，表示都需成立。",
            "变量大写开头，原子小写开头。",
            "查询就是让解释器证明一个目标。"
          ]
        },
        {
          title: "第 4 章 · 项、原子与数据结构",
          body: [
            "Prolog 中一切数据都是项。项可以是原子、数字、变量或复合项。复合项由函子与若干参数组成，例如 point(1, 2)，参数本身也可以是任意项。",
            "原子可以小写开头直接书写，也可以包含空格时用单引号包围。列表是语法糖，空表写成方括号，非空列表用竖线分隔头部与尾部，例如 [1,2,3] 等价于 [1|[2|[3|[]]]]。",
            "运算符本质上也是函子，例如 a-b 表示一个复合项。理解项的统一结构，是理解模式匹配与程序行为的关键。"
          ],
          code: `% 各类项
greeting(hello).
quoted('hello world').
number(42).
list([1, 2, 3]).
compound(point(1, 2)).
operator_pair(a-b).
nested(f(g(1), [2, 3])).

% ?- list(L). 得到 L = [1, 2, 3].`,
          codeCaption: "原子、数字、复合项与列表",
          keyPoints: [
            "Prolog 的一切数据都是项。",
            "项分为原子、数字、变量与复合项。",
            "列表由头部和尾部递归构成，空表是方括号。",
            "运算符只是特定写法下的函子。"
          ]
        },
        {
          title: "第 5 章 · 统一与模式匹配",
          body: [
            "统一是 Prolog 的核心机制。运算符 = 尝试让两个项变得相同，过程中变量可以被绑定到值。若变量尚未取值，它可以绑定到任意项；若已有取值，则必须保持一致。",
            "列表的解构靠统一完成。[H|T] 能匹配任何非空列表，H 得到第一个元素，T 得到剩余部分。这种写法在递归处理列表时无处不在。",
            "统一不同于赋值，它可以双向进行：两个都含变量的项也能互相绑定。匹配失败时该条子句被放弃，解释器转而尝试其他可能。"
          ],
          code: `% 统一的几个例子
% ?- f(X, a) = f(b, a).
% X = b.

% ?- [H|T] = [1, 2, 3].
% H = 1, T = [2, 3].

% ?- point(X, 2) = point(5, Y).
% X = 5, Y = 2.

% ?- a = b.
% false.`,
          codeCaption: "统一与列表解构",
          keyPoints: [
            "统一让两个项变得相同，变量在此过程中被绑定。",
            "运算符 = 触发统一，失败即匹配失败。",
            "[H|T] 把列表拆成头部与尾部。",
            "统一是双向的，不同于单向赋值。"
          ]
        },
        {
          title: "第 6 章 · 查询与变量绑定",
          body: [
            "查询中未绑定的变量会被解释器尝试求值。如果某条事实匹配成功，变量就绑定到对应参数；如果事实有多条匹配，就会产生多个解。",
            "Prolog 默认会寻找所有可能的解。每按一次分号，解释器就回溯并尝试下一条候选子句，直到没有更多选择为止。",
            "下划线变量用于占位，表示这个位置的值我们不关心。它每次出现都是全新变量，不会与其他位置共享绑定。"
          ],
          code: `parent(alice, bob).
parent(alice, carol).
parent(bob, dave).
parent(bob, erin).

% ?- parent(alice, Child).
% Child = bob ; Child = carol.

% ?- parent(Parent, dave).
% Parent = bob.

% ?- parent(_, Someone).
% Someone = bob ; Someone = carol ; ...`,
          codeCaption: "查询、多解与匿名变量",
          keyPoints: [
            "查询中的变量会被绑定到满足条件的值。",
            "按分号可让解释器回溯并寻找下一个解。",
            "多条事实匹配就会产生多个答案。",
            "下划线是匿名变量，不关心其取值。"
          ]
        },
        {
          title: "第 7 章 · 递归与列表处理",
          body: [
            "Prolog 没有循环语句，重复工作靠递归完成。递归谓词通常有两个子句：一个处理空表作为终止条件，一个处理非空表并把问题规模缩小。",
            "处理列表时，用 [H|T] 取出头部，对尾部递归调用，再把结果组合起来。这种模式几乎适用于所有列表操作，例如求长度、求和与成员判断。",
            "编写递归时务必保证基线条件可被触发，否则会陷入无限递归。调试时可以观察递归调用的参数是否逐步接近终止条件。"
          ],
          code: `% 求列表长度
list_len([], 0).
list_len([_|T], N) :- list_len(T, N1), N is N1 + 1.

% 判断元素是否属于列表
member_of(X, [X|_]).
member_of(X, [_|T]) :- member_of(X, T).

% 求和
list_sum([], 0).
list_sum([H|T], S) :- list_sum(T, S1), S is S1 + H.

% ?- list_len([a, b, c], N).
% N = 3.`,
          codeCaption: "递归实现长度、成员判断与求和",
          keyPoints: [
            "Prolog 用递归代替显式循环。",
            "递归需要基线条件与不断缩小的递归步骤。",
            "[H|T] 是处理列表的标准模式。",
            "缺少终止条件会导致无限递归。"
          ]
        },
        {
          title: "第 8 章 · 算术与比较",
          body: [
            "Prolog 的算术表达式不会自动求值，必须用 is 运算符强制计算右侧表达式并与左侧统一。is 右侧的变量必须已经绑定为数字。",
            "比较运算符大于、小于与大于等于会先对两侧求值再比较；而等号 = 与等价比较 =:= 不同，后者把两侧都当算术表达式求值后比较。",
            "自增写法在 Prolog 中不成立，因为变量一旦绑定就不能更改。想表达新值，就用新变量承接计算结果，例如 N1 is N + 1。"
          ],
          code: `% is 强制算术求值
area(PI, R, A) :- A is PI * R * R.

older(X, Y) :- age(X, AX), age(Y, AY), AX > AY.
same_age(X, Y) :- age(X, A), age(Y, A).

age(alice, 30).
age(bob, 25).

% ?- area(3.14159, 2, A).
% A = 12.56636.

% ?- older(alice, bob).
% true.`,
          codeCaption: "is 运算符与算术比较",
          keyPoints: [
            "算术表达式必须用 is 求值后才能统一。",
            "is 右侧的变量必须已绑定为数字。",
            "比较运算符会求值，等号则做统一。",
            "变量不可重新赋值，用新变量承接结果。"
          ]
        },
        {
          title: "第 9 章 · 回溯、剪枝与切断",
          body: [
            "当某个目标失败时，Prolog 会回溯：撤销最近的变量绑定，回到还有候选子句的地方换一条继续尝试。这一机制让搜索过程完全自动化。",
            "感叹号是切断运算符，用来提交当前选择，阻止解释器回溯到切断点之前。它能显著提升效率，也能避免产生多余的解，但会改变程序的逻辑含义。",
            "使用切断要谨慎，因为它牺牲了纯逻辑的完整性。很多场景可以用 once 或条件表达式替代，它们更清晰地表达了只取第一个解的意图。"
          ],
          code: `% 带剪枝的最大值谓词
max_of(X, Y, X) :- X >= Y, !.
max_of(_, Y, Y).

% once 只保留第一个解
first_color(C) :- once(member(C, [red, green, blue])).

% 条件表达式：成立则执行前者，否则执行后者
classify(N, big) :- N > 100, ! ; classify(N, small).

% ?- max_of(3, 5, M).
% M = 5.`,
          codeCaption: "回溯、切断与条件表达式",
          keyPoints: [
            "回溯在目标失败时撤销绑定并尝试其他子句。",
            "感叹号提交选择并阻止回溯。",
            "切断会改变逻辑含义，应谨慎使用。",
            "once 与条件表达式能更清晰地限制搜索。"
          ]
        },
        {
          title: "第 10 章 · 内置谓词与列表工具",
          body: [
            "Prolog 标准库提供大量内置谓词。length 取列表长度，member 判断归属，append 连接列表，last、reverse 与 nth0 分别取末项、反转与按下标访问。",
            "append 的能力不止连接：把第三个参数留作变量，它还能把一个列表拆成前后两段。这种多方向使用同一个谓词的能力，是关系式思维的体现。",
            "format 用于格式化输出，波浪号加 w 插入项，波浪号加 n 换行。配合 nl 与 write，就能写出简单的交互输出。"
          ],
          code: `% 自定义 append，理解其多向性
append_list([], L, L).
append_list([H|T], L, [H|R]) :- append_list(T, L, R).

demo :-
    L = [1, 2, 3],
    length(L, N),
    member(2, L),
    last(L, Last),
    reverse(L, Rev),
    nth0(1, L, Second),
    format('长度=~w 末项=~w 反转=~w 第二项=~w~n', [N, Last, Rev, Second]).

% ?- demo.`,
          codeCaption: "列表内置谓词与格式化输出",
          keyPoints: [
            "length、member、append、nth0 是常用列表谓词。",
            "同一个谓词可用于构造也可用于拆分。",
            "format 用波浪号占位符插入各项。",
            "nl 输出换行，write 输出项。"
          ]
        },
        {
          title: "第 11 章 · 否定即失败",
          body: [
            "Prolog 没有传统意义上的逻辑非，取而代之的是否定即失败：尝试证明某个目标，若证明不了就认为它的否定成立。运算符写作反斜杠加号。",
            "这种否定是封闭世界假设的体现：知识库中没有的事实就被当作假。这与数学上的否定不完全等价，理解这一点能避免许多困惑。",
            "否定目标中的变量如果在外部没有被绑定，通常无法得到有意义的结果，因为解释器只会去证明已知能成立的部分。应先绑定变量再做否定判断。"
          ],
          code: `parent(alice, bob).
parent(bob, carol).

grandparent(X, Z) :- parent(X, Y), parent(Y, Z).

not_parent(X, Y) :- \\+ parent(X, Y).

% ?- not_parent(carol, alice).
% true.

% ?- \\+ grandparent(carol, alice).
% true.

% 注意：否定中的变量应先绑定
safe_check(X) :- parent(X, _), \\+ parent(X, carol).`,
          codeCaption: "否定即失败与封闭世界假设",
          keyPoints: [
            "否定即失败指证明不了就认为否定成立。",
            "运算符由反斜杠与加号组成。",
            "它基于封闭世界假设，未被证明即为假。",
            "否定目标中的变量通常应先被绑定。"
          ]
        },
        {
          title: "第 12 章 · 家谱、图搜索与推理",
          body: [
            "传递闭包是 Prolog 的经典例子：祖先关系由父子关系递归定义。先写一条直接版本，再写一条递归版本，解释器就能自动推出任意深度的祖先。",
            "图搜索与之类似。用边描述相邻节点，路径谓词递归地拼接每一步，既能判断两点是否连通，也能在参数中构造出完整路径。",
            "这类程序体现了声明式的力量：我们不编写搜索算法，只描述什么是答案，回溯机制自然完成遍历。再加上剪枝，就能控制搜索规模。"
          ],
          code: `% 祖先关系：传递闭包
parent(alice, bob).
parent(bob, carol).
parent(carol, dave).

ancestor(X, Y) :- parent(X, Y).
ancestor(X, Y) :- parent(X, Z), ancestor(Z, Y).

% 图上的路径搜索
edge(a, b).
edge(b, c).
edge(c, d).

path(X, Y, [X, Y]) :- edge(X, Y).
path(X, Y, [X|P]) :- edge(X, Z), path(Z, Y, P).

% ?- ancestor(alice, dave).
% true.
% ?- path(a, d, Route).`,
          codeCaption: "传递闭包与带路径的图搜索",
          keyPoints: [
            "祖先关系是传递闭包的典型例子。",
            "递归子句让任意深度的推导成为可能。",
            "路径谓词可在查询中构造出完整路径。",
            "搜索由回溯自动完成，无需手写遍历。"
          ]
        },
        {
          title: "第 13 章 · 规则库与专家系统",
          body: [
            "专家系统是 Prolog 最经典的应用。把领域知识写成事实与规则，再用查询模拟诊断推理，就构成一个可解释的推理机，因为每条结论都能追溯到触发它的规则。",
            "在这个极简示例里，症状作为事实，疾病由症状组合推导，建议再由疾病触发。新增一条知识只需增加一条子句，不必改动推理代码。",
            "真实系统会引入置信度、约束求解与用户界面，但核心思想不变：知识与推理分离，规则库可独立维护和扩展。"
          ],
          code: `% 极简专家系统
symptom(fever).
symptom(cough).

disease(flu) :- symptom(fever), symptom(cough).
disease(cold) :- symptom(cough), \\+ symptom(fever).

advise(flu) :- write('建议：多休息并及时就医'), nl.
advise(cold) :- write('建议：注意保暖多喝温水'), nl.

diagnose :-
    disease(D),
    write('可能的诊断：'), write(D), nl,
    advise(D).

% ?- diagnose.`,
          codeCaption: "用事实与规则搭建诊断系统",
          keyPoints: [
            "专家系统把领域知识写成事实与规则。",
            "每条结论都能追溯到触发它的规则。",
            "新增知识只需增加子句，无需修改推理代码。",
            "真实系统会进一步引入置信度与约束。"
          ]
        },
        {
          title: "第 14 章 · 定子句语法与文本分析",
          body: [
            "定子句语法简称 DCG，是 Prolog 描述文法的专用记号。箭头代替普通谓词定义，记号用方括号列出，写起来接近自然语言语法规则，读起来十分直观。",
            "DCG 在底层会被翻译成普通谓词，额外携带未消费的词表参数。用 phrase 加起始符号与词表，就能判断一句话是否符合文法或生成合法句子。",
            "它广泛用于自然语言处理与协议解析。相比手写递归下降解析器，DCG 代码更短，也更容易随着文法演进而修改。"
          ],
          code: `% 用 DCG 描述简单句子
s --> np, vp.
np --> det, noun.
vp --> verb, np.

det --> [the].
det --> [a].
noun --> [cat].
noun --> [dog].
verb --> [chases].

% ?- phrase(s, [the, cat, chases, a, dog]).
% true.

% ?- phrase(s, [a, dog, chases, the, cat]).
% true.`,
          codeCaption: "用 DCG 描述并检验简单句子",
          keyPoints: [
            "DCG 用箭头定义文法规则，记号写在方括号里。",
            "phrase 用起始符号与词表进行解析或生成。",
            "DCG 会被翻译成带额外参数的普通谓词。",
            "适合自然语言处理与协议解析。"
          ]
        },
        {
          title: "第 15 章 · 高阶编程与学习路线",
          body: [
            "Prolog 允许把谓词当作参数传递，用 call 执行目标，这类谓词称为元谓词。借助它，可以写出 apply_all 这样的通用工具，把同一操作施加到列表每个元素上。",
            "学习路线建议：先吃透统一与回溯，再熟练递归与列表处理，然后理解剪枝、否定与搜索，最后接触 DCG、约束逻辑编程与 CLP 等扩展。",
            "Prolog 教会你的最重要的是一种声明式思维：少关心步骤，多描述关系。这种视角会反过来提升你在其他语言中的建模能力。"
          ],
          code: `% 元谓词：把目标当作参数传递
twice(Goal) :- call(Goal), call(Goal).

apply_all([], _).
apply_all([X|Xs], Goal) :- call(Goal, X), apply_all(Xs, Goal).

inc(X, Y) :- Y is X + 1.

show(X) :- format('元素=~w~n', [X]).

demo :- apply_all([1, 2, 3], show).

% ?- demo.`,
          codeCaption: "call 与通用元谓词",
          keyPoints: [
            "call 把变量中的目标当作谓词执行。",
            "元谓词让同一操作复用于不同目标。",
            "进阶路线：统一回溯 → 递归列表 → 剪枝搜索 → DCG 与约束。",
            "声明式思维能提升跨语言的建模能力。"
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

/* --- languages/r.js --- */
/* R · 语言档案（已校准）
   依据：R Project 官方网站历史、R Core Team 发布记录
   关键事实：1993 年 Ross Ihaka 与 Robert Gentleman 在新西兰奥克兰大学启动项目；
   1997 年 R Core Team 成立；2000 年发布 1.0.0；2020 年 4.0.0 起字符串默认不转因子；
   统计计算与数据科学的主流语言。*/
LANG_REGISTRY.push({
  id: "r",
  name: "R",
  zhName: "统计计算语言",
  born: 1993,
  creator: "Ross Ihaka / Robert Gentleman",
  color: "#276dc3",
  paradigm: "函数式 / 统计计算 / 数据科学",
  tagline: "为统计而生的语言，数据科学与学术研究的主力工具。",
  flagship: false,

  rings: [
    {
      year: 1993,
      version: "项目启动",
      title: "奥克兰的起点",
      desc: "Ross Ihaka 与 Robert Gentleman 在新西兰奥克兰大学开始开发一个用于统计计算的解释型语言，名字取自两人姓氏首字母，也致敬贝尔实验室的 S 语言。"
    },
    {
      year: 1997,
      version: "R Core Team",
      title: "核心团队成立",
      desc: "R 的核心开发团队正式成立，项目转为全球协作的开源工程，并由 R Foundation 提供支持，为后续的稳定发展奠定组织基础。"
    },
    {
      year: 2000,
      version: "R 1.0.0",
      title: "正式成熟",
      desc: "发布 1.0.0 版本，标志 R 走向成熟稳定。此后 CRAN 上的贡献包快速增长，R 开始被学术界与工业界广泛采用。"
    },
    {
      year: 2010,
      version: "R 2.12.0",
      title: "生态扩张",
      desc: "R 2.12.0 发布，CRAN 上的贡献包数量快速膨胀，R 在统计建模、生物信息学与社会数据分析领域的应用进一步扩大。"
    },
    {
      year: 2020,
      version: "R 4.0.0",
      title: "重要转向",
      desc: "发布 4.0.0 版本，字符串默认不再自动转为因子（stringsAsFactors 默认为 FALSE），并改进内部表示，让数据处理更符合直觉。"
    },
    {
      year: 2024,
      version: "R 4.4",
      title: "持续演进",
      desc: "R 4.4 继续增强国际化支持、性能与包管理能力，巩固其作为统计计算与数据科学主流语言的地位。"
    }
  ],

  influencedBy: ["fortran", "scheme", "lisp"],
  influences: ["python", "julia"],

  tutorials: [
    {
      id: "r-zero",
      title: "R 零基础完整教程",
      desc: "从向量与数据框到 dplyr、ggplot2 与统计建模，用这门统计语言掌握数据清洗、可视化与分析的全流程。",
      level: "系统课程",
      chapters: [
        {
          title: "第 1 章 · 认识 R",
          body: [
            "R 是一门为统计计算与数据分析而生的语言，1993 年由新西兰奥克兰大学的 Ross Ihaka 与 Robert Gentleman 创建。它源自贝尔实验室的 S 语言，名字取自两位作者姓氏的首字母，也暗含对 S 的致敬。",
            "R 是 GNU 项目的一部分，完全开源免费。它擅长统计分析、数据清洗、可视化与建模，拥有 CRAN 上数以万计的高质量扩展包，覆盖从生物信息学到金融计量的几乎所有数据领域。",
            "R 与 Python 并列为数据科学两大主流工具：R 更偏统计建模与学术研究，Python 更偏工程与通用开发。RStudio 提供了强大的集成环境。本教程从零出发，覆盖向量、数据框、dplyr、ggplot2 与建模。"
          ],
          code: `# R 一览：向量、汇总
x <- c(1, 2, 3, 4, 5)
print(mean(x))
print(sum(x))
print(sd(x))`,
          codeCaption: "R 初体验",
          keyPoints: [
            "1993 年由 Ross Ihaka 与 Robert Gentleman 在奥克兰大学创建。",
            "源自 S 语言，开源免费，属于 GNU 项目。",
            "CRAN 提供海量扩展包，统计与可视化能力突出。",
            "与 Python 并列为数据科学主流工具。"
          ]
        },
        {
          title: "第 2 章 · 环境与第一个程序",
          body: [
            "从 CRAN 官网下载并安装 R，再安装 RStudio 桌面版获得更好的编辑体验。R 自带控制台，可直接输入表达式查看结果。运行 R --version 验证安装是否成功。",
            "R 的注释以井号开头。语句用换行分隔，也可用分号。赋值推荐用左箭头，也可写成等号，但左箭头在函数中含义更明确。print 函数把对象输出到控制台。",
            "R 变量名区分大小写，可包含点号与下划线。脚本保存为点 R 结尾的文件，用 source 函数执行或在 RStudio 中运行。安装包用 install.packages，加载用 library。"
          ],
          code: `# hello.R —— 第一个 R 程序
x <- 42
print(x)

name <- "LangRings"
cat("你好，", name, "！\\n")

# 基本算术
1 + 2
10^2
sqrt(16)`,
          codeCaption: "第一个 R 程序",
          keyPoints: [
            "用 install.packages 安装、library 加载扩展包。",
            "赋值推荐左箭头，注释用井号。",
            "R 区分大小写，脚本存为点 R 结尾的文件。",
            "控制台可直接求值，cat 与 print 输出结果。"
          ]
        },
        {
          title: "第 3 章 · 变量与基本类型",
          body: [
            "R 是动态类型语言，常见类型有数值型、整型、字符型、逻辑型、复数型与因子型。用 class 或 typeof 函数可查看对象的类型，不同函数给出的粒度略有差异。",
            "R 没有真正的标量，最小单位是向量。单个数字其实是长度为 1 的向量。用 c 函数创建向量，整数需要加大写 L 后缀，否则默认是数值型，这一点在精确控制类型时很重要。",
            "特殊值包括 NA 表示缺失、NULL 表示空对象、NaN 表示非数、Inf 表示无穷。is.na 可检测缺失值。变量赋值即创建对象，用 rm 函数可删除不再需要的对象。"
          ],
          code: `x <- 10            # numeric
y <- 10L           # integer
s <- "hello"       # character
b <- TRUE          # logical

print(class(x))
print(class(y))
print(typeof(s))

v <- c(1, 2, 3)
print(v)
print(length(v))

print(is.na(NA))
print(is.null(NULL))
rm(y)`,
          codeCaption: "基本类型与向量",
          keyPoints: [
            "R 的最小单位是向量，标量是长度为 1 的向量。",
            "用 c 创建向量，整数加 L，默认数值是数值型。",
            "NA 缺失、NULL 空对象、NaN 非数、Inf 无穷。",
            "class 与 typeof 查看类型，rm 删除对象。"
          ]
        },
        {
          title: "第 4 章 · 向量与运算",
          body: [
            "R 的向量化运算是核心特性：两个向量相加是按元素逐个进行，无需显式循环。若长度不同，短向量会循环补齐，这既方便也可能埋下隐患，需要留意两者长度的倍数关系。",
            "常用函数包括 length、sum、mean、sd、max、min、sort、rev、seq 与 rep。seq 生成序列，rep 重复元素。索引从 1 开始，用方括号取元素，负数索引表示排除该位置。",
            "逻辑索引非常强大：用条件表达式作为下标可取出满足条件的元素。向量比较返回逻辑向量，any 与 all 做整体判断。命名向量用 names 设置名称，之后可按名索引。"
          ],
          code: `x <- c(1, 2, 3, 4)
y <- c(10, 20, 30, 40)
print(x + y)          # 向量化逐元素相加
print(x * 2)          # 短向量循环补齐

print(sum(x)); print(mean(x)); print(sd(x))
print(seq(1, 10, by = 2))
print(rep("A", 3))

v <- c(3, 8, 1, 5)
print(v[2])           # 8，索引从 1 开始
print(v[v > 3])       # 逻辑索引筛选
names(v) <- c("a", "b", "c", "d")
print(v["b"])`,
          codeCaption: "向量化运算与索引",
          keyPoints: [
            "向量运算按元素进行，长度不同时短向量循环补齐。",
            "索引从 1 开始，负索引表示排除该位置。",
            "逻辑索引是筛选数据的常用手段。",
            "names 给向量命名后可按名访问。"
          ]
        },
        {
          title: "第 5 章 · 因子、列表与矩阵",
          body: [
            "因子用于表示分类数据，内部存储整数编码并保留类别水平。它让统计函数正确识别类别变量。注意 R 4.0 起字符串默认不再自动转成因子，需显式调用 factor 转换。",
            "列表是可容纳不同类型元素的容器，用 list 创建，用双方括号或美元符号访问。数据框本质上是各列等长的列表。列表是函数返回多个结果与存放模型的常用结构。",
            "矩阵是二维数组，用 matrix 创建时默认按列填充。数组可以是多维的。dim 查看或设置维度，t 做转置，百分号星号百分号执行矩阵乘法，这是线性代数的基础操作。"
          ],
          code: `# 因子
f <- factor(c("高", "中", "低", "高"))
print(f)
print(levels(f))

# 列表
lst <- list(name = "小张", age = 18, scores = c(90, 85))
print(lst$name)
print(lst[[3]])

# 矩阵按列填充
m <- matrix(1:6, nrow = 2, ncol = 3)
print(m)
print(t(m))
print(dim(m))
print(m %*% t(m))`,
          codeCaption: "因子、列表与矩阵",
          keyPoints: [
            "factor 表示分类数据，levels 保存类别水平。",
            "R 4.0 起字符串默认不再自动转为因子。",
            "list 可混合类型，用美元符号或双方括号访问。",
            "matrix 按列填充，百分号星号做矩阵乘法。"
          ]
        },
        {
          title: "第 6 章 · 数据框",
          body: [
            "数据框是 R 中最常用的数据结构，类似一张表格：每列是向量，同一行的各列构成一个观测。它要求各列等长，但列可以是不同类型。用 data.frame 函数创建。",
            "访问列用美元符号或双方括号。行筛选用行下标配合条件表达式，列选择用列下标或 subset 函数。head 与 tail 查看首尾，str 查看结构，summary 给出统计摘要。",
            "数据框是统计分析的标准输入：线性模型、ggplot2 与 dplyr 都以它为核心。理解数据框的向量化列操作与子集提取，是掌握 R 数据分析非常关键的一步。"
          ],
          code: `df <- data.frame(
  name = c("小张", "小李", "小王"),
  age = c(18, 22, 20),
  score = c(90, 85, 92)
)
print(df)
print(str(df))
print(head(df, 2))
print(summary(df))

print(df$age)
print(df[df$age > 18, ])
print(df[, c("name", "score")])
df$grade <- ifelse(df$score >= 90, "A", "B")
print(df)`,
          codeCaption: "数据框的创建与操作",
          keyPoints: [
            "data.frame 每列是向量，各列等长、类型可不同。",
            "用美元符号取列，行下标配合条件筛选行。",
            "head、str、summary 快速了解数据。",
            "ifelse 可向量化地新增列。"
          ]
        },
        {
          title: "第 7 章 · 数据导入与导出",
          body: [
            "R 内置 read.csv 与 read.table 读取文本数据，header 参数指定首行是否为表头，sep 参数指定分隔符。R 4.0 起 read.csv 的字符串默认不转因子。write.csv 把数据框写出为文件。",
            "Excel 文件可用 readxl 包的 read_excel，SPSS、SAS 与 Stata 数据可用 haven 包。数据库连接通过 DBI 与各驱动包实现，能直接查询关系型数据库中的表。",
            "读取后务必检查数据：dim 看行列数，str 看类型，head 看前几行，summary 看分布。用 setwd 设置工作目录，getwd 查看当前路径，避免相对路径带来的混乱。"
          ],
          code: `# 写入再读取 CSV（示例数据）
df <- data.frame(id = 1:3, value = c(10, 20, 30))
write.csv(df, "data.csv", row.names = FALSE)

df2 <- read.csv("data.csv")
print(df2)
print(dim(df2))
print(str(df2))

# tab 分隔文件的写法
# df3 <- read.table("data.txt", header = TRUE, sep = "\\t")
print(getwd())`,
          codeCaption: "CSV 读写与数据检查",
          keyPoints: [
            "read.csv 与 read.table 读取文本，header 与 sep 控制解析。",
            "write.csv 导出数据框，row.names 设为 FALSE 避免多余列。",
            "readxl、haven、DBI 扩展 Excel 与数据库读取。",
            "读入后用 dim、str、head、summary 快速检查。"
          ]
        },
        {
          title: "第 8 章 · 控制结构",
          body: [
            "条件语句以 if 加括号条件开始，后接花括号，可跟 else if 与 else。R 的 if 返回表达式的值，因此可写成简洁的赋值形式。多分支可用向量化的 ifelse 或 switch。",
            "循环包括 for 加圆括号中的遍历、while 条件循环、repeat 配合 break。R 的显式循环较慢，应尽量用向量化操作或 apply 家族替代，这也是 R 编程的重要习惯。",
            "next 跳过本次循环，break 退出循环。注意从 1 到 0 会产生两个元素导致意外迭代，遍历序列时用 seq_along 更安全，能正确处理长度为零的情况。"
          ],
          code: `x <- 85
if (x >= 90) {
  grade <- "A"
} else if (x >= 60) {
  grade <- "B"
} else {
  grade <- "C"
}
print(grade)

scores <- c(90, 55, 75)
print(ifelse(scores >= 60, "及格", "不及格"))

s <- 0
for (i in 1:10) s <- s + i
print(s)

i <- 0
while (TRUE) {
  i <- i + 1
  if (i %% 2 == 0) next
  if (i > 7) break
  print(i)
}`,
          codeCaption: "if / ifelse / for / while",
          keyPoints: [
            "if 与 else 分支，ifelse 是向量化版本。",
            "for 遍历序列，seq_along 比从 1 到长度更安全。",
            "next 跳到下一次，break 退出循环。",
            "R 显式循环较慢，优先用向量化或 apply。"
          ]
        },
        {
          title: "第 9 章 · 函数",
          body: [
            "R 用 function 加参数列表定义函数，函数体最后一个表达式的值自动返回，也可用 return 提前返回。函数可返回任意对象，包括列表、数据框与统计模型，非常灵活。",
            "参数可设默认值，R 采用惰性求值，参数只在真正用到时才计算。三个点表示可变参数，可转发给其他函数。函数本身也是对象，可以赋值、作为参数传递或作为返回值。",
            "R 采用词法作用域：函数内找不到变量时，会到函数定义时的环境查找。闭包是常见技巧，工厂函数可返回带内部状态的函数。调试可用 browser 或 debug 函数。"
          ],
          code: `add <- function(x, y = 10) {
  x + y
}
print(add(5))
print(add(5, 3))

stats <- function(v) {
  list(mean = mean(v), sd = sd(v), n = length(v))
}
print(stats(c(1, 2, 3, 4)))

make_counter <- function() {
  n <- 0
  function() { n <<- n + 1; n }
}
cnt <- make_counter()
print(cnt()); print(cnt())

f <- function(...) sum(...)
print(f(1, 2, 3, 4))`,
          codeCaption: "函数定义、默认参数与闭包",
          keyPoints: [
            "function 定义函数，最后一个表达式自动返回。",
            "参数可设默认值，三个点接收可变参数。",
            "词法作用域让函数向外层环境查找变量。",
            "双左箭头可修改外层变量，用于闭包状态。"
          ]
        },
        {
          title: "第 10 章 · apply 家族",
          body: [
            "apply 家族体现了 R 的向量化哲学，用于避免显式循环。lapply 对列表每个元素应用函数并返回列表，sapply 尝试简化结果，vapply 指定返回类型更安全，mapply 处理多参数。",
            "apply 对数组或矩阵按行或按列计算，如按列求均值。tapply 按因子分组汇总，split 把数据拆分。这些函数让批量统计计算写得简洁而清晰。",
            "purrr 包提供更一致的 map 系列函数。掌握 apply 家族能显著提升代码的简洁度与运行效率，是从 R 新手走向熟练用户的重要分水岭。"
          ],
          code: `lst <- list(a = 1:5, b = 6:10)
print(lapply(lst, mean))
print(sapply(lst, mean))

m <- matrix(1:12, nrow = 3)
print(apply(m, 1, sum))
print(apply(m, 2, mean))

group <- c("A", "B", "A", "B")
val <- c(10, 20, 30, 40)
print(tapply(val, group, mean))

print(mapply(function(a, b) a + b, 1:3, 4:6))`,
          codeCaption: "lapply / sapply / apply / tapply",
          keyPoints: [
            "lapply 返回列表，sapply 尝试简化结果。",
            "apply 按 MARGIN（1 行、2 列）对矩阵计算。",
            "tapply 按分组因子汇总。",
            "优先用 apply 家族替代 for 循环。"
          ]
        },
        {
          title: "第 11 章 · 数据清洗与 dplyr",
          body: [
            "dplyr 是 tidyverse 的核心包，提供一套语义清晰的数据动词：filter 筛选行、select 选择列、mutate 新增列、arrange 排序、summarise 汇总、group_by 分组。",
            "管道操作符把上一步的结果传给下一步，让代码像流水线一样易读。读入数据后，一串筛选、分组与汇总就能完成复杂聚合，是每个 R 数据分析师日常使用的高频工具。",
            "tidyr 包负责整理数据形态：宽表转长表、长表转宽表、拆分列、去除缺失。dplyr 与 tidyr 配合，让数据清洗变得声明式且易于维护，大幅提升分析效率。"
          ],
          code: `library(dplyr)

df <- data.frame(
  name = c("小张", "小李", "小王", "小赵"),
  gender = c("男", "女", "男", "女"),
  score = c(90, 85, 70, 95)
)

result <- df %>%
  filter(score > 75) %>%
  group_by(gender) %>%
  summarise(avg = mean(score), n = n())
print(result)

df %>%
  mutate(level = ifelse(score >= 90, "优秀", "良好")) %>%
  arrange(desc(score)) %>%
  print()`,
          codeCaption: "dplyr 管道与分组汇总",
          keyPoints: [
            "dplyr 动词包括 filter、select、mutate、arrange、summarise。",
            "group_by 配合 summarise 实现分组聚合。",
            "管道操作符让代码可读。",
            "tidyr 的调整函数改变数据形态。"
          ]
        },
        {
          title: "第 12 章 · 数据可视化",
          body: [
            "ggplot2 基于图形语法，用图层叠加的方式绘图：先指定数据与映射，再加上点、线、柱等几何对象，以及标题与主题等修饰。图层化的思路让复杂图形也能逐步构建。",
            "映射把变量关联到视觉属性，如横纵坐标、颜色与大小。分面可把数据按类别拆成多个子图，主题函数快速切换整体风格。一张清晰的图能快速揭示分布、趋势与关系。",
            "常见图形包括散点图看相关、直方图看分布、箱线图看分组差异、折线图看时间序列。ggsave 保存图片。ggplot2 是 R 最受欢迎的绘图包，也是学术展示的利器。"
          ],
          code: `library(ggplot2)

df <- data.frame(
  hour = rep(1:5, each = 2),
  group = rep(c("A", "B"), 5),
  value = c(10, 12, 15, 14, 20, 18, 25, 22, 30, 28)
)

p <- ggplot(df, aes(x = hour, y = value, color = group)) +
  geom_line(linewidth = 1) +
  geom_point(size = 3) +
  labs(title = "两组指标趋势", x = "时间", y = "数值") +
  theme_minimal()
print(p)

p2 <- ggplot(df, aes(x = group, y = value, fill = group)) +
  geom_boxplot()
print(p2)`,
          codeCaption: "ggplot2 图层式绘图",
          keyPoints: [
            "ggplot2 基于图形语法，用加号叠加图层。",
            "aes 把变量映射到坐标与颜色等视觉属性。",
            "geom_point、geom_line、geom_boxplot 是常用几何对象。",
            "labs、theme、facet 完善标题、主题与分面。"
          ]
        },
        {
          title: "第 13 章 · 统计分析与建模",
          body: [
            "R 内置强大的统计函数：summary 描述统计、cor 相关分析、t.test 假设检验、lm 线性模型、glm 广义线性模型。公式语法是 R 建模的标志性写法，用波浪号连接因变量与自变量。",
            "lm 返回模型对象，对它调用 summary 可查看系数、显著性与决定系数。predict 用模型预测新数据，resid 取残差。模型对象可用美元符号提取各项成分，便于进一步分析。",
            "建模流程通常是探索数据、拟合模型、诊断残差、评估预测。R 的统计生态涵盖时间序列、机器学习与贝叶斯方法，是统计研究与数据科学的重要工具。"
          ],
          code: `data(mtcars)
model <- lm(mpg ~ wt + hp, data = mtcars)
print(summary(model))

newdata <- data.frame(wt = c(2.5, 3.0), hp = c(100, 150))
print(predict(model, newdata))

print(cor(mtcars$mpg, mtcars$wt))
print(t.test(mtcars$mpg ~ mtcars$am))

print(head(resid(model)))`,
          codeCaption: "lm 线性回归与统计检验",
          keyPoints: [
            "公式语法用波浪号连接因变量与自变量。",
            "lm 拟合线性模型，summary 查看系数与 p 值。",
            "predict 预测、resid 取残差、cor 算相关。",
            "t.test 做假设检验，模型对象可用美元符号提取。"
          ]
        },
        {
          title: "第 14 章 · 包与工作区管理",
          body: [
            "R 的包是函数、数据与文档的集合。install.packages 从 CRAN 安装，library 加载。sessionInfo 查看已加载包与版本，help 函数查看帮助文档，学会查文档是自学 R 的必备技能。",
            "工作区用 getwd 与 setwd 管理路径，save.image 保存整个工作区，load 恢复。rm 加 list 参数可清空对象。项目级管理推荐 RStudio 项目或 here 包，避免路径混乱。",
            "发布自己的包需要按规范组织目录与描述文件，用 devtools 与 roxygen2 生成文档。掌握包管理，是从使用者走向贡献者的必经之路，也能更好地复用社区成果。"
          ],
          code: `# 安装包（首次需要时取消注释）
# install.packages("dplyr")
# library(dplyr)

print(getwd())
print(R.version.string)
print(sessionInfo()$platform)

x <- 1; y <- 2
print(ls())
rm(list = ls())
print(ls())`,
          codeCaption: "包管理与工作区",
          keyPoints: [
            "install.packages 安装，library 加载，sessionInfo 查看版本。",
            "getwd 与 setwd 管理路径，ls 列出对象。",
            "rm 加 list 参数清空工作区。",
            "devtools 与 roxygen2 用于开发自己的包。"
          ]
        },
        {
          title: "第 15 章 · R Markdown 与实战",
          body: [
            "R Markdown 把代码、结果与叙述整合到一份文档，可导出网页、PDF 与 Word。通过 knit 执行代码块并嵌入结果，它是可重复研究与报告生成的利器，让分析过程透明可追溯。",
            "一个完整分析项目通常是导入数据、清洗、探索、建模，最后用 R Markdown 呈现结论。把流程写成脚本与报告，便于复现与分享，也是团队协作中的良好实践。",
            "进阶方向包括 Shiny 构建交互式网页应用、targets 做可复现工作流、Rcpp 集成 C++ 提升性能。R 数十年的统计积累与活跃社区，使其在学术界长盛不衰。"
          ],
          code: `library(dplyr)
library(ggplot2)

data(mtcars)
summary_stats <- mtcars %>%
  group_by(cyl) %>%
  summarise(avg_mpg = mean(mpg), n = n())
print(summary_stats)

p <- ggplot(mtcars, aes(x = factor(cyl), y = mpg, fill = factor(cyl))) +
  geom_boxplot() +
  labs(title = "气缸数 vs 油耗", x = "气缸数", y = "mpg")
print(p)

fit <- lm(mpg ~ wt, data = mtcars)
print(summary(fit)$r.squared)`,
          codeCaption: "端到端数据分析实战",
          keyPoints: [
            "R Markdown 整合代码与叙述，支持多种导出格式。",
            "典型流程是导入、清洗、探索、建模、呈现。",
            "Shiny 做交互应用，Rcpp 集成 C++ 提速。",
            "把分析写成脚本与报告，保证可复现。"
          ]
        }
      ]
    }
  ]
});

/* --- languages/ruby.js --- */
/* Ruby · 语言档案（已校准）
   依据：Ruby 官方历史、Ruby 发布公告、Rails 官方时间线
   关键事实：松本行弘（Matz）1995 年公开 Ruby 0.95；
   2005 年 Ruby on Rails 引爆 Web 开发；2013 年 Ruby 2.0；
   2020 年 Ruby 3.0 引入 Ractor 与 JIT；2024 年 Ruby 3.4。*/
LANG_REGISTRY.push({
  id: "ruby",
  name: "Ruby",
  zhName: "红宝石语言",
  born: 1995,
  creator: "Yukihiro Matsumoto（松本行弘 / Matz）",
  color: "#cc342d",
  paradigm: "面向对象 / 动态类型 / 多范式",
  tagline: "以「程序员的快乐」为设计目标，优雅而灵活的动态语言，Rails 让它改变了 Web 开发。",
  flagship: false,

  rings: [
    {
      year: 1995,
      version: "Ruby 0.95",
      title: "首次公开",
      desc: "松本行弘在 fj 新闻组公开 Ruby 0.95，融合 Lisp、Smalltalk、Perl 与 Python 的思想，追求「让编程成为一件快乐的事」。"
    },
    {
      year: 1996,
      version: "Ruby 1.0",
      title: "第一个正式版",
      desc: "Ruby 1.0 发布，确立了纯面向对象、动态类型、块与迭代器等核心特性，语言的基本气质从此定型。"
    },
    {
      year: 2003,
      version: "Ruby 1.8 / RubyGems",
      title: "生态起步",
      desc: "RubyGems 包管理器诞生，Ruby 1.8 成为长期稳定版本，库的分享与安装变得简便，为后来的爆发积蓄力量。"
    },
    {
      year: 2005,
      version: "Ruby on Rails",
      title: "引爆 Web 开发",
      desc: "David Heinemeier Hansson 发布 Ruby on Rails，以约定优于配置与 MVC 架构极大提升开发效率，让 Ruby 进入主流视野。"
    },
    {
      year: 2013,
      version: "Ruby 2.0",
      title: "现代化里程碑",
      desc: "Ruby 2.0 发布，引入关键字参数、Enumerable#lazy、Refinements 等特性，并默认使用 UTF-8 编码，性能也有提升。"
    },
    {
      year: 2020,
      version: "Ruby 3.0",
      title: "并行与编译",
      desc: "Ruby 3.0 发布，带来 Ractor 并行抽象、MJIT 编译器与更完善的类型（RBS）工具链，目标直指「Ruby 3x3」三倍性能。"
    },
    {
      year: 2024,
      version: "Ruby 3.4",
      title: "持续进化",
      desc: "Ruby 3.4 强化 YJIT 即时编译、改进解析与错误提示，并进一步扩大 PRISM 解析器的采用，性能与开发体验同步提升。"
    }
  ],

  influencedBy: ["lisp", "smalltalk", "perl", "python"],
  influences: ["coffee-script", "groovy"],

  tutorials: [
    {
      id: "ruby-zero",
      title: "Ruby 零基础完整教程",
      desc: "从第一行 puts 到类与模块、块与迭代器、异常与文件，再到 Rails 生态，循序渐进掌握这门以快乐为信条的语言。",
      level: "系统课程",
      chapters: [
        {
          title: "第 1 章 · 认识 Ruby",
          body: [
            "Ruby 由日本程序员松本行弘（昵称 Matz）于 1995 年公开，名字取自红宝石。他的设计目标是让程序员写得开心，因此 Ruby 强调优雅、灵活与表达力，常被称为「程序员最好的朋友」。",
            "Ruby 是一门纯面向对象语言，连整数和字符串也是对象；它又是动态类型语言，变量无需声明类型。块与迭代器让集合操作异常简洁，元编程能力则让框架可以用很少的代码做很多事。",
            "Ruby 最著名的应用是 Ruby on Rails 框架，它催生了大量创业公司，也塑造了现代 Web 开发的许多惯例。本教程从零开始，不涉及任何框架前置知识，最后再带你认识 Rails 与生态。"
          ],
          keyPoints: [
            "1995 年由松本行弘公开，设计目标是「让程序员快乐」。",
            "纯面向对象、动态类型，一切皆对象。",
            "块与迭代器是 Ruby 的标志性特性。",
            "Ruby on Rails 让 Ruby 在 Web 开发领域大放异彩。"
          ],
          code: `# 在 Ruby 中，一切操作都是对象之间的消息传递
puts 42.class
puts "hello".upcase
puts :ruby.class`,
          codeCaption: "一切皆对象的初步体验"
        },
        {
          title: "第 2 章 · 环境与第一个程序",
          body: [
            "在各平台安装 Ruby 很方便： macOS 自带或通过 rbenv，Linux 可用包管理器，Windows 推荐 RubyInstaller。安装后用 ruby -v 验证版本，用 irb 进入交互式解释器练习。",
            "新建文件 hello.rb，用 puts 输出一行文本。Ruby 不需要 main 函数，代码从上到下直接执行。注释以井号开头，结尾的分号通常可以省略。",
            "运行方式是 ruby hello.rb。puts 会在末尾自动换行，而 print 不会。字符串插值用井号加大括号，可以在字符串里直接嵌入表达式的结果，这是日常最常用的技巧之一。"
          ],
          code: `# hello.rb —— 第一个 Ruby 程序
puts "Hello, LangRings!"
puts "1 + 2 = #{1 + 2}"
name = "Matz"
puts "你好, #{name}!"

# 注释：puts 自动换行，print 不换行
print "这一行不换行"
puts "接上一行"`,
          codeCaption: "第一个 Ruby 程序",
          keyPoints: [
            "用 ruby 命令运行 .rb 文件，用 irb 做交互练习。",
            "puts 自动换行，print 不换行。",
            "井号开头是注释；行尾分号可省略。",
            "字符串插值写作井号加大括号，可嵌入表达式。"
          ]
        },
        {
          title: "第 3 章 · 变量与基本类型",
          body: [
            "Ruby 变量无需声明类型，赋值即创建。常见类型有整数 Integer、浮点数 Float、字符串 String、布尔值 true / false、符号 Symbol 与 nil。符号用冒号加名字表示，常作为哈希的键。",
            "用变量的 class 方法可以查询其类型，例如 42.class 返回 Integer。nil 是表示「无值」的对象，它也是对象，有自己的类 NilClass，这一点与许多语言不同。",
            "命名约定很重要：局部变量与方法名用小写字母加下划线，常量以大写字母开头，类名用驼峰式。全局变量以美元符号开头，实例变量以艾特符号开头。"
          ],
          code: `n = 42
pi = 3.14159
ok = true
msg = "Ruby rules"
sym = :ruby
nothing = nil

puts n.class
puts pi.class
puts ok.class
puts msg.class
puts sym.class
puts nothing.class

# 常量以大写字母开头
PI = 3.14159
puts PI`,
          codeCaption: "变量与基本类型",
          keyPoints: [
            "变量无需声明类型，赋值即创建。",
            "一切皆对象，用 class 方法查看类型；nil 也是对象。",
            "Symbol 用冒号表示，常作哈希键，比字符串更省资源。",
            "常量大写开头，实例变量以艾特符号开头。"
          ]
        },
        {
          title: "第 4 章 · 运算符与表达式",
          body: [
            "Ruby 的算术运算符包括加减乘除、乘方与取模。两个整数相除会得到整数结果，想要小数需要把其中一个写成浮点数。乘方运算符是两个连续星号，且是右结合的。",
            "比较运算符返回布尔值，逻辑运算符有 &&、||、!，此外 and、or、not 也能用但优先级不同，日常推荐用符号形式以免出错。",
            "Ruby 的运算符本质上是方法调用，例如 1 + 2 其实是 1.+(2)。这意味着很多运算符可以被类重新定义，这也是运算符重载的实现方式。"
          ],
          code: `puts 2 ** 10
puts 7 / 2
puts 7.0 / 2
puts 7 % 3
puts 2 ** 3 ** 2
puts 5 > 3
puts 5 == 5
puts true && false
puts !false

# 运算符其实是方法调用
puts 1.+(2)`,
          codeCaption: "运算符与表达式",
          keyPoints: [
            "整数相除会得到整数，想要小数需使用浮点数。",
            "乘方运算符右结合，2 ** 3 ** 2 结果是 512。",
            "逻辑运算推荐 && / || / !，注意与 and/or 的优先级差别。",
            "运算符本质是方法调用，可被类重载。"
          ]
        },
        {
          title: "第 5 章 · 输入与输出",
          body: [
            "puts 输出并换行，print 输出不换行，printf 则支持格式化字符串。gets 从标准输入读取一行，末尾带着换行符，通常需要用 chomp 去掉。",
            "格式化输出沿用 C 风格：百分号 s 对应字符串，百分号 d 对应整数，百分号 f 对应浮点数。也可以在格式里指定宽度与精度，让表格对齐。",
            "字符串插值比 printf 更常用：在双引号字符串里写井号加大括号，就能把表达式结果嵌进去。注意单引号字符串不做插值，这是两者的关键区别。"
          ],
          code: `print "请输入姓名："
name = gets.chomp
puts "你好，#{name}！"

age = 25
printf("姓名：%s，年龄：%d\\n", name, age)

# 单引号不插值，双引号才插值
puts '#{name} 不会被插值'
puts "#{name} 会被插值"`,
          codeCaption: "输入输出与字符串插值",
          keyPoints: [
            "gets 读取的输入带换行符，chomp 可去掉。",
            "printf 支持百分号 s / d / f 等格式化占位符。",
            "双引号字符串支持插值，单引号字符串是纯文本。",
            "puts 自动换行，print 不换行。"
          ]
        },
        {
          title: "第 6 章 · 选择结构",
          body: [
            "Ruby 的 if 语句以 end 结尾，条件为真时执行对应分支。elsif 实现多分支，else 处理其余情况。与许多语言不同，Ruby 只有 nil 和 false 被视为假，其余一切都是真。",
            "case 语句对表达式进行模式匹配，用 when 列出可能的取值，支持多个值共用一个分支，也支持范围。它比长串 elsif 更清晰易读。",
            "if 和 case 都有值，可以直接赋给变量，因为 Ruby 中几乎所有结构都是表达式。还有后缀写法，如 puts x if x > 0，适合简单的单行条件。"
          ],
          code: `score = 85

if score >= 90
  puts "优秀"
elsif score >= 60
  puts "及格"
else
  puts "不及格"
end

grade = case score / 10
        when 10, 9 then "A"
        when 8, 7  then "B"
        when 6     then "C"
        else "D"
        end
puts "#{score} 分是 #{grade} 等级"

puts "通过" if score >= 60
puts "加油" unless score >= 60`,
          codeCaption: "if / case / 后缀条件",
          keyPoints: [
            "if 块以 end 结束，elsif 实现多分支。",
            "只有 nil 和 false 为假，其余值都为真。",
            "case/when 适合多值匹配，支持范围与多值。",
            "if 与 case 都有返回值，可赋值给变量。"
          ]
        },
        {
          title: "第 7 章 · 循环结构",
          body: [
            "Ruby 有 while、until、loop 等循环，但更常用的是迭代器方法。each 是最基础的迭代器，配合范围或数组使用，块内用竖线包围的变量接收当前元素。",
            "times 方法把指定次数循环写得很自然，upto 与 downto 处理数字区间。循环内用 next 跳过本次、break 退出整个循环，含义与其他语言的 continue 和 break 类似。",
            "Range（范围）是 Ruby 常用结构，一两个点表示闭区间，三个点表示不含终点。把范围交给 each，可以写出非常简洁的计数循环。"
          ],
          code: `sum = 0
(1..10).each do |i|
  sum += i
end
puts "1 到 10 的和 = #{sum}"

5.times do |i|
  puts "第 #{i + 1} 次"
end

i = 1
while i <= 5
  puts "i = #{i}"
  i += 1
end

10.times do |i|
  next if i.even?
  break if i > 7
  puts "奇数: #{i}"
end`,
          codeCaption: "each / times / while 循环",
          keyPoints: [
            "each 是最常用的迭代器，块变量用竖线包围。",
            "times 执行指定次数，upto/downto 遍历数字区间。",
            "next 跳过本次，break 退出整个循环。",
            "两个点的 Range 含终点，三个点不含终点。"
          ]
        },
        {
          title: "第 8 章 · 字符串",
          body: [
            "Ruby 的字符串是可变对象，默认编码为 UTF-8。创建字符串最常用双引号，它支持插值与转义；单引号字符串是字面量，只处理少量转义。",
            "字符串方法非常丰富：upcase、downcase 转换大小写，strip 去掉首尾空白，length 取长度，include? 判断包含，split 按分隔符切分成数组，gsub 做全局替换。",
            "字符串可以用加号连接，也可以用乘号重复。用方括号加索引或范围可以取子串，负索引表示从末尾倒数。这些方法链式调用时能写出很流畅的代码。"
          ],
          code: `a = "Hello"
b = "World"
puts a + ", " + b
puts a.upcase
puts a.downcase
puts a.length
puts a[1, 3]
puts a[-1]
puts a.include?("ell")
puts "  #{a}  ".strip
puts "a-b-c".split("-").inspect
puts "foo".gsub("o", "0")`,
          codeCaption: "字符串常用方法",
          keyPoints: [
            "双引号支持插值与转义，单引号是纯字面量。",
            "字符串是可变对象，默认 UTF-8 编码。",
            "upcase/downcase/strip/include? 是常用方法。",
            "split 切成数组，gsub 做全局替换。"
          ]
        },
        {
          title: "第 9 章 · 数组与哈希",
          body: [
            "数组用方括号创建，可以存放任意类型的对象。索引从零开始，负索引从末尾倒数。用范围切片可以取出子数组，push 或左移运算符可以添加元素。",
            "Ruby 的集合处理得力于 Enumerable 模块：map 对每个元素变换，select 按条件筛选，reduce 或 inject 归约，each 遍历。这些方法接受块，让数据处理简洁优雅。",
            "哈希是键值对的集合，用大括号创建。符号作键时可用简写形式，读取用方括号加键名。哈希支持遍历键值、查找、合并等丰富操作，是组织结构化数据的常用选择。"
          ],
          code: `arr = [1, 2, 3, 4, 5]
puts arr[0]
puts arr[-1]
puts arr[1..3].inspect
arr << 6
puts arr.map { |x| x * x }.inspect
puts arr.select(&:even?).inspect
puts arr.inject(0) { |acc, x| acc + x }

person = { name: "Matz", age: 60 }
puts person[:name]
person[:city] = "Tokyo"
person.each { |k, v| puts "#{k}: #{v}" }`,
          codeCaption: "数组与哈希",
          keyPoints: [
            "数组索引从零开始，负索引从末尾倒数。",
            "map/select/inject 是最常用的集合变换方法。",
            "符号作哈希键可写成 name: 这类简写形式。",
            "左移运算符可向数组末尾添加元素。"
          ]
        },
        {
          title: "第 10 章 · 方法",
          body: [
            "用 def 定义方法，以 end 结尾。方法默认返回最后一条表达式的值，也可以显式使用 return。方法名通常以小写字母开头，参数写在括号内，括号在调用时可以省略。",
            "Ruby 支持默认参数、可变参数（星号）与关键字参数。关键字参数在 Ruby 2.0 后成为主流写法，让调用方意图清晰，也不容易因参数顺序出错。",
            "方法内部可以定义局部变量，它们只在方法内可见。方法还能接受块，并用 yield 调用传入的块，这是 Ruby 表达力的核心之一，后面的章节会专门讲解。"
          ],
          code: `def greet(name, greeting = "你好")
  "#{greeting}，#{name}！"
end

puts greet("Ruby")
puts greet("Matz", "早上好")

def sum_all(*nums)
  nums.inject(0, :+)
end
puts sum_all(1, 2, 3, 4)

def pair(a, b: 2)
  [a, b]
end
p pair(1, b: 3)

def describe(x)
  return "空值" if x.nil?
  "值是 #{x}"
end
puts describe(42)`,
          codeCaption: "方法定义与参数",
          keyPoints: [
            "def 定义方法，默认返回最后一条表达式的值。",
            "支持默认参数、星号可变参数与关键字参数。",
            "调用时括号可省略；return 可提前返回。",
            "方法可借助 yield 接收并调用块。"
          ]
        },
        {
          title: "第 11 章 · 类与对象",
          body: [
            "Ruby 是纯面向对象语言，用 class 定义类，类名以大写字母开头。initialize 是构造对象时自动调用的方法，用 new 创建对象时会执行它。",
            "实例变量以艾特符号开头，只在对象内部可见。attr_reader、attr_writer、attr_accessor 分别生成只读、只写、读写访问器，省去手写 getter 和 setter 的麻烦。",
            "方法名以问号结尾通常表示返回布尔值，以叹号结尾通常表示会修改对象或有破坏性。这是 Ruby 的命名惯例，能让调用方一眼看出方法的行为。"
          ],
          code: `class Person
  attr_accessor :name, :age

  def initialize(name, age)
    @name = name
    @age = age
  end

  def introduce
    "我叫#{@name}，今年#{@age}岁。"
  end

  def adult?
    @age >= 18
  end
end

p1 = Person.new("小红", 20)
puts p1.introduce
puts p1.adult?
p1.age = 21
puts "#{p1.name} 现在 #{p1.age} 岁"`,
          codeCaption: "类、实例变量与访问器",
          keyPoints: [
            "class 定义类，new 调用 initialize 构造对象。",
            "实例变量以艾特符号开头，只在对象内部可见。",
            "attr_accessor 同时生成读写访问器。",
            "问号方法返回布尔值，叹号方法通常有破坏性。"
          ]
        },
        {
          title: "第 12 章 · 模块与混入",
          body: [
            "模块用 module 定义，有两个主要用途：一是作为命名空间组织常量与工具方法，二是通过 include 混入类中，为类添加方法。模块不能实例化。",
            "用 include 混入的方法会成为实例方法；用 extend 则成为单例方法。模块里定义的常量通过模块名加两个冒号访问，模块方法可用 module_function 或 self 定义。",
            "Ruby 只支持单继承，混入机制提供了类似多重继承的能力，却避免了复杂的继承链。标准库中的 Comparable、Enumerable 都是经典的混入模块。"
          ],
          code: `module Speakable
  def speak
    "#{@name} 正在说话"
  end
end

module MathUtil
  PI = 3.14159

  def self.circle_area(r)
    PI * r * r
  end
end

class Person
  include Speakable

  def initialize(name)
    @name = name
  end
end

puts Person.new("小明").speak
puts MathUtil.circle_area(2).round(3)`,
          codeCaption: "模块作为命名空间与混入",
          keyPoints: [
            "模块不能实例化，可作命名空间或被混入。",
            "include 添加实例方法，extend 添加单例方法。",
            "模块常量用两个冒号访问，如 MathUtil::PI。",
            "混入弥补了 Ruby 只支持单继承的限制。"
          ]
        },
        {
          title: "第 13 章 · 块、Proc 与 Lambda",
          body: [
            "块是传给方法的一段代码，用 do...end 或花括号包围。方法通过 yield 调用块，也可以用 block_given? 判断是否传入了块。块能捕获定义处的局部变量，这就是闭包。",
            "Proc 是块的对象化形式，用 Proc.new 或 lambda 创建，用 call 执行。lambda 对参数个数检查更严格，return 的行为也与普通 Proc 不同，这是两者的关键区别。",
            "Enumerable 的 map、select、reduce 等方法都依赖块。箭头函数语法（->）是创建 lambda 的简洁写法，在需要把一段逻辑当参数传递时非常方便。"
          ],
          code: `def twice
  yield
  yield
end
twice { puts "你好" }

square = ->(x) { x * x }
puts square.call(5)

add = Proc.new { |a, b| a + b }
puts add.call(3, 4)

puts [1, 2, 3].inject(0) { |acc, x| acc + x }

factor = 3
puts [1, 2, 3].map { |x| x * factor }.inspect`,
          codeCaption: "块、yield、Proc 与 lambda",
          keyPoints: [
            "块用 do...end 或花括号定义，方法用 yield 调用。",
            "块能捕获外部局部变量，形成闭包。",
            "Proc 是块的对象化，lambda 对参数检查更严格。",
            "箭头语法是创建 lambda 的简洁写法。"
          ]
        },
        {
          title: "第 14 章 · 异常处理与文件读写",
          body: [
            "Ruby 用 begin...rescue...ensure...end 处理异常。 rescue 捕获指定异常类型，else 在无异常时执行，ensure 无论是否异常都会执行，适合放清理逻辑。",
            "用 raise 抛出异常，rescue 后跟类名可精确捕获；不跟类名则捕获标准异常。异常对象可以通过箭头变量接收，从而读取错误信息。",
            "文件操作很简洁：File.read 一次读完，File.write 写入，File.readlines 逐行读入。更精细的控制用 File.open 配合块，块结束时文件会自动关闭，避免资源泄漏。"
          ],
          code: `begin
  result = 10 / 0
rescue ZeroDivisionError => e
  puts "除数不能为零：#{e.message}"
else
  puts "结果是 #{result}"
ensure
  puts "清理工作完成"
end

File.write("demo.txt", "第一行\\n第二行\\n")
File.readlines("demo.txt").each_with_index do |line, i|
  puts "#{i + 1}: #{line.strip}"
end

File.open("demo.txt", "a") do |f|
  f.puts "追加的一行"
end`,
          codeCaption: "异常处理与文件操作",
          keyPoints: [
            "begin/rescue/ensure 结构处理异常，ensure 总会执行。",
            "raise 抛出异常，rescue 可指定捕获的类型。",
            "File.read/write/readlines 完成常见文件操作。",
            "File.open 配合块会自动关闭文件。"
          ]
        },
        {
          title: "第 15 章 · Rails 与学习路线",
          body: [
            "Ruby on Rails 是 Ruby 最著名的框架，遵循约定优于配置与 MVC 架构，用很少的代码就能搭建完整 Web 应用。ActiveRecord 让数据库操作变成自然的 Ruby 对象操作。",
            "Ruby 生态还有 Bundler 管理依赖、RubyGems 分发库、RSpec 做测试、Sidekiq 处理后台任务。JRuby 运行在 JVM 上，TruffleRuby 则追求极致性能。",
            "学习路线建议：先扎实掌握数组哈希与块，再深入理解类、模块与元编程，然后动手写一个命令行小项目，最后进入 Rails。理解了 Ruby 的对象模型，你会发现它处处皆对象的设计非常统一。"
          ],
          code: `# 用 Ruby 模拟 Rails 路由分发的核心思想
class Route
  attr_reader :path

  def initialize(path, &action)
    @path = path
    @action = action
  end

  def call
    @action.call
  end
end

routes = [
  Route.new("/") { "这是首页" },
  Route.new("/about") { "关于我们" }
]

routes.each do |route|
  puts "#{route.path} => #{route.call}"
end`,
          codeCaption: "模拟 Rails 路由分发",
          keyPoints: [
            "Rails 遵循约定优于配置与 MVC 架构。",
            "ActiveRecord 把数据库操作映射为对象操作。",
            "Bundler 与 RubyGems 管理依赖和库。",
            "进阶路线：块与集合 → 对象模型 → 命令行项目 → Rails。"
          ]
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

/* --- languages/scala.js --- */
/* Scala · 语言档案（已校准）
   依据：Scala 官方历史、EPFL 公告、Lightbend 时间线
   关键事实：Martin Odersky 于 2004 年发布 Scala；2006 年 Scala 2.0；
   2011 年 Typesafe（现 Lightbend）成立推动 Akka/Play；
   2015 年 Scala 2.11；2021 年 Scala 3.0（Dotty）。*/
LANG_REGISTRY.push({
  id: "scala",
  name: "Scala",
  zhName: "斯卡拉语言",
  born: 2004,
  creator: "Martin Odersky / EPFL",
  color: "#dc322f",
  paradigm: "面向对象 / 函数式 / 静态类型",
  tagline: "融合面向对象与函数式的 JVM 语言，以优雅的类型系统和响应式生态著称。",
  flagship: false,

  rings: [
    {
      year: 2004,
      version: "Scala 1.0",
      title: "首次发布",
      desc: "Martin Odersky 在 EPFL 发布 Scala，名字意为可扩展的语言，目标是融合面向对象与函数式编程，并运行在 JVM 上。"
    },
    {
      year: 2006,
      version: "Scala 2.0",
      title: "重大重构",
      desc: "Scala 2.0 发布，重构了类型系统与集合库，确立了此后多年版本的基础架构，语言开始走向成熟。"
    },
    {
      year: 2009,
      version: "Akka 生态起步",
      title: "并发框架诞生",
      desc: "Akka 工具包出现，基于 Actor 模型提供响应式并发能力，后来与 Play、Spray 一起构成 Scala 生态的重要支柱。"
    },
    {
      year: 2011,
      version: "Typesafe 成立",
      title: "商业化推动",
      desc: "Typesafe 公司成立（后更名为 Lightbend），由 Martin Odersky 担任首席架构师，推动 Scala、Akka 与 Play 框架的企业应用。"
    },
    {
      year: 2015,
      version: "Scala 2.11",
      title: "稳定与优化",
      desc: "Scala 2.11 发布，聚焦性能优化、模块化与 Java 8 互操作，集合库进一步改进，成为广泛使用的稳定版本。"
    },
    {
      year: 2016,
      version: "Scala 2.12",
      title: "拥抱 Java 8",
      desc: "Scala 2.12 发布，利用 Java 8 的 lambda 与默认方法生成更紧凑的字节码，提升运行性能并加强与 Java 生态的融合。"
    },
    {
      year: 2021,
      version: "Scala 3.0",
      title: "Dotty 新纪元",
      desc: "Scala 3.0 发布，基于重新设计的 Dotty 编译器，引入given、扩展方法、枚举与更简洁的语法，显著降低入门门槛。"
    }
  ],

  influencedBy: ["java", "haskell", "lisp", "smalltalk"],
  influences: ["kotlin", "dart"],

  tutorials: [
    {
      id: "scala-zero",
      title: "Scala 零基础完整教程",
      desc: "从变量与函数到样例类、Option、模式匹配与高阶函数，再到隐式转换与 Future，系统掌握这门融合两种范式的 JVM 语言。",
      level: "系统课程",
      chapters: [
        {
          title: "第 1 章 · 认识 Scala",
          body: [
            "Scala 由 Martin Odersky 于 2004 年在 EPFL 发布，名字是 Scalable Language 的缩写，意为可扩展的语言。它运行在 JVM 上，与 Java 库无缝互操作。",
            "Scala 最大的特点是融合面向对象与函数式编程：一切皆对象，同时函数也是一等公民。强静态类型系统配合类型推断，让代码既安全又简洁。",
            "Scala 是 Apache Spark、Kafka 等大数据框架的实现语言，Akka 与 Play 则让它在响应式系统中大放异彩。2021 年的 Scala 3 带来了更简洁的语法。本教程从零起步。"
          ],
          keyPoints: [
            "2004 年由 Martin Odersky 在 EPFL 发布。",
            "运行在 JVM 上，与 Java 完全互操作。",
            "融合面向对象与函数式，静态类型且支持类型推断。",
            "Spark、Kafka、Akka、Play 是 Scala 的代表性生态。"
          ],
          code: `object FirstLook {
  def main(args: Array[String]): Unit = {
    val nums = List(1, 2, 3, 4, 5)
    println(nums.map(_ * 2))
  }
}`,
          codeCaption: "函数式集合操作初体验"
        },
        {
          title: "第 2 章 · 环境与第一个程序",
          body: [
            "学习 Scala 需要 JDK 8 或更高版本，再安装 scala 编译器与 sbt 构建工具。用 scala -version 验证，用 scala 命令进入交互式 REPL，适合边学边试。",
            "Scala 程序必须放在对象里，入口是 main 方法，写法是 def main(args: Array[String]): Unit。println 输出一行文本，语句末尾不需要分号。",
            "字符串插值在 Scala 中很常用：在字符串前加 s，就能用美元符号插入变量，复杂表达式要用美元符号加花括号。编译运行可用 scalac 加 scala，或用 sbt run。"
          ],
          code: `// Hello.scala —— 第一个 Scala 程序
object Hello {
  def main(args: Array[String]): Unit = {
    println("Hello, LangRings!")
    println(s"1 + 2 = \${1 + 2}")

    val name = "Scala"
    println(s"你好, \$name!")
  }
}`,
          codeCaption: "第一个 Scala 程序",
          keyPoints: [
            "需要 JDK 与 scala 编译器，sbt 是常用构建工具。",
            "程序入口是对象中的 def main(args: Array[String]): Unit。",
            "println 输出一行，语句末尾无需分号。",
            "字符串前加 s 即可用美元符号做插值。"
          ]
        },
        {
          title: "第 3 章 · 变量与基本类型",
          body: [
            "Scala 用 val 声明不可变变量，用 var 声明可变变量。函数式风格推荐优先使用 val，不可变性让程序更容易推理，也更安全。",
            "基本类型包括 Int、Long、Float、Double、Boolean、Char、String 等，它们都是真正的对象，因此能调用方法。类型一般可自动推断，也可在变量名后显式标注。",
            "Scala 的命名与风格接近 Java，但表达式末尾没有分号。用 getClass 可以查看变量的实际类型，这在 REPL 中探索时非常方便。"
          ],
          code: `object Types {
  def main(args: Array[String]): Unit = {
    val n: Int = 42
    val pi: Double = 3.14159
    val ok: Boolean = true
    val msg: String = "Scala rules"
    val c: Char = 'S'

    println(n.getClass.getSimpleName)
    println(s"\$n \$pi \$ok \$msg \$c")

    var count = 0
    count += 1
    println(s"count = \$count")

    val big = n.toLong
    println(s"big = \$big")
  }
}`,
          codeCaption: "val / var 与基本类型",
          keyPoints: [
            "val 不可变，var 可变，推荐优先使用 val。",
            "基本类型都是对象，可调用方法。",
            "类型通常可推断，也可显式标注。",
            "用 getClass 查看实际类型，便于探索。"
          ]
        },
        {
          title: "第 4 章 · 运算符与表达式",
          body: [
            "Scala 的运算符大多是方法调用的语法糖：加号对应 plus 方法，因此可以被自定义类型重载。整数相除得到整数商，想要小数需使用浮点操作数。",
            "区间用 to 或 until 创建，to 包含终点，until 不包含。by 指定步长。区间可以直接传给循环，也能调用 sum、map 等集合方法。",
            "比较与逻辑运算返回布尔值。Scala 中几乎所有语法结构都是表达式：if 表达式返回分支的值，块表达式返回最后一条语句的值，这让代码可以像搭积木一样自由组合。"
          ],
          code: `object Ops {
  def main(args: Array[String]): Unit = {
    println(math.pow(2, 10))
    println(7 / 2)
    println(7.0 / 2)
    println(7 % 3)
    println(5 > 3)
    println(true && false)
    println(!false)
    println(3 to 10)
    println(1 until 10 by 2)
    println((1 to 10).sum)
  }
}`,
          codeCaption: "运算符、区间与表达式",
          keyPoints: [
            "运算符本质是方法调用，可被重载。",
            "整数相除得到整数商，浮点运算需浮点操作数。",
            "to 含终点，until 不含终点，by 指定步长。",
            "区间是集合，可直接调用 sum 等方法。"
          ]
        },
        {
          title: "第 5 章 · 输入与输出",
          body: [
            "print 不换行，println 换行。scala.io.StdIn.readLine 从键盘读取一行文本，返回字符串。它是 Scala 2 之后推荐的标准输入方式。",
            "Scala 提供三种字符串插值器：s 用于普通插值，f 支持格式化，raw 保留反斜杠不做转义。f 插值器里可以指定精度和宽度，非常适合输出规整的数据。",
            "printf 沿用 Java 的格式化占位符，百分号 s、百分号 d、百分号 f 分别对应字符串、整数与浮点数。百分号 n 表示平台相关的换行。"
          ],
          code: `object IOExample {
  def main(args: Array[String]): Unit = {
    print("请输入姓名：")
    val name = scala.io.StdIn.readLine()
    println(s"你好，\$name！")

    val age = 25
    println(f"姓名：\$name%s，年龄：\$age%d")
    printf("格式化：%s %d%n", name, age)
    println(raw"第一行\\n第二行")
  }
}`,
          codeCaption: "输入输出与三种插值器",
          keyPoints: [
            "StdIn.readLine 读取一行输入。",
            "s 插值普通变量，f 插值可格式化，raw 不转义。",
            "f 插值器支持精度控制，如 %.2f。",
            "printf 使用 C 风格占位符。"
          ]
        },
        {
          title: "第 6 章 · 选择结构",
          body: [
            "Scala 的 if 是表达式，会返回分支的值。单分支时如果只有一条语句，可以省略花括号。多个分支用 else if 与 else 串联。",
            "模式匹配用 match 表达式实现，能力远强于普通的 switch。case 后可以跟字面量、变量、类型、范围甚至更复杂的模式，竖线表示多个可选值。",
            "match 必须覆盖所有情况，否则会抛出 MatchError。用下划线作为兜底分支是常见做法。因为 if 与 match 都有值，可以直接把结果赋给变量。"
          ],
          code: `object Choice {
  def main(args: Array[String]): Unit = {
    val score = 85
    if (score >= 90) println("优秀")
    else if (score >= 60) println("及格")
    else println("不及格")

    val grade = score / 10 match {
      case 10 | 9 => "A"
      case 8 | 7  => "B"
      case 6      => "C"
      case _      => "D"
    }
    println(s"\$score 分是 \$grade 等级")

    val passed = if (score >= 60) "通过" else "未通过"
    println(passed)
  }
}`,
          codeCaption: "if 表达式与 match 模式匹配",
          keyPoints: [
            "if 是表达式，返回分支的值，可赋给变量。",
            "match 支持字面量、多值、类型等多种模式。",
            "必须覆盖所有情况，用下划线兜底。",
            "模式匹配比传统 switch 更强大。"
          ]
        },
        {
          title: "第 7 章 · 循环结构",
          body: [
            "for 推导式遍历集合或区间，写法是 for (i <- 1 to 10)。配合 by 可指定步长，用负数步长可以递减遍历。for 还能加入守卫条件与多重生成器。",
            "while 循环与其他语言类似，条件为真时重复执行。Scala 没有 break 关键字，通常用条件判断、集合方法或返回语句替代。",
            "函数式风格更推荐用 foreach、map 等高阶函数代替命令式循环。for 推导式加上 yield 还能生成新集合，这是 Scala 处理集合的常用手段。"
          ],
          code: `object Loops {
  def main(args: Array[String]): Unit = {
    var sum = 0
    for (i <- 1 to 10) sum += i
    println(s"1 到 10 的和 = \$sum")

    for (i <- 1 to 10 by 2) println(s"步长 2：\$i")
    for (i <- 5 to 1 by -1) print(s"\$i ")
    println()

    var i = 1
    while (i <= 5) {
      println(s"i = \$i")
      i += 1
    }

    (1 to 3).foreach(n => println(s"第 \$n 次"))

    val doubled = for (n <- 1 to 5) yield n * 2
    println(doubled.mkString(", "))
  }
}`,
          codeCaption: "for、while 与 for/yield",
          keyPoints: [
            "for 用箭头符号遍历集合，by 指定步长。",
            "Scala 没有 break，建议用集合方法替代。",
            "foreach 是函数式遍历的常用方法。",
            "for 加 yield 可生成新集合。"
          ]
        },
        {
          title: "第 8 章 · 字符串",
          body: [
            "Scala 的字符串基于 Java String，不可变且支持丰富方法。toUpperCase、toLowerCase、trim、length、contains、replace、substring、split 都是常用操作。",
            "三种插值器各有用途：s 做普通插值，f 做格式化插值并可指定精度，raw 保留反斜杠原样。若要在 f 插值器中使用表达式，要用美元符号加花括号包起来。",
            "字符串可以用加号连接，也可以用乘号重复。多行文本可用三引号字符串，内容原样保留，适合写正则表达式或模板文本。若需去除每行的公共缩进，可调用 stripMargin 方法。"
          ],
          code: `object Strings {
  def main(args: Array[String]): Unit = {
    val a = "Hello"
    val b = "World"
    println(a + ", " + b)
    println(a.toUpperCase)
    println(a.toLowerCase)
    println(a.length)
    println(a.charAt(1))
    println(a.contains("ell"))
    println("  " + a + "  ".trim)
    println(a.replace("l", "L"))
    println(a.substring(1, 4))

    val name = "Scala"
    val score = 95.5
    println(s"\$name 得分 \$score")
    println(f"\$name%s 的分数：\${score * 2}%.2f")
    println(raw"第一行\\n第二行")
  }
}`,
          codeCaption: "字符串方法与插值器",
          keyPoints: [
            "字符串不可变，基于 Java String。",
            "s/f/raw 三种插值器分别用于普通、格式化与原始文本。",
            "f 插值器的表达式要包在美元符号加花括号里。",
            "三引号字符串保留原始内容，适合多行文本。"
          ]
        },
        {
          title: "第 9 章 · 数组与集合",
          body: [
            "Scala 的集合分为可变与不可变两大体系，默认优先使用不可变集合。Array 是可变的定长结构，用圆括号加下标访问元素，这与 Java 的方括号不同。",
            "List 是不可变链表，head 取首元素、tail 取剩余部分，构造时用双冒号操作符。Set 自动去重，Map 保存键值对，用箭头创建映射关系。",
            "集合库提供大量高阶函数：map、filter、foldLeft、reduceLeft、groupBy 等。不可变集合的操作返回新集合，很符合函数式编程的风格。"
          ],
          code: `object Collections {
  def main(args: Array[String]): Unit = {
    val arr = Array(1, 2, 3, 4, 5)
    println(arr(0))
    println(arr.length)
    println(arr.mkString(", "))

    val list = List(1, 2, 3, 4, 5)
    println(list.head)
    println(list.tail)
    println(list.map(_ * 2))

    val mutable = scala.collection.mutable.ArrayBuffer(1, 2)
    mutable += 3
    println(mutable)

    val set = Set("a", "b", "a")
    println(s"集合大小 = \${set.size}")

    val map = Map("name" -> "Martin", "year" -> 2004)
    println(map("name"))
  }
}`,
          codeCaption: "Array、List、Set 与 Map",
          keyPoints: [
            "集合分可变与不可变，默认推荐不可变版本。",
            "数组用圆括号加下标访问，List 用 head/tail。",
            "Set 去重，Map 用箭头定义键值对。",
            "mkString 可把集合按分隔符拼接成字符串。"
          ]
        },
        {
          title: "第 10 章 · 函数",
          body: [
            "用 def 定义方法，参数与返回值都标注类型。单表达式方法可省略花括号。方法与函数的区别是：方法属于对象，而函数是可以赋值给变量的一等对象。",
            "Scala 支持默认参数与命名参数，调用时可以按名字传参。变长参数用星号标记。函数类型写作参数类型箭头返回类型，可以用 lambda 字面量创建函数值。",
            "偏应用函数与柯里化是 Scala 的特色：可以把多参数函数转成单参数函数链。嵌套函数可以在方法内部定义，用于封装局部逻辑。"
          ],
          code: `object Functions {
  def greet(name: String, greeting: String = "你好"): String =
    s"\$greeting，\$name！"

  def sumAll(nums: Int*): Int = nums.sum

  def main(args: Array[String]): Unit = {
    println(greet("Scala"))
    println(greet("Martin", "早上好"))
    println(greet(name = "开发者", greeting = "欢迎"))
    println(sumAll(1, 2, 3, 4))

    val square: Int => Int = x => x * x
    println(square(5))

    def twice(f: Int => Int, x: Int): Int = f(f(x))
    println(twice(square, 3))
  }
}`,
          codeCaption: "方法、函数值与 lambda",
          keyPoints: [
            "def 定义方法，函数可作为值赋给变量。",
            "支持默认参数、命名参数与变长参数。",
            "函数类型写作 Int => Int 这类形式。",
            "高阶函数接收函数作为参数。"
          ]
        },
        {
          title: "第 11 章 · 类与对象",
          body: [
            "用 class 定义类，主构造器直接写在类名之后的括号里。val 参数生成只读属性，var 参数生成可变属性，类体中的语句会在构造时执行。",
            "Scala 没有 static 关键字，取而代之的是单例对象 object。与类同名的 object 称为伴生对象，可以访问类的私有成员，常用来放置工厂方法。",
            "apply 方法让对象可以像函数一样调用，Scala 的集合构造函数正是利用了这一点。case class 会自动生成 apply 与 unapply，因此可以不用 new 关键字创建对象。"
          ],
          code: `class Person(val name: String, var age: Int) {
  def introduce(): String = s"我叫\$name，今年\$age岁。"
  def isAdult: Boolean = age >= 18
  override def toString: String = s"Person(\$name, \$age)"
}

object Classes {
  def main(args: Array[String]): Unit = {
    val p = new Person("小红", 20)
    println(p.introduce())
    println(p.isAdult)
    p.age = 21
    println(s"\${p.name} 现在 \${p.age} 岁")
    println(p.toString)
  }
}`,
          codeCaption: "类、主构造器与单例对象",
          keyPoints: [
            "主构造器写在类名后，val/var 参数生成属性。",
            "object 定义单例对象，与类同名的是伴生对象。",
            "apply 方法让对象可像函数一样调用。",
            "case class 自动生成 apply，可省略 new。"
          ]
        },
        {
          title: "第 12 章 · 继承、特质与样例类",
          body: [
            "Scala 用 extends 继承类，用 with 混入特质。特质 trait 是 Scala 的核心抽象机制，既能声明抽象方法，也能提供具体实现，弥补了单继承的限制。",
            "样例类 case class 为不可变数据建模而生，自动提供 equals、hashCode、toString、copy 与模式匹配支持。copy 方法可以只修改部分字段，生成新对象。",
            "密封特质 sealed trait 限制所有实现必须在同一文件中，让模式匹配可以穷尽所有情况，编译器能给出警告，常用于代数数据类型。"
          ],
          code: `trait Speakable {
  def speak(): String
}

class Animal(val name: String) {
  def sound(): String = s"\$name 发出声音"
}

class Dog(name: String) extends Animal(name) with Speakable {
  def speak(): String = s"\$name 汪汪叫"
  override def sound(): String = speak()
}

case class User(name: String, age: Int)

sealed trait Direction
case object North extends Direction
case object South extends Direction

object Inheritance {
  def main(args: Array[String]): Unit = {
    val dog = new Dog("旺财")
    println(dog.sound())
    println(dog.speak())

    val u = User("小明", 18)
    println(u)
    println(u.copy(age = 19))
    val (n, a) = User.unapply(u).get
    println(s"\$n \$a")

    val d: Direction = North
    println(d)
  }
}`,
          codeCaption: "继承、特质、样例类与密封特质",
          keyPoints: [
            "extends 继承类，with 混入特质。",
            "trait 可含抽象与具体实现，替代多重继承。",
            "case class 自动生成 equals/copy/toString。",
            "sealed trait 让模式匹配可穷尽检查。"
          ]
        },
        {
          title: "第 13 章 · Option、模式匹配与异常",
          body: [
            "Option 是 Scala 表达可选值的类型，只有 Some 与 None 两种。它用类型系统提醒你值可能不存在，从而避免空指针异常。getOrElse 提供默认值，map 可对可能的值做变换。",
            "模式匹配用 match 加 case 实现，可以匹配类型、常量、样例类结构甚至 Option。配合 Some 与 None，能安全地拆解可选值。",
            "异常处理用 try...catch...finally，catch 分支同样使用模式匹配。Scala 不强制捕获受检异常，但合理的错误处理依然是良好实践。"
          ],
          code: `object OptionExample {
  def main(args: Array[String]): Unit = {
    val name: Option[String] = None
    println(name.getOrElse("匿名"))
    println(name.map(_.toUpperCase))

    val maybe: Option[String] = Some("Scala")
    println(maybe.map(_.length).getOrElse(0))

    val x: Any = 42
    x match {
      case n: Int    => println(s"整数 \$n")
      case s: String => println(s"字符串 \$s")
      case _         => println("未知类型")
    }

    try {
      val r = 10 / 0
      println(r)
    } catch {
      case e: ArithmeticException =>
        println(s"算术错误：\${e.getMessage}")
    } finally {
      println("清理完成")
    }
  }
}`,
          codeCaption: "Option、match 与异常处理",
          keyPoints: [
            "Option 有 Some 与 None，避免直接用 null。",
            "getOrElse 提供默认值，map 变换可选值。",
            "match 可按类型、常量与结构匹配。",
            "catch 用模式匹配捕获异常，finally 总会执行。"
          ]
        },
        {
          title: "第 14 章 · 高阶函数与集合变换",
          body: [
            "接受函数作为参数或返回函数的函数称为高阶函数。Scala 的集合库大量使用高阶函数：filter 筛选、map 映射、sorted 排序、exists 与 forall 做存在性判断。",
            "foldLeft 从左向右归约集合，reduceLeft 不提供初始值。占位符语法下划线能让 lambda 更简洁，例如 nums.map(_ * 2)。多个下划线依次代表多个参数。",
            "groupBy 按条件把集合分组，返回 Map。flatMap 先映射再展平，常用于处理嵌套集合。掌握这些函数，就能用很少的代码完成复杂的数据处理。"
          ],
          code: `object HigherOrder {
  def main(args: Array[String]): Unit = {
    val nums = List(5, 3, 8, 1, 9, 2)
    println(nums.filter(_ % 2 == 0))
    println(nums.map(x => x * x))
    println(nums.sorted)
    println(nums.foldLeft(0)(_ + _))
    println(nums.reduceLeft(_ + _))
    println(nums.exists(_ > 8))
    println(nums.forall(_ > 0))
    println(nums.groupBy(_ % 2))

    val add: (Int, Int) => Int = (a, b) => a + b
    println(add(3, 4))

    println(nums.flatMap(n => List(n, n * 2)))
  }
}`,
          codeCaption: "高阶函数与集合变换",
          keyPoints: [
            "高阶函数接收函数参数或返回函数。",
            "filter/map/sorted/foldLeft 是常用变换。",
            "下划线占位符可简化 lambda 写法。",
            "groupBy 分组，flatMap 映射并展平。"
          ]
        },
        {
          title: "第 15 章 · 隐式、Future 与学习路线",
          body: [
            "隐式机制是 Scala 的特色：implicit 参数可由编译器自动填充，隐式类能为已有类型添加方法。Scala 3 用 given 与 using 让这套机制更清晰。",
            "Future 表示异步计算的结果，配合 ExecutionContext 执行。它不会阻塞当前线程，可以用 foreach 处理结果，或用 Await.result 等待完成。Akka 的 Actor 模型则提供了另一套响应式并发方案。",
            "学习路线建议：先掌握 val、函数与集合，再吃透样例类、Option 与模式匹配，然后理解特质与隐式，最后进入 Future、Akka 或 Spark。多读优秀开源代码，是提升 Scala 功力的有效方式。"
          ],
          code: `// 需要 scala.concurrent 与 ExecutionContext
import scala.concurrent.{Future, Await}
import scala.concurrent.ExecutionContext.Implicits.global
import scala.concurrent.duration._

object AsyncExample {
  implicit class RichInt(val n: Int) extends AnyVal {
    def squared: Int = n * n
  }

  def main(args: Array[String]): Unit = {
    val f = Future {
      Thread.sleep(100)
      42
    }
    f.foreach(v => println(s"结果 = \$v"))
    println(Await.result(f, 2.seconds))

    println(s"5 的平方 = \${5.squared}")
  }
}`,
          codeCaption: "隐式类与 Future 异步计算",
          keyPoints: [
            "implicit 参数由编译器自动填充；Scala 3 改用 given/using。",
            "隐式类可为已有类型扩展方法。",
            "Future 表示异步结果，Await.result 等待完成。",
            "进阶方向：Akka、Spark、Play 与 Scala 3。"
          ]
        }
      ]
    }
  ]
});

/* --- languages/sql.js --- */
/* SQL · 语言档案（已校准）
   依据：SEQUEL 论文、Oracle 历史、ANSI/ISO SQL 标准发布记录
   关键事实：1974 年 Chamberlin 与 Boyce 在 IBM System R 提出 SEQUEL；
   1979 年 Oracle 推出商用关系数据库；1986 年 ANSI SQL-86；
   1992 年 SQL-92；1999 年 SQL:1999；2016 年 SQL:2016 加入 JSON 与时态特性。
   定位：关系型数据库的声明式通用查询语言。*/
LANG_REGISTRY.push({
  id: "sql",
  name: "SQL",
  zhName: "结构化查询语言",
  born: 1974,
  creator: "Donald Chamberlin / Raymond Boyce（IBM）",
  color: "#336791",
  paradigm: "声明式 / 关系型查询语言 / 集合导向",
  tagline: "用接近自然语言的语句描述「要什么」，把「怎么取」交给数据库，是关系型数据库世界的通用语。",
  flagship: false,

  rings: [
    {
      year: 1974,
      version: "SEQUEL 论文",
      title: "声明式查询诞生",
      desc: "Donald Chamberlin 与 Raymond Boyce 在 IBM 的 System R 项目中发表 SEQUEL 论文。它用类似英语的语句表达关系查询，让用户不再需要手写遍历数据的过程。"
    },
    {
      year: 1979,
      version: "Oracle V2",
      title: "走向商用",
      desc: "Oracle 发布首个商用版本，把关系模型与 SQL 带到真实业务系统中。从此 SQL 不再只是实验室概念，而成为商业数据库的核心接口。"
    },
    {
      year: 1986,
      version: "ANSI SQL-86",
      title: "第一个标准",
      desc: "美国国家标准协会发布 SQL-86，首次统一了语法与基本特性。不同数据库产品有了共同基准，SQL 的通用性由此确立。"
    },
    {
      year: 1992,
      version: "SQL-92",
      title: "广泛普及",
      desc: "SQL-92 大幅扩展标准，加入连接、外键、事务隔离等特性，并定义多个兼容级别。它成为此后二十年各数据库产品争相支持的事实基线。"
    },
    {
      year: 1999,
      version: "SQL:1999",
      title: "递归与对象特性",
      desc: "SQL:1999 引入递归查询、公共表表达式的雏形与用户自定义类型等对象特性，还加入 analysis 函数，让复杂层次数据的处理有了标准写法。"
    },
    {
      year: 2016,
      version: "SQL:2016",
      title: "拥抱 JSON 与时间",
      desc: "SQL:2016 正式加入 JSON 数据类型与相关函数，并完善时态表支持，让关系数据库能更自然地处理半结构化数据与随时间变化的历史信息。"
    },
    {
      year: 2023,
      version: "SQL:2023",
      title: "持续演进",
      desc: "SQL:2023 进一步强化 JSON 能力与属性图查询，把图数据模式纳入标准。SQL 在半个世纪后依然活跃，持续吸收新的数据形态。"
    }
  ],

  influencedBy: ["cobol", "fortran"],
  influences: ["python", "java", "javascript"],

  tutorials: [
    {
      id: "sql-zero",
      title: "SQL 零基础完整教程",
      desc: "从建表与第一行 SELECT 出发，循序渐进掌握过滤、排序、聚合、连接、子查询、窗口函数与事务，让声明式查询成为你得心应手的工具。",
      level: "系统课程",
      chapters: [
        {
          title: "第 1 章 · 认识 SQL",
          body: [
            "SQL 全称是结构化查询语言，1974 年由 Donald Chamberlin 与 Raymond Boyce 在 IBM 的 System R 项目中提出，最初名为 SEQUEL。它是一种声明式语言，你只描述想要的结果，如何取数据由数据库决定。",
            "SQL 大致分为数据定义、数据操作与数据控制三类：建表改表属于定义，增删改查属于操作，授权与事务属于控制。它不绑定某一款产品，是关系型数据库领域的事实标准。",
            "本教程从零开始，先学建表与最简单的查询，再逐步掌握过滤、排序、聚合、连接、子查询与窗口函数，最后了解视图、索引与事务，让你能独立完成日常数据分析任务。"
          ],
          keyPoints: [
            "1974 年诞生于 IBM 的 System R 项目，原名 SEQUEL。",
            "声明式语言，只描述结果而不描述过程。",
            "分为数据定义、数据操作与数据控制等类别。",
            "是关系型数据库领域跨平台通用的标准语言。"
          ],
          code: `-- SQL 用接近自然语言的方式描述需求
SELECT name, age
FROM students
WHERE age >= 18;`,
          codeCaption: "一条典型的 SQL 查询语句"
        },
        {
          title: "第 2 章 · 环境与第一个查询",
          body: [
            "学习 SQL 最轻量的方式是安装 SQLite，它无需服务器，一个命令行工具即可开始练习；也可以用 MySQL 或 PostgreSQL，它们更贴近生产环境。任一方式都能跟着本教程操作。",
            "SELECT 是查询的起点。SELECT 后面接要取的列名，FROM 指定表名，语句以分号结束。星号表示选取所有列，适合快速查看一张表的全貌。",
            "SQL 对大小写不敏感，关键字通常大写以示区分；列名与表名则按数据库的实际定义来写。学会阅读查询结果的行列结构，是后续一切操作的基础。"
          ],
          code: `-- 查询学生表的所有行与所有列
SELECT * FROM students;

-- 只取需要的列
SELECT name, age FROM students;

-- 关键字大小写不敏感，但习惯上大写
select name from students;`,
          codeCaption: "最简单的 SELECT 查询",
          keyPoints: [
            "SQLite 免安装服务器，适合初学者练习。",
            "SELECT 指定列，FROM 指定表，分号结束语句。",
            "星号代表选取所有列。",
            "SQL 关键字不区分大小写，习惯上用大写。"
          ]
        },
        {
          title: "第 3 章 · 关系模型与数据类型",
          body: [
            "关系型数据库把数据组织成二维表：每一行是一条记录，每一列是一个字段。表与表之间通过主键和外键建立关联，这种结构既直观又便于用集合运算处理。",
            "建表时为每个字段指定类型。整数用 INTEGER，变长文本用 VARCHAR，定点数用 DECIMAL，日期用 DATE 或 TIMESTAMP，布尔值在不少数据库中用 BOOLEAN 或整数表示。",
            "主键 PRIMARY KEY 唯一标识一行且不能为空，NOT NULL 约束保证字段必有值，DEFAULT 提供默认值。合理的表结构是写出高效查询的前提。"
          ],
          code: `CREATE TABLE students (
    id INTEGER PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    age INTEGER CHECK (age >= 0),
    email VARCHAR(100) UNIQUE,
    enrolled DATE DEFAULT CURRENT_DATE
);`,
          codeCaption: "创建一张带约束的学生表",
          keyPoints: [
            "表由行和列组成，行是记录，列是字段。",
            "常见类型有 INTEGER、VARCHAR、DECIMAL、DATE。",
            "主键唯一标识记录，不能为空。",
            "CHECK、UNIQUE、DEFAULT 是常用列约束。"
          ]
        },
        {
          title: "第 4 章 · 数据定义：改表与删表",
          body: [
            "CREATE TABLE 建表之后，需求变化时可以用 ALTER TABLE 调整结构，例如增加列、删除列或修改列类型。不同数据库对 ALTER 的支持细节略有差异，基本思路一致。",
            "DROP TABLE 会删除整张表及其数据，是不可逆操作，务必谨慎。加上 IF EXISTS 可以避免表不存在时报错，让脚本可以重复执行。",
            "TRUNCATE TABLE 只清空数据而保留结构，通常比逐行 DELETE 更快。理解定义操作与数据操作的区别，有助于写出安全可靠的数据库脚本。"
          ],
          code: `ALTER TABLE students ADD COLUMN phone VARCHAR(20);

ALTER TABLE students DROP COLUMN phone;

CREATE TABLE copy_of_students AS
SELECT * FROM students WHERE 1 = 0;

DROP TABLE IF EXISTS copy_of_students;`,
          codeCaption: "修改表结构与删除表",
          keyPoints: [
            "ALTER TABLE 用于增加、删除或修改列。",
            "DROP TABLE 删除整张表，操作不可逆。",
            "IF EXISTS 让删除语句在表不存在时不报错。",
            "CREATE TABLE AS 可用查询结果快速建表。"
          ]
        },
        {
          title: "第 5 章 · 基础查询：投影与别名",
          body: [
            "SELECT 后面列出的列称为投影，它决定结果集包含哪些字段。只取需要的列能减少数据传输，也能让结果更清晰，是良好查询习惯的第一步。",
            "DISTINCT 关键字去掉重复行，适合统计某个字段有哪些不同取值。它作用于后面所有列的组合，而不是单独某一列。",
            "AS 给列或表起别名，让结果标题更易读，在连接查询中还能简化书写。别名只在本次查询中有效，不会改变表本身的结构。"
          ],
          code: `SELECT name, age FROM students;

SELECT DISTINCT age FROM students;

SELECT name AS student_name, age AS student_age
FROM students;

SELECT id, name
FROM students
LIMIT 10;`,
          codeCaption: "投影、去重与列别名",
          keyPoints: [
            "投影只返回指定列，能减少传输量。",
            "DISTINCT 去掉重复行，作用于所有列出列的组合。",
            "AS 为列或表起别名，提升可读性。",
            "LIMIT 限制返回行数，便于抽样查看。"
          ]
        },
        {
          title: "第 6 章 · 条件过滤 WHERE",
          body: [
            "WHERE 子句按条件筛选行，只有满足条件的记录才进入结果。比较运算符包括等于、不等于、大于、小于等，文本需要用单引号包围，数字则直接书写。",
            "AND、OR、NOT 组合多个条件，BETWEEN 判断闭区间，IN 匹配一组离散值，LIKE 做模式匹配，其中百分号代表任意长度字符，下划线代表单个字符。",
            "SQL 中的 NULL 表示未知，不能用普通等号比较，必须用 IS NULL 或 IS NOT NULL。这是初学者最常踩的坑之一，务必牢记。"
          ],
          code: `SELECT * FROM students WHERE age >= 18;

SELECT * FROM students
WHERE age BETWEEN 18 AND 25;

SELECT * FROM students
WHERE name IN ('Alice', 'Bob');

SELECT * FROM students WHERE name LIKE 'A%';

SELECT * FROM students WHERE email IS NULL;`,
          codeCaption: "WHERE 子句的常见写法",
          keyPoints: [
            "WHERE 按条件逐行筛选记录。",
            "AND、OR、NOT 组合条件，BETWEEN 判断区间。",
            "LIKE 用百分号和下划线做模式匹配。",
            "NULL 必须用 IS NULL 判断，不能用等号。"
          ]
        },
        {
          title: "第 7 章 · 排序与分页",
          body: [
            "ORDER BY 对结果排序，默认是升序 ASC，指定 DESC 则降序。可以按多列排序，数据库先按第一列排，第一列相同时再按第二列排。",
            "ORDER BY 出现在 WHERE 之后、LIMIT 之前，这个先后顺序是 SQL 语法的固定规则。记住它能帮你读懂更复杂的查询。",
            "LIMIT 与 OFFSET 实现分页：LIMIT 决定取几行，OFFSET 决定跳过几行。注意不同数据库方言不同，PostgreSQL 与 MySQL 常用这套写法。"
          ],
          code: `SELECT name, age
FROM students
ORDER BY age DESC;

SELECT name, age
FROM students
ORDER BY age DESC, name ASC;

SELECT name, age
FROM students
ORDER BY age
LIMIT 5 OFFSET 5;`,
          codeCaption: "排序与分页查询",
          keyPoints: [
            "ORDER BY 默认升序，DESC 指定降序。",
            "多列排序时按书写顺序依次比较。",
            "ORDER BY 位于 WHERE 之后、LIMIT 之前。",
            "LIMIT 加 OFFSET 实现分页取数。"
          ]
        },
        {
          title: "第 8 章 · 聚合与分组",
          body: [
            "聚合函数对一组值计算单个结果：COUNT 计数，SUM 求和，AVG 求平均，MAX 与 MIN 取极值。COUNT 星号统计行数，COUNT 列名则忽略该列为 NULL 的行。",
            "GROUP BY 把行按某些列分组，聚合函数分别在每组内计算。没有 GROUP BY 时，整张表被视为一组，这就是简单的全表统计。",
            "HAVING 对分组后的结果再过滤，与 WHERE 过滤原始行不同。它常与 GROUP BY 搭配，用来筛掉记录数不足或指标不达标的组。"
          ],
          code: `SELECT COUNT(*) AS total FROM students;

SELECT AVG(age) AS avg_age, MAX(age) AS max_age
FROM students;

SELECT age, COUNT(*) AS cnt
FROM students
GROUP BY age;

SELECT age, COUNT(*) AS cnt
FROM students
GROUP BY age
HAVING COUNT(*) > 1;`,
          codeCaption: "聚合函数与分组统计",
          keyPoints: [
            "COUNT、SUM、AVG、MAX、MIN 是常用聚合函数。",
            "GROUP BY 按列分组，每组单独计算聚合值。",
            "HAVING 过滤分组结果，WHERE 过滤原始行。",
            "COUNT 星号与 COUNT 列名对 NULL 的处理不同。"
          ]
        },
        {
          title: "第 9 章 · 连接查询 JOIN",
          body: [
            "关系型数据库的威力在于把多张表按关联字段拼起来。INNER JOIN 只保留两表都能匹配上的行，ON 后面写匹配条件，通常是主键等于外键。",
            "LEFT JOIN 保留左表全部行，右表无匹配时对应列显示为 NULL；RIGHT JOIN 与之相反；FULL JOIN 保留两边所有行。按需要选择连接类型非常关键。",
            "给表起别名可以缩短语句，自连接则是把一张表和自己连接，用来查询上下级关系，例如员工与经理。连接条件写错常常导致行数意外膨胀，需要仔细检查。"
          ],
          code: `SELECT s.name, c.course_name
FROM students s
INNER JOIN enrollments e ON s.id = e.student_id
INNER JOIN courses c ON e.course_id = c.id;

SELECT s.name, c.course_name
FROM students s
LEFT JOIN enrollments e ON s.id = e.student_id
LEFT JOIN courses c ON e.course_id = c.id;

SELECT e1.name AS employee, e2.name AS manager
FROM employees e1
LEFT JOIN employees e2 ON e1.manager_id = e2.id;`,
          codeCaption: "内连接、左连接与自连接",
          keyPoints: [
            "INNER JOIN 只返回双方都匹配的行。",
            "LEFT JOIN 保留左表全部行，缺失处为 NULL。",
            "ON 指定连接条件，通常是主键等于外键。",
            "自连接把表与自身关联，适合查询层级关系。"
          ]
        },
        {
          title: "第 10 章 · 子查询",
          body: [
            "子查询是嵌套在另一条语句里的 SELECT。标量子查询返回单个值，可以作为比较对象，例如查询年龄高于平均年龄的学生。",
            "IN 子查询判断某值是否属于结果集合，EXISTS 子查询只关心是否至少存在一行，通常效率更好。把子查询放在 FROM 后面，则相当于生成一张临时表。",
            "相关子查询会引用外层查询的列，逐行执行，表达力强但要注意性能。多数相关子查询可以用连接改写，哪种更快取决于数据库优化器。"
          ],
          code: `SELECT name, age
FROM students
WHERE age > (SELECT AVG(age) FROM students);

SELECT name FROM students
WHERE id IN (SELECT student_id FROM enrollments);

SELECT s.name
FROM students s
WHERE EXISTS (
    SELECT 1 FROM enrollments e
    WHERE e.student_id = s.id
);

SELECT t.avg_age
FROM (SELECT AVG(age) AS avg_age FROM students) t;`,
          codeCaption: "标量子查询、IN、EXISTS 与派生表",
          keyPoints: [
            "标量子查询返回单个值，可用于比较。",
            "IN 判断属于集合，EXISTS 判断是否存在。",
            "FROM 后的子查询相当于临时表，需起别名。",
            "相关子查询引用外层列，逐行计算。"
          ]
        },
        {
          title: "第 11 章 · 集合运算与递归查询",
          body: [
            "UNION 把两个结果集合并并去重，UNION ALL 保留所有行；INTERSECT 取交集，EXCEPT 取差集。参与运算的查询必须拥有相同数量的列且类型兼容。",
            "公共表表达式 WITH 让复杂查询拆成清晰的步骤，每个步骤像一个临时视图。它只在本次查询中有效，却能极大提升可读性。",
            "RECURSIVE 关键字让公共表表达式引用自身，适合遍历树与图，例如从根节点向下展开组织结构。递归必须有明确的终止条件，否则会无限展开。"
          ],
          code: `SELECT name FROM students
UNION
SELECT name FROM teachers;

WITH top_students AS (
    SELECT id, name, age
    FROM students
    WHERE age >= 20
)
SELECT * FROM top_students ORDER BY age DESC;

WITH RECURSIVE nums(n) AS (
    SELECT 1
    UNION ALL
    SELECT n + 1 FROM nums WHERE n < 5
)
SELECT * FROM nums;`,
          codeCaption: "UNION、公共表表达式与递归",
          keyPoints: [
            "UNION 合并结果并去重，UNION ALL 保留重复。",
            "参与集合运算的列数与类型必须兼容。",
            "WITH 定义公共表表达式，拆分为清晰步骤。",
            "递归查询必须有终止条件。"
          ]
        },
        {
          title: "第 12 章 · 插入、更新与删除",
          body: [
            "INSERT INTO 向表中添加行，可以一次插入多条记录，用 VALUES 列出每组值。列名与值的个数、顺序必须一一对应，否则会报错。",
            "UPDATE 修改已有行，WHERE 决定影响范围。忘记写 WHERE 会更新整张表，这是最危险的错误之一，执行前先用 SELECT 验证条件。",
            "DELETE FROM 删除满足条件的行，同样依赖 WHERE 限定范围。数据修改语句通常位于事务中，确认无误后再提交，出现问题时可以回滚。"
          ],
          code: `INSERT INTO students (id, name, age)
VALUES (1, 'Alice', 20);

INSERT INTO students (id, name, age)
VALUES (2, 'Bob', 22), (3, 'Cindy', 19);

UPDATE students SET age = 21 WHERE name = 'Alice';

DELETE FROM students WHERE id = 3;

SELECT * FROM students;`,
          codeCaption: "插入、更新与删除数据",
          keyPoints: [
            "INSERT 指定列名与 VALUES，可一次插入多行。",
            "UPDATE 依赖 WHERE 限定范围，漏写会影响全表。",
            "DELETE 同样必须用 WHERE 控制删除范围。",
            "修改前先用 SELECT 验证条件是否准确。"
          ]
        },
        {
          title: "第 13 章 · 视图、索引与事务",
          body: [
            "视图是保存下来的查询，使用时像一张虚拟表。它能隐藏敏感列、简化复杂查询，并在底层表结构变化时提供稳定的接口。视图本身通常不存储数据。",
            "索引为常查询的列建立有序结构，显著加速查找，但会拖慢写入并占用空间。主键自动创建索引，其余列按需建立，不必盲目给每一列都加索引。",
            "事务把多条语句打包成一个不可分割的工作单元，具备原子性、一致性、隔离性与持久性。COMMIT 提交更改，ROLLBACK 撤销尚未提交的更改。"
          ],
          code: `CREATE VIEW adult_students AS
SELECT id, name, age FROM students WHERE age >= 18;

CREATE INDEX idx_students_age ON students(age);

BEGIN;
UPDATE students SET age = age + 1 WHERE id = 1;
SELECT * FROM students WHERE id = 1;
ROLLBACK;

SELECT * FROM adult_students;`,
          codeCaption: "视图、索引与事务回滚",
          keyPoints: [
            "视图是虚拟表，能简化查询并隐藏敏感数据。",
            "索引加速查询但会拖慢写入，应按需建立。",
            "事务保证多条语句要么全成功要么全失败。",
            "COMMIT 提交更改，ROLLBACK 撤销更改。"
          ]
        },
        {
          title: "第 14 章 · 窗口函数",
          body: [
            "窗口函数在不折叠行的前提下做计算，每一行都保留自己的明细，同时得到汇总信息。ROW_NUMBER 给行编号，RANK 处理并列排名，LAG 与 LEAD 取前后行的值。",
            "OVER 子句定义窗口范围。PARTITION BY 把数据分成若干组，ORDER BY 决定组内顺序，不写 PARTITION BY 时整张表是一个窗口。",
            "窗口函数非常适合计算累计和、移动平均与组内排名，常用来替代复杂的自连接或相关子查询，是进阶 SQL 的必备技能。"
          ],
          code: `SELECT name, age,
       ROW_NUMBER() OVER (ORDER BY age DESC) AS rn,
       RANK()       OVER (ORDER BY age DESC) AS rk,
       AVG(age)     OVER () AS overall_avg
FROM students;

SELECT name, age,
       SUM(age) OVER (
           PARTITION BY age
           ORDER BY name
           ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
       ) AS running_sum
FROM students;`,
          codeCaption: "排名、整体均值与累计和",
          keyPoints: [
            "窗口函数保留明细行，同时返回汇总值。",
            "ROW_NUMBER 编号，RANK 处理并列名次。",
            "PARTITION BY 分组，ORDER BY 决定窗口顺序。",
            "ROWS BETWEEN 可定义滑动的窗口框架。"
          ]
        },
        {
          title: "第 15 章 · JSON、字符串函数与学习路线",
          body: [
            "现代数据库普遍支持 JSON。SQL:2016 把 JSON 纳入标准，提供提取、修改与构造函数，让关系型表与半结构化文档可以共存于同一套查询语言中。",
            "字符串函数也很实用：UPPER 与 LOWER 转换大小写，LENGTH 取长度，SUBSTRING 截取片段，TRIM 去掉首尾空白，CONCAT 完成拼接。",
            "学习路线建议：先熟练过滤、排序与聚合，再攻克连接和子查询，然后学习窗口函数与执行计划，最后根据使用的数据库深入方言特性。多写多查，SQL 很快就会成为你的本能。"
          ],
          code: `SELECT UPPER(name) AS upper_name, LENGTH(name) AS len
FROM students;

SELECT SUBSTRING(name FROM 1 FOR 3) AS prefix
FROM students;

SELECT JSON_EXTRACT(profile, '$.city') AS city
FROM students
WHERE JSON_EXTRACT(profile, '$.city') IS NOT NULL;`,
          codeCaption: "字符串函数与 JSON 提取",
          keyPoints: [
            "SQL:2016 将 JSON 数据类型与函数纳入标准。",
            "UPPER、LOWER、LENGTH、SUBSTRING 是常用字符串函数。",
            "JSON_EXTRACT 按路径提取字段值。",
            "进阶路线：过滤聚合 → 连接子查询 → 窗口函数 → 执行计划。"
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

/* ===== 色板统一：降低饱和度、收敛明度（运行时，不改源档案） ===== */
function muteColor(hex) {
  var h = hex.replace('#', '');
  if (h.length === 3) h = h.split('').map(function(c){return c+c;}).join('');
  var r = parseInt(h.slice(0,2),16)/255, g = parseInt(h.slice(2,4),16)/255, b = parseInt(h.slice(4,6),16)/255;
  var max = Math.max(r,g,b), min = Math.min(r,g,b), d = max-min, hue = 0, sat = 0, lit = (max+min)/2;
  if (d) {
    sat = lit > 0.5 ? d/(2-max-min) : d/(max+min);
    if (max===r) hue = ((g-b)/d + (g<b?6:0));
    else if (max===g) hue = (b-r)/d + 2;
    else hue = (r-g)/d + 4;
    hue *= 60;
  }
  sat = Math.min(sat, 0.38);              // 饱和度上限 38%
  lit = Math.min(0.72, Math.max(0.52, lit)); // 明度收敛到 52%–72%
  var c = (1-Math.abs(2*lit-1))*sat, x = c*(1-Math.abs((hue/60)%2-1)), m = lit-c/2;
  var rr,gg,bb;
  if (hue<60){rr=c;gg=x;bb=0;} else if(hue<120){rr=x;gg=c;bb=0;}
  else if(hue<180){rr=0;gg=c;bb=x;} else if(hue<240){rr=0;gg=x;bb=c;}
  else if(hue<300){rr=x;gg=0;bb=c;} else {rr=c;gg=0;bb=x;}
  function hx(v){return Math.round((v+m)*255).toString(16).padStart(2,'0');}
  return '#'+hx(rr)+hx(gg)+hx(bb);
}
ENTITIES.forEach(function(e){ if (e.color) e.color = muteColor(e.color); });
