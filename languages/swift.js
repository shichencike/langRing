/* Swift · 语言档案（已校准）
   依据：Swift.org 发布史、Wikipedia、Apple Swift Evolution 提案
   注意：2014-06 WWDC 发布，1.0 于 2014-09 随 Xcode 6 正式发布；2015-12 开源 */
LANG_REGISTRY.push({
  id: 'swift',
  name: 'Swift',
  zhName: 'Swift',
  born: 2014,
  creator: 'Chris Lattner / Apple',
  color: '#f05138',
  paradigm: '多范式 / 编译型',
  tagline: '苹果生态的现代语言，替代 Objective-C。',
  flagship: false,

  rings: [
    {
      year: 2010,
      version: '内部立项',
      title: 'Chris Lattner 的探索',
      desc: 'Chris Lattner 在苹果启动 Swift 设计，目标是替代已有三十多年历史、缺乏现代特性的 Objective-C，借鉴 Objective-C、Rust、Haskell、Python、C# 等语言。'
    },
    {
      year: 2014,
      version: 'Swift 1.0',
      title: 'WWDC 发布',
      desc: '2014 年 6 月 WWDC 首次公开，9 月随 Xcode 6 发布 1.0。兼具编译语言性能与脚本语言灵活，与 Objective-C 共存于苹果平台。'
    },
    {
      year: 2015,
      version: 'Swift 2.0',
      title: '开源与错误处理',
      desc: '引入 try/catch 错误处理、guard、协议扩展；2015 年 12 月苹果将 Swift 开源（Apache 2.0），走向 Linux 与跨平台。'
    },
    {
      year: 2016,
      version: 'Swift 3.0',
      title: 'API 大改',
      desc: '遵循 API 设计指南进行"大重命名"，统一参数标签规则，移除 C 风格 for 循环，语法趋于稳定。'
    },
    {
      year: 2017,
      version: 'Swift 4.0',
      title: 'Codable',
      desc: '引入 Codable 编解码协议、字符串 API 改进、内存独占访问检查；Swift 在 2018 年流行度超过 Objective-C。'
    },
    {
      year: 2019,
      version: 'Swift 5.0',
      title: 'ABI 稳定',
      desc: '实现 ABI 稳定，Swift 运行时纳入苹果系统，二进制框架可跨版本复用、App 体积更小；5.1 带来模块稳定与 SwiftUI 基础。'
    },
    {
      year: 2021,
      version: 'Swift 5.5',
      title: '结构化并发',
      desc: '引入 async/await、actor 模型与结构化并发（Task、task group），把并发安全提升为语言特性。'
    },
    {
      year: 2023,
      version: 'Swift 5.9',
      title: '宏',
      desc: '引入宏（Macros）、if/switch 表达式、参数包（parameter packs）、C++ 互操作，表达能力大幅提升。'
    },
    {
      year: 2024,
      version: 'Swift 6.0',
      title: '严格并发',
      desc: 'Swift 6 语言模式引入编译期数据竞争安全，把并发错误从"运行时崩溃"提前到"编译期报错"，并支持类型化 throw。'
    }
  ],

  influencedBy: ['objective-c', 'c', 'python', 'rust', 'haskell'],
  influences: [],

  tutorials: [
    {
      id: 'swift-zero',
      title: 'Swift 零基础完整教程',
      desc: '从语法基础到可选类型、结构体、协议、并发与 SwiftUI，循序渐进掌握 Swift。学完可独立开发苹果平台应用。',
      level: '系统课程',
      chapters: [
        {
          title: '第 1 章 · 认识 Swift',
          body: [
            'Swift 由 Chris Lattner 于 2010 年在苹果发起，2014 年 6 月 WWDC 首次公开，同年 9 月随 Xcode 6 发布 1.0。设计目标是替代 Objective-C，同时保留与现有 Cocoa 框架的互操作。',
            'Swift 是静态类型、强类型、编译型、多范式语言，借鉴了 Objective-C、Rust、Haskell、Python、C# 等。它以 LLVM 为后端，性能接近 C，通过 ARC（自动引用计数）管理内存。',
            'Swift 强调安全：可选类型强制处理空值、类型安全禁止隐式转换、整数溢出默认终止程序。2015 年开源后走向 Linux 等平台。本教程基于现代 Swift（Swift 5.9+ / 6 并发模型）。'
          ],
          keyPoints: [
            'Swift 由 Chris Lattner 设计，2014 年 WWDC 发布、1.0 随 Xcode 6。',
            '静态强类型、编译型、多范式，LLVM 后端，ARC 管理内存。',
            '强调安全：可选类型、类型安全、溢出检查。',
            '2015 年开源走向跨平台，本教程基于 Swift 5.9+/6。'
          ]
        },
        {
          title: '第 2 章 · 搭建环境与第一个程序',
          body: [
            '苹果平台安装 Xcode（含 Swift 编译器），命令行可用 swift --version 验证。Linux/Windows 可从 swift.org 下载工具链。Playgrounds 适合交互式学习，Xcode 项目适合完整应用。',
            '用 swiftc 编译单文件：swiftc hello.swift -o hello。用 swift hello.swift 直接解释运行，或 swift -e "..." 执行单行代码。Xcode 创建 iOS App 项目会自动生成模板。',
            '入口点：顶层代码（main.swift）或 @main 标注的类型。print 输出并换行。Swift 语句不需要分号（同一行多语句才需要）。字符串插值用 \\(变量)。'
          ],
          code: `// hello.swift\nlet name = "LangRings"\nprint("Hello, \\(name)!")\nprint("你好，世界！")\n\n/* swift hello.swift          # 直接运行\n   swiftc hello.swift -o hello && ./hello  # 编译\n   swift -e "print(1+2)"      # 单行执行\n\n   @main\n   struct App { static func main() { ... } } */`,
          codeCaption: '第一个 Swift 程序',
          keyPoints: [
            'iOS 开发用 Xcode，跨平台可从 swift.org 装工具链。',
            'swift 文件.swift 运行，swiftc 编译，swift -e 单行。',
            'print 输出，字符串插值用 \\(变量)。',
            '无需分号，顶层代码或 @main 作为入口。'
          ]
        },
        {
          title: '第 3 章 · 变量、常量与基础类型',
          body: [
            '用 let 声明常量（不可变，优先使用），var 声明变量（可变）。声明时可标注类型：var age: Int = 25，也可让编译器推断：var age = 25。',
            '基础类型：Int、Double、Float、Bool、Character、String。Swift 是强类型，不同类型不自动转换——Int 与 Double 运算必须显式转换 Double(age)。',
            '元组 (Int, String) 可组合多个值并解构：let (x, y) = tuple，也可命名 let point = (x: 1, y: 2)。类型名用 PascalCase，变量用 camelCase。数值可加下划线分隔：1_000_000。'
          ],
          code: `let name = "小明"           // 常量，优先用 let\nvar age = 25                // 变量\nlet height: Double = 1.75\nlet isStudent: Bool = true\nlet initial: Character = "A"\n\n// 强类型：必须显式转换\nlet total = Double(age) + height\n\nlet tuple = (x: 3, y: 4)\nprint(tuple.x, tuple.y)\nlet (a, b) = tuple\n\nlet big = 1_000_000\nprint(name, age, total)`,
          codeCaption: 'let/var、类型与元组',
          keyPoints: [
            'let 常量优先，var 变量，类型可推断或标注。',
            '强类型，Int/Double 运算需显式转换。',
            '元组组合多值，可解构与命名。',
            '数值用下划线分隔，命名用 camelCase/PascalCase。'
          ]
        },
        {
          title: '第 4 章 · 控制流',
          body: [
            'if 条件必须是 Bool（非零不为真）。if let 可安全解包可选值。guard 语句提前退出——条件不满足时执行 else 里的 return/break/throw，让主流程保持扁平。',
            '循环：for x in 集合、for i in 0..<5（不含 5）、0...5（含 5）、while、repeat-while。Swift 3 移除了 C 风格 for。',
            'switch 必须穷尽所有情况（否则加 default），默认不穿透。可匹配范围、元组、值绑定与 where 条件。switch 表达式（5.9+）可直接返回值。三元运算符 cond ? a : b。'
          ],
          code: `let score = 85\nif score >= 60 {\n    print("及格")\n} else {\n    print("不及格")\n}\n\nfor i in 0..<3 { print(i) }      // 0 1 2\n\nlet level = switch score {       // switch 表达式（5.9+）\n    case 90...100: "优秀"\n    case 60..<90: "及格"\n    default: "不及格"\n}\n\nvar n = 3\nwhile n > 0 { n -= 1 }\n\nlet point = (x: 0, y: 5)\nswitch point {\ncase let (x, y) where x == 0: print("y轴上 \\(y)")\ndefault: print("其他")\n}`,
          codeCaption: 'if、guard、循环与 switch',
          keyPoints: [
            '条件必须是 Bool，if let 解包，guard 提前退出。',
            'for in 遍历，0..<5 不含 5，0...5 含 5。',
            'switch 必须穷尽、不穿透，支持范围/元组/where。',
            'switch 表达式（5.9+）可返回值。'
          ]
        },
        {
          title: '第 5 章 · 可选类型（Optional）',
          body: [
            '可选类型是 Swift 安全性的核心：Optional<T> 表示"有值或没有"。声明用类型后加 ?：var name: String?。nil 表示没有值——只有可选类型才能是 nil。',
            '解包方式：if let 安全解包（有值时才执行），guard let 提前退出，可选链 ?. 安全访问属性/方法，?? 提供默认值，强制解包 !（确定有值时才用，否则崩溃）。',
            '隐式解包可选 IUO（类型后加 !）用于初始化后才确定的值，访问时自动解包。可选绑定可串联多个：if let a = ..., let b = ...。理解可选类型是掌握 Swift 的第一道关口。'
          ],
          code: `var name: String? = "小明"\nvar age: Int? = nil\n\n// if let 安全解包\nif let n = name {\n    print("名字：\\(n)")\n}\n\n// guard let 提前退出\nfunc greet(_ who: String?) {\n    guard let who = who else { return }\n    print("你好，\\(who)")\n}\n\n// 可选链 + 默认值\nlet count = name?.count ?? 0\nprint(count)\n\n// 强制解包（确定有值时）\nprint(name!)`,
          codeCaption: '可选类型与解包',
          keyPoints: [
            'Optional<T> 表示有值或 nil，只有可选类型能为 nil。',
            'if let / guard let 安全解包，?? 提供默认值。',
            '可选链 ?. 安全访问，强制解包 ! 慎用。',
            '可选类型是 Swift 安全设计的基石。'
          ]
        },
        {
          title: '第 6 章 · 函数与闭包',
          body: [
            '函数用 func 定义：func greet(name: String) -> String。参数有外部标签与内部名，默认第一个参数省略外部标签（用 _ 显式省略）。返回单个值可省略 return（单表达式函数）。',
            '函数可嵌套、返回函数（高阶函数）。参数可默认值、可变参数 ...Int、inout 修改外部值。函数是一等公民，可赋值给变量、作参数与返回值。',
            '闭包是自包含的代码块：{ (参数) -> 返回类型 in 语句 }。可捕获上下文变量。尾随闭包可写在括号后，单行闭包可省略 in 与类型。map/filter/reduce/sorted 大量使用闭包。'
          ],
          code: `func greet(_ name: String, prefix: String = "你好") -> String {\n    "\\(prefix)，\\(name)"    // 单表达式可省略 return\n}\nprint(greet("小明"))\n\nfunc apply(_ f: (Int) -> Int, to x: Int) -> Int { f(x) }\nprint(apply({ $0 * $0 }, to: 5))   // 闭包\n\nlet nums = [1, 2, 3, 4]\nlet evens = nums.filter { $0 % 2 == 0 }\nlet doubled = evens.map { $0 * 2 }\nlet sum = nums.reduce(0, +)\nprint(evens, doubled, sum)`,
          codeCaption: '函数、闭包与高阶函数',
          keyPoints: [
            'func 定义，参数有内外名，单表达式函数省略 return。',
            '函数是一等公民，可高阶、嵌套、默认参数、inout。',
            '闭包 { 参数 in 语句 }，$0 简写参数，尾随闭包。',
            'map/filter/reduce/sorted 配合闭包处理集合。'
          ]
        },
        {
          title: '第 7 章 · 结构体与类',
          body: [
            '结构体 struct 和类 class 都能定义属性和方法。结构体是值类型（赋值时拷贝），类是引用类型（赋值共享同一实例）。Swift 基础类型（Int/String/Array/Dictionary）都是结构体，配合写时复制（COW）高效。',
            '结构体成员省略 public init（自动生成），类的初始化更严格：所有存储属性必须有初值或在 init 中赋值。类有继承，结构体没有。',
            '属性：存储属性、计算属性（get/set）、属性观察器（willSet/didSet）、lazy 懒加载。方法默认不可修改结构体属性，需 mutating 标记。值类型 vs 引用类型是 Swift 的核心设计选择——优先用 struct。'
          ],
          code: `struct Point {          // 值类型\n    var x: Double\n    var y: Double\n    func distance() -> Double { (x*x + y*y).squareRoot() }\n    mutating func move(dx: Double) { x += dx }\n}\n\nvar p1 = Point(x: 3, y: 4)\nvar p2 = p1            // 拷贝\nprint(p1.distance(), p2.distance())\n\nclass Person {          // 引用类型\n    var name: String\n    init(name: String) { self.name = name }\n}\nlet a = Person(name: "小明")\nlet b = a              // 共享同一对象\nb.name = "小红"\nprint(a.name)          // 小红`,
          codeCaption: '结构体（值类型）与类（引用类型）',
          keyPoints: [
            'struct 值类型拷贝，class 引用类型共享。',
            '基础类型都是结构体，COW 保证效率。',
            '结构体自动成员 init，类初始化更严格。',
            '优先用 struct，需继承/共享状态才用 class。'
          ]
        },
        {
          title: '第 8 章 · 枚举与模式匹配',
          body: [
            'Swift 枚举功能强大：可有关联值（每个 case 携带不同类型数据）、原始值（rawValue）、递归枚举。enum Direction { case north, south }。',
            '关联值如 enum Result { case success(String); case failure(Error) }，可提取匹配到的数据。原始值枚举 case A = 1 需声明类型。',
            'switch 对枚举匹配极其强大：可匹配 case、提取关联值、where 条件。可选类型本质也是枚举（some/None）。枚举是 Swift 建模的核心工具。'
          ],
          code: `enum Direction {\n    case north, south, east, west\n}\n\nenum NetworkResult {\n    case success(data: String)\n    case failure(code: Int, message: String)\n}\n\nlet result = NetworkResult.success(data: "hello")\nswitch result {\ncase .success(let data):\n    print("成功：\\(data)")\ncase .failure(let code, let message):\n    print("失败 \\(code): \\(message)")\n}\n\nenum Status: String {\n    case active = "active"\n    case inactive = "inactive"\n}\nprint(Status.active.rawValue)`,
          codeCaption: '枚举关联值与 switch 匹配',
          keyPoints: [
            '枚举可有关联值与原始值，比 C 枚举强大。',
            '关联值携带数据，switch 可提取匹配。',
            '可选类型本质是 some/none 枚举。',
            '枚举是 Swift 建模的核心工具。'
          ]
        },
        {
          title: '第 9 章 · 协议与扩展',
          body: [
            '协议 protocol 定义方法、属性、初始化器的契约：protocol Drawable { func draw() }。类型遵守协议用 : Drawable（写在类名后，逗号分隔多个）。',
            '扩展 extension 给已有类型添加方法、计算属性、协议遵循，不能添加新的存储属性。可扩展系统类型如 Int、String。',
            '协议扩展（5.0 起的面向协议编程核心）可给协议提供默认实现，遵守者自动获得。关联类型 associatedtype 让协议泛型化。Combine/委托模式大量使用协议。'
          ],
          code: `protocol Drawable {\n    var description: String { get }\n    func draw()\n}\n\nstruct Circle: Drawable {\n    var radius: Double\n    var description: String { "圆 r=\\(radius)" }\n    func draw() { print(description) }\n}\n\n// 协议扩展提供默认实现\nextension Drawable {\n    func drawTwice() { draw(); draw() }\n}\n\nlet c = Circle(radius: 2)\nc.drawTwice()\n\n// 扩展系统类型\nextension Int {\n    var doubled: Int { self * 2 }\n}\nprint(3.doubled)`,
          codeCaption: '协议、遵循与扩展',
          keyPoints: [
            'protocol 定义契约，类型用 : Protocol 遵守。',
            'extension 添加方法/属性/协议遵循，不加存储属性。',
            '协议扩展提供默认实现，是面向协议编程核心。',
            'associatedtype 让协议泛型化。'
          ]
        },
        {
          title: '第 10 章 · 错误处理与泛型',
          body: [
            'Swift 错误处理：函数抛错用 throws，抛出用 throw SomeError.xxx，调用用 try / try? （返回可选）/ try! （确定不抛）。错误类型遵守 Error 协议，枚举最常用。',
            'do-catch 捕获错误：do { try f() } catch { ... }。可用 catch 匹配特定错误。defer 在作用域退出时执行清理。rethrows 表示仅在闭包抛错时才抛。',
            '泛型让代码与类型解耦：func swap<T>(_ a: inout T, _ b: inout T)。泛型约束 <T: Equatable>、where 子句。关联类型与泛型协议是标准库（Array/Dictionary）的基础。'
          ],
          code: `enum ParseError: Error {\n    case invalidInput\n    case outOfRange(Int)\n}\n\nfunc parse(_ s: String) throws -> Int {\n    guard let value = Int(s) else { throw ParseError.invalidInput }\n    guard value >= 0 else { throw ParseError.outOfRange(value) }\n    return value\n}\n\ndo {\n    let n = try parse("-5")\n    print(n)\n} catch ParseError.outOfRange(let v) {\n    print("超出范围：\\(v)")\n} catch {\n    print("其他错误：\\(error)")\n}\n\nlet maybe = try? parse("abc")   // nil\n\n// 泛型函数\nfunc pair<T>(_ a: T, _ b: T) -> [T] { [a, b] }\nprint(pair(1, 2))`,
          codeCaption: 'throws/do-catch 与泛型',
          keyPoints: [
            'throws 抛错，try/try?/try! 三种调用方式。',
            '错误遵守 Error 协议，枚举最常用，do-catch 捕获。',
            'defer 退出作用域时清理，rethrows 条件抛错。',
            '泛型 <T> 解耦类型，约束用 : Protocol 与 where。'
          ]
        },
        {
          title: '第 11 章 · 内存管理 ARC',
          body: [
            'Swift 用 ARC（自动引用计数）管理引用类型的内存：每个类实例有引用计数，归零时自动释放。值类型不需要 ARC——它们按值传递、生命周期确定。',
            '三个关系：强引用（默认，增加计数）、弱引用 weak（不增加计数，对象释放后自动为 nil，必须是可选）、无主引用 unowned（不增加计数，假设对象永不为 nil，否则崩溃）。',
            '强引用循环是常见问题：两个类互相强引用导致都释放不了。用 weak 或 unowned 打破循环。闭包捕获 self 也会形成循环，用捕获列表 [weak self] 解决。'
          ],
          code: `class Person {\n    let name: String\n    var apartment: Apartment?\n    init(name: String) { self.name = name }\n    deinit { print("\\(name) 释放") }\n}\n\nclass Apartment {\n    let unit: String\n    weak var tenant: Person?   // weak 打破循环\n    init(unit: String) { self.unit = unit }\n}\n\nvar person: Person? = Person(name: "小明")\nvar apt: Apartment? = Apartment(unit: "5A")\nperson?.apartment = apt\napt?.tenant = person            // weak 引用\nperson = nil                    // 正常释放\n\n// 闭包捕获列表\nlet closure = { [weak self] in self?.doSomething() }`,
          codeCaption: 'ARC、weak 与引用循环',
          keyPoints: [
            'ARC 管理引用类型内存，计数归零自动释放。',
            'weak 不增计数且自动置 nil（须可选），unowned 假设非 nil。',
            '强引用循环用 weak/unowned 打破。',
            '闭包捕获 self 用 [weak self] 避免循环。'
          ]
        },
        {
          title: '第 12 章 · 并发 async/await 与 actor',
          body: [
            'Swift 5.5 引入结构化并发：async 函数可 await 挂起，Task 启动异步任务，TaskGroup 并发执行一组任务。async let 可并行启动多个子任务。',
            'actor 是引用类型，保证其内部状态同一时刻只有一个任务访问——通过 await 隔离访问，从语言层面防止数据竞争。MainActor 标注主线程隔离，UI 更新必须在主线程。',
            'Swift 6 语言模式引入编译期数据竞争安全：Sendable 协议标记可跨任务传递的类型，@Sendable 闭包。严格并发检查把并发错误提前到编译期。这是 Swift 并发的重大演进。'
          ],
          code: `func fetch(_ id: Int) async -> String {\n    await Task.sleep(1_000_000_000)   // 1 秒\n    return "数据 \\(id)"\n}\n\n// async let 并行\nasync let a = fetch(1)\nasync let b = fetch(2)\nlet results = await [a, b]\nprint(results)\n\n// actor 隔离状态\nactor Counter {\n    private var value = 0\n    func increment() { value += 1 }\n    func get() -> Int { value }\n}\n\nlet counter = Counter()\nawait counter.increment()\nprint(await counter.get())\n\n// Task 启动异步任务\nTask { let data = await fetch(3); print(data) }`,
          codeCaption: 'async/await、async let 与 actor',
          keyPoints: [
            'async/await 挂起不阻塞，Task/TaskGroup 结构化并发。',
            'async let 并行启动子任务，await 等待结果。',
            'actor 隔离状态防数据竞争，@MainActor 主线程。',
            'Swift 6 编译期数据竞争安全，Sendable 标记可传递类型。'
          ],
          note: 'async/await 自 Swift 5.5（2021）引入；严格并发是 Swift 6（2024）语言模式。'
        },
        {
          title: '第 13 章 · SwiftUI 与 Swift 生态',
          body: [
            'SwiftUI（2019）是苹果的声明式 UI 框架：用 Swift 代码描述界面，View 协议 + body 属性构建视图树，@State/@Binding/@ObservedObject 管理状态，数据变化自动刷新 UI。',
            'Swift 生态：SwiftPM（包管理器，Package.swift）、CocoaPods/SPM 依赖管理、Vapor（服务端框架）、Combine（响应式，逐渐被 Observation 取代）、Swift Testing（新测试框架）。',
            'Swift 也用于命令行工具、服务端、嵌入式与 WebAssembly。掌握 SwiftUI 需要理解 Swift 的协议、泛型、属性包装器、结果构建器等特性——语言与框架相辅相成。'
          ],
          code: `import SwiftUI\n\nstruct ContentView: View {\n    @State private var count = 0      // 状态驱动 UI\n\n    var body: some View {\n        VStack(spacing: 20) {\n            Text("点击 \\(count) 次")\n                .font(.title)\n            Button("点我") { count += 1 }\n                .buttonStyle(.borderedProminent)\n        }\n        .padding()\n    }\n}\n\n/* Package.swift（SwiftPM）示例：\n   // swift-tools-version: 5.9\n   import PackageDescription\n   let package = Package(\n     name: "MyApp",\n     dependencies: [.package(url: "...", from: "1.0.0")]\n   )\n*/`,
          codeCaption: 'SwiftUI 视图与状态管理',
          keyPoints: [
            'SwiftUI 声明式 UI，View 协议 + body 构建界面。',
            '@State/@Binding/@ObservedObject 状态驱动刷新。',
            'SwiftPM 包管理，Vapor 服务端，Swift Testing 测试。',
            'SwiftUI 依赖协议、泛型、属性包装器等语言特性。'
          ]
        },
        {
          title: '第 14 章 · 综合实践与下一步',
          body: [
            '至此你已掌握 Swift 核心知识体系：语法 → 可选类型 → 函数闭包 → 结构体类 → 枚举 → 协议扩展 → 错误泛型 → ARC → 并发 → SwiftUI。这条路径兼顾安全性与表达力。',
            '接下来做真实项目巩固：写一个命令行待办工具（练结构体、文件、错误）、一个 SwiftUI 小应用（练视图与状态）、一个并发数据处理器（练 async/actor）。写的过程中用 Xcode 预览与调试器。',
            'Swift 在苹果生态是首选，服务端与嵌入式也在成长。想深入可研究：属性包装器、结果构建器、泛型系统、Swift 6 并发迁移、与 C/Objective-C 互操作。也可看看本站影响 Swift 的 Rust、Objective-C 等语言。编程能力终究靠不断写代码与解决问题。'
          ],
          code: `// 综合：并发抓取并统计\nfunc summarize(ids: [Int]) async -> String {\n    var results: [String] = []\n    await withTaskGroup(of: String.self) { group in\n        for id in ids {\n            group.addTask {\n                await fetch(id)\n            }\n        }\n        for await r in group { results.append(r) }\n    }\n    return "共 \\(results.count) 项：\\(results.joined(separator: ", "))"\n}\n\nfunc fetch(_ id: Int) async -> String {\n    await Task.sleep(100_000_000)\n    return "项\\(id)"\n}\n\nTask { print(await summarize(ids: [1, 2, 3])) }`,
          codeCaption: 'TaskGroup 并发综合示例',
          keyPoints: [
            '核心：语法 → 可选 → 闭包 → 值/引用类型 → 协议 → 泛型 → ARC → 并发。',
            '通过真实项目（CLI、SwiftUI App、并发处理）巩固。',
            '善用 Xcode 预览与调试器。',
            '深入方向：属性包装器、结果构建器、Swift 6 并发迁移。'
          ]
        }
      ]
    }
  ]
});
