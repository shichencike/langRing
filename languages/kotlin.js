/* Kotlin · 语言档案（已校准）
   依据：JetBrains 官方博客、Kotlin 发布公告、Google I/O 官方消息
   关键事实：2011 年 JetBrains 公布 Kotlin 项目；2012 年以 Apache 2.0 开源；
   2016 年 Kotlin 1.0 发布；2017 年 Google I/O 宣布 Android 官方支持；
   2019 年成为 Android 开发首选语言；2021 年协程稳定。*/
LANG_REGISTRY.push({
  id: "kotlin",
  name: "Kotlin",
  zhName: "科特林语言",
  born: 2011,
  creator: "JetBrains",
  color: "#a97bff",
  paradigm: "多范式 / 静态类型 / 面向对象与函数式",
  tagline: "简洁、安全、与 Java 无缝互操作的现代 JVM 语言，Android 开发的官方首选。",
  flagship: false,

  rings: [
    {
      year: 2011,
      version: "项目公布",
      title: "JetBrains 亮相",
      desc: "JetBrains 公布 Kotlin 项目，目标是打造一门更简洁、更安全、能与 Java 完全互操作的 JVM 语言，名字取自圣彼得堡附近的科特林岛。"
    },
    {
      year: 2012,
      version: "开源",
      title: "开放源代码",
      desc: "Kotlin 以 Apache 2.0 许可证开源，代码托管到 GitHub，社区开始参与建设，编译器与工具链逐步走向成熟。"
    },
    {
      year: 2016,
      version: "Kotlin 1.0",
      title: "第一个稳定版",
      desc: "历经多年预览，Kotlin 1.0 正式发布，JetBrains 宣布这是可用于生产环境的稳定版本，语言特性与标准库就此定型。"
    },
    {
      year: 2017,
      version: "Android 官方支持",
      title: "Google I/O 宣布",
      desc: "Google 在 I/O 大会宣布 Android 对 Kotlin 提供官方支持，Android Studio 内置工具链，Kotlin 从此进入主流移动开发视野。"
    },
    {
      year: 2019,
      version: "首选语言",
      title: "Android 开发首选",
      desc: "Google 宣布 Kotlin 成为 Android 开发的首选语言，新项目与官方文档全面向 Kotlin 倾斜，生态迎来爆发式增长。"
    },
    {
      year: 2021,
      version: "协程稳定",
      title: "异步编程成熟",
      desc: "Kotlin 协程迎来稳定版，结构化并发与 Flow 数据流成为处理异步与响应式编程的推荐方案，语言在服务端与移动端同时发力。"
    }
  ],

  influencedBy: ["java", "scala", "csharp"],
  influences: ["dart", "swift"],

  tutorials: [
    {
      id: "kotlin-zero",
      title: "Kotlin 零基础完整教程",
      desc: "从变量与函数到类与空安全，再到 Lambda、集合与协程，用 15 章真正掌握这门简洁而强大的现代 JVM 语言。",
      level: "系统课程",
      chapters: [
        {
          title: "第 1 章 · 认识 Kotlin",
          body: [
            "Kotlin 由 JetBrains 于 2011 年公布，2016 年发布 1.0 稳定版。它运行在 JVM 上，语法比 Java 简洁得多，同时与 Java 代码完全互操作，可以平滑迁移既有项目。",
            "Kotlin 兼具面向对象与函数式特性：空安全从类型系统层面消除空指针异常，数据类与扩展函数让样板代码大幅减少，协程则让异步代码写得像同步代码一样直观。",
            "2017 年 Google 宣布 Android 官方支持，2019 年 Kotlin 成为 Android 首选语言。如今它也广泛用于服务端（Ktor、Spring Boot）、多平台（KMP）和数据工程。本教程从零开始。"
          ],
          keyPoints: [
            "2011 年由 JetBrains 公布，2016 年发布 1.0 稳定版。",
            "运行在 JVM 上，与 Java 完全互操作。",
            "空安全、数据类、扩展函数与协程是核心特色。",
            "2019 年成为 Android 开发首选语言。"
          ],
          code: `fun main() {
    val language = "Kotlin"
    println(language.uppercase())
    println(language.length)
}`,
          codeCaption: "简洁语法初体验"
        },
        {
          title: "第 2 章 · 环境与第一个程序",
          body: [
            "学习 Kotlin 最省事的方式是安装 IntelliJ IDEA 社区版，它内置 Kotlin 插件。命令行用户可安装 kotlinc 编译器，用 kotlinc -version 验证版本。",
            "Kotlin 程序的入口是 main 函数，写法是 fun main()。println 输出一行文本。与 Java 不同，Kotlin 语句末尾不需要分号，代码块用花括号包围。",
            "字符串模板是 Kotlin 的便利特性：在字符串中直接用美元符号加变量名插入值，复杂表达式则用美元符号加花括号。编译运行可用 IDEA 一键执行，或 kotlinc 编译后用 kotlin 启动。"
          ],
          code: `// Hello.kt —— 第一个 Kotlin 程序
fun main() {
    println("Hello, LangRings!")
    println("1 + 2 = \${1 + 2}")

    val name = "Kotlin"
    println("你好, \$name!")
}`,
          codeCaption: "第一个 Kotlin 程序",
          keyPoints: [
            "用 IntelliJ IDEA 或 kotlinc 编译器学习 Kotlin。",
            "程序入口是 fun main()，语句末尾无需分号。",
            "println 输出一行并换行。",
            "字符串模板用美元符号插入变量或表达式。"
          ]
        },
        {
          title: "第 3 章 · 变量与基本类型",
          body: [
            "Kotlin 用 val 声明只读变量，用 var 声明可变变量。val 声明的变量一旦赋值就不能重新赋值，优先使用 val 是 Kotlin 的最佳实践，能让代码更安全。",
            "基本类型包括 Int、Long、Float、Double、Boolean、Char、String 等，与 Java 的包装类型不同，它们没有隐式的装箱开销。类型通常在赋值时自动推断，也可以显式标注。",
            "Kotlin 不做隐式类型转换，小类型不会自动变成大类型，必须调用 toInt、toLong、toDouble 等方法显式转换。这种严格性避免了很多隐蔽的数值错误。"
          ],
          code: `fun main() {
    val n: Int = 42
    val pi: Double = 3.14159
    val ok: Boolean = true
    val msg: String = "Kotlin rules"
    val c: Char = 'K'

    println(n.javaClass.simpleName)
    println("\$n \$pi \$ok \$msg \$c")

    var count = 0
    count += 1
    println("count = \$count")

    val big = n.toLong()
    println("big = \$big")
}`,
          codeCaption: "val / var 与基本类型",
          keyPoints: [
            "val 声明只读变量，var 声明可变变量，优先用 val。",
            "类型可自动推断，也可显式标注在变量名之后。",
            "没有隐式类型转换，需用 toInt/toLong 等方法。",
            "基本类型无装箱开销，性能接近 Java 原生类型。"
          ]
        },
        {
          title: "第 4 章 · 运算符与表达式",
          body: [
            "Kotlin 的算术、比较与逻辑运算符与大多数语言相似。整数相除会得到整数商，想要小数结果需要把操作数写成浮点类型。取余运算符对负数也遵循数学上的定义。",
            "Kotlin 的运算符也是通过特定的成员函数或扩展函数实现的，例如加号对应 plus，因此可以被自定义类型重载。区间运算符两个点表示闭区间，until 表示不含终点，step 可指定步长。",
            " Elvis 运算符冒号问号是 Kotlin 的特色之一，用于给可空表达式提供默认值。范围检查用 in 与 !in，可以判断一个值是否落在区间或集合中。"
          ],
          code: `import kotlin.math.pow

fun main() {
    println(2.0.pow(10.0))
    println(7 / 2)
    println(7.0 / 2)
    println(7 % 3)
    println(5 > 3)
    println(true && false)
    println(!false)
    println(3 in 1..10)
    println(11 !in 1..10)

    val name: String? = null
    println(name ?: "匿名")
}`,
          codeCaption: "运算符、区间与 Elvis 运算符",
          keyPoints: [
            "整数相除得到整数商，浮点运算需使用浮点类型。",
            "区间用两个点或 until 表示，step 指定步长。",
            "in 与 !in 判断成员归属；幂运算用 pow 函数。",
            "Elvis 运算符冒号问号为可空值提供默认值。"
          ]
        },
        {
          title: "第 5 章 · 输入与输出",
          body: [
            "println 输出并换行，print 输出不换行。标准库的 readLine 从键盘读取一行并返回可空的 String，因为输入流可能已经结束，所以要用 Elvis 运算符提供默认值。",
            "Kotlin 承接 Java 的格式化输出能力，可以用 System.out.printf 配合占位符。百分号 s 对应字符串，百分号 d 对应整数，百分号 n 表示平台相关的换行。",
            "字符串模板让日常输出更简洁：美元符号加变量名即可插值，美元符号加花括号可以放任意表达式。注意在普通字符串中插入美元符号本身需要用反斜杠转义。"
          ],
          code: `fun main() {
    print("请输入姓名：")
    val name = readLine() ?: "匿名"
    println("你好，\$name！")

    val age = 25
    println("姓名：\$name，年龄：\$age")

    System.out.printf("格式化：%s %d%n", name, age)
    println("美元符号本身：\\$name")
}`,
          codeCaption: "输入输出与字符串模板",
          keyPoints: [
            "println 换行，print 不换行。",
            "readLine 返回可空值，用 Elvis 运算符提供默认值。",
            "System.out.printf 支持 C 风格格式化占位符。",
            "字符串模板可插入变量与表达式，美元符号需转义。"
          ]
        },
        {
          title: "第 6 章 · 选择结构",
          body: [
            "if 在 Kotlin 中既是语句也是表达式，作为表达式时会有返回值，因此可以直接把 if 的结果赋给变量。多分支用 else if，所有分支都带花括号时结构清晰。",
            "when 表达式比 if 链更适合多路分支，它按条件逐项匹配，支持多个值共用一个分支、范围判断、类型判断，也可以不带参数充当条件分支。",
            "when 必须有 else 分支，除非编译器能确认已经覆盖所有可能。因为 if 和 when 都有返回值，Kotlin 里很少需要三元运算符。"
          ],
          code: `fun main() {
    val score = 85

    if (score >= 90) {
        println("优秀")
    } else if (score >= 60) {
        println("及格")
    } else {
        println("不及格")
    }

    val grade = when (score / 10) {
        10, 9 -> "A"
        8, 7 -> "B"
        6 -> "C"
        else -> "D"
    }
    println("\$score 分是 \$grade 等级")

    val result = if (score >= 60) "通过" else "未通过"
    println(result)
}`,
          codeCaption: "if 表达式与 when 表达式",
          keyPoints: [
            "if 是表达式，可以直接把结果赋值给变量。",
            "when 支持多值、范围与类型匹配，需有 else 分支。",
            "when 可替代复杂的 if 链，可读性更好。",
            "Kotlin 没有三元运算符，用 if 表达式代替。"
          ]
        },
        {
          title: "第 7 章 · 循环结构",
          body: [
            "for 循环遍历区间、数组、集合等任何可迭代对象，写法是 for (item in collection)。配合区间与 step 可以灵活控制计数，downTo 则用于递减遍历。",
            "while 与 do...while 在条件为真时重复执行，do...while 至少执行一次。循环里用 break 跳出、continue 跳过本次，带标签的写法还能跳出外层循环。",
            "repeat 函数把重复固定次数的场景写得很简洁，它的 it 参数表示当前序号。需要索引时可以用 indices 属性或 withIndex 函数。"
          ],
          code: `fun main() {
    var sum = 0
    for (i in 1..10) {
        sum += i
    }
    println("1 到 10 的和 = \$sum")

    for (i in 1..10 step 2) {
        println("步长 2：\$i")
    }

    for (i in 5 downTo 1) {
        print("\$i ")
    }
    println()

    var i = 1
    while (i <= 5) {
        println("i = \$i")
        i++
    }

    repeat(3) { println("第 \${it + 1} 次") }
}`,
          codeCaption: "for / while / repeat 循环",
          keyPoints: [
            "for 遍历区间、数组与集合，用 in 关键字。",
            "step 指定步长，downTo 递减遍历。",
            "while 条件循环，break 跳出，continue 跳过本次。",
            "repeat 适合固定次数的重复，it 是当前序号。"
          ]
        },
        {
          title: "第 8 章 · 字符串",
          body: [
            "Kotlin 的 String 是不可变的。普通字符串用双引号创建，支持转义字符与模板插值；三引号字符串是原始字符串，内容按原样保留，常用于多行文本与正则表达式。",
            "原始字符串可用 trimMargin 去掉每行前的竖线前缀，从而既保持代码缩进又得到整洁的结果。字符串模板中的复杂表达式要用美元符号加花括号包起来。",
            "常用方法包括 uppercase、lowercase、trim、length、contains、replace、substring、split 等。这些函数大多返回新字符串，因为字符串本身不可变。"
          ],
          code: `fun main() {
    val a = "Hello"
    val b = "World"
    println(a + ", " + b)
    println(a.uppercase())
    println(a.lowercase())
    println(a.length)
    println(a[1])
    println(a.contains("ell"))
    println("  \$a  ".trim())
    println(a.replace("l", "L"))
    println(a.substring(1, 4))

    val raw = """
        |第一行
        |第二行
    """.trimMargin()
    println(raw)
}`,
          codeCaption: "普通字符串与原始字符串",
          keyPoints: [
            "字符串不可变，操作返回新字符串。",
            "三引号创建原始字符串，内容不做转义处理。",
            "trimMargin 可去除原始字符串的缩进前缀。",
            "uppercase/lowercase/trim/replace 是常用方法。"
          ]
        },
        {
          title: "第 9 章 · 数组与集合",
          body: [
            "Kotlin 用 arrayOf 创建数组，用方括号加下标访问元素，size 属性取长度。数组的元素类型固定，但可以用 Array<T> 泛型构造更复杂的数组。",
            "集合分为只读与可变两类：listOf、setOf、mapOf 创建只读集合，mutableListOf、mutableSetOf、mutableMapOf 创建可变集合。只读不等于不可变，只是没有提供修改接口。",
            "map 由键值对组成，可以用中缀函数 to 创建，读取用方括号加键名。集合与数组都能用 for 遍历，也都能使用丰富的扩展函数做变换。"
          ],
          code: `fun main() {
    val arr = arrayOf(1, 2, 3, 4, 5)
    println(arr[0])
    println(arr.size)
    println(arr.joinToString())

    val list = listOf(1, 2, 3, 4, 5)
    println(list[2])

    val mutable = mutableListOf(1, 2)
    mutable.add(3)
    mutable.removeAt(0)
    println(mutable)

    val set = setOf("a", "b", "a")
    println("集合大小 = \${set.size}")

    val map = mapOf("name" to "JetBrains", "year" to 2011)
    println(map["name"])
}`,
          codeCaption: "数组、List、Set 与 Map",
          keyPoints: [
            "arrayOf 创建数组，下标访问，size 取长度。",
            "listOf/setOf/mapOf 只读，mutable 版本可变。",
            "map 用 to 创建键值对，用方括号加键读取。",
            "joinToString 可把集合拼接为字符串。"
          ]
        },
        {
          title: "第 10 章 · 函数",
          body: [
            "用 fun 定义函数，参数写成名字加冒号加类型，返回类型写在参数列表之后。单表达式函数可以用等号简写，编译器会自动推断返回类型。",
            "Kotlin 支持默认参数与命名参数，调用时可以跳过有默认值的参数，也能按名字传参，这大大减少了对重载函数的需求。可变参数用 vararg 标记。",
            "函数是一等公民，可以作为参数传递或作为返回值。Unit 表示没有返回值，通常可以省略。局部函数可以在函数内部定义，用于封装只在一处使用的小逻辑。"
          ],
          code: `fun greet(name: String, greeting: String = "你好"): String {
    return "$greeting，$name！"
}

fun sumAll(vararg nums: Int): Int = nums.sum()

fun main() {
    println(greet("Kotlin"))
    println(greet("JetBrains", "早上好"))
    println(greet(greeting = "欢迎", name = "开发者"))
    println(sumAll(1, 2, 3, 4))

    val pair = Pair(1, "one")
    println("\${pair.first} - \${pair.second}")

    fun double(x: Int) = x * 2
    println(double(21))
}`,
          codeCaption: "函数、默认参数与命名参数",
          keyPoints: [
            "fun 定义函数，单表达式函数可用等号简写。",
            "默认参数与命名参数可减少对重载的需求。",
            "vararg 标记可变参数；Unit 表示无返回值。",
            "函数是一等公民，可传递与返回。"
          ]
        },
        {
          title: "第 11 章 · 类与对象",
          body: [
            "用 class 定义类，主构造函数直接写在类名之后。属性可以在主构造函数中用 val 或 var 声明，Kotlin 会自动生成字段与访问器，因此不需要手写 getter 和 setter。",
            "类的成员方法用 fun 定义，访问属性直接用名字。创建对象不需要 new 关键字，直接调用构造函数即可。init 块在主构造时执行，用于放置初始化逻辑。",
            "Kotlin 没有 static 关键字，静态成员通过伴生对象 companion object 定义。可见性默认是 public，还可以用 private、protected、internal 控制访问范围。"
          ],
          code: `class Person(val name: String, var age: Int) {
    init {
        println("创建对象：\$name")
    }

    fun introduce(): String = "我叫\$name，今年\$age岁。"

    fun isAdult(): Boolean = age >= 18

    companion object {
        const val SPECIES = "人类"
    }
}

fun main() {
    val p = Person("小红", 20)
    println(p.introduce())
    println(p.isAdult())
    p.age = 21
    println("\${p.name} 现在 \${p.age} 岁")
    println(Person.SPECIES)
}`,
          codeCaption: "类、主构造函数与伴生对象",
          keyPoints: [
            "主构造函数写在类名后，属性用 val/var 直接声明。",
            "创建对象不用 new；init 块在主构造时执行。",
            "自动生成访问器，无需手写 getter/setter。",
            "用 companion object 定义静态成员。"
          ]
        },
        {
          title: "第 12 章 · 继承、数据类与枚举",
          body: [
            "Kotlin 的类默认是 final，要被继承必须加 open 关键字。覆写方法同样需要显式写 override，这让继承关系一目了然，避免意外覆写。",
            "数据类用 data class 声明，编译器自动生成 equals、hashCode、toString、copy 与解构函数，非常适合表示只包含数据的模型。copy 可以方便地创建只改动部分字段的副本。",
            "枚举类用 enum class 定义，每个枚举常量都是对象，可以有属性和方法。密封类 sealed class 则用于表示受限的继承结构，常与 when 表达式配合做 exhaustive 匹配。"
          ],
          code: `open class Animal(val name: String) {
    open fun speak() = "\$name 发出声音"
}

class Dog(name: String) : Animal(name) {
    override fun speak() = "\$name 汪汪叫"
}

data class User(val name: String, val age: Int)

enum class Direction { NORTH, SOUTH, EAST, WEST }

fun main() {
    val dog: Animal = Dog("旺财")
    println(dog.speak())

    val u = User("小明", 18)
    println(u)
    println(u.copy(age = 19))
    val (n, a) = u
    println("\$n \$a")

    println(Direction.NORTH)
}`,
          codeCaption: "继承、数据类与枚举",
          keyPoints: [
            "类与方法默认 final，继承需 open，覆写需 override。",
            "data class 自动生成 equals/toString/copy 等方法。",
            "数据类支持解构，用括号声明多个变量。",
            "enum class 定义枚举，sealed class 表示受限继承。"
          ]
        },
        {
          title: "第 13 章 · 空安全",
          body: [
            "Kotlin 把可空性纳入类型系统：普通类型不可为 null，可空类型要在后面加问号。编译器会在可能为空的地方强制你处理，从根源上减少空指针异常。",
            "安全调用运算符问号点只在对象非空时调用方法，否则返回 null。Elvis 运算符冒号问号在左侧为 null 时返回右侧的默认值，两者搭配可以写出简洁又安全的代码。",
            "非空断言双叹号会强制把可空值当非空处理，一旦为 null 就抛出异常，应谨慎使用。let 函数配合安全调用能在非空时执行一段逻辑，是常见的链式写法。"
          ],
          code: `fun main() {
    val name: String? = null
    println(name?.length)
    println(name ?: "匿名")

    val len = name?.length ?: 0
    println("长度 = \$len")

    val maybe: String? = "Kotlin"
    println(maybe!!.uppercase())

    name?.let { println("名字是 \$it") }
    maybe?.let { println("大写是 \${it.uppercase()}") }

    val list: List<String>? = listOf("a", "b")
    println(list?.getOrNull(5) ?: "越界")
}`,
          codeCaption: "可空类型、安全调用与 Elvis 运算符",
          keyPoints: [
            "类型默认不可为 null，可空类型需加问号。",
            "问号点是安全调用，为 null 时不执行并返回 null。",
            "冒号问号是 Elvis 运算符，用于提供默认值。",
            "双叹号是非空断言，为 null 时抛异常，应谨慎使用。"
          ]
        },
        {
          title: "第 14 章 · Lambda 与集合函数式操作",
          body: [
            "Lambda 是匿名函数，用花括号包围，参数用箭头分隔，最后一个表达式是返回值。如果只有一个参数，可以省略声明直接用 it 访问，这让代码非常紧凑。",
            "集合的扩展函数是 Kotlin 函数式风格的精华：filter 按条件筛选，map 做映射，sorted 排序，fold 与 reduce 归约，any 与 all 做存在性判断，groupBy 分组。",
            "try...catch...finally 处理异常，try 也可作为表达式返回值。Kotlin 不检查受检异常，这简化了代码，但也要求开发者主动处理可能的错误情况。"
          ],
          code: `fun main() {
    val nums = listOf(5, 3, 8, 1, 9, 2)
    println(nums.filter { it % 2 == 0 })
    println(nums.map { it * it })
    println(nums.sorted())
    println(nums.fold(0) { acc, x -> acc + x })
    println(nums.any { it > 8 })
    println(nums.groupBy { if (it % 2 == 0) "偶" else "奇" })

    val add: (Int, Int) -> Int = { a, b -> a + b }
    println(add(3, 4))

    try {
        val x = 10 / 0
        println(x)
    } catch (e: ArithmeticException) {
        println("算术错误：\${e.message}")
    } finally {
        println("清理完成")
    }
}`,
          codeCaption: "Lambda、集合函数式操作与异常",
          keyPoints: [
            "Lambda 用花括号定义，单参数可省略并用 it 访问。",
            "filter/map/fold/groupBy 是常用集合扩展函数。",
            "函数类型写作 (Int, Int) -> Int。",
            "try/catch/finally 处理异常，try 可作为表达式。"
          ]
        },
        {
          title: "第 15 章 · 协程与学习路线",
          body: [
            "协程是 Kotlin 处理异步的强大工具，它比线程更轻量，可以在少量线程上运行大量并发任务。launch 启动一个协程并返回 Job，async 启动并返回 Deferred，用 await 获取结果。",
            "结构化并发是协程的核心理念：协程在作用域内启动，作用域会等待所有子协程完成，从而避免任务泄漏。delay 是非阻塞的等待，不会占用线程，适合高并发场景。",
            "进阶方向包括 Flow 数据流、Room 数据库、Ktor 服务端与 Kotlin Multiplatform。学习路线建议：先吃透语法与空安全，再练习集合函数式操作，然后理解类与对象模型，最后进入协程与 Android 实战。"
          ],
          code: `// 需要依赖：kotlinx-coroutines-core
import kotlinx.coroutines.*

fun main() = runBlocking {
    val job = launch {
        repeat(3) { i ->
            println("协程工作中 \$i")
            delay(100L)
        }
    }
    job.join()

    val deferred = async {
        delay(100L)
        42
    }
    println("结果 = \${deferred.await()}")
}`,
          codeCaption: "协程：launch、async 与结构化并发",
          keyPoints: [
            "协程比线程轻量，delay 是非阻塞等待。",
            "launch 返回 Job，async 返回 Deferred，await 取结果。",
            "结构化并发让作用域负责管理子协程生命周期。",
            "进阶方向：Flow、Room、Ktor 与 Kotlin Multiplatform。"
          ]
        }
      ]
    }
  ]
});
