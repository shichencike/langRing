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
