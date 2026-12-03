/* Dart · 语言档案（已校准）
   依据：Dart 官方时间线、Wikipedia、Dart 语言演进公告
   关键事实：2011 年 Google 公布 Dart（Lars Bak 等主导）；
   2013 年 Dart 1.0；2015 年 Dart 2.0 转向；
   2018 年 Flutter 发布带动 Dart 复兴；2021 年 Dart 2.12 空安全；
   2023 年 Dart 3.0 引入 Records 与 Patterns。*/
LANG_REGISTRY.push({
  id: "dart",
  name: "Dart",
  zhName: "Dart 语言",
  born: 2011,
  creator: "Google（Lars Bak 等）",
  color: "#0175c2",
  paradigm: "面向对象 / 跨平台 / JIT 与 AOT",
  tagline: "从 Web 实验到 Flutter 基石，一门兼具开发效率与原生性能现代语言。",
  flagship: false,

  rings: [
    {
      year: 2011,
      version: "Dart 公布",
      title: "正式亮相",
      desc: "Google 公布 Dart 语言，由 Lars Bak 等人主导设计，目标是打造一门结构清晰、可编译为高效代码、能替代 JavaScript 的 Web 编程语言。"
    },
    {
      year: 2013,
      version: "Dart 1.0",
      title: "首个稳定版",
      desc: "Dart 1.0 发布，语言与核心库趋于稳定，配套推出 dart2js 编译器与编辑器工具，开发者可以真正用它编写并发布 Web 应用。"
    },
    {
      year: 2015,
      version: "Dart 2.0 转向",
      title: "战略重塑",
      desc: "Google 宣布对 Dart 进行重大转向：弱化直接取代 JavaScript 的目标，转而强调类型安全与编译到多端，为后来的 Flutter 崛起埋下伏笔。"
    },
    {
      year: 2018,
      version: "Flutter 发布",
      title: "复兴与爆发",
      desc: "Flutter 框架发布，以 Dart 为开发语言，一套代码同时构建 iOS 与 Android 原生界面。热重载与优异性能让 Dart 人气迅速攀升。"
    },
    {
      year: 2021,
      version: "Dart 2.12",
      title: "空安全落地",
      desc: "Dart 2.12 带来稳定的空安全（null safety），类型系统默认非空，从根源上减少空引用崩溃，大幅提升大型应用的可靠性。"
    },
    {
      year: 2023,
      version: "Dart 3.0",
      title: "记录与模式",
      desc: "Dart 3.0 引入记录类型（Records）、模式匹配（Patterns）与增强的枚举，语言表达力再上台阶，并强制要求空安全。"
    },
    {
      year: 2024,
      version: "Dart 3.x",
      title: "持续演进",
      desc: "Dart 3 系列持续迭代，改进宏系统、Web 与原生互操作，并强化对 WebAssembly 等新目标的编译支持，生态稳步扩张。"
    }
  ],

  influencedBy: ["java", "cpp", "javascript", "kotlin"],
  influences: ["kotlin", "swift"],

  tutorials: [
    {
      id: "dart-zero",
      title: "Dart 零基础完整教程",
      desc: "从变量与函数到类、泛型、异步与 Flutter 生态，用系统化的路径掌握这门支撑跨平台开发的现代语言。",
      level: "系统课程",
      chapters: [
        {
          title: "第 1 章 · 认识 Dart",
          body: [
            "Dart 是 Google 于 2011 年公布的开源编程语言，由 Lars Bak 等人主导设计，目标是成为 Web 与移动应用开发的通用语言。它采用类 C 语法、面向对象模型和可选类型，学习曲线平缓，熟悉 Java 或 JavaScript 的开发者能快速上手。",
            "Dart 最初试图直接挑战 JavaScript，但真正让它走向大众的是 2018 年发布的 Flutter 框架。Flutter 用 Dart 同时构建 iOS 与 Android 原生界面，一套代码多端运行，让 Dart 从边缘语言跃升为主流选择，生态随之迅速壮大。",
            "Dart 兼具即时编译（JIT）与提前编译（AOT）：开发时用 JIT 支持热重载，快速迭代；发布时用 AOT 编译为原生机器码，性能稳定。语言本身持续现代化，2021 年加入空安全，2023 年的 Dart 3 引入记录类型与模式匹配。"
          ],
          codeCaption: "本章为概念介绍，无需运行代码",
          keyPoints: [
            "2011 年由 Google 公布，Lars Bak 等人是核心设计者。",
            "2018 年 Flutter 的发布让 Dart 真正走向主流。",
            "JIT 支持热重载，AOT 提供稳定的原生性能。",
            "2021 年空安全、2023 年记录与模式匹配是重要里程碑。"
          ],
          note: "先建立整体认知，下一章开始动手写第一行代码。"
        },
        {
          title: "第 2 章 · 环境与第一个程序",
          body: [
            "学习 Dart 最快捷的方式是安装 Dart SDK，它自带 dart 命令行工具与编译器。安装完成后在终端输入 dart --version 验证。编辑器推荐 VS Code 配合 Dart 与 Flutter 插件，能获得语法高亮、补全与调试支持。",
            "Dart 程序的入口是 main 函数，用 void main() 定义。输出使用 print 函数，它把内容打印到控制台。每条语句以分号结尾，代码块用花括号包裹。注释支持双斜杠单行注释与斜杠星号多行注释。",
            "运行方式有两种：dart run 文件.dart 直接解释执行，适合开发调试；dart compile exe 文件.dart 编译成可执行文件，适合发布。两种方式的运行结果一致，但性能与启动速度不同。"
          ],
          code: `void main() {
  print("Hello, LangRings!");
  print("1 + 2 = " + (1 + 2).toString());
  // 上面的写法也可改用字符串插值，见第 5 章
}

// 运行：dart run hello.dart
// 编译：dart compile exe hello.dart -o hello`,
          codeCaption: "第一个 Dart 程序",
          keyPoints: [
            "安装 Dart SDK 后可用 dart --version 验证环境。",
            "程序入口是 void main()，输出用 print()。",
            "语句以分号结尾，双斜杠开始单行注释。",
            "dart run 用于开发，dart compile exe 用于发布。"
          ]
        },
        {
          title: "第 3 章 · 变量与基本类型",
          body: [
            "Dart 是强类型语言，每个变量都有类型。常用基本类型包括 int（整数）、double（双精度浮点）、num（数字父类）、String（字符串）与 bool（布尔）。声明变量时写类型加变量名，也可以用 var 让编译器自动推断类型。",
            "final 与 const 都用于声明不可重新赋值的变量。final 在首次使用时初始化，值运行时确定；const 是编译期常量，必须在声明时赋值且内容必须能在编译期算出。合理区分两者是写出高效 Dart 代码的基本功。",
            "从 Dart 2.12 起类型系统默认非空，变量必须初始化才能使用。如果确实需要表达可空，就在类型后加问号，例如 String?。dynamic 与 Object? 能容纳任意值，但会放弃静态检查，应谨慎使用。"
          ],
          code: `void main() {
  int age = 30;
  double height = 1.75;
  String name = "Dart";
  bool isFun = true;
  var city = "北京";          // 推断为 String
  dynamic anything = 42;      // 动态类型，慎用

  print(name);
  print(age + 10);
  print(height);
  print(isFun ? "好玩" : "一般");
  print(city);

  const double pi = 3.14159;
  final DateTime now = DateTime.now();
  print(pi);
  print(now);
}`,
          codeCaption: "变量声明与基本类型",
          keyPoints: [
            "基本类型有 int、double、num、String 与 bool。",
            "var 自动推断类型；final 运行时赋值，const 是编译期常量。",
            "默认非空，可空类型写作 String? 并需初始化。",
            "dynamic 放弃静态检查，只在确实需要时使用。"
          ]
        },
        {
          title: "第 4 章 · 运算符与表达式",
          body: [
            "Dart 的算术运算符包括加、减、乘、除、取余与整除。普通除法斜杠的结果一定是 double，即使两数能整除；整除用双斜杠加波浪线的运算符，结果是 int。理解这一点能避免许多类型不匹配的问题。",
            "比较运算符用于判断大小与相等，逻辑运算符与、或、非用于组合布尔表达式。Dart 用两个等号判断值相等，字符串与集合都能按内容比较。赋值运算符还可与算术运算结合，形成简写形式。",
            "条件运算符由问号与冒号组成，能在一行内完成二选一。空感知运算符双问号在左侧为 null 时返回右侧值，问号点则只在对象非空时访问成员。这些运算符与空安全配合，能写出简洁又安全的代码。"
          ],
          code: `void main() {
  int a = 7;
  int b = 3;
  print(a + b);        // 10
  print(a / b);        // 2.3333... 结果是 double
  print(a ~/ b);       // 2 整除
  print(a % b);        // 1 取余

  print(a > b && b > 0);
  print(a == 7 ? "等于 7" : "不等于 7");

  String? nickname;
  print(nickname ?? "默认昵称");
  print(nickname?.length ?? -1);

  int count = 0;
  count += 5;
  print(count);
}`,
          codeCaption: "运算符与表达式示例",
          keyPoints: [
            "普通除法斜杠返回 double，整除用特殊运算符。",
            "两个等号比较值相等，逻辑运算用与、或、非组合。",
            "条件运算符用问号与冒号完成二选一。",
            "双问号提供默认值，问号点实现安全访问。"
          ]
        },
        {
          title: "第 5 章 · 字符串与插值",
          body: [
            "Dart 的字符串既可用双引号也可用单引号包裹，两者功能相同，选择其一保持一致即可。字符串可以拼接，也能用反斜杠转义特殊字符。三引号能定义跨多行的字符串，适合写大段文本或模板。",
            "字符串插值是把表达式的值嵌入文本，写法是美元符号后接变量名，复杂表达式则用美元符号加花括号包裹。插值让字符串构造变得直观，是 Dart 日常开发中最常用的特性之一。",
            "字符串提供丰富的方法，例如获取长度、去除首尾空白、大小写转换、分隔与替换。原始字符串在前加字母 r，忽略转义字符，常用于写正则表达式与路径。"
          ],
          code: `void main() {
  String name = "LangRings";
  String greet = "你好, " + name;
  String line = "1 + 2 = \${1 + 2}";
  String multi = """
第一行
第二行
""";
  String raw = r"C:\\Users\\test";

  print(greet);
  print(line);
  print("长度: \${greet.length}");
  print(multi.trim());
  print(raw);
  print("a,b,c".split(","));
}`,
          codeCaption: "字符串定义、插值与常用方法",
          keyPoints: [
            "单双引号都可用于字符串，三引号定义多行文本。",
            "美元符号加变量名实现插值，复杂表达式用花括号。",
            "length、trim、split 等是常用字符串方法。",
            "原始字符串加字母 r 前缀，忽略转义。"
          ]
        },
        {
          title: "第 6 章 · 控制流语句",
          body: [
            "顺序、分支与循环构成程序的基本结构。if 语句根据条件选择分支，可配合 else if 与 else 处理多种情况。switch 语句适合对离散值做多路选择，每个 case 通常以 break 结束，default 处理未匹配的情况。",
            "循环有 for、while 与 do while 三种。for 适合已知次数的计数循环；while 先判断条件再执行；do while 至少执行一次再判断。循环体内可用 break 提前退出，用 continue 跳过本次。",
            "for in 循环能直接遍历可迭代对象的每个元素，写起来比下标循环更简洁。编写循环时要确保条件最终会变化，避免死循环；同时留意循环变量的作用范围。"
          ],
          code: `void main() {
  int score = 85;
  if (score >= 90) {
    print("优秀");
  } else if (score >= 60) {
    print("及格");
  } else {
    print("不及格");
  }

  for (var i = 1; i <= 5; i++) {
    print("i = " + i.toString());
  }

  var i = 0;
  while (i < 3) {
    print("while " + i.toString());
    i++;
  }

  for (var n in [10, 20, 30]) {
    if (n == 20) continue;
    print("遍历: " + n.toString());
  }

  switch (score ~/ 10) {
    case 9:
    case 10:
      print("A");
      break;
    default:
      print("其他");
  }
}`,
          codeCaption: "分支与循环结构",
          keyPoints: [
            "if/else if/else 处理多分支，switch 适合离散值选择。",
            "for、while、do while 是三种基本循环。",
            "break 退出循环，continue 跳过本次迭代。",
            "for in 直接遍历可迭代对象的元素。"
          ]
        },
        {
          title: "第 7 章 · 函数",
          body: [
            "函数用返回类型、函数名与参数列表定义，函数体写在花括号内。只有单个表达式的函数可用箭头语法简写，省略花括号与 return。main 函数就是程序入口，它也可接收命令行参数。",
            "Dart 支持两种可选参数：命名参数用花括号包裹，调用时用参数名冒号传值，可指定默认值；位置参数用方括号包裹，按顺序传入。参数是函数与外部世界交互的接口，合理设计能让调用更清晰。",
            "函数是一等公民，可以赋值给变量、作为参数传递或作为返回值。匿名函数称为闭包，能捕获外部作用域的变量。理解闭包是掌握回调与异步编程的重要前提。"
          ],
          code: `int add(int a, int b) => a + b;

void greet(String name, {String prefix = "你好"}) {
  print(prefix + ", " + name);
}

void describe(String name, [int? age]) {
  if (age == null) {
    print(name);
  } else {
    print(name + " 今年 " + age.toString() + " 岁");
  }
}

void main() {
  print(add(3, 4));
  greet("小明", prefix: "早上好");
  describe("小红", 18);

  var square = (int x) => x * x;
  print(square(5));
}`,
          codeCaption: "函数定义、可选参数与闭包",
          keyPoints: [
            "单表达式函数可用箭头语法简写。",
            "命名参数用花括号并可设默认值，位置参数用方括号。",
            "函数是一等公民，可赋值、传递与返回。",
            "匿名函数即闭包，能捕获外部变量。"
          ]
        },
        {
          title: "第 8 章 · 列表、集合与映射",
          body: [
            "集合类型是组织数据的核心工具。List 是有序列表，用方括号字面量创建，通过下标访问元素，下标从零开始。Set 是无序且不重复的集合，用花括号创建，适合去重与集合运算。Map 是键值对映射，同样用花括号但需写出键值。",
            "列表与集合都支持增删元素、查询长度与判断是否包含某值。映射通过键读写值，可用 forEach 遍历所有键值对，也可用 containsKey 判断键是否存在。泛型参数让集合元素类型明确，获得静态检查保护。",
            "Dart 的集合支持函数式风格操作：map 把每个元素映射为新值，where 按条件过滤，reduce 或 fold 把元素归约为单个结果。这些方法返回一个新的可迭代对象，链式调用能写出清晰的数据处理流程。"
          ],
          code: `void main() {
  List<int> nums = [1, 2, 3, 4, 5];
  nums.add(6);
  print(nums);
  print(nums[0]);
  print(nums.length);
  print(nums.map((n) => n * n).toList());

  Set<String> tags = {"Dart", "Flutter", "Dart"};
  print(tags);   // 重复元素被去除

  Map<String, int> scores = {"Alice": 90, "Bob": 80};
  scores["Carol"] = 95;
  print(scores["Alice"]);
  print(scores.containsKey("Bob"));
  scores.forEach((k, v) => print(k + ": " + v.toString()));

  var total = nums.reduce((a, b) => a + b);
  print("总和: " + total.toString());
}`,
          codeCaption: "List、Set 与 Map 的使用",
          keyPoints: [
            "List 有序可下标访问，Set 去重，Map 存储键值对。",
            "泛型参数明确元素类型，提供静态检查。",
            "map、where、reduce 支持函数式数据处理。",
            "forEach 与 containsKey 是映射的常用方法。"
          ]
        },
        {
          title: "第 9 章 · 类与对象",
          body: [
            "Dart 是面向对象语言，类用 class 关键字定义，包含属性与方法。构造函数用于初始化对象，Dart 提供语法糖形式的构造：在参数列表中直接写 this.属性名，就能在声明参数的同时完成赋值，省去手写函数体。",
            "每个实例都有自己独立的属性，方法则被所有实例共享。用点号访问对象的属性与方法。toString 方法可重写，便于打印对象的可读描述；override 注解标明该函数重写了父类或接口成员，能帮助编译器检查。",
            "命名构造函数让一个对象能从多个角度被创建，例如用构造函数表达从 JSON 解析而来。常量构造函数配合 const 关键字可创建编译期常量对象，提升性能并保证不可变。"
          ],
          code: `class Person {
  String name;
  int age;

  Person(this.name, this.age);

  void introduce() {
    print("我是 " + name + ", 今年 " + age.toString() + " 岁");
  }

  @override
  String toString() => "Person(name: " + name + ", age: " + age.toString() + ")";
}

void main() {
  var p = Person("张三", 20);
  p.introduce();
  print(p);

  var q = Person("李四", 25);
  q.introduce();
}`,
          codeCaption: "类的定义、构造函数与对象",
          keyPoints: [
            "class 定义类，this.属性名 是构造函数语法糖。",
            "每个对象有独立属性，方法由实例共享。",
            "重写 toString 可获得可读的对象描述。",
            "命名构造函数支持从多种来源创建对象。"
          ]
        },
        {
          title: "第 10 章 · 继承、接口与混入",
          body: [
            "继承用 extends 关键字实现，子类获得父类的属性与方法，并可重写方法改变行为。重写时加 override 注解，既表明意图又让编译器校验签名一致。继承适合表达「是一种」的关系，例如狗是一种动物。",
            "Dart 没有单独的接口关键字，每个类都可作为接口被 implements 实现。实现接口时必须提供其所有成员。abstract 关键字定义抽象类，它不能被实例化，常用来声明一组必须由子类实现的方法契约。",
            "混入（mixin）用 mixin 定义、用 with 混入，是 Dart 复用代码的独特机制。它让一个类获得额外能力而不必纳入继承链，例如让鸭子既能叫又会游泳。合理使用混入可以避免深层继承带来的复杂性。"
          ],
          code: `abstract class Animal {
  void speak();
}

class Dog extends Animal {
  @override
  void speak() => print("汪汪");
}

mixin Swimmer {
  void swim() => print("会游泳");
}

class Duck extends Animal with Swimmer {
  @override
  void speak() => print("嘎嘎");
}

void main() {
  Dog().speak();
  var duck = Duck();
  duck.speak();
  duck.swim();
}`,
          codeCaption: "继承、抽象类与混入",
          keyPoints: [
            "extends 实现继承，override 注解标明重写。",
            "每个类都能作为接口，用 implements 实现。",
            "abstract 定义不能被实例化的抽象类。",
            "mixin 与 with 提供灵活的横向代码复用。"
          ]
        },
        {
          title: "第 11 章 · 空安全",
          body: [
            "空安全是 Dart 2.12 引入的重要特性。默认情况下类型不可为空，变量必须在使用前初始化，编译器会帮你发现漏掉初始化的情况。这从根源上消除了大量空引用错误，让程序更健壮。",
            "确实需要表达「可能没有值」时，在类型后加问号声明可空类型，例如 String?。访问可空变量前必须处理为空的情况，可用 if 判空后用，也可用双问号提供默认值，或用问号点做安全调用。",
            "流分析会自动提升类型：一个可空局部变量在被赋非空值后，编译器知道它此刻非空，允许直接调用成员。感叹号后缀可强制断言非空，但如果你判断错误就会抛异常，应谨慎使用。late 关键字则承诺变量稍后初始化。"
          ],
          code: `void main() {
  String? nickname;          // 可为 null
  print(nickname ?? "未设置");
  nickname = "小明";
  print(nickname.length);    // 流分析提升为非空

  String? maybe;
  print(maybe?.length ?? -1);

  late String lazyName;      // 延迟初始化
  lazyName = "延迟初始化的值";
  print(lazyName);
}`,
          codeCaption: "可空类型、流分析与延迟初始化",
          keyPoints: [
            "默认非空，变量使用前必须初始化。",
            "问号声明可空类型，双问号给默认值，问号点安全调用。",
            "流分析会提升已确认非空变量的类型。",
            "感叹号强制断言非空，late 承诺稍后初始化。"
          ]
        },
        {
          title: "第 12 章 · 泛型与异常处理",
          body: [
            "泛型把类型作为参数传递，让类、函数与接口能适配多种数据类型又保留静态检查。List<int> 只能装整数，List<String> 只能装字符串。定义泛型函数时在函数名后写尖括号包裹的类型参数，调用时编译器自动推断。",
            "异常用于处理程序运行时的意外情况。try 块包裹可能出错的代码，catch 捕获异常并处理，on 子句可针对特定异常类型，finally 无论是否出错都会执行，适合释放资源。",
            "Dart 的所有异常都是非检查型，不强制捕获。主动抛出异常用 throw 关键字。设计良好的代码应在边界处（如解析外部输入）做好异常处理，而不是用异常代替正常的流程控制。"
          ],
          code: `T first<T>(List<T> list) => list.first;

void main() {
  List<String> names = ["Alice", "Bob"];
  print(first(names));

  try {
    int value = int.parse("abc");
    print(value);
  } on FormatException catch (e) {
    print("格式错误: " + e.message);
  } catch (e) {
    print("其他错误: " + e.toString());
  } finally {
    print("清理工作完成");
  }

  try {
    throw StateError("故意抛出");
  } catch (e) {
    print("已捕获: " + e.toString());
  }
}`,
          codeCaption: "泛型函数与异常处理",
          keyPoints: [
            "泛型在尖括号中声明类型参数，保留静态检查。",
            "try/catch/on/finally 构成完整的异常处理结构。",
            "throw 主动抛出异常，finally 总会执行。",
            "在输入边界处理异常，不滥用异常控制流程。"
          ]
        },
        {
          title: "第 13 章 · Future 与异步编程",
          body: [
            "Dart 是单线程模型，耗时操作不能阻塞主线程。Future 表示一个尚未完成的计算结果，它会在未来某个时刻给出值或错误。异步函数用 async 标记，返回 Future；在其中用 await 等待另一个 Future 完成，代码写法像同步但不会阻塞。",
            "await 只能在 async 函数内使用，它会暂停当前函数、把控制权交还事件循环，等结果就绪后继续执行。主函数也可声明为 async，这让它能直接 await 异步结果，非常适合作为程序入口。",
            "多个互不依赖的异步任务可用 Future.wait 并发执行，显著缩短总耗时。Future.then 提供回调风格的写法，但 async/await 的可读性更好。处理网络请求、文件读写与定时器时，异步是必备技能。"
          ],
          code: `Future<int> fetchScore() async {
  await Future.delayed(Duration(seconds: 1));
  return 95;
}

void main() async {
  print("开始");
  int score = await fetchScore();
  print("分数: " + score.toString());

  var futures = [fetchScore(), fetchScore(), fetchScore()];
  var results = await Future.wait(futures);
  print("并发结果: " + results.toString());

  fetchScore().then((value) => print("回调得到: " + value.toString()));
  await Future.delayed(Duration(seconds: 1));
}`,
          codeCaption: "async、await 与 Future.wait",
          keyPoints: [
            "Future 表示未来的结果，async 函数返回 Future。",
            "await 暂停函数而不阻塞线程，只能在 async 中使用。",
            "Future.wait 并发执行多个独立任务。",
            "then 提供回调风格，async/await 可读性更佳。"
          ]
        },
        {
          title: "第 14 章 · Stream 异步流",
          body: [
            "Stream 是一连串异步产生的数据序列，与 Future 只给单个结果不同，Stream 能持续推送多个值。它广泛用于事件处理、文件分块读取与实时数据推送。监听 Stream 后，每个新数据都会触发回调。",
            "生成 Stream 有两种常见方式：用 StreamController 手动添加数据，或声明 async* 生成器函数，在其中用 yield 逐个产出值。async* 函数返回一个 Stream，写法上类似同步生成器但天然异步。",
            "消费 Stream 可用 listen 注册回调，也可用 await for 循环逐个接收，后者代码更像同步风格。listen 返回订阅对象，不再需要时可取消。理解 Stream 是掌握 Flutter 事件流与实时应用的关键。"
          ],
          code: `Stream<int> counter(int max) async* {
  for (var i = 1; i <= max; i++) {
    await Future.delayed(Duration(milliseconds: 100));
    yield i;
  }
}

void main() async {
  await for (var n in counter(3)) {
    print("收到: " + n.toString());
  }

  var subscription = counter(2).listen(
    (n) => print("监听: " + n.toString()),
    onDone: () => print("流结束"),
  );
  await Future.delayed(Duration(seconds: 1));
  await subscription.cancel();
}`,
          codeCaption: "async* 生成器与 Stream 消费",
          keyPoints: [
            "Stream 推送多个异步值，Future 只给单个结果。",
            "async* 配合 yield 定义异步生成器。",
            "listen 注册回调，await for 以同步风格消费。",
            "订阅可取消，避免资源泄漏。"
          ]
        },
        {
          title: "第 15 章 · 综合实战与学习路线",
          body: [
            "把前面的知识组合起来：定义一个任务类，用列表管理多条任务，用方法完成添加与标记，最后打印结果。这个小程序涵盖了类、集合、方法、插值与字符串拼接，是对基础阶段的完整回顾。",
            "Dart 的真正舞台是 Flutter。Flutter 提供丰富的组件库、热重载开发体验与跨平台构建能力，一份代码可产出 iOS、Android、Web 与桌面应用。掌握 Dart 基础后，下一步就是学习 Flutter 的组件与状态管理。",
            "进阶方向包括：理解并发与 Isolate、熟悉 package 生态与 pub 依赖管理、学习代码生成与序列化、关注 Dart 3 的记录与模式匹配。持续阅读官方文档与源码，是把语言用好的长期路径。"
          ],
          code: `class Task {
  String title;
  bool done = false;

  Task(this.title);

  @override
  String toString() {
    String mark = done ? "[x]" : "[ ]";
    return mark + " " + title;
  }
}

class TaskManager {
  final List<Task> _tasks = [];
  int get count => _tasks.length;

  void add(String title) => _tasks.add(Task(title));

  void complete(String title) {
    for (var t in _tasks) {
      if (t.title == title) t.done = true;
    }
  }

  void show() {
    for (var t in _tasks) print(t);
  }
}

void main() {
  var manager = TaskManager();
  manager.add("学习 Dart");
  manager.add("构建 Flutter 应用");
  manager.complete("学习 Dart");
  manager.show();
  print("任务数: \${manager.count}");
}`,
          codeCaption: "综合实战：简易任务管理器",
          keyPoints: [
            "综合运用类、集合、插值与字符串拼接。",
            "私有属性以下划线开头，getter 提供只读访问。",
            "Flutter 是 Dart 最重要的应用生态。",
            "进阶方向：Isolate、pub 生态与 Dart 3 新特性。"
          ]
        }
      ]
    }
  ]
});
