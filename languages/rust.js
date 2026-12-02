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
      title: 'Rust 入门：第一个程序',
      level: '入门',
      desc: '写 Hello World，理解 Cargo 项目结构与编译运行。',
      code: `fn main() {\n    println!("Hello, LangRings!");\n}\n\n/* cargo new hello && cd hello && cargo run */`,
      note: 'Cargo 是 Rust 的包管理器与构建工具，cargo new 可快速创建项目。'
    },
    {
      title: '所有权：Rust 的核心',
      level: '进阶',
      desc: '理解所有权三原则——每个值有且仅有一个所有者，离开作用域自动释放。',
      code: `fn main() {\n    let s1 = String::from("hello");\n    let s2 = s1;  // s1 的所有权移动给 s2，s1 失效\n    println!("{}", s2);\n    // println!("{}", s1);  // 编译错误：s1 已被移动\n\n    let s3 = s2.clone();  // 深拷贝，s2 仍可用\n    println!("{} {} ", s2, s3);\n}`,
      note: '所有权在编译期检查，无需 GC 也不会出现悬垂指针或双重释放。'
    },
    {
      title: '借用与引用',
      level: '进阶',
      desc: '用不可变借用与可变借用共享数据，编译器保证无数据竞争。',
      code: `fn main() {\n    let mut s = String::from("hello");\n    let len = calculate_length(&s);  // 不可变借用\n    println!("'{}' 长度 {}", s, len);\n\n    change(&mut s);                  // 可变借用\n    println!("{}", s);\n}\n\nfn calculate_length(s: &String) -> usize { s.len() }\nfn change(s: &mut String) { s.push_str(", world"); }`,
      note: '同一时刻只能有一个可变借用，或多个不可变借用，二者不可同时存在。'
    },
    {
      title: 'async/await 异步编程',
      level: '高级',
      desc: '用 async 函数编写高性能异步代码，配合 Tokio 运行时。',
      code: `use std::time::Duration;\nuse tokio::time::sleep;\n\nasync fn greet(name: &str) {\n    sleep(Duration::from_millis(100)).await;\n    println!("Hello, {}!", name);\n}\n\n#[tokio::main]\nasync fn main() {\n    let t1 = greet("LangRings");\n    let t2 = greet("Rust");\n    tokio::join!(t1, t2);\n}\n\n/* 需在 Cargo.toml 中添加 tokio 依赖 */`,
      note: 'async/await 自 Rust 1.39 稳定，需配合异步运行时（如 Tokio）。'
    }
  ]
});
