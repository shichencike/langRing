/* Rust · 语言档案（已校准）
   依据：Rust 官方发布史、Wikipedia、社区资料
   注意：Rust 1.0 于 2015-05-15 发布；Edition 2018 对应 1.31，Edition 2021 对应 1.56 */
LANG_REGISTRY.push({
  id: 'rust',
  name: 'Rust',
  zhName: 'Rust',
  born: 2010,
  creator: 'Graydon Hoare / Mozilla',
  color: '#dea584',
  paradigm: '系统 / 内存安全',
  tagline: '不靠垃圾回收也能保证内存安全。',
  flagship: false,

  rings: [
    {
      year: 2006,
      version: '个人项目',
      title: 'Graydon Hoare 的探索',
      desc: 'Rust 最初是 Mozilla 员工 Graydon Hoare 的个人项目，目标是设计一门安全、并发、实用的系统语言。'
    },
    {
      year: 2009,
      version: 'Mozilla 赞助',
      title: '进入官方视野',
      desc: 'Mozilla 开始赞助该项目，2010 年首次公开。编译器从 OCaml 重写为 Rust 自举（rustc），并以 LLVM 为后端。'
    },
    {
      year: 2015,
      version: 'Rust 1.0',
      title: '第一个稳定版',
      desc: '2015 年 5 月 15 日发布 1.0，开启 Rust 2015 Edition。所有权系统、借用检查器成为核心特色，承诺向后兼容。'
    },
    {
      year: 2018,
      version: 'Edition 2018',
      title: '生产力提升',
      desc: '对应 Rust 1.31，引入模块系统改进（2018 idioms）、? 运算符完善、const fn 等，开启三年一次的 Edition 节奏。'
    },
    {
      year: 2019,
      version: 'Rust 1.39',
      title: '异步编程',
      desc: 'async/await 正式稳定，配合 Future 与 Tokio 等运行时，使 Rust 成为高性能异步服务的重要选择。'
    },
    {
      year: 2021,
      version: 'Edition 2021',
      title: 'Rust 基金会',
      desc: '对应 Rust 1.56，改进闭包捕获、数组 IntoIterator 语义；同年 Rust 基金会成立，成员含 AWS、Google、微软、华为等。'
    },
    {
      year: 2024,
      version: '进入 Linux 内核',
      title: '系统级认可',
      desc: 'Rust 正式进入 Linux 内核主线，微软宣布在 Windows/Azure 中用 Rust 重写部分 C/C++ 代码，成为系统编程的重要力量。'
    }
  ],

  influencedBy: ['c', 'cpp', 'ml', 'haskell'],
  influences: [],

  tutorials: [
    {
      id: 'rust-zero',
      title: 'Rust 零基础完整教程',
      desc: '从第一行代码到所有权、借用、trait、泛型、错误处理与并发，循序渐进掌握 Rust 核心。学完可放心编写安全高效的系统级程序。',
      level: '系统课程',
      chapters: [
        {
          title: '第 1 章 · 认识 Rust',
          body: [
            'Rust 最初是 Mozilla 员工 Graydon Hoare 于 2006 年的个人项目，2009 年 Mozilla 开始赞助，2010 年首次公开。2015 年 5 月 15 日发布 1.0，开启 Rust 2015 Edition。',
            'Rust 的核心卖点是"不靠垃圾回收也能保证内存安全"。它通过所有权（ownership）和借用检查器（borrow checker）在编译期杜绝悬垂指针、双重释放、数据竞争等内存错误——无需 GC，也没有 C/C++ 手动管理的风险。',
            'Rust 兼具底层控制力与高级表达力，性能媲美 C++，安全性更高。2024 年 Rust 正式进入 Linux 内核主线，微软也在 Windows/Azure 中用 Rust 重写部分代码。本教程基于当前稳定版 Rust（Edition 2021）。'
          ],
          keyPoints: [
            'Rust 2006 年起源于 Graydon Hoare，2015 发布 1.0。',
            '所有权 + 借用检查器在编译期保证内存安全，无需 GC。',
            '性能媲美 C++，安全性更高，进入 Linux 内核。',
            '本教程基于 Edition 2021 与当前稳定版。'
          ]
        },
        {
          title: '第 2 章 · 搭建环境与第一个程序',
          body: [
            '用 rustup 安装 Rust（curl 脚本或官网），它管理 rustc（编译器）和 cargo（包管理器/构建工具）。用 rustc --version 和 cargo --version 验证。推荐 VS Code + rust-analyzer 插件。',
            'Cargo 是 Rust 的工程核心：cargo new hello 创建项目，cargo run 编译并运行，cargo build 只编译，cargo test 跑测试。项目结构是 Cargo.toml（配置）+ src/main.rs（源码）。',
            '新建项目后，src/main.rs 里有 fn main() { println!("..."); }。println! 是宏（末尾有 !），不是普通函数。Rust 语句以分号结尾，函数体用花括号。Cargo 会自动下载依赖、编译，第一次会慢一些。'
          ],
          code: `// src/main.rs\nfn main() {\n    println!("Hello, LangRings!");\n    println!("你好，世界！");\n}\n\n/* cargo new hello\n   cd hello\n   cargo run\n\n   也可单文件：rustc main.rs && ./main */`,
          codeCaption: '第一个 Rust 程序',
          keyPoints: [
            'rustup 安装，rustc 编译，cargo 管理项目。',
            'cargo new / run / build / test 是常用命令。',
            'fn main() 是入口，println! 是宏（带 !）。',
            '项目结构：Cargo.toml + src/main.rs。'
          ]
        },
        {
          title: '第 3 章 · 变量与数据类型',
          body: [
            '用 let 声明变量：let x = 5;。Rust 变量默认不可变——想重新赋值必须加 mut：let mut x = 5;。这是 Rust 安全设计的体现，鼓励不可变思维。',
            '类型可自动推断，也可显式标注：let x: i32 = 5;。类型分标量（整数 i32/u32/i64 等、浮点 f32/f64、bool、char）和复合（元组、数组）。i32 是默认整数类型，f64 是默认浮点。',
            '整数有有符号（i）和无符号（u）之分，位数有 8/16/32/64/128。超出范围会溢出（debug 模式panic）。字符 char 用单引号，是 Unicode 标量。const 定义常量（必须标注类型），static 定义静态变量。'
          ],
          code: `fn main() {\n    let x = 5;              // 默认 i32，不可变\n    let mut y = 10;         // 可变\n    y += 5;\n    let z: f64 = 3.14;      // 显式类型\n    let flag = true;\n    let c = '中';           // char（Unicode）\n\n    const MAX: u32 = 100;\n\n    println!("x={} y={} z={} flag={} c={}", x, y, z, flag, c);\n\n    let tuple = (1, 3.14, "hi");  // 元组\n    let (a, b, _) = tuple;        // 解构\n    println!("{} {}", a, b);\n}`,
          codeCaption: '变量、类型与元组',
          keyPoints: [
            'let 声明，默认不可变，加 mut 才能改。',
            '类型可推断，默认整数 i32、浮点 f64。',
            '整数分有符号 i / 无符号 u，char 是 Unicode。',
            'const/static 定义常量与静态变量，元组可解构。'
          ]
        },
        {
          title: '第 4 章 · 控制流',
          body: [
            'if 表达式：if 条件 { ... } else { ... }。Rust 的 if 是表达式，会返回值——各分支必须返回相同类型。条件必须是 bool，不会像 C 那样把非 0 当真。',
            '循环有三种：loop（无限循环，用 break 退出并可返回值）、while（条件循环）、for（遍历范围或集合）。for i in 0..5 遍历 0 到 4，0..=5 包含 5。',
            'match 是强大的模式匹配：match x { 1 => "...", 2 | 3 => "...", _ => "..." }。必须穷尽所有可能，_ 是兜底。match 也是表达式，可返回值。它比 if/else 链更适合多分支。'
          ],
          code: `fn main() {\n    let score = 85;\n    let grade = if score >= 90 { "A" }\n                else if score >= 60 { "B" }\n                else { "C" };  // if 是表达式\n    println!("等级：{}", grade);\n\n    for i in 0..3 { println!("第 {} 次", i + 1); }\n\n    let mut n = 3;\n    while n > 0 { n -= 1; }\n\n    let value = match score {\n        90..=100 => "优秀",\n        60..=89  => "及格",\n        _        => "不及格",\n    };\n    println!("{}", value);\n}`,
          codeCaption: 'if 表达式、循环与 match',
          keyPoints: [
            'if 是表达式可返回值，条件必须是 bool。',
            '循环：loop / while / for，0..5 不含 5，0..=5 含 5。',
            'match 模式匹配，必须穷尽，_ 兜底，也是表达式。',
            '范围模式 90..=100 很实用。'
          ]
        },
        {
          title: '第 5 章 · 所有权（核心）',
          body: [
            '所有权是 Rust 最独特、最重要的概念。三条规则：① 每个值都有一个所有者；② 同一时刻只有一个所有者；③ 所有者离开作用域，值被丢弃（Drop）。',
            '当把值赋给另一个变量时，所有权会"移动"（move）：let s2 = s1; 后 s1 失效，不能再使用。这避免了双重释放——因为只有一个有效所有者。想深拷贝用 clone()。',
            '对于 Copy 类型（如 i32、bool、char 等简单标量），赋值是拷贝而非移动，因为复制成本低。函数传参也会发生移动或拷贝：把 String 传给函数，所有权转移给函数，函数结束时被丢弃。理解所有权是掌握 Rust 的关键。'
          ],
          code: `fn main() {\n    let s1 = String::from("hello");\n    let s2 = s1;              // 所有权移动，s1 失效\n    println!("{}", s2);\n    // println!("{}", s1);    // 编译错误：s1 已移动\n\n    let s3 = s2.clone();      // 深拷贝\n    println!("{} {}", s2, s3);\n\n    let x = 5;\n    let y = x;                // i32 是 Copy，拷贝\n    println!("{} {}", x, y);  // 两个都可用\n\n    takes_ownership(s3);      // s3 所有权移入函数\n    // println!("{}", s3);    // 编译错误\n}\n\nfn takes_ownership(s: String) { println!("{}", s); }`,
          codeCaption: '所有权移动、clone 与 Copy',
          keyPoints: [
            '所有权三规则：一个所有者、同一时刻唯一、离开作用域释放。',
            '赋值/传参会移动所有权，原变量失效。',
            'clone() 深拷贝，Copy 类型自动拷贝。',
            '编译器在编译期检查，杜绝双重释放。'
          ],
          note: '所有权报错是 Rust 学习第一道坎，别慌——编译器错误信息很友好，多练几次就习惯了。'
        },
        {
          title: '第 6 章 · 借用与引用',
          body: [
            '如果每次传参都移动所有权，代码会很啰嗦。借用（borrow）允许你使用值而不取得所有权：用 & 创建引用。let len = calculate(&s); 把 s 借给函数，用完自动归还。',
            '借用分两种：不可变借用 &T（只读，默认）和可变借用 &mut T（可修改，需变量本身是 mut）。借用规则：同一时刻，要么有多个不可变借用，要么只有一个可变借用，二者不能同时存在。',
            '这条规则在编译期防止数据竞争——编译器保证不会有"一边读一边写"的情况。引用的作用域从创建到最后一次使用。悬垂引用（指向已释放数据）会被编译器直接拒绝。借用检查器是 Rust 安全性的核心功臣。'
          ],
          code: `fn main() {\n    let mut s = String::from("hello");\n    let len = calculate_length(&s);      // 不可变借用\n    println!("'{}' 长度 {}", s, len);\n\n    change(&mut s);                      // 可变借用\n    println!("{}", s);\n\n    // 错误示例（编译不过）：\n    // let r1 = &s;\n    // let r2 = &mut s;  // 不可变与可变借用冲突\n    // println!("{} {}", r1, r2);\n}\n\nfn calculate_length(s: &String) -> usize { s.len() }\nfn change(s: &mut String) { s.push_str(", world"); }`,
          codeCaption: '不可变借用与可变借用',
          keyPoints: [
            '&T 不可变借用，&mut T 可变借用，不取得所有权。',
            '规则：多个不可变 或 一个可变，二者不可同时。',
            '编译期防止数据竞争与悬垂引用。',
            '借用作用域到最后一次使用为止。'
          ]
        },
        {
          title: '第 7 章 · 结构体与方法',
          body: [
            '结构体 struct 把相关数据组合成自定义类型：struct User { username: String, active: bool }。用 User { username: ..., active: ... } 创建实例。字段默认私有（对模块外）。',
            '用 impl 块为结构体定义方法：impl User { fn info(&self) -> &str {...} }。第一个参数 &self 是实例引用（也可 &mut self 或 self）。方法通过 user.info() 调用。',
            '关联函数（不接收 self）用 User::new() 调用，常作构造器。Rust 没有继承，用组合和 trait 实现代码复用。结构体更新语法 .. 可从已有实例创建新实例：User { active: true, ..user1 }。'
          ],
          code: `struct Rectangle {\n    width: u32,\n    height: u32,\n}\n\nimpl Rectangle {\n    fn area(&self) -> u32 { self.width * self.height }\n\n    fn can_hold(&self, other: &Rectangle) -> bool {\n        self.width > other.width && self.height > other.height\n    }\n\n    fn square(size: u32) -> Self {  // 关联函数\n        Self { width: size, height: size }\n    }\n}\n\nfn main() {\n    let r = Rectangle { width: 30, height: 50 };\n    println!("面积 {}", r.area());\n    let s = Rectangle::square(10);\n    println!("能装下：{}", r.can_hold(&s));\n}`,
          codeCaption: '结构体、impl 方法与关联函数',
          keyPoints: [
            'struct 定义结构体，impl 块定义方法。',
            '方法第一个参数 &self / &mut self / self。',
            '关联函数无 self，用 Type::fn() 调用，常作构造器。',
            '无继承，用组合与 trait 复用代码。'
          ]
        },
        {
          title: '第 8 章 · 枚举与模式匹配',
          body: [
            '枚举 enum 描述"几种可能之一"：enum Direction { Up, Down, Left, Right }。枚举变体可携带数据，如 enum Message { Quit, Text(String), Move { x: i32, y: i32 } }——这比 C 的枚举强大得多。',
            '用 match 处理枚举，可解构变体内的数据：match msg { Message::Text(s) => ..., Message::Move{x,y} => ..., _ => ... }。匹配必须穷尽所有变体。',
            'Option<T> 是标准库枚举，表示"有值或没有"：Some(T) 或 None，替代其他语言的 null，从类型层面杜绝空指针错误。if let 是只关心一种模式的简写。还有 #[derive(Debug, PartialEq)] 可自动派生的 trait。'
          ],
          code: `#[derive(Debug)]\nenum Message {\n    Quit,\n    Text(String),\n    Move { x: i32, y: i32 },\n}\n\nfn main() {\n    let msg = Message::Text(String::from("你好"));\n    match msg {\n        Message::Quit => println!("退出"),\n        Message::Text(s) => println!("文本：{}", s),\n        Message::Move { x, y } => println!("移动到 ({}, {})", x, y),\n    }\n\n    let opt: Option<i32> = Some(5);\n    match opt {\n        Some(v) => println!("值：{}", v),\n        None => println!("无值"),\n    }\n    if let Some(v) = opt { println!("if let: {}", v); }\n}`,
          codeCaption: '枚举、解构与 Option',
          keyPoints: [
            'enum 变体可携带数据，比 C 枚举强大。',
            'match 解构变体，必须穷尽所有情况。',
            'Option<T> = Some/None，替代 null，杜绝空指针。',
            'if let 是单模式匹配的简写。'
          ]
        },
        {
          title: '第 9 章 · trait 与泛型',
          body: [
            'trait 定义行为契约（类似接口）：trait Summary { fn summarize(&self) -> String; }。类型实现 trait：impl Summary for Tweet { ... }。trait 可含默认实现。',
            '泛型让代码与具体类型解耦：fn largest<T: PartialOrd>(list: &[T]) -> &T。T: PartialOrd 是 trait 约束，表示 T 必须实现 PartialOrd（可比较）。结构体、枚举、方法都可用泛型。',
            'trait 作为参数有两种写法：impl Trait（简洁）或 dyn Trait（trait 对象，动态分发）。标准库大量使用 trait：Iterator、Display（println! 的 {}）、From/Into（类型转换）、Clone、Copy。理解 trait 是读懂 Rust 生态的关键。'
          ],
          code: `trait Summary {\n    fn summarize(&self) -> String;\n    fn author(&self) -> String { String::from("匿名") }  // 默认实现\n}\n\nstruct Article { title: String }\nimpl Summary for Article {\n    fn summarize(&self) -> String { self.title.clone() }\n}\n\nfn notify<T: Summary>(item: &T) {  // trait 约束\n    println!("{} by {}", item.summarize(), item.author());\n}\n\nfn largest<T: PartialOrd + Copy>(list: &[T]) -> T {\n    let mut max = list[0];\n    for &x in list { if x > max { max = x; } }\n    max\n}\n\nfn main() {\n    let a = Article { title: String::from("Rust 入门") };\n    notify(&a);\n    println!("最大：{}", largest(&[3, 1, 4, 1, 5]));\n}`,
          codeCaption: 'trait 定义与泛型约束',
          keyPoints: [
            'trait 定义行为契约，impl 为类型实现，可含默认方法。',
            '泛型 T: Trait 约束类型能力。',
            '标准库 trait：Iterator/Display/Clone/From 等。',
            'impl Trait 静态分发，dyn Trait 动态分发。'
          ]
        },
        {
          title: '第 10 章 · 错误处理',
          body: [
            'Rust 用 Result<T, E> 处理可恢复错误：Ok(value) 或 Err(error)。它是枚举，必须显式处理——用 match，或用 ? 运算符向上传播错误。? 只能在返回 Result 的函数里用。',
            '? 运算符大幅简化错误传播：let f = File::open("a.txt")?; 成功则取出值继续，失败则提前返回 Err。相比 Go 的 if err != nil，代码更简洁。',
            '不可恢复错误用 panic!，会导致程序终止。main 可返回 Result<(), Box<dyn Error>> 作为统一错误类型。自定义错误可实现 std::error::Error trait，或用 thiserror/anyhow 等库简化。Rust 的错误处理兼顾安全与表达力。'
          ],
          code: `use std::fs::File;\nuse std::io::Read;\n\n// ? 向上传播错误\nfn read_file(path: &str) -> Result<String, std::io::Error> {\n    let mut file = File::open(path)?;\n    let mut content = String::new();\n    file.read_to_string(&mut content)?;\n    Ok(content)\n}\n\nfn main() {\n    match read_file("hello.txt") {\n        Ok(text) => println!("内容：{}", text),\n        Err(e) => println!("读取失败：{}", e),\n    }\n\n    // unwrap：成功取值，失败 panic（仅用于确定不会错时）\n    let n: Result<i32, &str> = Ok(42);\n    println!("{}", n.unwrap());\n}`,
          codeCaption: 'Result、? 运算符与 unwrap',
          keyPoints: [
            'Result<T,E> = Ok/Err，必须显式处理。',
            '? 运算符传播错误，简化代码。',
            'panic! 用于不可恢复错误，unwrap 失败会 panic。',
            'main 可返回 Result 统一处理错误。'
          ]
        },
        {
          title: '第 11 章 · 集合与迭代器',
          body: [
            '常用集合：Vec<T>（动态数组）、String（UTF-8 字符串）、HashMap<K,V>（哈希映射）。Vec 用 vec![1,2,3] 或 Vec::new() 创建，push 追加，索引访问。',
            'String 与 &str 的区别：String 是可变、拥有所有权字符串，&str 是字符串切片（借用）。函数参数优先用 &str，更通用。HashMap 用 insert 插入、get 查询。',
            '迭代器（Iterator）是 Rust 函数式风格的核心。iter() 创建迭代器，配合 map/filter/collect 等适配器处理序列。迭代器是惰性的——直到 collect 等消费操作才执行。它零成本抽象，编译后效率等同手写循环。'
          ],
          code: `use std::collections::HashMap;\n\nfn main() {\n    let mut v = vec![1, 2, 3];\n    v.push(4);\n    println!("{:?}", v);\n\n    let mut scores = HashMap::new();\n    scores.insert("小明", 90);\n    scores.insert("小红", 95);\n    println!("{:?}", scores.get("小明"));\n\n    let nums = vec![1, 2, 3, 4, 5, 6];\n    let evens_squared: Vec<i32> = nums.iter()\n        .filter(|&&x| x % 2 == 0)\n        .map(|&x| x * x)\n        .collect();\n    println!("{:?}", evens_squared);  // [4, 16, 36]\n\n    let sum: i32 = nums.iter().sum();\n    println!("总和：{}", sum);\n}`,
          codeCaption: 'Vec、HashMap 与迭代器链',
          keyPoints: [
            'Vec 动态数组，String 拥有所有权，&str 是切片。',
            'HashMap 用 insert/get 操作键值。',
            '迭代器惰性求值，map/filter/collect 组合。',
            '迭代器零成本抽象，效率等同手写循环。'
          ]
        },
        {
          title: '第 12 章 · 并发编程',
          body: [
            'Rust 的并发以"安全"著称——借用检查器延伸到线程，编译期防止数据竞争。用 std::thread::spawn 创建线程，返回 JoinHandle，调用 join() 等待结束。',
            '线程间共享数据用 Arc<T>（原子引用计数，多线程共享所有权）配合 Mutex<T>（互斥锁，保证同时只有一个线程访问）。lock() 返回 Result，拿到锁守卫后访问数据。',
            '这种设计让"能编译通过的并发代码通常没有数据竞争"。通道（mpsc channel）是另一种通信方式：tx.send() 发送、rx.recv() 接收，体现"通过通信共享内存"的理念。相比 C 的裸线程，Rust 把并发安全提升到类型系统层面。'
          ],
          code: `use std::sync::{Arc, Mutex};\nuse std::thread;\n\nfn main() {\n    // 多个线程修改共享计数器\n    let counter = Arc::new(Mutex::new(0));\n    let mut handles = vec![];\n\n    for _ in 0..4 {\n        let c = Arc::clone(&counter);\n        let h = thread::spawn(move || {\n            let mut num = c.lock().unwrap();\n            *num += 1;\n        });\n        handles.push(h);\n    }\n    for h in handles { h.join().unwrap(); }\n    println!("计数：{}", *counter.lock().unwrap());  // 4\n\n    // 通道通信\n    let (tx, rx) = std::sync::mpsc::channel();\n    thread::spawn(move || tx.send(String::from("你好")).unwrap());\n    println!("收到：{}", rx.recv().unwrap());\n}`,
          codeCaption: 'Arc<Mutex> 与 mpsc 通道',
          keyPoints: [
            'thread::spawn 创建线程，join 等待。',
            'Arc<T> 多线程共享，Mutex<T> 加锁互斥。',
            '编译期防止数据竞争，并发安全由类型系统保证。',
            'mpsc 通道：send/recv 通过通信共享内存。'
          ]
        },
        {
          title: '第 13 章 · async/await 与 Cargo',
          body: [
            'async/await（Rust 1.39 稳定）用于高性能异步编程。async fn 返回 Future，await 等待异步操作完成。Future 是惰性的，需要运行时（Runtime）驱动——常用 Tokio 或 async-std。',
            '在 Cargo.toml 添加 tokio = { version = "1", features = ["full"] }，用 #[tokio::main] 标注 async main。tokio::spawn 启动异步任务，tokio::join! 并发等待多个 future。',
            'Cargo 生态丰富：crates.io 是包仓库，cargo add 添加依赖，cargo test 测试，cargo clippy 代码检查（比 rustc 更严格）。Cargo.toml 用语义化版本（^1.0 表示兼容 1.x）。掌握 Cargo 是使用 Rust 生态的基础。'
          ],
          code: `// Cargo.toml:\n// [dependencies]\n// tokio = { version = "1", features = ["full"] }\n\nuse std::time::Duration;\nuse tokio::time::sleep;\n\nasync fn greet(name: &str) {\n    sleep(Duration::from_millis(100)).await;\n    println!("Hello, {}!", name);\n}\n\n#[tokio::main]\nasync fn main() {\n    let t1 = greet("LangRings");\n    let t2 = greet("Rust");\n    tokio::join!(t1, t2);  // 并发执行\n\n    // cargo add tokio --features full\n    // cargo clippy  # 代码检查\n}`,
          codeCaption: 'async/await 与 Tokio',
          keyPoints: [
            'async fn 返回 Future，await 等待，需运行时驱动。',
            'Tokio 是主流异步运行时，#[tokio::main] 标注入口。',
            'tokio::join! 并发等待多个任务。',
            'Cargo：crates.io、cargo add/test/clippy。'
          ],
          note: 'async/await 需 Rust 1.39+，本章示例需在 Cargo.toml 中添加 tokio 依赖。'
        },
        {
          title: '第 14 章 · 综合实践与下一步',
          body: [
            '至此你已掌握 Rust 核心知识体系：基础语法 → 所有权 → 借用 → 结构体枚举 → trait 泛型 → 错误 → 集合迭代 → 并发 → 异步。其中所有权与借用是 Rust 独有、也是最有价值的思维训练。',
            '接下来做真实项目巩固：写一个命令行待办工具（练结构体、文件、错误）、一个并发 HTTP 服务器（练线程/async）、一个数据处理程序（练迭代器与泛型）。写的过程中认真读编译器的错误提示——Rust 编译器的诊断信息是出了名的友好。',
            'Rust 在系统编程、WebAssembly、嵌入式、高性能服务领域前景广阔。想深入可研究：生命周期标注、高级 trait（关联类型、泛型）、Unsafe Rust、宏、async 内部原理。也可看看本站影响 Rust 的 C/C++，以及 Rust 进入 Linux 内核的意义。编程能力终究靠不断写代码与解决问题。'
          ],
          code: `// 综合小例子：带错误的命令行参数解析\nuse std::env;\n\nfn main() -> Result<(), String> {\n    let args: Vec<String> = env::args().collect();\n    let name = args.get(1)\n        .ok_or_else(|| String::from("用法：app <名字>"))?;\n\n    greet(name);\n    Ok(())\n}\n\nfn greet(name: &str) {\n    println!("你好，{}！欢迎来到 Rust 世界。", name);\n}\n\n/* cargo run -- 小明\n   测试：cargo test\n   检查：cargo clippy */`,
          codeCaption: '带错误处理的综合示例',
          keyPoints: [
            '核心：语法 → 所有权 → 借用 → trait → 错误 → 迭代 → 并发 → 异步。',
            '所有权与借用是 Rust 最有价值的思维训练。',
            '认真读编译器提示，它是最好的老师。',
            '深入方向：生命周期、高级 trait、Unsafe、宏、Wasm。'
          ]
        }
      ]
    }
  ]
});
