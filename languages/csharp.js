/* C# · 语言档案（已校准）
   依据：Microsoft Learn C# 版本历史、ECMA-334 标准、C# 官方文档
   注意：C# 1.0 于 2002 年 1 月随 Visual Studio .NET 2002 发布，设计始于 1999 年 */
LANG_REGISTRY.push({
  id: 'csharp',
  name: 'C#',
  zhName: 'C Sharp',
  born: 2000,
  creator: 'Anders Hejlsberg / Microsoft',
  color: '#9b4f96',
  paradigm: '面向对象 / 多范式',
  tagline: '微软 .NET 生态的核心语言。',
  flagship: false,

  rings: [
    {
      year: 1999,
      version: '设计立项',
      title: 'Anders Hejlsberg 主导',
      desc: 'C# 之父 Anders Hejlsberg（Turbo Pascal、Delphi、C# 的设计者）在微软启动新语言项目，目标是为 .NET 平台打造一门"简单、现代、通用、面向对象"的语言。'
    },
    {
      year: 2002,
      version: 'C# 1.0',
      title: '正式发布',
      desc: '2002 年 1 月随 Visual Studio .NET 2002 发布，语法类似 Java，具备类、委托、事件、异常处理与垃圾回收。'
    },
    {
      year: 2005,
      version: 'C# 2.0',
      title: '泛型革命',
      desc: '11 月随 .NET 2.0 发布，引入泛型、可空值类型 int?、迭代器 yield、匿名方法、分部类型，类型安全与代码复用大幅提升。'
    },
    {
      year: 2007,
      version: 'C# 3.0',
      title: 'LINQ 声明式革命',
      desc: '随 .NET 3.5 发布，引入 LINQ 查询表达式、var 类型推断、Lambda、扩展方法、匿名类型——把 SQL 式查询带进语言，奠定函数式/面向对象混合风格。'
    },
    {
      year: 2010,
      version: 'C# 4.0',
      title: '动态互操作',
      desc: '引入 dynamic 动态类型、命名参数与可选参数、协变逆变，改善与 COM、动态语言的互操作。'
    },
    {
      year: 2012,
      version: 'C# 5.0',
      title: 'async/await',
      desc: '引入 async/await 异步编程模型，用同步写法表达异步流程，彻底改变 .NET 的并发编程体验。'
    },
    {
      year: 2015,
      version: 'C# 6.0',
      title: 'Roslyn 编译器',
      desc: '编译器用 C# 重写并开源（Roslyn），带来字符串插值、null 条件运算符 ?.、nameof、异常过滤器等大量生产力改进。'
    },
    {
      year: 2016,
      version: '.NET Core 跨平台',
      title: '走向开放',
      desc: '.NET Core 1.0 发布，C# 摆脱 Windows 束缚，走向 Linux/macOS 与云原生；2017 年 C# 7 引入模式匹配、元组、ref 局部。'
    },
    {
      year: 2019,
      version: 'C# 8.0',
      title: '可空引用类型',
      desc: '引入可空引用类型（编译期杜绝空引用）、switch 表达式、using 声明、异步流，.NET Core 3.0 支撑。'
    },
    {
      year: 2020,
      version: 'C# 9.0',
      title: 'record 记录类型',
      desc: '引入 record 不可变数据类、init 访问器、顶级语句、目标类型推断 new，.NET 5 统一平台。'
    },
    {
      year: 2024,
      version: 'C# 13',
      title: '持续演进',
      desc: 'C# 12（2023）带来主构造函数、集合表达式；C# 13（2024，.NET 9）改进 params 集合与锁对象。C# 保持每年一版的节奏。'
    }
  ],

  influencedBy: ['c', 'cpp', 'java', 'delphi'],
  influences: ['kotlin', 'typescript'],

  tutorials: [
    {
      id: 'csharp-zero',
      title: 'C# 零基础完整教程',
      desc: '从第一行代码到面向对象、LINQ、异步与现代特性，循序渐进掌握 C# 核心。学完可独立编写桌面、Web 与工具程序。',
      level: '系统课程',
      chapters: [
        {
          title: '第 1 章 · 认识 C#',
          body: [
            'C#（读作 C Sharp）由 Anders Hejlsberg 主导设计，1999 年在微软立项，2002 年 1.0 随 Visual Studio .NET 2002 正式发布。设计目标是融合 C++ 的强大与 Visual Basic 的易用，成为"简单、现代、通用、面向对象"的语言。',
            'C# 运行在 .NET 平台上：源代码编译成中间语言 IL，由公共语言运行时（CLR）执行。CLR 提供垃圾回收、类型安全、异常处理，类似 Java 的 JVM。C# 与 Java 语法相似，但更强调属性、事件、委托、LINQ 等特性。',
            '2016 年 .NET Core 发布后，C# 走向跨平台与云原生。如今 C# 广泛用于企业后端（ASP.NET Core）、游戏（Unity）、桌面应用与工具开发。本教程基于现代 C#（.NET 8 / C# 12 基线）。'
          ],
          keyPoints: [
            'C# 由 Anders Hejlsberg 设计，2002 年发布 1.0。',
            '运行在 .NET 平台，IL + CLR 类似 Java 的字节码 + JVM。',
            '语法类似 Java，但有属性、事件、委托、LINQ 等特色。',
            '.NET Core（2016）后跨平台，本教程基于 .NET 8 / C# 12。'
          ]
        },
        {
          title: '第 2 章 · 搭建环境与第一个程序',
          body: [
            '安装 .NET SDK（dotnet.microsoft.com），用 dotnet --version 验证。推荐 VS Code + C# 扩展，或使用 Visual Studio / Rider。.NET SDK 自带编译器与项目模板。',
            '用 dotnet new console -n Hello 创建控制台项目，进入目录后 dotnet run 运行。Program.cs 里含顶级语句——C# 9 起可省略 class 和 Main，直接写语句。',
            '传统写法用 class Program { static void Main() {...} }。Console.WriteLine 输出并换行。dotnet build 只编译，dotnet run 编译并运行。'
          ],
          code: `// Program.cs（顶级语句，C# 9+）\nstring name = "LangRings";\nConsole.WriteLine($"Hello, {name}!");\nConsole.WriteLine("你好，世界！");\n\n/* dotnet new console -n Hello\n   cd Hello && dotnet run\n\n   传统写法：\n   class Program {\n     static void Main() {\n       Console.WriteLine("Hello");\n     }\n   }\n*/`,
          codeCaption: '第一个 C# 程序',
          keyPoints: [
            '安装 .NET SDK，dotnet new console 创建项目。',
            'dotnet run 运行，dotnet build 编译。',
            '顶级语句（C# 9+）可省略 class/Main。',
            'Console.WriteLine 输出换行，$"..." 是字符串插值。'
          ]
        },
        {
          title: '第 3 章 · 变量与数据类型',
          body: [
            'C# 是强类型语言。声明：int age = 25;。var 可让编译器推断类型 var name = "小明";（推断为 string）。类型分值类型（int/double/bool/char/struct）和引用类型（string/class/array）。',
            '常用类型：int、double、decimal（金融精确计算）、bool、char、string。值类型直接存值，引用类型存对象地址。string 是不可变的引用类型。',
            '命名用 camelCase（局部变量）和 PascalCase（方法/类）。const 定义编译期常量。C# 8 起有可空引用类型 string?，配合编译期检查杜绝空引用。'
          ],
          code: `int age = 25;\nvar name = "小明";           // 推断为 string\ndouble height = 1.75;\ndecimal price = 19.99m;      // 精确小数，后缀 m\nbool isStudent = true;\nchar grade = 'A';\nstring? nickname = null;     // 可空引用类型（C# 8+）\n\nConsole.WriteLine($"{name} {age}岁 身高{height}");\nConsole.WriteLine(price + "元");\nConsole.WriteLine(age.GetType());`,
          codeCaption: '变量与类型',
          keyPoints: [
            '强类型，var 让编译器推断，decimal 用于精确计算。',
            '值类型存值，引用类型存地址，string 不可变。',
            '命名：局部变量 camelCase，方法/类 PascalCase。',
            'string? 可空引用类型配合编译检查防空引用。'
          ]
        },
        {
          title: '第 4 章 · 运算符与控制流',
          body: [
            '运算符：+ - * / %，** 没有（用 Math.Pow）。/ 用于整数是整除。比较 == != > <，逻辑 && || !。字符串用 + 拼接，配合字符串插值 $"..." 更方便。',
            '条件 if/else if/else，循环 for/while/do-while/foreach。foreach 遍历集合：foreach (var x in list)。switch 支持模式匹配——C# 7+ 可直接匹配类型、范围，C# 8 的 switch 表达式用 => 返回值。',
            'break 跳出、continue 继续下一轮。三元运算符 cond ? a : b。空条件运算符 ?.（C# 6）安全访问：user?.Address?.City 为 null 时返回 null 而非报错。'
          ],
          code: `int score = 85;\nstring grade = score switch {  // switch 表达式（C# 8+）\n    >= 90 => "优秀",\n    >= 60 => "及格",\n    _ => "不及格"\n};\nConsole.WriteLine(grade);\n\nfor (int i = 0; i < 3; i++) Console.WriteLine(i);\n\nvar nums = new[] { 1, 2, 3 };\nforeach (var n in nums) Console.WriteLine(n);\n\nstring? city = null;\nConsole.WriteLine(city?.ToUpper() ?? "未知");  // ?. 与 ??`,
          codeCaption: 'switch 表达式、foreach 与 ?.',
          keyPoints: [
            '整数 / 是整除，字符串拼接用 + 或插值。',
            'foreach 遍历集合，switch 表达式用 => 返回值。',
            'switch 支持模式匹配（值/类型/范围）。',
            '?. 安全访问，?? 空值合并，避免空引用。'
          ]
        },
        {
          title: '第 5 章 · 类与对象',
          body: [
            '类是 C# 的核心。用 class 定义，字段是数据，方法是行为。构造方法与类同名、无返回值，new 时调用。属性（property）是 C# 特色：get/set 访问器封装字段，可加验证逻辑。',
            '访问修饰符：public（公开）、private（私有，默认）、protected（子类可见）、internal（程序集内）。用 this 指代当前对象。',
            '对象是类的实例。C# 用 new 创建对象，由 CLR 垃圾回收自动管理内存，无需手动 delete。只读字段用 readonly，静态成员用 static 属于类型本身。'
          ],
          code: `class Person {\n    private string _name = "";\n    public string Name {          // 属性\n        get => _name;\n        set => _name = value ?? "匿名";\n    }\n    public int Age { get; set; }  // 自动属性\n\n    public Person(string name, int age) {\n        Name = name; Age = age;\n    }\n    public void Introduce() =>\n        Console.WriteLine($"{Name}今年{Age}岁");\n}\n\nvar p = new Person("小明", 20);\np.Introduce();`,
          codeCaption: '类、属性与构造方法',
          keyPoints: [
            'class 定义类，构造方法与类同名，new 创建实例。',
            '属性用 get/set 封装字段，自动属性 { get; set; } 简洁。',
            '访问修饰符 public/private/protected/internal。',
            'CLR 垃圾回收自动管理内存，无需手动释放。'
          ]
        },
        {
          title: '第 6 章 · 继承、接口与多态',
          body: [
            '继承用冒号：class Dog : Animal。子类继承父类 public/protected 成员，可重写虚方法（父类 virtual，子类 override）。base 调用父类构造或方法。C# 只支持单继承。',
            '接口定义行为规范：interface IFlyable { void Fly(); }，类用 : IFlyable 实现，可实现多个接口。接口可含默认实现（C# 8+）。抽象类和接口的选择：强调"是什么"用抽象类，强调"能做什么"用接口。',
            '多态指同一调用根据实际对象执行不同实现。虚方法重写实现运行时多态。new 关键字可隐藏成员（不推荐滥用）。object 是所有类型的基类，ToString() 可重写。'
          ],
          code: `interface IFlyable { void Fly(); }\n\nabstract class Animal {\n    public string Name;\n    protected Animal(string name) { Name = name; }\n    public abstract void Speak();\n}\n\nclass Bird : Animal, IFlyable {\n    public Bird(string name) : base(name) { }\n    public override void Speak() => Console.WriteLine($"{Name}：啾啾");\n    public void Fly() => Console.WriteLine($"{Name}在飞");\n}\n\nIFlyable b = new Bird("小鸟");\nb.Fly();`,
          codeCaption: '继承、接口与重写',
          keyPoints: [
            'class D : B 继承，virtual/override 重写虚方法，base 调父类。',
            'interface 定义行为，可实现多个接口。',
            '单继承，但接口可多实现。',
            '多态：同一调用按对象实际类型执行不同实现。'
          ]
        },
        {
          title: '第 7 章 · 数组、集合与泛型',
          body: [
            '数组定长：int[] nums = {1,2,3}; 或 new int[5]。长度 Length，索引从 0 开始。多维数组 int[,] 和锯齿数组 int[][] 都支持。',
            '泛型集合更常用：List<T>（动态数组）、Dictionary<TKey,TValue>（键值对）、HashSet<T>（去重）、Queue<T>、Stack<T>。用 System.Collections.Generic 命名空间。',
            '泛型让代码类型安全且免装箱：List<int> 只能存 int。var 常与集合配合。LINQ 为集合提供丰富的查询方法（下一章）。初始化器 new List<int>{1,2,3} 简洁直观。'
          ],
          code: `using System.Collections.Generic;\n\nint[] arr = { 3, 1, 2 };\nConsole.WriteLine(arr.Length);\n\nvar list = new List<int> { 1, 2, 3 };\nlist.Add(4);\nConsole.WriteLine(string.Join(", ", list));\n\nvar scores = new Dictionary<string, int> {\n    ["小明"] = 90, ["小红"] = 95\n};\nConsole.WriteLine(scores["小明"]);\n\nvar unique = new HashSet<int> { 1, 2, 2, 3 };\nConsole.WriteLine(unique.Count);  // 3`,
          codeCaption: '数组与泛型集合',
          keyPoints: [
            '数组定长，Length 取长度，支持多维与锯齿数组。',
            'List<T>/Dictionary<K,V>/HashSet<T> 是常用泛型集合。',
            '泛型类型安全、免装箱，用初始化器简洁创建。',
            'string.Join 拼接序列，命名空间 System.Collections.Generic。'
          ]
        },
        {
          title: '第 8 章 · 委托、事件与 Lambda',
          body: [
            '委托（delegate）是类型安全的函数指针，可把方法当值传递：delegate int Calc(int a, int b)。C# 用委托实现回调，是事件与 LINQ 的基础。',
            '事件（event）基于委托，是发布/订阅模式：发布者定义 event，订阅者用 += 注册处理函数，用 -= 取消。GUI 按钮点击等场景大量使用事件。',
            'Lambda 表达式 (x) => x * x 是匿名函数的简洁写法，可赋值给委托或表达式树。内置委托 Func<T,R>（有返回）、Action<T>（无返回）、Predicate<T>（返回 bool）。Lambda 是 LINQ 的核心。'
          ],
          code: `// 内置委托\nFunc<int, int> square = x => x * x;\nAction<string> print = msg => Console.WriteLine(msg);\nPredicate<int> isEven = n => n % 2 == 0;\nConsole.WriteLine(square(5));\nprint("Lambda 你好");\n\n// 事件\nclass Button {\n    public event EventHandler? Clicked;\n    public void Press() => Clicked?.Invoke(this, EventArgs.Empty);\n}\nvar btn = new Button();\nbtn.Clicked += (s, e) => Console.WriteLine("按钮被点击");\nbtn.Press();`,
          codeCaption: '委托、Lambda 与事件',
          keyPoints: [
            '委托是类型安全的函数引用，可传递方法。',
            '事件基于委托，+= 订阅、-= 取消，用于发布订阅。',
            'Lambda (x) => 表达式 是匿名函数简洁写法。',
            '内置委托 Func/Action/Predicate，Lambda 是 LINQ 基础。'
          ]
        },
        {
          title: '第 9 章 · LINQ',
          body: [
            'LINQ（Language Integrated Query，语言集成查询）是 C# 3.0 的杀手级特性，把查询能力直接嵌入语言。可用类似 SQL 的查询语法，也可用链式方法语法。',
            '查询语法：from x in list where ... orderby ... select ...。方法语法：list.Where(...).OrderBy(...).Select(...)。两者等价，编译后都是扩展方法调用。',
            '常用操作符：Where（过滤）、Select（投影）、OrderBy（排序）、GroupBy（分组）、Join（连接）、Aggregate（聚合）、First/Single、Any/All、Sum/Count。LINQ 是惰性求值的——查询在枚举时才执行。'
          ],
          code: `using System.Linq;\n\nvar nums = new[] { 5, 2, 9, 1, 6, 3 };\n\n// 方法语法\nvar evens = nums.Where(n => n % 2 == 0)\n                .OrderBy(n => n)\n                .Select(n => n * n);\nConsole.WriteLine(string.Join(", ", evens));  // 4, 16, 36\n\n// 查询语法\nvar result = from n in nums\n             where n > 2\n             orderby n descending\n             select n;\nConsole.WriteLine(result.Count());\nConsole.WriteLine(nums.Sum());`,
          codeCaption: 'LINQ 方法语法与查询语法',
          keyPoints: [
            'LINQ 把查询嵌入语言，方法语法与查询语法等价。',
            '常用：Where/Select/OrderBy/GroupBy/Join/Aggregate。',
            '基于扩展方法与 Lambda，配合 IEnumerable<T>。',
            '惰性求值：枚举时才真正执行查询。'
          ],
          note: 'LINQ 自 C# 3.0（2007）引入，是 C# 最具辨识度的特性。'
        },
        {
          title: '第 10 章 · 异常处理',
          body: [
            'C# 用 try/catch/finally 处理异常。可能出错的代码放 try，catch 捕获特定异常（可多个，从具体到一般），finally 无论是否出错都执行，用于释放资源。',
            '所有异常继承自 System.Exception。常见：NullReferenceException、ArgumentException、InvalidOperationException、DivideByZeroException。用 throw 主动抛出异常。',
            'using 语句（using var）能自动释放实现了 IDisposable 的资源，比 try/finally 简洁。自定义异常继承 Exception。不要吞掉异常——至少记录日志或包装后重新抛出。'
          ],
          code: `try {\n    int result = 10 / int.Parse("0");\n} catch (DivideByZeroException ex) {\n    Console.WriteLine("除数不能为0：" + ex.Message);\n} catch (Exception ex) {\n    Console.WriteLine("其他错误：" + ex.Message);\n} finally {\n    Console.WriteLine("清理完毕");\n}\n\n// throw 抛出异常\nif (age < 0) throw new ArgumentException("年龄不能为负");\n\n// using 自动释放资源\nusing var reader = new StreamReader("data.txt");\nConsole.WriteLine(reader.ReadToEnd());`,
          codeCaption: 'try/catch/finally 与 using',
          keyPoints: [
            'try/catch 捕获，finally 必定执行。',
            'catch 从具体到一般，所有异常继承 Exception。',
            'throw 主动抛出，自定义异常继承 Exception。',
            'using var 自动释放 IDisposable 资源。'
          ]
        },
        {
          title: '第 11 章 · 异步编程 async/await',
          body: [
            'C# 5.0 引入 async/await，用同步写法表达异步流程。async 方法返回 Task（无返回值）或 Task<T>（有返回值），await 异步等待不阻塞线程。',
            'await 挂起当前方法，把控制权交还调用方，任务完成后从挂起点继续。相比传统回调，代码逻辑线性清晰。Task.WhenAll 并发等待多个任务。',
            '异步适合 I/O 密集场景（网络请求、文件读写）——等待期间线程可被复用。CPU 密集场景用 Task.Run 放到线程池。注意：异步方法命名以 Async 结尾是约定；避免 async void（除事件处理）。'
          ],
          code: `async Task<string> FetchAsync(int id) {\n    await Task.Delay(500);          // 模拟异步 I/O\n    return $"数据 {id}";\n}\n\nasync Task RunAsync() {\n    Console.WriteLine("开始");\n    string data = await FetchAsync(1);\n    Console.WriteLine(data);\n\n    // 并发执行多个任务\n    var tasks = new[] { FetchAsync(2), FetchAsync(3) };\n    var results = await Task.WhenAll(tasks);\n    Console.WriteLine(string.Join(", ", results));\n}\n\nawait RunAsync();  // 顶级语句中可 await`,
          codeCaption: 'async/await 与 Task.WhenAll',
          keyPoints: [
            'async 方法返回 Task/Task<T>，await 非阻塞等待。',
            'Task.WhenAll 并发等待多个任务。',
            '适合 I/O 密集，CPU 密集用 Task.Run。',
            '方法名以 Async 结尾，避免 async void。'
          ],
          note: 'async/await 自 C# 5.0（2012）引入。'
        },
        {
          title: '第 12 章 · 现代 C# 特性',
          body: [
            'C# 6 的null条件运算符 ?.、字符串插值 $""、nameof、表达式主体成员让代码简洁。C# 7 的模式匹配、元组 (int, string)、out var 增强表达力。',
            'C# 8 的可空引用类型（启用后编译期检查 null）、switch 表达式、using 声明、范围与索引 ^1/.. 提升安全性。C# 9 的 record 记录类一行定义不可变数据，init 访问器只允许初始化时赋值。',
            'C# 10 的全局 using、文件作用域命名空间；C# 11 的原始字符串字面量 """、required 成员；C# 12 的主构造函数、集合表达式 []。C# 保持每年一版的快速演进。'
          ],
          code: `// record 记录类（C# 9+）\nrecord Point(int X, int Y);\nvar p = new Point(3, 4);\nConsole.WriteLine(p);            // Point { X = 3, Y = 4 }\nvar p2 = p with { X = 10 };      // with 表达式创建副本\n\n// 模式匹配 + 元组\nobject obj = 42;\nstring desc = obj switch {\n    int n when n > 0 => $"正整数 {n}",\n    string s => $"字符串 {s}",\n    _ => "其他"\n};\nConsole.WriteLine(desc);\n\n// 原始字符串字面量（C# 11+）\nvar json = """{"name": "test"}""";`,
          codeCaption: 'record、模式匹配与原始字符串',
          keyPoints: [
            'record 定义不可变数据类，with 表达式创建副本。',
            '模式匹配 switch + when 条件，元组简化多值返回。',
            '可空引用类型编译期检查 null，范围索引 ^/..。',
            'C# 每年一版：6→14 持续增加生产力特性。'
          ]
        },
        {
          title: '第 13 章 · 文件 IO 与序列化',
          body: [
            'System.IO 命名空间提供文件操作：File.ReadAllText/WriteAllText 一次读写，File.ReadAllLines 读所有行。Path.Combine 拼接路径，Directory 操作目录。',
            'StreamReader/StreamWriter 逐行处理大文件，配合 using 自动关闭。FileStream 处理二进制。编码建议 UTF-8。',
            'JSON 序列化用 System.Text.Json（.NET Core 3+ 内置，高性能）：JsonSerializer.Serialize 对象转 JSON，Deserialize<T> JSON 转对象。旧项目可能用 Newtonsoft.Json。'
          ],
          code: `using System.IO;\nusing System.Text.Json;\n\n// 文件读写\nFile.WriteAllText("demo.txt", "你好，C#！", System.Text.Encoding.UTF8);\nstring text = File.ReadAllText("demo.txt");\nConsole.WriteLine(text);\n\n// 逐行读取\nforeach (var line in File.ReadLines("demo.txt"))\n    Console.WriteLine(line);\n\n// JSON 序列化\nrecord User(string Name, int Age);\nvar json = JsonSerializer.Serialize(new User("小明", 25));\nConsole.WriteLine(json);\nvar user = JsonSerializer.Deserialize<User>(json);\nConsole.WriteLine(user?.Name);`,
          codeCaption: '文件读写与 JSON 序列化',
          keyPoints: [
            'File.ReadAllText/WriteAllText 一次读写，ReadLines 逐行。',
            'Path.Combine 拼路径，Directory 操作目录。',
            'StreamReader/Writer 处理大文件，配合 using。',
            'System.Text.Json 高性能序列化，Serialize/Deserialize。'
          ]
        },
        {
          title: '第 14 章 · 综合实践与下一步',
          body: [
            '至此你已掌握 C# 核心知识体系：基础语法 → 面向对象 → 集合泛型 → 委托事件 → LINQ → 异常 → 异步 → 现代特性 → IO。这是 .NET 开发的坚实基础。',
            '接下来按方向深入：Web 后端用 ASP.NET Core（Minimal API / MVC）、桌面用 WPF/WinForms/MAUI、游戏用 Unity、数据用 EF Core（ORM）。做一个真实项目巩固——比如一个待办 API、一个记账本或一个小游戏。',
            'C# 生态成熟、工具链优秀（Visual Studio / Rider）。想深入可研究：依赖注入、表达式树、反射、性能调优、.NET 运行时原理。也可看看本站影响 C# 的 C、C++、Java，以及 C# 影响的 TypeScript。编程能力终究靠不断写代码与解决问题。'
          ],
          code: `// ASP.NET Core Minimal API 示例\nvar builder = WebApplication.CreateBuilder(args);\nvar app = builder.Build();\n\napp.MapGet("/hello", (string name = "World") =>\n    Results.Ok(new { message = $"Hello, {name}!" }));\n\napp.MapPost("/echo", (Todo item) => Results.Ok(item));\n\napp.Run();\n\nrecord Todo(int Id, string Title, bool Done);\n\n/* dotnet new web -n MyApi\n   项目模板自动生成 Program.cs */`,
          codeCaption: 'ASP.NET Core 小示例',
          keyPoints: [
            '核心：语法 → OOP → 集合泛型 → 委托 → LINQ → 异步 → 现代特性。',
            '方向：ASP.NET Core（Web）、WPF/MAUI（桌面）、Unity（游戏）。',
            'EF Core 做 ORM，依赖注入是 .NET 核心模式。',
            '通过真实项目巩固，善用 Visual Studio/Rider。'
          ]
        }
      ]
    }
  ]
});
