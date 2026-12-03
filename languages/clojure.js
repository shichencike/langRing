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
