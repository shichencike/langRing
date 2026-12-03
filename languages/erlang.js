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
