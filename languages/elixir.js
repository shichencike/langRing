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
