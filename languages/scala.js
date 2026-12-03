/* Scala · 语言档案（已校准）
   依据：Scala 官方历史、EPFL 公告、Lightbend 时间线
   关键事实：Martin Odersky 于 2004 年发布 Scala；2006 年 Scala 2.0；
   2011 年 Typesafe（现 Lightbend）成立推动 Akka/Play；
   2015 年 Scala 2.11；2021 年 Scala 3.0（Dotty）。*/
LANG_REGISTRY.push({
  id: "scala",
  name: "Scala",
  zhName: "斯卡拉语言",
  born: 2004,
  creator: "Martin Odersky / EPFL",
  color: "#dc322f",
  paradigm: "面向对象 / 函数式 / 静态类型",
  tagline: "融合面向对象与函数式的 JVM 语言，以优雅的类型系统和响应式生态著称。",
  flagship: false,

  rings: [
    {
      year: 2004,
      version: "Scala 1.0",
      title: "首次发布",
      desc: "Martin Odersky 在 EPFL 发布 Scala，名字意为可扩展的语言，目标是融合面向对象与函数式编程，并运行在 JVM 上。"
    },
    {
      year: 2006,
      version: "Scala 2.0",
      title: "重大重构",
      desc: "Scala 2.0 发布，重构了类型系统与集合库，确立了此后多年版本的基础架构，语言开始走向成熟。"
    },
    {
      year: 2009,
      version: "Akka 生态起步",
      title: "并发框架诞生",
      desc: "Akka 工具包出现，基于 Actor 模型提供响应式并发能力，后来与 Play、Spray 一起构成 Scala 生态的重要支柱。"
    },
    {
      year: 2011,
      version: "Typesafe 成立",
      title: "商业化推动",
      desc: "Typesafe 公司成立（后更名为 Lightbend），由 Martin Odersky 担任首席架构师，推动 Scala、Akka 与 Play 框架的企业应用。"
    },
    {
      year: 2015,
      version: "Scala 2.11",
      title: "稳定与优化",
      desc: "Scala 2.11 发布，聚焦性能优化、模块化与 Java 8 互操作，集合库进一步改进，成为广泛使用的稳定版本。"
    },
    {
      year: 2016,
      version: "Scala 2.12",
      title: "拥抱 Java 8",
      desc: "Scala 2.12 发布，利用 Java 8 的 lambda 与默认方法生成更紧凑的字节码，提升运行性能并加强与 Java 生态的融合。"
    },
    {
      year: 2021,
      version: "Scala 3.0",
      title: "Dotty 新纪元",
      desc: "Scala 3.0 发布，基于重新设计的 Dotty 编译器，引入given、扩展方法、枚举与更简洁的语法，显著降低入门门槛。"
    }
  ],

  influencedBy: ["java", "haskell", "lisp", "smalltalk"],
  influences: ["kotlin", "dart"],

  tutorials: [
    {
      id: "scala-zero",
      title: "Scala 零基础完整教程",
      desc: "从变量与函数到样例类、Option、模式匹配与高阶函数，再到隐式转换与 Future，系统掌握这门融合两种范式的 JVM 语言。",
      level: "系统课程",
      chapters: [
        {
          title: "第 1 章 · 认识 Scala",
          body: [
            "Scala 由 Martin Odersky 于 2004 年在 EPFL 发布，名字是 Scalable Language 的缩写，意为可扩展的语言。它运行在 JVM 上，与 Java 库无缝互操作。",
            "Scala 最大的特点是融合面向对象与函数式编程：一切皆对象，同时函数也是一等公民。强静态类型系统配合类型推断，让代码既安全又简洁。",
            "Scala 是 Apache Spark、Kafka 等大数据框架的实现语言，Akka 与 Play 则让它在响应式系统中大放异彩。2021 年的 Scala 3 带来了更简洁的语法。本教程从零起步。"
          ],
          keyPoints: [
            "2004 年由 Martin Odersky 在 EPFL 发布。",
            "运行在 JVM 上，与 Java 完全互操作。",
            "融合面向对象与函数式，静态类型且支持类型推断。",
            "Spark、Kafka、Akka、Play 是 Scala 的代表性生态。"
          ],
          code: `object FirstLook {
  def main(args: Array[String]): Unit = {
    val nums = List(1, 2, 3, 4, 5)
    println(nums.map(_ * 2))
  }
}`,
          codeCaption: "函数式集合操作初体验"
        },
        {
          title: "第 2 章 · 环境与第一个程序",
          body: [
            "学习 Scala 需要 JDK 8 或更高版本，再安装 scala 编译器与 sbt 构建工具。用 scala -version 验证，用 scala 命令进入交互式 REPL，适合边学边试。",
            "Scala 程序必须放在对象里，入口是 main 方法，写法是 def main(args: Array[String]): Unit。println 输出一行文本，语句末尾不需要分号。",
            "字符串插值在 Scala 中很常用：在字符串前加 s，就能用美元符号插入变量，复杂表达式要用美元符号加花括号。编译运行可用 scalac 加 scala，或用 sbt run。"
          ],
          code: `// Hello.scala —— 第一个 Scala 程序
object Hello {
  def main(args: Array[String]): Unit = {
    println("Hello, LangRings!")
    println(s"1 + 2 = \${1 + 2}")

    val name = "Scala"
    println(s"你好, \$name!")
  }
}`,
          codeCaption: "第一个 Scala 程序",
          keyPoints: [
            "需要 JDK 与 scala 编译器，sbt 是常用构建工具。",
            "程序入口是对象中的 def main(args: Array[String]): Unit。",
            "println 输出一行，语句末尾无需分号。",
            "字符串前加 s 即可用美元符号做插值。"
          ]
        },
        {
          title: "第 3 章 · 变量与基本类型",
          body: [
            "Scala 用 val 声明不可变变量，用 var 声明可变变量。函数式风格推荐优先使用 val，不可变性让程序更容易推理，也更安全。",
            "基本类型包括 Int、Long、Float、Double、Boolean、Char、String 等，它们都是真正的对象，因此能调用方法。类型一般可自动推断，也可在变量名后显式标注。",
            "Scala 的命名与风格接近 Java，但表达式末尾没有分号。用 getClass 可以查看变量的实际类型，这在 REPL 中探索时非常方便。"
          ],
          code: `object Types {
  def main(args: Array[String]): Unit = {
    val n: Int = 42
    val pi: Double = 3.14159
    val ok: Boolean = true
    val msg: String = "Scala rules"
    val c: Char = 'S'

    println(n.getClass.getSimpleName)
    println(s"\$n \$pi \$ok \$msg \$c")

    var count = 0
    count += 1
    println(s"count = \$count")

    val big = n.toLong
    println(s"big = \$big")
  }
}`,
          codeCaption: "val / var 与基本类型",
          keyPoints: [
            "val 不可变，var 可变，推荐优先使用 val。",
            "基本类型都是对象，可调用方法。",
            "类型通常可推断，也可显式标注。",
            "用 getClass 查看实际类型，便于探索。"
          ]
        },
        {
          title: "第 4 章 · 运算符与表达式",
          body: [
            "Scala 的运算符大多是方法调用的语法糖：加号对应 plus 方法，因此可以被自定义类型重载。整数相除得到整数商，想要小数需使用浮点操作数。",
            "区间用 to 或 until 创建，to 包含终点，until 不包含。by 指定步长。区间可以直接传给循环，也能调用 sum、map 等集合方法。",
            "比较与逻辑运算返回布尔值。Scala 中几乎所有语法结构都是表达式：if 表达式返回分支的值，块表达式返回最后一条语句的值，这让代码可以像搭积木一样自由组合。"
          ],
          code: `object Ops {
  def main(args: Array[String]): Unit = {
    println(math.pow(2, 10))
    println(7 / 2)
    println(7.0 / 2)
    println(7 % 3)
    println(5 > 3)
    println(true && false)
    println(!false)
    println(3 to 10)
    println(1 until 10 by 2)
    println((1 to 10).sum)
  }
}`,
          codeCaption: "运算符、区间与表达式",
          keyPoints: [
            "运算符本质是方法调用，可被重载。",
            "整数相除得到整数商，浮点运算需浮点操作数。",
            "to 含终点，until 不含终点，by 指定步长。",
            "区间是集合，可直接调用 sum 等方法。"
          ]
        },
        {
          title: "第 5 章 · 输入与输出",
          body: [
            "print 不换行，println 换行。scala.io.StdIn.readLine 从键盘读取一行文本，返回字符串。它是 Scala 2 之后推荐的标准输入方式。",
            "Scala 提供三种字符串插值器：s 用于普通插值，f 支持格式化，raw 保留反斜杠不做转义。f 插值器里可以指定精度和宽度，非常适合输出规整的数据。",
            "printf 沿用 Java 的格式化占位符，百分号 s、百分号 d、百分号 f 分别对应字符串、整数与浮点数。百分号 n 表示平台相关的换行。"
          ],
          code: `object IOExample {
  def main(args: Array[String]): Unit = {
    print("请输入姓名：")
    val name = scala.io.StdIn.readLine()
    println(s"你好，\$name！")

    val age = 25
    println(f"姓名：\$name%s，年龄：\$age%d")
    printf("格式化：%s %d%n", name, age)
    println(raw"第一行\\n第二行")
  }
}`,
          codeCaption: "输入输出与三种插值器",
          keyPoints: [
            "StdIn.readLine 读取一行输入。",
            "s 插值普通变量，f 插值可格式化，raw 不转义。",
            "f 插值器支持精度控制，如 %.2f。",
            "printf 使用 C 风格占位符。"
          ]
        },
        {
          title: "第 6 章 · 选择结构",
          body: [
            "Scala 的 if 是表达式，会返回分支的值。单分支时如果只有一条语句，可以省略花括号。多个分支用 else if 与 else 串联。",
            "模式匹配用 match 表达式实现，能力远强于普通的 switch。case 后可以跟字面量、变量、类型、范围甚至更复杂的模式，竖线表示多个可选值。",
            "match 必须覆盖所有情况，否则会抛出 MatchError。用下划线作为兜底分支是常见做法。因为 if 与 match 都有值，可以直接把结果赋给变量。"
          ],
          code: `object Choice {
  def main(args: Array[String]): Unit = {
    val score = 85
    if (score >= 90) println("优秀")
    else if (score >= 60) println("及格")
    else println("不及格")

    val grade = score / 10 match {
      case 10 | 9 => "A"
      case 8 | 7  => "B"
      case 6      => "C"
      case _      => "D"
    }
    println(s"\$score 分是 \$grade 等级")

    val passed = if (score >= 60) "通过" else "未通过"
    println(passed)
  }
}`,
          codeCaption: "if 表达式与 match 模式匹配",
          keyPoints: [
            "if 是表达式，返回分支的值，可赋给变量。",
            "match 支持字面量、多值、类型等多种模式。",
            "必须覆盖所有情况，用下划线兜底。",
            "模式匹配比传统 switch 更强大。"
          ]
        },
        {
          title: "第 7 章 · 循环结构",
          body: [
            "for 推导式遍历集合或区间，写法是 for (i <- 1 to 10)。配合 by 可指定步长，用负数步长可以递减遍历。for 还能加入守卫条件与多重生成器。",
            "while 循环与其他语言类似，条件为真时重复执行。Scala 没有 break 关键字，通常用条件判断、集合方法或返回语句替代。",
            "函数式风格更推荐用 foreach、map 等高阶函数代替命令式循环。for 推导式加上 yield 还能生成新集合，这是 Scala 处理集合的常用手段。"
          ],
          code: `object Loops {
  def main(args: Array[String]): Unit = {
    var sum = 0
    for (i <- 1 to 10) sum += i
    println(s"1 到 10 的和 = \$sum")

    for (i <- 1 to 10 by 2) println(s"步长 2：\$i")
    for (i <- 5 to 1 by -1) print(s"\$i ")
    println()

    var i = 1
    while (i <= 5) {
      println(s"i = \$i")
      i += 1
    }

    (1 to 3).foreach(n => println(s"第 \$n 次"))

    val doubled = for (n <- 1 to 5) yield n * 2
    println(doubled.mkString(", "))
  }
}`,
          codeCaption: "for、while 与 for/yield",
          keyPoints: [
            "for 用箭头符号遍历集合，by 指定步长。",
            "Scala 没有 break，建议用集合方法替代。",
            "foreach 是函数式遍历的常用方法。",
            "for 加 yield 可生成新集合。"
          ]
        },
        {
          title: "第 8 章 · 字符串",
          body: [
            "Scala 的字符串基于 Java String，不可变且支持丰富方法。toUpperCase、toLowerCase、trim、length、contains、replace、substring、split 都是常用操作。",
            "三种插值器各有用途：s 做普通插值，f 做格式化插值并可指定精度，raw 保留反斜杠原样。若要在 f 插值器中使用表达式，要用美元符号加花括号包起来。",
            "字符串可以用加号连接，也可以用乘号重复。多行文本可用三引号字符串，内容原样保留，适合写正则表达式或模板文本。若需去除每行的公共缩进，可调用 stripMargin 方法。"
          ],
          code: `object Strings {
  def main(args: Array[String]): Unit = {
    val a = "Hello"
    val b = "World"
    println(a + ", " + b)
    println(a.toUpperCase)
    println(a.toLowerCase)
    println(a.length)
    println(a.charAt(1))
    println(a.contains("ell"))
    println("  " + a + "  ".trim)
    println(a.replace("l", "L"))
    println(a.substring(1, 4))

    val name = "Scala"
    val score = 95.5
    println(s"\$name 得分 \$score")
    println(f"\$name%s 的分数：\${score * 2}%.2f")
    println(raw"第一行\\n第二行")
  }
}`,
          codeCaption: "字符串方法与插值器",
          keyPoints: [
            "字符串不可变，基于 Java String。",
            "s/f/raw 三种插值器分别用于普通、格式化与原始文本。",
            "f 插值器的表达式要包在美元符号加花括号里。",
            "三引号字符串保留原始内容，适合多行文本。"
          ]
        },
        {
          title: "第 9 章 · 数组与集合",
          body: [
            "Scala 的集合分为可变与不可变两大体系，默认优先使用不可变集合。Array 是可变的定长结构，用圆括号加下标访问元素，这与 Java 的方括号不同。",
            "List 是不可变链表，head 取首元素、tail 取剩余部分，构造时用双冒号操作符。Set 自动去重，Map 保存键值对，用箭头创建映射关系。",
            "集合库提供大量高阶函数：map、filter、foldLeft、reduceLeft、groupBy 等。不可变集合的操作返回新集合，很符合函数式编程的风格。"
          ],
          code: `object Collections {
  def main(args: Array[String]): Unit = {
    val arr = Array(1, 2, 3, 4, 5)
    println(arr(0))
    println(arr.length)
    println(arr.mkString(", "))

    val list = List(1, 2, 3, 4, 5)
    println(list.head)
    println(list.tail)
    println(list.map(_ * 2))

    val mutable = scala.collection.mutable.ArrayBuffer(1, 2)
    mutable += 3
    println(mutable)

    val set = Set("a", "b", "a")
    println(s"集合大小 = \${set.size}")

    val map = Map("name" -> "Martin", "year" -> 2004)
    println(map("name"))
  }
}`,
          codeCaption: "Array、List、Set 与 Map",
          keyPoints: [
            "集合分可变与不可变，默认推荐不可变版本。",
            "数组用圆括号加下标访问，List 用 head/tail。",
            "Set 去重，Map 用箭头定义键值对。",
            "mkString 可把集合按分隔符拼接成字符串。"
          ]
        },
        {
          title: "第 10 章 · 函数",
          body: [
            "用 def 定义方法，参数与返回值都标注类型。单表达式方法可省略花括号。方法与函数的区别是：方法属于对象，而函数是可以赋值给变量的一等对象。",
            "Scala 支持默认参数与命名参数，调用时可以按名字传参。变长参数用星号标记。函数类型写作参数类型箭头返回类型，可以用 lambda 字面量创建函数值。",
            "偏应用函数与柯里化是 Scala 的特色：可以把多参数函数转成单参数函数链。嵌套函数可以在方法内部定义，用于封装局部逻辑。"
          ],
          code: `object Functions {
  def greet(name: String, greeting: String = "你好"): String =
    s"\$greeting，\$name！"

  def sumAll(nums: Int*): Int = nums.sum

  def main(args: Array[String]): Unit = {
    println(greet("Scala"))
    println(greet("Martin", "早上好"))
    println(greet(name = "开发者", greeting = "欢迎"))
    println(sumAll(1, 2, 3, 4))

    val square: Int => Int = x => x * x
    println(square(5))

    def twice(f: Int => Int, x: Int): Int = f(f(x))
    println(twice(square, 3))
  }
}`,
          codeCaption: "方法、函数值与 lambda",
          keyPoints: [
            "def 定义方法，函数可作为值赋给变量。",
            "支持默认参数、命名参数与变长参数。",
            "函数类型写作 Int => Int 这类形式。",
            "高阶函数接收函数作为参数。"
          ]
        },
        {
          title: "第 11 章 · 类与对象",
          body: [
            "用 class 定义类，主构造器直接写在类名之后的括号里。val 参数生成只读属性，var 参数生成可变属性，类体中的语句会在构造时执行。",
            "Scala 没有 static 关键字，取而代之的是单例对象 object。与类同名的 object 称为伴生对象，可以访问类的私有成员，常用来放置工厂方法。",
            "apply 方法让对象可以像函数一样调用，Scala 的集合构造函数正是利用了这一点。case class 会自动生成 apply 与 unapply，因此可以不用 new 关键字创建对象。"
          ],
          code: `class Person(val name: String, var age: Int) {
  def introduce(): String = s"我叫\$name，今年\$age岁。"
  def isAdult: Boolean = age >= 18
  override def toString: String = s"Person(\$name, \$age)"
}

object Classes {
  def main(args: Array[String]): Unit = {
    val p = new Person("小红", 20)
    println(p.introduce())
    println(p.isAdult)
    p.age = 21
    println(s"\${p.name} 现在 \${p.age} 岁")
    println(p.toString)
  }
}`,
          codeCaption: "类、主构造器与单例对象",
          keyPoints: [
            "主构造器写在类名后，val/var 参数生成属性。",
            "object 定义单例对象，与类同名的是伴生对象。",
            "apply 方法让对象可像函数一样调用。",
            "case class 自动生成 apply，可省略 new。"
          ]
        },
        {
          title: "第 12 章 · 继承、特质与样例类",
          body: [
            "Scala 用 extends 继承类，用 with 混入特质。特质 trait 是 Scala 的核心抽象机制，既能声明抽象方法，也能提供具体实现，弥补了单继承的限制。",
            "样例类 case class 为不可变数据建模而生，自动提供 equals、hashCode、toString、copy 与模式匹配支持。copy 方法可以只修改部分字段，生成新对象。",
            "密封特质 sealed trait 限制所有实现必须在同一文件中，让模式匹配可以穷尽所有情况，编译器能给出警告，常用于代数数据类型。"
          ],
          code: `trait Speakable {
  def speak(): String
}

class Animal(val name: String) {
  def sound(): String = s"\$name 发出声音"
}

class Dog(name: String) extends Animal(name) with Speakable {
  def speak(): String = s"\$name 汪汪叫"
  override def sound(): String = speak()
}

case class User(name: String, age: Int)

sealed trait Direction
case object North extends Direction
case object South extends Direction

object Inheritance {
  def main(args: Array[String]): Unit = {
    val dog = new Dog("旺财")
    println(dog.sound())
    println(dog.speak())

    val u = User("小明", 18)
    println(u)
    println(u.copy(age = 19))
    val (n, a) = User.unapply(u).get
    println(s"\$n \$a")

    val d: Direction = North
    println(d)
  }
}`,
          codeCaption: "继承、特质、样例类与密封特质",
          keyPoints: [
            "extends 继承类，with 混入特质。",
            "trait 可含抽象与具体实现，替代多重继承。",
            "case class 自动生成 equals/copy/toString。",
            "sealed trait 让模式匹配可穷尽检查。"
          ]
        },
        {
          title: "第 13 章 · Option、模式匹配与异常",
          body: [
            "Option 是 Scala 表达可选值的类型，只有 Some 与 None 两种。它用类型系统提醒你值可能不存在，从而避免空指针异常。getOrElse 提供默认值，map 可对可能的值做变换。",
            "模式匹配用 match 加 case 实现，可以匹配类型、常量、样例类结构甚至 Option。配合 Some 与 None，能安全地拆解可选值。",
            "异常处理用 try...catch...finally，catch 分支同样使用模式匹配。Scala 不强制捕获受检异常，但合理的错误处理依然是良好实践。"
          ],
          code: `object OptionExample {
  def main(args: Array[String]): Unit = {
    val name: Option[String] = None
    println(name.getOrElse("匿名"))
    println(name.map(_.toUpperCase))

    val maybe: Option[String] = Some("Scala")
    println(maybe.map(_.length).getOrElse(0))

    val x: Any = 42
    x match {
      case n: Int    => println(s"整数 \$n")
      case s: String => println(s"字符串 \$s")
      case _         => println("未知类型")
    }

    try {
      val r = 10 / 0
      println(r)
    } catch {
      case e: ArithmeticException =>
        println(s"算术错误：\${e.getMessage}")
    } finally {
      println("清理完成")
    }
  }
}`,
          codeCaption: "Option、match 与异常处理",
          keyPoints: [
            "Option 有 Some 与 None，避免直接用 null。",
            "getOrElse 提供默认值，map 变换可选值。",
            "match 可按类型、常量与结构匹配。",
            "catch 用模式匹配捕获异常，finally 总会执行。"
          ]
        },
        {
          title: "第 14 章 · 高阶函数与集合变换",
          body: [
            "接受函数作为参数或返回函数的函数称为高阶函数。Scala 的集合库大量使用高阶函数：filter 筛选、map 映射、sorted 排序、exists 与 forall 做存在性判断。",
            "foldLeft 从左向右归约集合，reduceLeft 不提供初始值。占位符语法下划线能让 lambda 更简洁，例如 nums.map(_ * 2)。多个下划线依次代表多个参数。",
            "groupBy 按条件把集合分组，返回 Map。flatMap 先映射再展平，常用于处理嵌套集合。掌握这些函数，就能用很少的代码完成复杂的数据处理。"
          ],
          code: `object HigherOrder {
  def main(args: Array[String]): Unit = {
    val nums = List(5, 3, 8, 1, 9, 2)
    println(nums.filter(_ % 2 == 0))
    println(nums.map(x => x * x))
    println(nums.sorted)
    println(nums.foldLeft(0)(_ + _))
    println(nums.reduceLeft(_ + _))
    println(nums.exists(_ > 8))
    println(nums.forall(_ > 0))
    println(nums.groupBy(_ % 2))

    val add: (Int, Int) => Int = (a, b) => a + b
    println(add(3, 4))

    println(nums.flatMap(n => List(n, n * 2)))
  }
}`,
          codeCaption: "高阶函数与集合变换",
          keyPoints: [
            "高阶函数接收函数参数或返回函数。",
            "filter/map/sorted/foldLeft 是常用变换。",
            "下划线占位符可简化 lambda 写法。",
            "groupBy 分组，flatMap 映射并展平。"
          ]
        },
        {
          title: "第 15 章 · 隐式、Future 与学习路线",
          body: [
            "隐式机制是 Scala 的特色：implicit 参数可由编译器自动填充，隐式类能为已有类型添加方法。Scala 3 用 given 与 using 让这套机制更清晰。",
            "Future 表示异步计算的结果，配合 ExecutionContext 执行。它不会阻塞当前线程，可以用 foreach 处理结果，或用 Await.result 等待完成。Akka 的 Actor 模型则提供了另一套响应式并发方案。",
            "学习路线建议：先掌握 val、函数与集合，再吃透样例类、Option 与模式匹配，然后理解特质与隐式，最后进入 Future、Akka 或 Spark。多读优秀开源代码，是提升 Scala 功力的有效方式。"
          ],
          code: `// 需要 scala.concurrent 与 ExecutionContext
import scala.concurrent.{Future, Await}
import scala.concurrent.ExecutionContext.Implicits.global
import scala.concurrent.duration._

object AsyncExample {
  implicit class RichInt(val n: Int) extends AnyVal {
    def squared: Int = n * n
  }

  def main(args: Array[String]): Unit = {
    val f = Future {
      Thread.sleep(100)
      42
    }
    f.foreach(v => println(s"结果 = \$v"))
    println(Await.result(f, 2.seconds))

    println(s"5 的平方 = \${5.squared}")
  }
}`,
          codeCaption: "隐式类与 Future 异步计算",
          keyPoints: [
            "implicit 参数由编译器自动填充；Scala 3 改用 given/using。",
            "隐式类可为已有类型扩展方法。",
            "Future 表示异步结果，Await.result 等待完成。",
            "进阶方向：Akka、Spark、Play 与 Scala 3。"
          ]
        }
      ]
    }
  ]
});
