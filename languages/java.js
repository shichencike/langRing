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
      id: 'java-zero',
      title: 'Java 零基础完整教程',
      desc: '从第一行代码到面向对象、集合框架、异常与并发，循序渐进掌握 Java 核心。学完可独立编写中型应用。',
      level: '系统课程',
      chapters: [
        {
          title: '第 1 章 · 认识 Java',
          body: [
            'Java 起源于 1990 年 Sun 公司的 Green Project，最初为机顶盒设计，语言原名 Oak（橡树），后因商标问题改名 Java。1995 年正式发布，James Gosling 是主要设计者。',
            'Java 的核心承诺是"一次编写，处处运行"（Write Once, Run Anywhere）。源代码先编译成字节码（.class），再由 JVM（Java 虚拟机）解释执行。只要有 JVM，同一份字节码就能在 Windows、Linux、macOS 上运行。',
            'Java 是静态类型、面向对象、跨平台语言，企业后端、Android（早期）、大数据（Hadoop/Spark）领域应用广泛。本教程基于现代 Java（以 Java 17 LTS 为基线），安装 JDK 17 或 21 即可。'
          ],
          keyPoints: [
            'Java 1995 年由 Sun 发布，James Gosling 创造，源自 Green Project。',
            '字节码 + JVM 实现"一次编写，处处运行"。',
            '静态类型、面向对象、跨平台，企业后端主力语言。',
            '本教程以 Java 17 LTS 为基线。'
          ]
        },
        {
          title: '第 2 章 · 搭建环境与第一个程序',
          body: [
            '安装 JDK（Java Development Kit），推荐 JDK 17 或 21 LTS。用 java -version 和 javac -version 验证。Oracle JDK、OpenJDK、Amazon Corretto 均可，推荐 VS Code + Java 扩展或 IntelliJ IDEA。',
            '新建 Hello.java，注意类名必须与文件名一致。public static void main(String[] args) 是程序入口。System.out.println 输出到屏幕并换行。',
            '编译用 javac Hello.java 生成 Hello.class，再 java Hello 运行（注意不带 .class 后缀）。从 Java 11 起，可直接 java Hello.java 单文件运行，省去编译步骤。'
          ],
          code: `// Hello.java\npublic class Hello {\n    public static void main(String[] args) {\n        System.out.println("Hello, LangRings!");\n        System.out.println("你好，世界！");\n    }\n}\n\n/* 编译运行：javac Hello.java && java Hello\n   Java 11+ 也可：java Hello.java */`,
          codeCaption: '第一个 Java 程序',
          keyPoints: [
            '类名必须与文件名一致，区分大小写。',
            'main 方法是程序入口：public static void main(String[] args)。',
            'javac 编译成 .class，java 运行字节码。',
            'Java 11+ 支持 java 文件名.java 单文件直接运行。'
          ]
        },
        {
          title: '第 3 章 · 变量与基本数据类型',
          body: [
            'Java 是强类型语言，变量必须先声明类型：int age = 25;。八种基本类型：byte/short/int/long（整数）、float/double（浮点）、char（字符）、boolean（布尔）。',
            'int 是最常用的整数类型，double 是默认浮点类型。定义 long 要加 L 后缀，float 要加 f 后缀。boolean 只有 true/false，不能用 0/1。',
            '变量命名用 camelCase（首字母小写，后续单词首字母大写）。final 关键字定义常量：final double PI = 3.14;。字符串用 String（不是基本类型，是类）。'
          ],
          code: `public class Types {\n    public static void main(String[] args) {\n        int age = 25;\n        double height = 1.75;\n        boolean isStudent = true;\n        char grade = 'A';\n        String name = "小明";\n        final int MAX = 100;\n\n        System.out.println(name + " 今年 " + age + " 岁");\n        System.out.printf("身高 %.2f 米%n", height);\n    }\n}`,
          codeCaption: '基本类型与变量',
          keyPoints: [
            '八种基本类型：byte/short/int/long、float/double、char、boolean。',
            '强类型：变量必须先声明类型，类型不能随意转换。',
            '命名用 camelCase，final 定义常量。',
            'String 是类，不是基本类型；用 + 拼接字符串。'
          ]
        },
        {
          title: '第 4 章 · 运算符与控制流',
          body: [
            'Java 运算符与 C 类似：+ - * / %，比较 == != > <，逻辑 && || !。注意 / 用于整数时是整除，10 / 3 = 3。字符串拼接用 +。',
            '条件语句 if / else if / else，循环 for / while / do-while，都用小括号包条件、大括号包代码块。增强 for 循环 for (int x : arr) 可遍历数组和集合。',
            'switch 支持 byte/short/int/char/String 和枚举（Java 7+ 支持 String）。break 跳出 switch，每个 case 后通常要写，否则会"穿透"到下一个 case。'
          ],
          code: `public class Control {\n    public static void main(String[] args) {\n        int score = 85;\n        if (score >= 90) {\n            System.out.println("优秀");\n        } else if (score >= 60) {\n            System.out.println("及格");\n        } else {\n            System.out.println("不及格");\n        }\n\n        for (int i = 1; i <= 3; i++) {\n            System.out.println("第 " + i + " 次");\n        }\n\n        int[] nums = {1, 2, 3};\n        for (int n : nums) System.out.print(n + " ");\n    }\n}`,
          codeCaption: '分支与循环',
          keyPoints: [
            '整数 / 是整除，10 / 3 = 3。',
            'if/else、for/while/do-while 语法与 C 类似。',
            '增强 for：for (类型 x : 数组/集合) 遍历元素。',
            'switch 支持 String 与枚举，case 后记得 break。'
          ]
        },
        {
          title: '第 5 章 · 面向对象：类与对象',
          body: [
            '类是 Java 的核心。用 class 定义，包含字段（属性）和方法。构造方法与类名同名、无返回值，在 new 对象时调用，用来初始化。',
            '三大特性：封装（private 字段 + public 方法访问）、继承（extends）、多态（父类引用指向子类对象）。访问修饰符 public/protected/private/package 控制可见性。',
            'this 代表当前对象，用来区分成员变量和参数。static 修饰的成员属于类而非对象，用类名直接访问。一个 .java 文件可有多个类，但最多一个 public 类且文件名与它一致。'
          ],
          code: `class Student {\n    private String name;\n    private int age;\n\n    public Student(String name, int age) {\n        this.name = name;\n        this.age = age;\n    }\n\n    public void introduce() {\n        System.out.println(name + " 今年 " + age + " 岁");\n    }\n}\n\npublic class OOP {\n    public static void main(String[] args) {\n        Student s = new Student("小明", 20);\n        s.introduce();\n    }\n}`,
          codeCaption: '定义类与创建对象',
          keyPoints: [
            'class 定义类，字段 private 封装，方法 public 暴露。',
            '构造方法与类同名、无返回值，new 时调用。',
            'this 代表当前对象，static 成员属于类。',
            '三大特性：封装、继承、多态。'
          ]
        },
        {
          title: '第 6 章 · 继承、抽象与接口',
          body: [
            '继承用 extends：class Dog extends Animal。子类获得父类非 private 成员，可重写（@Override）方法。super 调用父类构造或方法。Java 只支持单继承。',
            'abstract 类不能被实例化，可含抽象方法（没有实现，交给子类）。interface 接口定义行为规范，Java 8 起可有默认方法，Java 9 起可有私有方法。类用 implements 实现接口，可实现多个接口。',
            '抽象类和接口的选择：强调"是什么"用抽象类（is-a），强调"能做什么"用接口（can-do）。现代 Java 更倾向面向接口编程，便于解耦和测试。'
          ],
          code: `interface Flyable {\n    void fly();\n}\n\nabstract class Animal {\n    protected String name;\n    public Animal(String name) { this.name = name; }\n    public abstract void sound();\n}\n\nclass Bird extends Animal implements Flyable {\n    public Bird(String name) { super(name); }\n    @Override public void sound() { System.out.println("啾啾"); }\n    @Override public void fly()   { System.out.println(name + " 在飞"); }\n}\n\npublic class Inheritance {\n    public static void main(String[] args) {\n        Bird b = new Bird("小鸟");\n        b.sound(); b.fly();\n    }\n}`,
          codeCaption: '继承、抽象类与接口',
          keyPoints: [
            'extends 继承（单继承），implements 实现接口（可多个）。',
            '@Override 重写方法，super 调用父类成员。',
            'abstract 类不可实例化，可含抽象方法。',
            '面向接口编程：is-a 用抽象类，can-do 用接口。'
          ]
        },
        {
          title: '第 7 章 · 数组与字符串',
          body: [
            '数组是固定长度的同类型容器：int[] nums = new int[5]; 或 int[] nums = {1,2,3};。用 nums[i] 访问元素，索引从 0 开始，越界会抛 ArrayIndexOutOfBoundsException。',
            'String 是不可变对象——一旦创建就不能修改内容。常用方法：length()、charAt()、substring()、indexOf()、equals()（比较内容，不要用 ==）、trim()、split()。',
            '需要频繁修改字符串时用 StringBuilder（非线程安全，快）或 StringBuffer（线程安全）。它们用 append() 拼接，避免了 String 反复创建新对象的开销。'
          ],
          code: `public class ArraysStrings {\n    public static void main(String[] args) {\n        int[] nums = {3, 1, 4, 1, 5};\n        System.out.println(nums.length);   // 5\n        java.util.Arrays.sort(nums);\n        System.out.println(java.util.Arrays.toString(nums));\n\n        String s = "Hello, Java";\n        System.out.println(s.length());\n        System.out.println(s.substring(7));\n        System.out.println(s.equals("Hello, Java"));  // true\n\n        StringBuilder sb = new StringBuilder();\n        sb.append("Hello").append(" World");\n        System.out.println(sb.toString());\n    }\n}`,
          codeCaption: '数组与字符串操作',
          keyPoints: [
            '数组定长，索引从 0 开始，越界抛异常。',
            'String 不可变，比较内容用 equals() 而非 ==。',
            '频繁拼接用 StringBuilder.append()。',
            'Arrays.sort / Arrays.toString 是常用工具方法。'
          ]
        },
        {
          title: '第 8 章 · 集合框架（List / Set / Map）',
          body: [
            '集合框架（Collection Framework）是 Java 数据处理的核心。List 有序可重复（ArrayList 查询快，LinkedList 增删快）；Set 无序不重复（HashSet 查找快，TreeSet 有序）；Map 存键值对（HashMap 最常用，TreeMap 按key排序）。',
            '用泛型指定元素类型：List<String> list = new ArrayList<>();。泛型在编译期检查类型，避免类型转换错误。Java 7 起的菱形 <> 可省略右边类型。',
            '遍历集合用增强 for 或 Iterator。Java 8 起推荐用 Stream 和 forEach。ArrayList 底层是数组，随机访问 O(1)；HashMap 基于哈希表，查找平均 O(1)。理解底层结构有助于选对容器。'
          ],
          code: `import java.util.*;\n\npublic class Collections {\n    public static void main(String[] args) {\n        List<String> list = new ArrayList<>();\n        list.add("Java"); list.add("Python");\n        System.out.println(list.get(0));\n\n        Set<Integer> set = new HashSet<>(Arrays.asList(1, 2, 2, 3));\n        System.out.println(set);   // [1, 2, 3] 自动去重\n\n        Map<String, Integer> map = new HashMap<>();\n        map.put("小明", 90);\n        map.put("小红", 95);\n        System.out.println(map.get("小明"));\n\n        for (String s : list) System.out.println(s);\n    }\n}`,
          codeCaption: 'List、Set、Map 基本用法',
          keyPoints: [
            'List 有序可重复，Set 不重复，Map 存键值对。',
            'ArrayList 查询快，LinkedList 增删快，HashMap 查找快。',
            '泛型 List<String> 编译期类型检查，菱形 <> 简化书写。',
            '遍历用增强 for、Iterator 或 forEach。'
          ]
        },
        {
          title: '第 9 章 · 异常处理',
          body: [
            '异常是程序运行时的错误。Java 用 try / catch / finally 处理：可能出错的代码放 try，出错抛出的异常由 catch 捕获，finally 无论是否出错都执行（常用于释放资源）。',
            '异常分两大类： checked（受检，编译期强制处理，如 IOException）和 unchecked（运行时异常，如 NullPointerException）。catch 要按从子类到父类的顺序排列。',
            '用 throw 主动抛出异常，方法声明用 throws。try-with-resources（Java 7+）能自动关闭实现了 AutoCloseable 的资源，比 finally 更简洁。不要空吞异常，至少打印日志。'
          ],
          code: `import java.io.*;\n\npublic class ExceptionDemo {\n    public static void main(String[] args) {\n        try {\n            int result = 10 / 0;  // 抛 ArithmeticException\n            System.out.println(result);\n        } catch (ArithmeticException e) {\n            System.out.println("除数不能为 0：" + e.getMessage());\n        } finally {\n            System.out.println("清理完毕");\n        }\n\n        // try-with-resources：自动关闭资源\n        try (BufferedReader br = new BufferedReader(new FileReader("a.txt"))) {\n            System.out.println(br.readLine());\n        } catch (IOException e) {\n            e.printStackTrace();\n        }\n    }\n}`,
          codeCaption: 'try/catch/finally 与 try-with-resources',
          keyPoints: [
            'try/catch 捕获异常，finally 必定执行。',
            'checked 异常编译期强制处理，unchecked 是运行时异常。',
            'throw 抛异常，throws 声明方法可能抛出的异常。',
            'try-with-resources 自动关闭资源，优先使用。'
          ]
        },
        {
          title: '第 10 章 · 泛型',
          body: [
            '泛型（Generics）在 Java 5 引入，让类和方法能"与类型无关"。List<String> 只能装 String，编译期就能发现类型错误，取出元素时无需强制转换。',
            '可以定义泛型类 class Box<T> 和泛型方法 <T> T identity(T x)。通配符 ? 表示未知类型，? extends T 表示 T 或其子类（上界），? super T 表示 T 或其父类（下界）。',
            '泛型有类型擦除机制——运行时泛型信息被擦除，List<String> 和 List<Integer> 运行时都是 List。这是为了兼容旧版本，也解释了为什么不能 new T()。'
          ],
          code: `import java.util.*;\n\nclass Box<T> {\n    private T value;\n    public void set(T v) { value = v; }\n    public T get() { return value; }\n}\n\npublic class Generics {\n    public static <T> T first(List<T> list) {\n        return list.isEmpty() ? null : list.get(0);\n    }\n    public static void main(String[] args) {\n        Box<String> b = new Box<>();\n        b.set("Hello");\n        System.out.println(b.get());\n\n        List<Integer> nums = Arrays.asList(1, 2, 3);\n        System.out.println(first(nums));\n        System.out.println(sum(nums));\n    }\n    static double sum(List<? extends Number> list) {\n        double s = 0;\n        for (Number n : list) s += n.doubleValue();\n        return s;\n    }\n}`,
          codeCaption: '泛型类、泛型方法与通配符',
          keyPoints: [
            '泛型编译期类型检查，免去强制转换。',
            '可定义泛型类 Box<T> 与泛型方法 <T> T f(T x)。',
            '通配符 ? extends T 上界，? super T 下界。',
            '类型擦除：运行时泛型信息被擦除。'
          ]
        },
        {
          title: '第 11 章 · Lambda 与函数式接口',
          body: [
            'Lambda 表达式（Java 8）是匿名函数的简洁写法：(x, y) -> x + y。它让代码更简洁，是函数式编程的基础。语法是 (参数) -> { 方法体 }，单行时可省略大括号和 return。',
            '函数式接口是只有一个抽象方法的接口，可用 @FunctionalInterface 标注。Lambda 可赋值给函数式接口变量。常用内置接口：Predicate<T>（判断）、Function<T,R>（转换）、Consumer<T>（消费）、Supplier<T>（供给）。',
            '方法引用是 Lambda 的进一步简化：System.out::println、String::length、List::size。共有四种形式：对象::实例方法、类::静态方法、类::实例方法、类::构造方法。'
          ],
          code: `import java.util.*;\nimport java.util.function.*;\n\npublic class LambdaDemo {\n    public static void main(String[] args) {\n        Predicate<Integer> isEven = n -> n % 2 == 0;\n        Function<Integer, Integer> square = n -> n * n;\n        System.out.println(isEven.test(4));\n        System.out.println(square.apply(5));\n\n        List<String> list = Arrays.asList("Banana", "Apple", "Cherry");\n        list.sort((a, b) -> a.compareTo(b));\n        list.forEach(System.out::println);  // 方法引用\n    }\n}`,
          codeCaption: 'Lambda 表达式与方法引用',
          keyPoints: [
            'Lambda：(参数) -> 表达式，简化匿名内部类。',
            '函数式接口只有一个抽象方法，可用 @FunctionalInterface。',
            '常用接口：Predicate/Function/Consumer/Supplier。',
            '方法引用 System.out::println 是 Lambda 的简写。'
          ],
          note: 'Lambda 需要 Java 8+。'
        },
        {
          title: '第 12 章 · Stream API',
          body: [
            'Stream API（Java 8）以声明式风格处理数据集合。stream() 产生流，中间操作如 filter/map/sorted/distinct/limit 返回新流，终端操作如 collect/toList/count/sum 产生结果。',
            'Stream 具有惰性求值特性——中间操作不会立即执行，只有遇到终端操作才一次性处理。Stream 不存储数据、不修改源集合，每次操作生成新流。',
            '常用操作：filter 过滤、map 转换、flatMap 展平、sorted 排序、distinct 去重、groupingBy 分组、reduce 归约。并行流 parallelStream() 可自动并行处理大数据,但要注意线程安全。'
          ],
          code: `import java.util.*;\nimport java.util.stream.*;\n\npublic class StreamDemo {\n    public static void main(String[] args) {\n        List<Integer> nums = Arrays.asList(1, 2, 3, 4, 5, 6);\n        int sum = nums.stream()\n                      .filter(n -> n % 2 == 0)\n                      .mapToInt(n -> n * n)\n                      .sum();\n        System.out.println(sum);  // 4 + 16 + 36 = 56\n\n        List<String> names = Arrays.asList("Tom", "Jerry", "Alice");\n        List<String> upper = names.stream()\n                                  .map(String::toUpperCase)\n                                  .sorted()\n                                  .collect(Collectors.toList());\n        System.out.println(upper);\n    }\n}`,
          codeCaption: 'Stream 过滤、映射与收集',
          keyPoints: [
            'Stream 分中间操作（filter/map/sorted）和终端操作（collect/sum）。',
            '惰性求值：遇到终端操作才真正执行。',
            'Stream 不修改源集合，每次生成新流。',
            'groupingBy 分组、reduce 归约是高级用法。'
          ]
        },
        {
          title: '第 13 章 · 日期时间 API',
          body: [
            'Java 8 引入 java.time 包，彻底改进了旧 Date/Calendar 的诸多缺陷。核心类：LocalDate（日期）、LocalTime（时间）、LocalDateTime（日期时间）、Instant（时间戳）、Duration（时长）、Period（日期间隔）。',
            'java.time 是不可变且线程安全的。用 now() 获取当前时间，of() 创建指定时间，plusXxx/minusXxx 做加减。DateTimeFormatter 负责格式化和解析，替代旧的 SimpleDateFormat。',
            'ZonedDateTime 处理带时区的日期时间。旧代码里遇到 java.util.Date，可用 Instant.ofEpochMilli() 与 java.time 互转。'
          ],
          code: `import java.time.*;\nimport java.time.format.*;\n\npublic class DateTimeDemo {\n    public static void main(String[] args) {\n        LocalDate today = LocalDate.now();\n        LocalDate birthday = LocalDate.of(2000, 5, 20);\n        System.out.println(today);\n        System.out.println(today.plusDays(7));\n\n        LocalDateTime now = LocalDateTime.now();\n        DateTimeFormatter fmt = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");\n        System.out.println(now.format(fmt));\n\n        Period p = Period.between(birthday, today);\n        System.out.println("已生活 " + p.getYears() + " 年");\n    }\n}`,
          codeCaption: 'java.time 日期时间处理',
          keyPoints: [
            'java.time 不可变、线程安全，替代 Date/Calendar。',
            'LocalDate/LocalTime/LocalDateTime/Instant 各司其职。',
            'DateTimeFormatter 格式化与解析，线程安全。',
            'Period 日期间隔，Duration 时长。'
          ]
        },
        {
          title: '第 14 章 · 文件 IO 与 NIO',
          body: [
            '传统 IO 基于流：InputStream/OutputStream（字节）、Reader/Writer（字符）。常用 BufferedReader 读文本、BufferedWriter 写文本，配合 try-with-resources 自动关闭。',
            'NIO（Java 7 的 NIO.2）提供 Path、Files、Paths 类，更现代高效。Files.readAllLines(path) 一次读所有行，Files.write(path, lines) 写文件，Files.exists() 判断存在。',
            'Path 表示路径，Paths.get() 或 Path.of()（Java 11+）创建。NIO 还支持内存映射文件、通道（Channel）和缓冲区（Buffer），适合大文件和高性能场景。'
          ],
          code: `import java.nio.file.*;\nimport java.util.*;\n\npublic class FileDemo {\n    public static void main(String[] args) throws Exception {\n        Path path = Path.of("demo.txt");\n        Files.writeString(path, "你好，Java！\\n第二行");\n\n        List<String> lines = Files.readAllLines(path);\n        for (String line : lines) System.out.println(line);\n\n        System.out.println("文件存在：" + Files.exists(path));\n        System.out.println("大小：" + Files.size(path) + " 字节");\n    }\n}`,
          codeCaption: 'NIO.2 读写文件',
          keyPoints: [
            '传统 IO 用流，NIO.2 用 Path + Files。',
            'Files.readAllLines/readString/writeString 简洁高效。',
            'Path.of() 创建路径（Java 11+）。',
            '配合 try-with-resources 自动关闭资源。'
          ]
        },
        {
          title: '第 15 章 · 多线程与并发基础',
          body: [
            'Java 从语言层面支持多线程。创建线程有两种方式：继承 Thread 类或实现 Runnable 接口（推荐，因为 Java 单继承）。用 Thread t = new Thread(() -> {...}); t.start(); 启动。',
            '线程安全是并发的核心问题。多个线程访问共享数据时可能出错。用 synchronized 关键字加锁，或用 java.util.concurrent.atomic 包的原子类（如 AtomicInteger）。',
            '线程池（ExecutorService）复用线程，避免频繁创建销毁的开销，是生产环境推荐方式。常见类型：newFixedThreadPool、newCachedThreadPool。Future 表示异步计算的结果。'
          ],
          code: `import java.util.concurrent.*;\nimport java.util.concurrent.atomic.*;\n\npublic class ThreadDemo {\n    static AtomicInteger counter = new AtomicInteger(0);\n    public static void main(String[] args) throws Exception {\n        Runnable task = () -> {\n            for (int i = 0; i < 1000; i++) counter.incrementAndGet();\n        };\n        Thread t1 = new Thread(task);\n        Thread t2 = new Thread(task);\n        t1.start(); t2.start();\n        t1.join(); t2.join();\n        System.out.println(counter.get());  // 2000\n\n        ExecutorService pool = Executors.newFixedThreadPool(4);\n        Future<Integer> f = pool.submit(() -> 42);\n        System.out.println(f.get());\n        pool.shutdown();\n    }\n}`,
          codeCaption: '线程、原子类与线程池',
          keyPoints: [
            '实现 Runnable 比继承 Thread 更灵活。',
            '用 synchronized 或原子类保证线程安全。',
            '线程池复用线程，是生产环境推荐方式。',
            'Future 表示异步计算结果，join 等待线程结束。'
          ]
        },
        {
          title: '第 16 章 · JVM、内存与性能',
          body: [
            '理解 JVM 是进阶 Java 的必经之路。JVM 内存分堆（Heap，存放对象）和栈（Stack，存放局部变量和调用帧），还有方法区、程序计数器、本地方法栈。',
            '垃圾回收（GC）自动管理堆内存。对象从新生代（Eden → Survivor）晋升到老年代。常见收集器：Serial、Parallel、CMS（已废弃）、G1（JDK 9+ 默认）、ZGC（低延迟）。',
            '类加载机制遵循双亲委派模型：Bootstrap → Extension → Application ClassLoader。理解这些有助于排查 OutOfMemoryError、内存泄漏和性能问题。常用工具：jcmd、jstack、jmap、VisualVM。'
          ],
          code: `public class JVMDemo {\n    static final int MB = 1024 * 1024;\n    public static void main(String[] args) {\n        Runtime rt = Runtime.getRuntime();\n        System.out.println("处理器核心数：" + rt.availableProcessors());\n        System.out.println("最大堆内存：" + rt.maxMemory() / MB + " MB");\n        System.out.println("当前堆内存：" + rt.totalMemory() / MB + " MB");\n        System.out.println("空闲堆内存：" + rt.freeMemory() / MB + " MB");\n\n        // 观察 GC：运行时加 -XX:+PrintGCDetails（旧）或 -Xlog:gc（新）\n        byte[] big = new byte[10 * MB];\n        System.out.println("分配后空闲：" + rt.freeMemory() / MB + " MB");\n    }\n}`,
          codeCaption: '观察 JVM 运行时内存',
          keyPoints: [
            'JVM 内存分堆（对象）和栈（局部变量），还有方法区等。',
            'GC 自动回收堆内存，对象从新生代晋升老年代。',
            'G1 是 JDK 9+ 默认收集器，ZGC 主打低延迟。',
            '双亲委派是类加载机制，工具：jcmd/jstack/jmap。'
          ]
        },
        {
          title: '第 17 章 · 现代 Java 特性（8 → 21）',
          body: [
            'Java 9 起改为每六个月发布一次，LTS（长期支持）版本为 8、11、17、21、25。从 Java 8 到 21 有许多提升开发体验的特性，值得系统掌握。',
            '重要特性：Java 10 的 var（局部变量类型推断）、Java 11 的新 HTTP Client 与单文件运行、Java 14 的 switch 表达式、Java 15 的文本块、Java 16 的 record（记录类）、Java 17 的 sealed classes（密封类）。',
            'Java 21 的虚拟线程（Project Loom）是重大突破——它大幅降低并发成本，让"一个请求一个线程"的开发模式重新高效。还有 switch 模式匹配正式化、序列化集合等。'
          ],
          code: `// record：Java 16+ 一行定义不可变数据类\nrecord Point(int x, int y) {}\n\npublic class ModernJava {\n    public static void main(String[] args) throws Exception {\n        var p = new Point(3, 4);   // var：Java 10+ 类型推断\n        System.out.println(p);     // Point[x=3, y=4]\n\n        // switch 表达式：Java 14+\n        int day = 3;\n        String name = switch (day) {\n            case 1 -> "周一";\n            case 2 -> "周二";\n            case 3 -> "周三";\n            default -> "其他";\n        };\n        System.out.println(name);\n\n        // 虚拟线程：Java 21+\n        try (var executor = Executors.newVirtualThreadPerTaskExecutor()) {\n            executor.submit(() -> System.out.println("虚拟线程运行中"));\n        }\n    }\n}`,
          codeCaption: 'var、record、switch 表达式与虚拟线程',
          keyPoints: [
            'LTS 版本：8/11/17/21/25，每六个月发一次新版。',
            'var（10）、record（16）、switch 表达式（14）、文本块（15）。',
            'sealed classes（17）限制可继承的类。',
            '虚拟线程（21）大幅降低高并发成本。'
          ],
          note: '虚拟线程需 Java 21+；record 需 Java 16+。用 javac --release 17 等指定目标版本。'
        },
        {
          title: '第 18 章 · 构建工具与工程实践',
          body: [
            '真实项目用构建工具管理依赖和构建流程。Maven 用 pom.xml 配置，Gradle 用 build.gradle（Groovy/Kotlin DSL），后者更灵活高效。主流 IDE（IntelliJ IDEA）都深度集成。',
            '依赖从 Maven Central 仓库下载，声明坐标 groupId:artifactId:version 即可引入第三方库。常用框架：Spring Boot（后端）、MyBatis（持久层）、JUnit（测试）、Logback（日志）。',
            '工程实践：遵循命名规范、写单元测试（JUnit）、用 Git 做版本控制、用日志而非 System.out 调试。代码风格可参考 Google Java Style Guide。保持持续学习，多读优秀开源项目源码。'
          ],
          code: `// build.gradle 示例（Gradle Kotlin DSL）\nplugins {\n    java\n    id("org.springframework.boot") version "3.2.0"\n}\nrepositories { mavenCentral() }\ndependencies {\n    implementation("org.springframework.boot:spring-boot-starter-web")\n    testImplementation("org.junit.jupiter:junit-jupiter:5.10.0")\n}\ntasks.test { useJUnitPlatform() }\n\n// JUnit 测试示例\nimport org.junit.jupiter.api.Test;\nimport static org.junit.jupiter.api.Assertions.*;\nclass CalculatorTest {\n    @Test void testAdd() { assertEquals(5, 2 + 3); }\n}`,
          codeCaption: 'Gradle 构建配置与单元测试',
          keyPoints: [
            'Maven 用 pom.xml，Gradle 用 build.gradle，管理依赖与构建。',
            '依赖来自 Maven Central，声明 groupId:artifactId:version。',
            '常用框架：Spring Boot、MyBatis、JUnit、Logback。',
            '写测试、用 Git、遵循代码规范、读开源源码。'
          ]
        },
        {
          title: '第 19 章 · 综合实践与下一步',
          body: [
            '至此你已掌握 Java 核心知识体系：基础语法 → 面向对象 → 集合 → 异常 → 泛型 → 函数式 → IO → 并发 → JVM → 现代特性。这条路径是 Java 的，也是多数静态类型语言的共同骨架。',
            '接下来做真实项目巩固：写一个命令行记账本（练集合与 IO）、一个小型 Web API（练 Spring Boot）、一个多线程下载器（练并发）。写的过程中学会用调试器、性能分析工具与单元测试。',
            'Java 生态庞大而成熟，企业应用主力。想深入可继续研究：Spring 全家桶、JVM 调优、分布式与微服务、并发编程（JMM），也可看看本站受 Java 影响的 C#、Kotlin、Scala 等语言。编程能力的提升，终究靠不断写代码与解决问题。'
          ],
          keyPoints: [
            '核心：语法 → 面向对象 → 集合 → 泛型 → 函数式 → 并发 → JVM。',
            '通过真实项目（记账本、Web API、下载器）巩固。',
            '善用调试器、性能分析与单元测试。',
            '深入方向：Spring、JVM 调优、分布式、JMM。'
          ]
        }
      ]
    }
  ]
});
