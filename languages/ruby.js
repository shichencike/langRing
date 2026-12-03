/* Ruby · 语言档案（已校准）
   依据：Ruby 官方历史、Ruby 发布公告、Rails 官方时间线
   关键事实：松本行弘（Matz）1995 年公开 Ruby 0.95；
   2005 年 Ruby on Rails 引爆 Web 开发；2013 年 Ruby 2.0；
   2020 年 Ruby 3.0 引入 Ractor 与 JIT；2024 年 Ruby 3.4。*/
LANG_REGISTRY.push({
  id: "ruby",
  name: "Ruby",
  zhName: "红宝石语言",
  born: 1995,
  creator: "Yukihiro Matsumoto（松本行弘 / Matz）",
  color: "#cc342d",
  paradigm: "面向对象 / 动态类型 / 多范式",
  tagline: "以「程序员的快乐」为设计目标，优雅而灵活的动态语言，Rails 让它改变了 Web 开发。",
  flagship: false,

  rings: [
    {
      year: 1995,
      version: "Ruby 0.95",
      title: "首次公开",
      desc: "松本行弘在 fj 新闻组公开 Ruby 0.95，融合 Lisp、Smalltalk、Perl 与 Python 的思想，追求「让编程成为一件快乐的事」。"
    },
    {
      year: 1996,
      version: "Ruby 1.0",
      title: "第一个正式版",
      desc: "Ruby 1.0 发布，确立了纯面向对象、动态类型、块与迭代器等核心特性，语言的基本气质从此定型。"
    },
    {
      year: 2003,
      version: "Ruby 1.8 / RubyGems",
      title: "生态起步",
      desc: "RubyGems 包管理器诞生，Ruby 1.8 成为长期稳定版本，库的分享与安装变得简便，为后来的爆发积蓄力量。"
    },
    {
      year: 2005,
      version: "Ruby on Rails",
      title: "引爆 Web 开发",
      desc: "David Heinemeier Hansson 发布 Ruby on Rails，以约定优于配置与 MVC 架构极大提升开发效率，让 Ruby 进入主流视野。"
    },
    {
      year: 2013,
      version: "Ruby 2.0",
      title: "现代化里程碑",
      desc: "Ruby 2.0 发布，引入关键字参数、Enumerable#lazy、Refinements 等特性，并默认使用 UTF-8 编码，性能也有提升。"
    },
    {
      year: 2020,
      version: "Ruby 3.0",
      title: "并行与编译",
      desc: "Ruby 3.0 发布，带来 Ractor 并行抽象、MJIT 编译器与更完善的类型（RBS）工具链，目标直指「Ruby 3x3」三倍性能。"
    },
    {
      year: 2024,
      version: "Ruby 3.4",
      title: "持续进化",
      desc: "Ruby 3.4 强化 YJIT 即时编译、改进解析与错误提示，并进一步扩大 PRISM 解析器的采用，性能与开发体验同步提升。"
    }
  ],

  influencedBy: ["lisp", "smalltalk", "perl", "python"],
  influences: ["coffee-script", "groovy"],

  tutorials: [
    {
      id: "ruby-zero",
      title: "Ruby 零基础完整教程",
      desc: "从第一行 puts 到类与模块、块与迭代器、异常与文件，再到 Rails 生态，循序渐进掌握这门以快乐为信条的语言。",
      level: "系统课程",
      chapters: [
        {
          title: "第 1 章 · 认识 Ruby",
          body: [
            "Ruby 由日本程序员松本行弘（昵称 Matz）于 1995 年公开，名字取自红宝石。他的设计目标是让程序员写得开心，因此 Ruby 强调优雅、灵活与表达力，常被称为「程序员最好的朋友」。",
            "Ruby 是一门纯面向对象语言，连整数和字符串也是对象；它又是动态类型语言，变量无需声明类型。块与迭代器让集合操作异常简洁，元编程能力则让框架可以用很少的代码做很多事。",
            "Ruby 最著名的应用是 Ruby on Rails 框架，它催生了大量创业公司，也塑造了现代 Web 开发的许多惯例。本教程从零开始，不涉及任何框架前置知识，最后再带你认识 Rails 与生态。"
          ],
          keyPoints: [
            "1995 年由松本行弘公开，设计目标是「让程序员快乐」。",
            "纯面向对象、动态类型，一切皆对象。",
            "块与迭代器是 Ruby 的标志性特性。",
            "Ruby on Rails 让 Ruby 在 Web 开发领域大放异彩。"
          ],
          code: `# 在 Ruby 中，一切操作都是对象之间的消息传递
puts 42.class
puts "hello".upcase
puts :ruby.class`,
          codeCaption: "一切皆对象的初步体验"
        },
        {
          title: "第 2 章 · 环境与第一个程序",
          body: [
            "在各平台安装 Ruby 很方便： macOS 自带或通过 rbenv，Linux 可用包管理器，Windows 推荐 RubyInstaller。安装后用 ruby -v 验证版本，用 irb 进入交互式解释器练习。",
            "新建文件 hello.rb，用 puts 输出一行文本。Ruby 不需要 main 函数，代码从上到下直接执行。注释以井号开头，结尾的分号通常可以省略。",
            "运行方式是 ruby hello.rb。puts 会在末尾自动换行，而 print 不会。字符串插值用井号加大括号，可以在字符串里直接嵌入表达式的结果，这是日常最常用的技巧之一。"
          ],
          code: `# hello.rb —— 第一个 Ruby 程序
puts "Hello, LangRings!"
puts "1 + 2 = #{1 + 2}"
name = "Matz"
puts "你好, #{name}!"

# 注释：puts 自动换行，print 不换行
print "这一行不换行"
puts "接上一行"`,
          codeCaption: "第一个 Ruby 程序",
          keyPoints: [
            "用 ruby 命令运行 .rb 文件，用 irb 做交互练习。",
            "puts 自动换行，print 不换行。",
            "井号开头是注释；行尾分号可省略。",
            "字符串插值写作井号加大括号，可嵌入表达式。"
          ]
        },
        {
          title: "第 3 章 · 变量与基本类型",
          body: [
            "Ruby 变量无需声明类型，赋值即创建。常见类型有整数 Integer、浮点数 Float、字符串 String、布尔值 true / false、符号 Symbol 与 nil。符号用冒号加名字表示，常作为哈希的键。",
            "用变量的 class 方法可以查询其类型，例如 42.class 返回 Integer。nil 是表示「无值」的对象，它也是对象，有自己的类 NilClass，这一点与许多语言不同。",
            "命名约定很重要：局部变量与方法名用小写字母加下划线，常量以大写字母开头，类名用驼峰式。全局变量以美元符号开头，实例变量以艾特符号开头。"
          ],
          code: `n = 42
pi = 3.14159
ok = true
msg = "Ruby rules"
sym = :ruby
nothing = nil

puts n.class
puts pi.class
puts ok.class
puts msg.class
puts sym.class
puts nothing.class

# 常量以大写字母开头
PI = 3.14159
puts PI`,
          codeCaption: "变量与基本类型",
          keyPoints: [
            "变量无需声明类型，赋值即创建。",
            "一切皆对象，用 class 方法查看类型；nil 也是对象。",
            "Symbol 用冒号表示，常作哈希键，比字符串更省资源。",
            "常量大写开头，实例变量以艾特符号开头。"
          ]
        },
        {
          title: "第 4 章 · 运算符与表达式",
          body: [
            "Ruby 的算术运算符包括加减乘除、乘方与取模。两个整数相除会得到整数结果，想要小数需要把其中一个写成浮点数。乘方运算符是两个连续星号，且是右结合的。",
            "比较运算符返回布尔值，逻辑运算符有 &&、||、!，此外 and、or、not 也能用但优先级不同，日常推荐用符号形式以免出错。",
            "Ruby 的运算符本质上是方法调用，例如 1 + 2 其实是 1.+(2)。这意味着很多运算符可以被类重新定义，这也是运算符重载的实现方式。"
          ],
          code: `puts 2 ** 10
puts 7 / 2
puts 7.0 / 2
puts 7 % 3
puts 2 ** 3 ** 2
puts 5 > 3
puts 5 == 5
puts true && false
puts !false

# 运算符其实是方法调用
puts 1.+(2)`,
          codeCaption: "运算符与表达式",
          keyPoints: [
            "整数相除会得到整数，想要小数需使用浮点数。",
            "乘方运算符右结合，2 ** 3 ** 2 结果是 512。",
            "逻辑运算推荐 && / || / !，注意与 and/or 的优先级差别。",
            "运算符本质是方法调用，可被类重载。"
          ]
        },
        {
          title: "第 5 章 · 输入与输出",
          body: [
            "puts 输出并换行，print 输出不换行，printf 则支持格式化字符串。gets 从标准输入读取一行，末尾带着换行符，通常需要用 chomp 去掉。",
            "格式化输出沿用 C 风格：百分号 s 对应字符串，百分号 d 对应整数，百分号 f 对应浮点数。也可以在格式里指定宽度与精度，让表格对齐。",
            "字符串插值比 printf 更常用：在双引号字符串里写井号加大括号，就能把表达式结果嵌进去。注意单引号字符串不做插值，这是两者的关键区别。"
          ],
          code: `print "请输入姓名："
name = gets.chomp
puts "你好，#{name}！"

age = 25
printf("姓名：%s，年龄：%d\\n", name, age)

# 单引号不插值，双引号才插值
puts '#{name} 不会被插值'
puts "#{name} 会被插值"`,
          codeCaption: "输入输出与字符串插值",
          keyPoints: [
            "gets 读取的输入带换行符，chomp 可去掉。",
            "printf 支持百分号 s / d / f 等格式化占位符。",
            "双引号字符串支持插值，单引号字符串是纯文本。",
            "puts 自动换行，print 不换行。"
          ]
        },
        {
          title: "第 6 章 · 选择结构",
          body: [
            "Ruby 的 if 语句以 end 结尾，条件为真时执行对应分支。elsif 实现多分支，else 处理其余情况。与许多语言不同，Ruby 只有 nil 和 false 被视为假，其余一切都是真。",
            "case 语句对表达式进行模式匹配，用 when 列出可能的取值，支持多个值共用一个分支，也支持范围。它比长串 elsif 更清晰易读。",
            "if 和 case 都有值，可以直接赋给变量，因为 Ruby 中几乎所有结构都是表达式。还有后缀写法，如 puts x if x > 0，适合简单的单行条件。"
          ],
          code: `score = 85

if score >= 90
  puts "优秀"
elsif score >= 60
  puts "及格"
else
  puts "不及格"
end

grade = case score / 10
        when 10, 9 then "A"
        when 8, 7  then "B"
        when 6     then "C"
        else "D"
        end
puts "#{score} 分是 #{grade} 等级"

puts "通过" if score >= 60
puts "加油" unless score >= 60`,
          codeCaption: "if / case / 后缀条件",
          keyPoints: [
            "if 块以 end 结束，elsif 实现多分支。",
            "只有 nil 和 false 为假，其余值都为真。",
            "case/when 适合多值匹配，支持范围与多值。",
            "if 与 case 都有返回值，可赋值给变量。"
          ]
        },
        {
          title: "第 7 章 · 循环结构",
          body: [
            "Ruby 有 while、until、loop 等循环，但更常用的是迭代器方法。each 是最基础的迭代器，配合范围或数组使用，块内用竖线包围的变量接收当前元素。",
            "times 方法把指定次数循环写得很自然，upto 与 downto 处理数字区间。循环内用 next 跳过本次、break 退出整个循环，含义与其他语言的 continue 和 break 类似。",
            "Range（范围）是 Ruby 常用结构，一两个点表示闭区间，三个点表示不含终点。把范围交给 each，可以写出非常简洁的计数循环。"
          ],
          code: `sum = 0
(1..10).each do |i|
  sum += i
end
puts "1 到 10 的和 = #{sum}"

5.times do |i|
  puts "第 #{i + 1} 次"
end

i = 1
while i <= 5
  puts "i = #{i}"
  i += 1
end

10.times do |i|
  next if i.even?
  break if i > 7
  puts "奇数: #{i}"
end`,
          codeCaption: "each / times / while 循环",
          keyPoints: [
            "each 是最常用的迭代器，块变量用竖线包围。",
            "times 执行指定次数，upto/downto 遍历数字区间。",
            "next 跳过本次，break 退出整个循环。",
            "两个点的 Range 含终点，三个点不含终点。"
          ]
        },
        {
          title: "第 8 章 · 字符串",
          body: [
            "Ruby 的字符串是可变对象，默认编码为 UTF-8。创建字符串最常用双引号，它支持插值与转义；单引号字符串是字面量，只处理少量转义。",
            "字符串方法非常丰富：upcase、downcase 转换大小写，strip 去掉首尾空白，length 取长度，include? 判断包含，split 按分隔符切分成数组，gsub 做全局替换。",
            "字符串可以用加号连接，也可以用乘号重复。用方括号加索引或范围可以取子串，负索引表示从末尾倒数。这些方法链式调用时能写出很流畅的代码。"
          ],
          code: `a = "Hello"
b = "World"
puts a + ", " + b
puts a.upcase
puts a.downcase
puts a.length
puts a[1, 3]
puts a[-1]
puts a.include?("ell")
puts "  #{a}  ".strip
puts "a-b-c".split("-").inspect
puts "foo".gsub("o", "0")`,
          codeCaption: "字符串常用方法",
          keyPoints: [
            "双引号支持插值与转义，单引号是纯字面量。",
            "字符串是可变对象，默认 UTF-8 编码。",
            "upcase/downcase/strip/include? 是常用方法。",
            "split 切成数组，gsub 做全局替换。"
          ]
        },
        {
          title: "第 9 章 · 数组与哈希",
          body: [
            "数组用方括号创建，可以存放任意类型的对象。索引从零开始，负索引从末尾倒数。用范围切片可以取出子数组，push 或左移运算符可以添加元素。",
            "Ruby 的集合处理得力于 Enumerable 模块：map 对每个元素变换，select 按条件筛选，reduce 或 inject 归约，each 遍历。这些方法接受块，让数据处理简洁优雅。",
            "哈希是键值对的集合，用大括号创建。符号作键时可用简写形式，读取用方括号加键名。哈希支持遍历键值、查找、合并等丰富操作，是组织结构化数据的常用选择。"
          ],
          code: `arr = [1, 2, 3, 4, 5]
puts arr[0]
puts arr[-1]
puts arr[1..3].inspect
arr << 6
puts arr.map { |x| x * x }.inspect
puts arr.select(&:even?).inspect
puts arr.inject(0) { |acc, x| acc + x }

person = { name: "Matz", age: 60 }
puts person[:name]
person[:city] = "Tokyo"
person.each { |k, v| puts "#{k}: #{v}" }`,
          codeCaption: "数组与哈希",
          keyPoints: [
            "数组索引从零开始，负索引从末尾倒数。",
            "map/select/inject 是最常用的集合变换方法。",
            "符号作哈希键可写成 name: 这类简写形式。",
            "左移运算符可向数组末尾添加元素。"
          ]
        },
        {
          title: "第 10 章 · 方法",
          body: [
            "用 def 定义方法，以 end 结尾。方法默认返回最后一条表达式的值，也可以显式使用 return。方法名通常以小写字母开头，参数写在括号内，括号在调用时可以省略。",
            "Ruby 支持默认参数、可变参数（星号）与关键字参数。关键字参数在 Ruby 2.0 后成为主流写法，让调用方意图清晰，也不容易因参数顺序出错。",
            "方法内部可以定义局部变量，它们只在方法内可见。方法还能接受块，并用 yield 调用传入的块，这是 Ruby 表达力的核心之一，后面的章节会专门讲解。"
          ],
          code: `def greet(name, greeting = "你好")
  "#{greeting}，#{name}！"
end

puts greet("Ruby")
puts greet("Matz", "早上好")

def sum_all(*nums)
  nums.inject(0, :+)
end
puts sum_all(1, 2, 3, 4)

def pair(a, b: 2)
  [a, b]
end
p pair(1, b: 3)

def describe(x)
  return "空值" if x.nil?
  "值是 #{x}"
end
puts describe(42)`,
          codeCaption: "方法定义与参数",
          keyPoints: [
            "def 定义方法，默认返回最后一条表达式的值。",
            "支持默认参数、星号可变参数与关键字参数。",
            "调用时括号可省略；return 可提前返回。",
            "方法可借助 yield 接收并调用块。"
          ]
        },
        {
          title: "第 11 章 · 类与对象",
          body: [
            "Ruby 是纯面向对象语言，用 class 定义类，类名以大写字母开头。initialize 是构造对象时自动调用的方法，用 new 创建对象时会执行它。",
            "实例变量以艾特符号开头，只在对象内部可见。attr_reader、attr_writer、attr_accessor 分别生成只读、只写、读写访问器，省去手写 getter 和 setter 的麻烦。",
            "方法名以问号结尾通常表示返回布尔值，以叹号结尾通常表示会修改对象或有破坏性。这是 Ruby 的命名惯例，能让调用方一眼看出方法的行为。"
          ],
          code: `class Person
  attr_accessor :name, :age

  def initialize(name, age)
    @name = name
    @age = age
  end

  def introduce
    "我叫#{@name}，今年#{@age}岁。"
  end

  def adult?
    @age >= 18
  end
end

p1 = Person.new("小红", 20)
puts p1.introduce
puts p1.adult?
p1.age = 21
puts "#{p1.name} 现在 #{p1.age} 岁"`,
          codeCaption: "类、实例变量与访问器",
          keyPoints: [
            "class 定义类，new 调用 initialize 构造对象。",
            "实例变量以艾特符号开头，只在对象内部可见。",
            "attr_accessor 同时生成读写访问器。",
            "问号方法返回布尔值，叹号方法通常有破坏性。"
          ]
        },
        {
          title: "第 12 章 · 模块与混入",
          body: [
            "模块用 module 定义，有两个主要用途：一是作为命名空间组织常量与工具方法，二是通过 include 混入类中，为类添加方法。模块不能实例化。",
            "用 include 混入的方法会成为实例方法；用 extend 则成为单例方法。模块里定义的常量通过模块名加两个冒号访问，模块方法可用 module_function 或 self 定义。",
            "Ruby 只支持单继承，混入机制提供了类似多重继承的能力，却避免了复杂的继承链。标准库中的 Comparable、Enumerable 都是经典的混入模块。"
          ],
          code: `module Speakable
  def speak
    "#{@name} 正在说话"
  end
end

module MathUtil
  PI = 3.14159

  def self.circle_area(r)
    PI * r * r
  end
end

class Person
  include Speakable

  def initialize(name)
    @name = name
  end
end

puts Person.new("小明").speak
puts MathUtil.circle_area(2).round(3)`,
          codeCaption: "模块作为命名空间与混入",
          keyPoints: [
            "模块不能实例化，可作命名空间或被混入。",
            "include 添加实例方法，extend 添加单例方法。",
            "模块常量用两个冒号访问，如 MathUtil::PI。",
            "混入弥补了 Ruby 只支持单继承的限制。"
          ]
        },
        {
          title: "第 13 章 · 块、Proc 与 Lambda",
          body: [
            "块是传给方法的一段代码，用 do...end 或花括号包围。方法通过 yield 调用块，也可以用 block_given? 判断是否传入了块。块能捕获定义处的局部变量，这就是闭包。",
            "Proc 是块的对象化形式，用 Proc.new 或 lambda 创建，用 call 执行。lambda 对参数个数检查更严格，return 的行为也与普通 Proc 不同，这是两者的关键区别。",
            "Enumerable 的 map、select、reduce 等方法都依赖块。箭头函数语法（->）是创建 lambda 的简洁写法，在需要把一段逻辑当参数传递时非常方便。"
          ],
          code: `def twice
  yield
  yield
end
twice { puts "你好" }

square = ->(x) { x * x }
puts square.call(5)

add = Proc.new { |a, b| a + b }
puts add.call(3, 4)

puts [1, 2, 3].inject(0) { |acc, x| acc + x }

factor = 3
puts [1, 2, 3].map { |x| x * factor }.inspect`,
          codeCaption: "块、yield、Proc 与 lambda",
          keyPoints: [
            "块用 do...end 或花括号定义，方法用 yield 调用。",
            "块能捕获外部局部变量，形成闭包。",
            "Proc 是块的对象化，lambda 对参数检查更严格。",
            "箭头语法是创建 lambda 的简洁写法。"
          ]
        },
        {
          title: "第 14 章 · 异常处理与文件读写",
          body: [
            "Ruby 用 begin...rescue...ensure...end 处理异常。 rescue 捕获指定异常类型，else 在无异常时执行，ensure 无论是否异常都会执行，适合放清理逻辑。",
            "用 raise 抛出异常，rescue 后跟类名可精确捕获；不跟类名则捕获标准异常。异常对象可以通过箭头变量接收，从而读取错误信息。",
            "文件操作很简洁：File.read 一次读完，File.write 写入，File.readlines 逐行读入。更精细的控制用 File.open 配合块，块结束时文件会自动关闭，避免资源泄漏。"
          ],
          code: `begin
  result = 10 / 0
rescue ZeroDivisionError => e
  puts "除数不能为零：#{e.message}"
else
  puts "结果是 #{result}"
ensure
  puts "清理工作完成"
end

File.write("demo.txt", "第一行\\n第二行\\n")
File.readlines("demo.txt").each_with_index do |line, i|
  puts "#{i + 1}: #{line.strip}"
end

File.open("demo.txt", "a") do |f|
  f.puts "追加的一行"
end`,
          codeCaption: "异常处理与文件操作",
          keyPoints: [
            "begin/rescue/ensure 结构处理异常，ensure 总会执行。",
            "raise 抛出异常，rescue 可指定捕获的类型。",
            "File.read/write/readlines 完成常见文件操作。",
            "File.open 配合块会自动关闭文件。"
          ]
        },
        {
          title: "第 15 章 · Rails 与学习路线",
          body: [
            "Ruby on Rails 是 Ruby 最著名的框架，遵循约定优于配置与 MVC 架构，用很少的代码就能搭建完整 Web 应用。ActiveRecord 让数据库操作变成自然的 Ruby 对象操作。",
            "Ruby 生态还有 Bundler 管理依赖、RubyGems 分发库、RSpec 做测试、Sidekiq 处理后台任务。JRuby 运行在 JVM 上，TruffleRuby 则追求极致性能。",
            "学习路线建议：先扎实掌握数组哈希与块，再深入理解类、模块与元编程，然后动手写一个命令行小项目，最后进入 Rails。理解了 Ruby 的对象模型，你会发现它处处皆对象的设计非常统一。"
          ],
          code: `# 用 Ruby 模拟 Rails 路由分发的核心思想
class Route
  attr_reader :path

  def initialize(path, &action)
    @path = path
    @action = action
  end

  def call
    @action.call
  end
end

routes = [
  Route.new("/") { "这是首页" },
  Route.new("/about") { "关于我们" }
]

routes.each do |route|
  puts "#{route.path} => #{route.call}"
end`,
          codeCaption: "模拟 Rails 路由分发",
          keyPoints: [
            "Rails 遵循约定优于配置与 MVC 架构。",
            "ActiveRecord 把数据库操作映射为对象操作。",
            "Bundler 与 RubyGems 管理依赖和库。",
            "进阶路线：块与集合 → 对象模型 → 命令行项目 → Rails。"
          ]
        }
      ]
    }
  ]
});
