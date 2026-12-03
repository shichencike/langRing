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
