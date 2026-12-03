/* Groovy · 语言档案（已校准）
   依据：Groovy 官方历史、Apache Groovy 发布公告、Gradle 官方资料
   关键事实：2003 年 James Strachan 与 Bob McWhirter 启动项目；2007 年 1.0；
   2012 年 Gradle 采用 Groovy 作为构建脚本语言；2015 年 2.4；2020 年 3.0；2023 年 4.0。*/
LANG_REGISTRY.push({
  id: "groovy",
  name: "Groovy",
  zhName: "Groovy 语言",
  born: 2003,
  creator: "James Strachan / Bob McWhirter",
  color: "#4298b8",
  paradigm: "动态类型 / JVM / 面向对象 / 脚本",
  tagline: "运行在 JVM 上的灵活动态语言，既像脚本一样轻快，又能无缝调用 Java，更是 Gradle 构建脚本的灵魂。",
  flagship: false,

  rings: [
    {
      year: 2003,
      version: "Groovy 项目启动",
      title: "项目诞生",
      desc: "James Strachan 与 Bob McWhirter 启动 Groovy，希望为 Java 平台带来一门像 Python 与 Ruby 那样简洁灵活的动态语言。"
    },
    {
      year: 2007,
      version: "Groovy 1.0",
      title: "第一个正式版",
      desc: "Groovy 1.0 发布，确立了与 Java 高度互操作的语法、闭包、动态能力与构建器特性，开始在生产环境中站稳脚跟。"
    },
    {
      year: 2012,
      version: "Gradle 采用 Groovy",
      title: "构建生态爆发",
      desc: "Gradle 选择 Groovy 作为构建脚本语言，借助 DSL 描述构建过程。这一决定让 Groovy 进入几乎所有 Java 项目的工具链。"
    },
    {
      year: 2015,
      version: "Groovy 2.4",
      title: "重要稳定版",
      desc: "Groovy 2.4 发布，带来静态类型检查、静态编译与性能改进，同时保持动态特性，成为被广泛使用的长期版本。"
    },
    {
      year: 2020,
      version: "Groovy 3.0",
      title: "语法现代化",
      desc: "Groovy 3.0 发布，引入 Parrot 解析器、do while 循环、Java 风格 lambda 等语法，并持续提升对最新 Java 版本的兼容。"
    },
    {
      year: 2023,
      version: "Groovy 4.0",
      title: "持续进化",
      desc: "Groovy 4.0 强化 sealed 类型、记录类与 switch 表达式等现代特性，进一步缩短与 Java 语法的距离，生态保持活跃。"
    }
  ],

  influencedBy: ["java", "ruby", "python"],
  influences: ["kotlin", "scala"],

  tutorials: [
    {
      id: "groovy-zero",
      title: "Groovy 零基础完整教程",
      desc: "从第一行 println 到变量、闭包、集合、元编程与 DSL，循序渐进掌握这门 JVM 上灵活而强大的动态语言。",
      level: "系统课程",
      chapters: [
        {
          title: "第 1 章 · 认识 Groovy",
          body: [
            "Groovy 诞生于 2003 年，由 James Strachan 与 Bob McWhirter 发起，目标是给 Java 平台带来一门更简洁、更灵活的语言。它运行在 JVM 上，语法与 Java 相似，却更加轻快。",
            "Groovy 是动态类型语言，变量可以不声明类型；它同时支持闭包、元编程与构建器，写脚本和写应用都很顺手。最重要的是，它能直接调用 Java 类库，学习成本因此大幅降低。",
            "2007 年发布 1.0 后，Groovy 逐渐被生产环境接受。2012 年 Gradle 采用它作为构建脚本语言，让几乎所有 Java 项目都间接接触到了 Groovy，这也是它最广泛的应用场景。"
          ],
          keyPoints: [
            "2003 年启动，目标是让 Java 平台拥有灵活的动态语言。",
            "运行在 JVM 上，与 Java 类库完全互操作。",
            "支持动态类型、闭包、元编程与构建器。",
            "Gradle 构建脚本让 Groovy 进入主流 Java 工具链。"
          ]
        },
        {
          title: "第 2 章 · 环境与第一个程序",
          body: [
            "安装 Groovy 很简单：从官网下载解压后把 bin 目录加入 PATH， macOS 用户也可以用 Homebrew。安装后用 groovy -v 验证版本，用 groovysh 进入交互式命令行练习。",
            "Groovy 脚本以 .groovy 为扩展名，无需定义类与 main 方法，代码从上到下直接执行。一行代码就能完成任务，这正是脚本语言最直观的地方。",
            "运行方式是 groovy hello.groovy。println 输出并换行，print 不换行。注释支持双斜杠与斜杠星号，与 Java 一致。Groovy 代码甚至可以不用分号结尾。"
          ],
          code: `// hello.groovy —— 第一个 Groovy 程序
println "Hello, LangRings!"

def name = "Groovy"
def year = 2003
println "你好，\${name}！诞生于 \${year} 年"

/* 多行注释
   分号通常可以省略 */
print "这一行不换行"
println "接上一行"`,
          codeCaption: "第一个 Groovy 脚本与字符串插值",
          keyPoints: [
            "用 groovy 命令运行 .groovy 脚本，用 groovysh 交互练习。",
            "脚本无需 main 方法，代码直接从上到下执行。",
            "println 换行，print 不换行，行尾分号可省略。",
            "双引号字符串支持 \${} 插值，是 Groovy 的常用特性。"
          ]
        },
        {
          title: "第 3 章 · 变量与基本类型",
          body: [
            "Groovy 用 def 声明变量，此时类型在运行时推断；也可以显式写出类型，例如 int、String、List。变量声明后，Groovy 会在底层自动装箱为对应的包装类型。",
            "Groovy 的数字支持 BigDecimal 字面量，例如 3.14 默认是 BigDecimal，这比浮点数更适合金额计算。整数可以用下划线分隔，例如 1_000_000，提高可读性。",
            "Groovy 一切皆对象，没有Java那种原始类型的区别。用 getClass 可以查看变量所属的类，class 属性则能拿到完整的类型名称，动态特性让类型检查发生在运行时。"
          ],
          code: `def i = 42
def d = 3.14
def s = "Groovy"
def flag = true
def nothing = null

println i.getClass().simpleName
println d.getClass().simpleName
println s.getClass().simpleName
println flag.getClass().simpleName
println nothing

int explicit = 7
String text = "显式类型"
println "explicit = \${explicit}, text = \${text}"`,
          codeCaption: "def 声明、类型推断与显式类型",
          keyPoints: [
            "def 声明变量，类型在运行时推断。",
            "Groovy 的小数字面量默认是 BigDecimal，适合精确计算。",
            "Groovy 中一切皆对象，可随时用 getClass 查看类型。",
            "也可以像 Java 一样显式声明类型。"
          ]
        },
        {
          title: "第 4 章 · 运算符与表达式",
          body: [
            "Groovy 的算术运算符与 Java 类似，但更强大：两个整数相除得到 BigDecimal，乘方用两个星号表示。取模、自增自减与复合赋值运算符都可以使用。",
            "Groovy 增加了一些实用运算符：in 判断元素是否属于集合，太空船运算符返回负零正表示比较结果，安全导航运算符可以在对象为 null 时避免空指针异常。",
            "Elvis 运算符是三目运算符的简写，当左侧为真值就取它，否则取右侧默认值，非常适合处理空值。逻辑运算依旧是 &&、|| 与感叹号。"
          ],
          code: `println 2 ** 10
println 7 / 2
println 7.intdiv(2)
println 5 % 3
println "c" in ["a", "b", "c"]
println 3 <=> 5

def user = null
println user?.name
println user?.name ?: "匿名用户"

def score = 85
println score >= 60 && score < 100`,
          codeCaption: "乘方、in、安全导航与 Elvis 运算符",
          keyPoints: [
            "乘方用两个星号，in 可判断集合是否包含元素。",
            "安全导航运算符避免 null 对象引发的空指针异常。",
            "Elvis 运算符为表达式提供简洁的默认值写法。",
            "太空船运算符用负零正三个值表示比较结果。"
          ]
        },
        {
          title: "第 5 章 · 输入与输出",
          body: [
            "println 是最常用的输出方法，它会调用对象的 toString 再打印并换行。print 不换行，printf 则支持格式化字符串，沿用 C 风格的百分号占位符。",
            "读取控制台输入可以用 System.console 的 readLine，也可以在脚本里使用 BufferedReader 包装 System.in。Groovy 的 Elvis 运算符能很方便地给空输入设置默认值。",
            "双引号字符串支持插值，单引号字符串是纯文本。三引号字符串可以保留换行与缩进，适合写多行文本。字符串插值本质是 GString，它在输出时才求值。"
          ],
          code: `print "请输入姓名："
def name = System.console()?.readLine() ?: "匿名"
println "你好，\${name}！"

def age = 25
printf("姓名：%s，年龄：%d%n", name, age)

def plain = '这里 \${name} 不会被插值'
def gstring = "这里 \${name} 会被插值"
println plain
println gstring

def multi = '''第一行
第二行'''
println multi`,
          codeCaption: "输入输出、GString 与三引号字符串",
          keyPoints: [
            "println 换行，print 不换行，printf 支持格式化。",
            "System.console 的 readLine 读取一行输入。",
            "双引号字符串会插值，单引号字符串是纯文本。",
            "三引号字符串保留换行，适合多行文本。"
          ]
        },
        {
          title: "第 6 章 · 选择结构",
          body: [
            "Groovy 的 if 语句与 Java 写法一致，条件为真时执行对应分支。Groovy 对真值判断更宽松：非空字符串、非零数字、非空集合都视为真，null 与空值视为假。",
            "switch 在 Groovy 中得到了增强，case 不仅匹配常量，还能匹配类型、范围与正则表达式。这让 switch 可以替代不少冗长的 if 判断链。",
            "Groovy 还有 Elvis 运算符与三目运算符用于简单条件取值。结合 asType 与 in 运算符，可以写出表达力很强却依然易读的条件逻辑。"
          ],
          code: `def score = 85

if (score >= 90) {
    println "优秀"
} else if (score >= 60) {
    println "及格"
} else {
    println "不及格"
}

def grade = score >= 90 ? "A" : score >= 60 ? "B" : "C"
println "等级：\${grade}"

switch (score) {
    case 90..100: println "A 档"; break
    case 60..<90: println "B 档"; break
    default: println "C 档"
}

def value = "Groovy"
switch (value) {
    case String: println "这是一个字符串"
    break
}`,
          codeCaption: "if、三目运算符与增强 switch",
          keyPoints: [
            "Groovy 的真值判断宽松，非空值通常视为真。",
            "switch 的 case 支持范围与类型匹配。",
            "三目运算符适合简单的二选一赋值。",
            "范围表达式用两个点或三个点表示。"
          ]
        },
        {
          title: "第 7 章 · 循环结构",
          body: [
            "Groovy 支持 Java 风格的 for、while 与 do while 循环，同时提供了更简洁的写法。for-in 循环可以直接遍历范围、列表或映射，代码比传统 for 紧凑得多。",
            "数字对象有 times、upto 与 downto 方法，把常见计数循环写得非常自然。每个数字都能调用这些方法，块里的 it 代表当前数字。",
            "集合的 each 方法是最常用的遍历方式，支持单参数与键值对两种形式。循环里用 break 退出、continue 跳过本轮，在闭包中它们的行为与 Java 中一致。"
          ],
          code: `for (i in 1..5) {
    print "\${i} "
}
println ""

5.times { i -> print "\${i + 1} " }
println ""

3.upto(6) { print "\${it} " }
println ""

def sum = 0
for (i in 1..10) {
    sum += i
}
println "1 到 10 的和 = \${sum}"

def list = ["a", "b", "c"]
list.eachWithIndex { item, idx ->
    println "\${idx}: \${item}"
}`,
          codeCaption: "for-in、times、upto 与 eachWithIndex",
          keyPoints: [
            "for-in 直接遍历范围与集合，写法简洁。",
            "times、upto、downto 把计数循环变成方法调用。",
            "each 与 eachWithIndex 是遍历集合的常用方法。",
            "闭包默认参数名是 it，也可显式声明。"
          ]
        },
        {
          title: "第 8 章 · 字符串与 GString",
          body: [
            "Groovy 的字符串有单引号与双引号两种：单引号是普通字符串，双引号支持插值，插值后的结果是一个 GString 对象。需要保留换行的多行文本可以用三引号。",
            "字符串方法非常丰富：toUpperCase 与 toLowerCase 转换大小写，trim 去空白，split 切分，replace 替换，contains 判断包含，startsWith 判断前缀。",
            "插值表达式里可以写任意 Groovy 代码，例如方法调用与算术运算。要注意 GString 与 String 并不总是相等，需要时可用 toString 显式转换。"
          ],
          code: `def name = "Groovy"
def gs = "你好，\${name}！1 + 2 = \${1 + 2}"
println gs.getClass().simpleName
println gs.toString()

def s = "  Hello, LangRings  "
println s.trim()
println s.toUpperCase()
println s.toLowerCase()
println s.contains("LangRings")
println s.replace("LangRings", "Groovy")
println s.split(",").size()

def multi = """第一行
第二行：\${name}"""
println multi`,
          codeCaption: "GString 插值与字符串常用方法",
          keyPoints: [
            "双引号字符串支持插值，结果是 GString。",
            "单引号字符串是纯文本，不做插值。",
            "trim、split、replace、contains 是常用方法。",
            "必要时用 toString 把 GString 转成 String。"
          ]
        },
        {
          title: "第 9 章 · 列表与映射",
          body: [
            "列表用方括号创建，可以存放任意类型的元素。索引从零开始，负索引从末尾倒数，用范围切片可以一次取出多个元素。列表支持追加、插入、排序与去重等操作。",
            "映射用方括号加键值对创建，键默认是字符串，访问时用方括号加键名或点语法。映射的遍历可以用 each，同时拿到键与值两个参数。",
            "Groovy 为集合提供了大量函数式方法：collect 变换元素，findAll 按条件筛选，inject 归约，any 与 every 做存在性判断。链式调用让数据处理非常流畅。"
          ],
          code: `def list = [1, 2, 3, 4, 5]
println list[0]
println list[-1]
println list[1..3]
list << 6
println list

println list.collect { it * it }
println list.findAll { it % 2 == 0 }
println list.inject(0) { acc, n -> acc + n }
println list.any { it > 5 }

def map = [name: "Groovy", born: 2003]
println map.name
println map["born"]
map.creator = "James Strachan"
map.each { k, v -> println "\${k} = \${v}" }`,
          codeCaption: "List 与 Map 的创建、访问与函数式处理",
          keyPoints: [
            "列表与映射都用方括号创建，语法简洁。",
            "负索引从末尾倒数，范围可用来切片。",
            "collect、findAll、inject 是常用集合方法。",
            "映射支持点语法访问，遍历时可同时拿到键值。"
          ]
        },
        {
          title: "第 10 章 · 闭包",
          body: [
            "闭包是 Groovy 最重要的特性之一，本质是一段可以当作值传递的代码块，用花括号定义。闭包可以赋值给变量、作为参数传入方法，也能从方法中返回。",
            "闭包能捕获定义处的局部变量，形成闭包。默认参数名是 it，也可以显式声明多个参数。调用闭包用 call 方法，或者像方法一样直接用括号加参数。",
            "闭包可以指定 owner 与 delegate，这让它成为实现 DSL 的关键。集合的 each、collect、findAll 等方法都接受闭包，掌握闭包就等于掌握了 Groovy 的表达力核心。"
          ],
          code: `def square = { x -> x * x }
println square(5)
println square.call(6)

def factor = 3
def multiply = { x -> x * factor }
println multiply(4)

def add = { a, b -> a + b }
println add(2, 3)

def apply = { value, func -> func(value) }
println apply(10) { it * 2 }

def result = [1, 2, 3].collect { it * 10 }
println result`,
          codeCaption: "闭包定义、捕获变量与作为参数传递",
          keyPoints: [
            "闭包用花括号定义，可赋值、传参和返回。",
            "闭包捕获外部变量，形成闭包。",
            "默认参数名是 it，也可用箭头显式声明。",
            "集合方法与闭包配合是 Groovy 的核心写法。"
          ]
        },
        {
          title: "第 11 章 · 类与对象",
          body: [
            "Groovy 可以用 class 定义类，写法比 Java 简洁：字段默认是私有的，并自动生成 getter 与 setter。构造器参数可以直接写在类声明中，编译器会生成带参构造。",
            "创建对象用 new，访问属性时可以直接用点语法，底层会自动调用 getter 或 setter。Groovy 还支持命名参数构造，让对象创建过程更清晰。",
            "Groovy 类默认实现 Comparable 等接口的行为很灵活，也支持继承、接口与抽象类。脚本文件本身会被编译成一个类，顶层语句会放进 run 方法中执行。"
          ],
          code: `class Person {
    String name
    int age

    Person(String name, int age) {
        this.name = name
        this.age = age
    }

    String introduce() {
        "我叫\${name}，今年\${age}岁。"
    }

    boolean isAdult() {
        age >= 18
    }
}

def p = new Person("小红", 20)
println p.introduce()
println p.adult
p.age = 21
println "现在 \${p.age} 岁"

def q = new Person(name: "小明", age: 16)
println q.introduce()`,
          codeCaption: "类定义、属性访问与命名参数构造",
          keyPoints: [
            "class 定义类，字段自动生成 getter 与 setter。",
            "点语法访问属性，底层调用访问器方法。",
            "Groovy 支持命名参数形式的构造调用。",
            "脚本文件本身会被编译成一个类。"
          ]
        },
        {
          title: "第 12 章 · 元编程",
          body: [
            "元编程是 Groovy 的招牌能力：可以在运行时为类添加方法、拦截方法调用、动态创建对象。这让框架能用很少的代码实现强大的功能。",
            "metaClass 是每个对象都有的元对象，通过它可以给已有类动态添加方法，即使这个类来自 Java 标准库。methodMissing 与 propertyMissing 可以统一处理不存在的方法或属性。",
            "Expando 是一种可动态增减属性的对象，适合快速构造临时数据结构。元编程功能强大，但过度使用会降低代码可读性，应当在框架或 DSL 场景中谨慎使用。"
          ],
          code: `String.metaClass.shout = { -> delegate.toUpperCase() + "!" }
println "hello".shout()

class Dynamic {
    def methodMissing(String name, args) {
        "调用了不存在的方法：\${name}"
    }
}
def d = new Dynamic()
println d.sayHello("Groovy")

def expando = new Expando()
expando.name = "LangRings"
expando.greet = { "你好，\${name}" }
println expando.greet()

println 5.times { print it }`,
          codeCaption: "metaClass、methodMissing 与 Expando",
          keyPoints: [
            "metaClass 可在运行时为类添加方法。",
            "methodMissing 统一处理不存在的方法调用。",
            "Expando 支持动态添加属性与闭包。",
            "元编程强大但应谨慎使用，避免滥用。"
          ]
        },
        {
          title: "第 13 章 · 构建器与 DSL",
          body: [
            "构建器是 Groovy 实现 DSL 的常用手段。通过 Builder 类与闭包结合，可以用接近自然语言的语法创建树形结构或配置数据，代码既简洁又直观。",
            "标准库提供 MarkupBuilder 与 JsonBuilder，分别用来生成 XML 与 JSON。闭包的 delegate 被切换到构建器上，于是里面的方法调用会被解释为节点或字段。",
            "Gradle 的构建脚本正是这种思想的典型应用：用一段 Groovy 代码描述依赖、任务与插件，比传统的 XML 配置更易读写。自定义 DSL 时通常用方法链加闭包。"
          ],
          code: `import groovy.json.JsonOutput

def data = [name: "LangRings", langs: ["Groovy", "Clojure"]]
def json = JsonOutput.toJson(data)
println JsonOutput.prettyPrint(json)

class HtmlBuilder {
    String content = ""
    def html(Closure c) {
        content += "<html>"
        c.delegate = this
        c.call()
        content += "</html>"
        content
    }
    def body(Closure c) {
        content += "<body>"
        c.call()
        content += "</body>"
    }
    def p(String text) { content += "<p>\${text}</p>" }
}

def b = new HtmlBuilder()
println b.html {
    body {
        p "你好，Groovy DSL"
    }
}`,
          codeCaption: "JsonBuilder 输出与自建简易 DSL",
          keyPoints: [
            "构建器用闭包描述树形结构，是 DSL 的核心工具。",
            "JsonBuilder 与 MarkupBuilder 分别生成 JSON 与 XML。",
            "闭包的 delegate 决定其中方法调用的去向。",
            "Gradle 构建脚本是 Groovy DSL 的经典应用。"
          ]
        },
        {
          title: "第 14 章 · 与 Java 互操作",
          body: [
            "Groovy 运行在 JVM 上，可以直接使用任何 Java 类库：import 后照常 new 对象、调用方法即可。这种无缝互操作是 Groovy 最大的实用优势之一。",
            "Groovy 集合可以传给期望 Java 接口的方法，闭包也能自动转换为 SAM 接口的实现。反过来，Groovy 类也能被 Java 代码正常引用，只是需要把 Groovy 库加入依赖。",
            "Gradle 使用 Groovy 编写构建脚本，是它最著名的应用场景。理解了 Groovy 的语法与闭包，读懂并改造 build.gradle 文件就变得轻松许多。"
          ],
          code: `import java.time.LocalDate
import java.util.ArrayList

def today = LocalDate.now()
println "今天：\${today}"
println "明年：\${today.plusYears(1)}"

def list = new ArrayList<Integer>()
list.add(3)
list.add(1)
list.add(2)
println list.sort()

def comparator = { a, b -> a <=> b } as Comparator
println comparator.compare(2, 5)

// Gradle 构建脚本片段示意
// dependencies {
//     implementation "org.codehaus.groovy:groovy:3.0.9"
// }`,
          codeCaption: "调用 Java 类库、闭包转接口与 Gradle 片段",
          keyPoints: [
            "Groovy 可直接 import 并使用 Java 类。",
            "闭包可通过 as 转换为 SAM 接口实现。",
            "Groovy 类也能被 Java 代码引用。",
            "Gradle 的 build.gradle 是 Groovy DSL 的典型应用。"
          ]
        },
        {
          title: "第 15 章 · Spock 测试与学习路线",
          body: [
            "Spock 是 Groovy 生态中最受欢迎的测试框架，它用 given、when、then 这样的自然语言标签组织测试，可读性和表达力都很出色，尤其适合行为驱动开发。",
            "Groovy 生态还包括 Grails Web 框架、Grab 依赖管理、GPars 并发库等。由于语法与 Java 接近，Java 开发者往往能在很短时间内上手 Groovy。",
            "学习路线建议：先熟悉脚本语法与集合方法，再重点攻克闭包，然后了解类与元编程，最后结合 Gradle 构建脚本与 Spock 测试实战。闭包是贯穿 Groovy 各处的红线。"
          ],
          code: `// 用普通 Groovy 代码模拟 Spock 测试数据驱动的思想
def cases = [
    [score: 95, expected: "A"],
    [score: 75, expected: "B"],
    [score: 55, expected: "C"]
]

def grade = { int score ->
    score >= 90 ? "A" : score >= 60 ? "B" : "C"
}

cases.each { c ->
    def actual = grade(c.score)
    assert actual == c.expected : "输入 \${c.score}，期望 \${c.expected}，实际 \${actual}"
    println "通过：\${c.score} -> \${actual}"
}`,
          codeCaption: "模拟 Spock 数据驱动测试与断言",
          keyPoints: [
            "Spock 用 given/when/then 组织测试，可读性强。",
            "Grails、GPars、Grab 是 Groovy 生态的重要成员。",
            "Java 开发者上手 Groovy 通常很快。",
            "学习路线：脚本 → 集合 → 闭包 → 元编程 → Gradle 与 Spock。"
          ]
        }
      ]
    }
  ]
});
