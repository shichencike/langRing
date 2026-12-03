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
