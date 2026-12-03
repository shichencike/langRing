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
