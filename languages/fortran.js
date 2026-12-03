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
