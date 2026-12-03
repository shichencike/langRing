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
