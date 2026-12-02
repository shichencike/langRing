/* Java · 语言档案（已校准）
   依据：Oracle JDK Release Support Roadmap、Wikipedia Java version history
   注意：Java 1.0 于 1995 年发布，GA 日期 1996-01-23 */
LANG_REGISTRY.push({
  id: 'java',
  name: 'Java',
  zhName: 'Java',
  born: 1995,
  creator: 'James Gosling / Sun Microsystems',
  color: '#e76f00',
  paradigm: '面向对象 / 跨平台',
  tagline: '一次编写，处处运行。',
  flagship: false,

  rings: [
    {
      year: 1990,
      version: 'Green Project',
      title: '为机顶盒而生',
      desc: 'James Gosling 等人在 Sun 启动 Green Project，最初为交互式电视设计，语言原名 Oak（橡树），后因商标问题改名 Java。'
    },
    {
      year: 1995,
      version: 'Java 1.0',
      title: '跨平台承诺',
      desc: 'Sun 正式发布 Java，依托 JVM 字节码实现"一次编写，处处运行"。GA 日期为 1996 年 1 月 23 日。'
    },
    {
      year: 2004,
      version: 'Java 5',
      title: '语言特性飞跃',
      desc: '代号 Tiger，引入泛型、注解、枚举、增强 for 循环、自动装箱/拆箱、可变参数，是早期最重要的语言升级。'
    },
    {
      year: 2006,
      version: 'Java 6',
      title: '开源',
      desc: 'Sun 宣布将 Java 开源，建立 OpenJDK 项目（GPL v2），为 Java 的长期发展奠定基础。'
    },
    {
      year: 2011,
      version: 'Java 7',
      title: '实用性改进',
      desc: '引入 try-with-resources、String switch、菱形运算符 <>、NIO.2 新文件 I/O。'
    },
    {
      year: 2014,
      version: 'Java 8 (LTS)',
      title: '函数式转向',
      desc: '引入 Lambda 表达式、Stream API、函数式接口、新的日期时间 API（java.time）。至今仍是使用最广泛的版本。'
    },
    {
      year: 2017,
      version: 'Java 9',
      title: '模块化',
      desc: '引入 JPMS 模块系统（Project Jigsaw）、JShell 交互式 REPL。此后 Oracle 改为每六个月发布一次。'
    },
    {
      year: 2018,
      version: 'Java 11 (LTS)',
      title: '新 HTTP 客户端',
      desc: '引入新的 HTTP Client、局部变量类型推断 var（Java 10 起）、移除 Java EE 与 CORBA 模块，确立 LTS 策略。'
    },
    {
      year: 2021,
      version: 'Java 17 (LTS)',
      title: '现代语言特性',
      desc: '引入 sealed classes（密封类）、record（记录类，Java 16 起）、switch 模式匹配等，是当前的长期支持版本。'
    },
    {
      year: 2023,
      version: 'Java 21 (LTS)',
      title: '虚拟线程',
      desc: '引入虚拟线程（Project Loom），大幅提升并发能力；另有结构化并发（预览）、switch 模式匹配正式化。'
    },
    {
      year: 2025,
      version: 'Java 25 (LTS)',
      title: '持续演进',
      desc: '进一步完善 Project Loom（虚拟线程）、Panama（外部函数接口）、Valhalla（值类型），强化高并发性能。'
    }
  ],

  influencedBy: ['cpp', 'smalltalk', 'objective-c'],
  influences: ['csharp', 'kotlin', 'scala', 'javascript', 'groovy'],

  tutorials: [
    {
      title: 'Java 入门：第一个程序',
      level: '入门',
      desc: '写一个 Hello World，理解类、main 方法与编译运行流程。',
      code: `public class Hello {\n    public static void main(String[] args) {\n        System.out.println("Hello, LangRings!");\n    }\n}\n\n/* 编译运行：javac Hello.java && java Hello */`,
      note: '类名必须与文件名一致；从 Java 11 起可直接 java Hello.java 单文件运行。'
    },
    {
      title: 'Java 8 Stream API',
      level: '中级',
      desc: '用 Stream 以声明式风格处理集合，体验函数式编程的简洁。',
      code: `import java.util.*;\nimport java.util.stream.*;\n\npublic class StreamDemo {\n    public static void main(String[] args) {\n        List<Integer> nums = Arrays.asList(1, 2, 3, 4, 5, 6);\n        int sum = nums.stream()\n                      .filter(n -> n % 2 == 0)\n                      .mapToInt(n -> n * n)\n                      .sum();\n        System.out.println(sum);  // 4 + 16 + 36 = 56\n    }\n}`,
      note: 'Stream API 需要 Java 8+，配合 Lambda 表达式使用。'
    },
    {
      title: 'Java 17 Record 记录类',
      level: '进阶',
      desc: '用 record 一行定义不可变数据载体，省去样板代码。',
      code: `public record Point(int x, int y) {}\n\nclass Demo {\n    public static void main(String[] args) {\n        Point p = new Point(3, 4);\n        System.out.println(p);        // Point[x=3, y=4]\n        System.out.println(p.x());    // 3\n    }\n}\n\n/* 编译：javac --release 17 Demo.java */`,
      note: 'record 自 Java 16 起正式可用，Java 17 中广泛使用。'
    },
    {
      title: 'Java 21 虚拟线程',
      level: '前沿',
      desc: '用虚拟线程编写高并发程序，thread per request 不再是性能瓶颈。',
      code: `import java.util.concurrent.*;\n\npublic class VirtualThreadDemo {\n    public static void main(String[] args) throws Exception {\n        try (var executor = Executors.newVirtualThreadPerTaskExecutor()) {\n            for (int i = 0; i < 10_000; i++) {\n                executor.submit(() -> {\n                    Thread.sleep(1000);\n                    return null;\n                });\n            }\n        }  // 一万个任务，毫秒级创建\n    }\n}\n\n/* 编译：javac --release 21 VirtualThreadDemo.java */`,
      note: '虚拟线程是 Java 21 的正式特性，需要 Java 21+。'
    }
  ]
});
