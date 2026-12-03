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
