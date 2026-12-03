/* Python · 语言档案（已校准）
   依据：Python 官方发布史、PEP 文档、Wikiwand Python 词条 */
LANG_REGISTRY.push({
  id: 'python',
  name: 'Python',
  zhName: 'Python',
  born: 1991,
  creator: 'Guido van Rossum',
  color: '#4b8bbe',
  paradigm: '解释型 / 多范式',
  tagline: '代码即伪代码，简洁之道的代表。',
  flagship: false,

  rings: [
    {
      year: 1989,
      version: '构思',
      title: '圣诞节的消遣项目',
      desc: 'Guido van Rossum 在荷兰 CWI 于 1989 年底发起，作为 ABC 教学语言的继承者，名字取自喜剧团体 Monty Python。'
    },
    {
      year: 1991,
      version: 'Python 0.9',
      title: '首个公开版本',
      desc: '发布 0.9.0，已具备类、函数、异常处理、列表与字典等核心特性，强调代码可读性。'
    },
    {
      year: 1994,
      version: 'Python 1.0',
      title: '第一个正式版',
      desc: '加入 lambda、map、filter、reduce 等函数式工具。'
    },
    {
      year: 2000,
      version: 'Python 2.0',
      title: '走向成熟',
      desc: '2000 年 10 月发布，引入列表推导式与更完善的垃圾回收，生态快速扩张，成为最流行的 2.x 系列。'
    },
    {
      year: 2008,
      version: 'Python 3.0',
      title: '破坏性的重大重构',
      desc: '2008 年 12 月发布，放弃向后兼容，统一字符串为 Unicode、修正语言设计缺陷。迁移阵痛期漫长，Python 2.7 支持延至 2020 年。'
    },
    {
      year: 2015,
      version: 'Python 3.5',
      title: '异步编程',
      desc: '引入 async/await 语法的原生协程，类型提示（typing）也在这一时期成型。'
    },
    {
      year: 2016,
      version: 'Python 3.6',
      title: 'f-string',
      desc: '引入 f-string 格式化字符串与变量注解，语法更加简洁。'
    },
    {
      year: 2019,
      version: 'Python 3.8',
      title: '海象运算符',
      desc: '引入赋值表达式 :=（海象运算符），并加入位置限定参数语法。'
    },
    {
      year: 2021,
      version: 'Python 3.10',
      title: '结构化模式匹配',
      desc: '引入 match/case 结构化模式匹配，并带来更精确的错误提示。'
    },
    {
      year: 2022,
      version: 'Python 3.11',
      title: '性能飞跃',
      desc: 'CPython 官方实现提速 10%–60%，引入异常组（ExceptionGroup）等特性。'
    },
    {
      year: 2023,
      version: 'Python 3.12',
      title: '类型系统进化',
      desc: '引入类型参数语法与 type 语句，f-string 支持嵌套引号，并清理过时模块。'
    },
    {
      year: 2024,
      version: 'Python 3.13',
      title: '自由线程实验',
      desc: '升级交互式解释器（REPL），实验性支持无 GIL 的自由线程模式与即时编译（JIT）。'
    }
  ],

  influencedBy: ['abc', 'c', 'lisp', 'modula-3'],
  influences: ['javascript', 'go', 'rust', 'ruby'],

  tutorials: [
    {
      id: 'python-zero',
      title: 'Python 零基础完整教程',
      desc: '从第一行代码到函数、面向对象、模块与现代特性，循序渐进掌握 Python 核心。学完可独立编写中小型程序与脚本。',
      level: '系统课程',
      chapters: [
        {
          title: '第 1 章 · 认识 Python',
          body: [
            'Python 由荷兰人 Guido van Rossum 于 1989 年底在 CWI 发起，1991 年发布首个公开版本 0.9。它作为教学语言 ABC 的继承者，名字取自喜剧团体 Monty Python，设计目标是让代码读起来像伪代码。',
            'Python 的核心哲学写在《The Zen of Python》里：优美胜于丑陋，明了胜于晦涩，简洁胜于复杂。它强制用缩进表示代码块，省去了大括号，让代码结构一目了然。',
            'Python 是解释型、动态类型、多范式语言，广泛应用于数据分析、人工智能、Web 后端、自动化运维和科学计算。本教程基于 Python 3——Python 2 已于 2020 年停止支持，所有新项目都应用 Python 3。'
          ],
          keyPoints: [
            'Python 1989 年诞生，Guido van Rossum 创造，强调代码可读性。',
            '用缩进表示代码块，语法接近伪代码。',
            '解释型、动态类型、多范式，应用极广。',
            '只学 Python 3，Python 2 已停止支持。'
          ]
        },
        {
          title: '第 2 章 · 搭建环境与第一个程序',
          body: [
            '到 python.org 下载并安装 Python 3，安装时勾选"Add Python to PATH"。打开终端输入 python3 --version 验证。推荐使用 VS Code 或 PyCharm 作为编辑器。',
            '用编辑器新建 hello.py，写入下面的代码，然后在终端执行 python3 hello.py。print() 是最常用的输出函数，会把内容打印到屏幕。',
            '也可以直接输入 python3 进入交互式解释器（REPL），逐行执行代码，非常适合做小实验。Python 3.13 对 REPL 做了大幅升级，支持多行编辑与彩色提示。'
          ],
          code: `# hello.py\nname = "LangRings"\nprint(f"Hello, {name}!")\nprint("你好，世界！")\n\n# 运行：python3 hello.py`,
          codeCaption: '第一个 Python 程序',
          keyPoints: [
            '用 python3 --version 确认安装成功。',
            '源文件以 .py 结尾，用 python3 文件名 运行。',
            'print() 用于输出，末尾自动换行。',
            'python3 进入交互式 REPL，适合快速验证。'
          ]
        },
        {
          title: '第 3 章 · 变量与基本数据类型',
          body: [
            'Python 变量无需声明类型，直接赋值即可：x = 10。变量名用字母、数字、下划线组成，不能以数字开头，区分大小写。约定俗成用 snake_case 命名风格。',
            '四种基本类型：int（整数）、float（浮点）、str（字符串）、bool（布尔，True/False）。用 type() 可以查看类型。Python 是动态类型——同一个变量可以先存整数再存字符串。',
            '注释用 # 开头。字符串可以用单引号或双引号，三引号可写多行字符串。用 f-string 可以把变量嵌入字符串，这是 Python 3.6 引入、官方推荐的格式化方式。'
          ],
          code: `age = 25              # int\nheight = 1.75         # float\nname = "小明"          # str\nis_student = True     # bool\n\nprint(type(age))      # <class 'int'>\nprint(f"{name} 今年 {age} 岁，身高 {height:.2f} 米")\n\n# 动态类型：同一个变量可改变类型\nage = "二十五"        # 现在是 str`,
          codeCaption: '变量、类型与 f-string',
          keyPoints: [
            '变量无需声明类型，直接赋值，命名用 snake_case。',
            '基本类型：int / float / str / bool，用 type() 查看。',
            'Python 是动态类型，变量类型可改变。',
            'f-string：f"...{变量}..."，:.2f 保留两位小数。'
          ]
        },
        {
          title: '第 4 章 · 运算符与表达式',
          body: [
            'Python 支持常见算术运算符：+ - * /（返回浮点）、//（整除）、%（取余）、**（幂）。例如 7 // 2 = 3，7 % 2 = 1，2 ** 10 = 1024。',
            '比较运算符 == != > < >= <= 返回布尔值。逻辑运算符是 and / or / not，用单词而非 && || !。成员运算符 in / not in 用来判断元素是否在容器中，非常 Pythonic。',
            '赋值运算符可以简写：x += 1 等价于 x = x + 1。Python 3.8 还引入了海象运算符 :=，可在表达式中赋值，常用于循环条件里避免重复计算。'
          ],
          code: `a, b = 7, 2\nprint(a + b, a - b, a * b, a / b)  # 9 5 14 3.5\nprint(a // b, a % b, a ** b)       # 3 1 49\n\nprint(3 < 5 and 5 < 10)   # True\nprint("Py" in "Python")   # True\n\nx = 10\nx += 5                    # 等价于 x = x + 5\nprint(x)                  # 15`,
          codeCaption: '运算符一览',
          keyPoints: [
            '/ 返回浮点，// 整除，% 取余，** 幂运算。',
            '逻辑运算符用 and / or / not，不用 && || !。',
            'in / not in 判断成员关系，很常用。',
            '海象运算符 := 在表达式中赋值（3.8+）。'
          ]
        },
        {
          title: '第 5 章 · 字符串常用操作',
          body: [
            '字符串是不可变序列，支持索引和切片：s[0] 取第一个字符，s[1:4] 截取子串，s[-1] 取最后一个。切片语法是 [起始:结束:步长]，结束位置不包含。',
            '常用方法有 .upper()、.lower()、.strip()（去首尾空白）、.split()（按分隔符切分）、.replace()、.startswith() 等。字符串可以用 + 拼接、用 * 重复。',
            'f-string 除了插值，还能格式化数字：:.2f 保留两位小数，:, 千分位，:>10 右对齐宽度 10。掌握这些能应对绝大多数文本处理场景。'
          ],
          code: `s = "  Hello, Python!  "\nprint(s.strip())          # 去首尾空格\nprint(s.upper())          # 转大写\nprint("a,b,c".split(",")) # ['a', 'b', 'c']\n\ntext = "Python"\nprint(text[0], text[-1])  # P n\nprint(text[1:4])          # yth\n\nprice = 1234.5\nprint(f"价格：{price:,.2f} 元")  # 1,234.50`,
          codeCaption: '字符串索引、切片与方法',
          keyPoints: [
            '字符串不可变，支持索引与切片 [start:end:step]。',
            '负索引从末尾数，-1 是最后一个字符。',
            '常用方法：strip / upper / lower / split / replace。',
            'f-string 支持 :.2f、:, 等格式说明符。'
          ]
        },
        {
          title: '第 6 章 · 列表、元组与字典',
          body: [
            '列表 list 是可变的有序序列，用方括号定义：nums = [1, 2, 3]。用 append() 添加、pop() 删除、insert() 插入，用索引访问。切片同样适用。',
            '元组 tuple 用圆括号定义，不可修改，适合存放不该变化的数据，如坐标 (x, y)。字典 dict 用键值对存储，用花括号定义：{"name": "小明"}，通过键访问值，查找速度极快。',
            '集合 set 是无序不重复元素的集合，用花括号定义，擅长去重和集合运算（并集 |、交集 &、差集 -）。这四种容器是 Python 数据处理的基石。'
          ],
          code: `nums = [1, 2, 3]\nnums.append(4)\nnums[0] = 10\nprint(nums)               # [10, 2, 3, 4]\n\npoint = (3, 4)            # 元组不可变\nuser = {"name": "小明", "age": 25}\nprint(user["name"])       # 小明\nuser["city"] = "北京"      # 新增键值对\n\nids = {1, 2, 2, 3}        # 集合自动去重\nprint(ids)                # {1, 2, 3}`,
          codeCaption: '四种核心容器',
          keyPoints: [
            'list 可变有序，append/pop 修改，用索引访问。',
            'tuple 不可变，适合坐标等固定数据。',
            'dict 键值对，按键访问，查找快。',
            'set 去重与集合运算。'
          ]
        },
        {
          title: '第 7 章 · 条件与循环',
          body: [
            '条件语句用 if / elif / else，后面加冒号，代码块靠缩进表示（通常 4 个空格）。Python 里"非空即真"：0、空字符串、空列表为假，其余多为真。',
            'for 循环用来遍历可迭代对象：for x in range(10)。range(n) 生成 0 到 n-1 的序列。while 循环在条件为真时重复执行。可以用 break 跳出、continue 跳过本次。',
            '循环后面可以跟 else 块——只有循环正常结束（没被 break 打断）才执行，这是 Python 的特色语法。不过日常使用频率不高，了解即可。'
          ],
          code: `score = 85\nif score >= 90:\n    grade = "优秀"\nelif score >= 60:\n    grade = "及格"\nelse:\n    grade = "不及格"\nprint(grade)              # 及格\n\nfor i in range(3):\n    print("第", i + 1, "次")\n\ntotal = 0\nn = 1\nwhile n <= 100:\n    total += n\n    n += 1\nprint("1+...+100 =", total)  # 5050`,
          codeCaption: 'if 分支与 for / while 循环',
          keyPoints: [
            'if/elif/else 后加冒号，代码块用缩进表示。',
            'for x in 可迭代对象 遍历，range(n) 生成 0..n-1。',
            'break 跳出循环，continue 跳过本次。',
            '缩进是语法的一部分，必须统一（4 空格）。'
          ]
        },
        {
          title: '第 8 章 · 函数',
          body: [
            '用 def 定义函数：def greet(name):。参数可以有默认值 def f(x, y=10)，返回值用 return。没有 return 时默认返回 None。函数让代码可复用、可测试。',
            'Python 支持关键字参数 f(y=2, x=1) 和可变参数 *args（接收多个位置参数）、**kwargs（接收多个关键字参数）。函数调用时按名称传参，可读性很高。',
            '变量作用域遵循 LEGB 规则：Local（局部）→ Enclosing（嵌套）→ Global（全局）→ Built-in（内置）。函数内部要修改全局变量需用 global 声明。lambda 可定义匿名函数，常用于排序等场景。'
          ],
          code: `def greet(name, greeting="你好"):\n    """返回一句问候语（文档字符串）"""\n    return f"{greeting}，{name}！"\n\nprint(greet("小明"))                # 你好，小明！\nprint(greet("小红", "Hi"))          # Hi，小红！\n\ndef add_all(*nums):\n    return sum(nums)\n\nprint(add_all(1, 2, 3))             # 6\n\nsquare = lambda x: x * x\nprint(square(5))                    # 25`,
          codeCaption: '函数定义、默认参数与 lambda',
          keyPoints: [
            'def 定义函数，return 返回值，无返回则 None。',
            '默认参数、*args、**kwargs 让函数灵活。',
            '作用域 LEGB，函数内改全局变量用 global。',
            'lambda 定义简单匿名函数。'
          ]
        },
        {
          title: '第 9 章 · 列表推导式与生成器',
          body: [
            '列表推导式是 Python 最具辨识度的语法：[表达式 for 变量 in 可迭代对象 if 条件]。它把循环+条件+收集三件事压缩成一行，既简洁又高效。字典和集合也有对应的推导式。',
            '生成器表达式把方括号换成圆括号 (x*x for x in range(10))，它不会一次性生成所有元素，而是按需产出，节省内存。处理大数据时优势明显。',
            '用 yield 可以定义生成器函数，每次 yield 产出一个值并暂停，下次调用继续。生成器是惰性求值的典型体现，配合 itertools 能写出优雅的数据处理管道。'
          ],
          code: `numbers = range(10)\nsquares = [n * n for n in numbers if n % 2 == 0]\nprint(squares)          # [0, 4, 16, 36, 64]\n\nlookup = {n: n * n for n in range(5)}\nprint(lookup)           # {0: 0, 1: 1, 2: 4, 3: 9, 4: 16}\n\ngen = (n * n for n in range(5))  # 生成器，惰性\nprint(sum(gen))         # 30\n\ndef evens(limit):\n    for n in range(limit):\n        if n % 2 == 0:\n            yield n\nprint(list(evens(6)))   # [0, 2, 4]`,
          codeCaption: '推导式与生成器',
          keyPoints: [
            '列表推导式：[expr for x in 序列 if 条件]。',
            '字典/集合推导式：{k: v for ...} / {x for ...}。',
            '生成器用圆括号或 yield，惰性求值省内存。',
            '推导式是写出 Pythonic 代码的基本功。'
          ],
          note: '推导式自 Python 2.0 引入，是现代 Python 日常编码的核心技巧。'
        },
        {
          title: '第 10 章 · 面向对象：类与对象',
          body: [
            '用 class 定义类：class Dog:。类是蓝图，对象是实例。__init__ 是构造方法，创建实例时自动调用；第一个参数约定叫 self，代表实例本身。',
            '实例属性用 self.xxx 定义，方法就是写在类里的函数，调用时自动传入 self。Python 用"鸭子类型"——不问是什么类型，只看有没有需要的方法和属性。',
            '封装通过命名约定实现：单下划线 _x 表示"内部使用"，双下划线 __x 会触发名称改写实现私有。Python 相信开发者自觉，不做强制访问控制。'
          ],
          code: `class Dog:\n    def __init__(self, name, age):\n        self.name = name    # 实例属性\n        self.age = age\n\n    def bark(self):\n        return f"{self.name}：汪汪！"\n\n    def is_puppy(self):\n        return self.age < 2\n\nd = Dog("小黑", 1)\nprint(d.bark())\nprint(d.is_puppy())     # True\nprint(d.name)           # 小黑`,
          codeCaption: '定义类并创建对象',
          keyPoints: [
            'class 定义类，__init__ 是构造方法，self 代表实例。',
            '实例属性用 self.xxx，方法第一个参数是 self。',
            '鸭子类型：关注行为而非类型。',
            '_x 约定内部使用，__x 触发私有化改写。'
          ]
        },
        {
          title: '第 11 章 · 继承与魔法方法',
          body: [
            '继承让子类复用父类能力：class Cat(Animal):。子类可以重写父类方法，用 super() 调用父类实现。多重继承也支持，但要小心菱形继承问题。',
            'Python 有一系列"魔法方法"（dunder methods），在特定场景自动调用：__str__ 定义 print 时的字符串，__len__ 定义 len()，__eq__ 定义 == 比较，__add__ 定义 + 运算。',
            '实现这些魔法方法能让自定义类像内置类型一样自然工作。比如定义了 __len__ 和 __getitem__，对象就能被 len() 和迭代。这是 Python 数据模型的核心。'
          ],
          code: `class Animal:\n    def __init__(self, name):\n        self.name = name\n    def speak(self):\n        return "..."\n\nclass Cat(Animal):\n    def speak(self):\n        return f"{self.name}：喵喵！"\n    def __str__(self):\n        return f"<Cat {self.name}>"\n\nclass Vector:\n    def __init__(self, x, y):\n        self.x, self.y = x, y\n    def __add__(self, other):\n        return Vector(self.x + other.x, self.y + other.y)\n    def __repr__(self):\n        return f"Vector({self.x}, {self.y})"\n\nprint(Cat("咪咪").speak())\nprint(Vector(1, 2) + Vector(3, 4))  # Vector(4, 6)`,
          codeCaption: '继承与魔法方法',
          keyPoints: [
            'class B(A) 继承，super() 调用父类方法。',
            '子类可重写父类方法实现多态。',
            '魔法方法：__str__/__len__/__eq__/__add__ 等在场景触发。',
            '实现魔法方法让自定义类融入 Python 数据模型。'
          ]
        },
        {
          title: '第 12 章 · 模块、包与标准库',
          body: [
            '模块就是一个 .py 文件，用 import 导入：import math 后用 math.sqrt(4)。也可以 from math import sqrt 直接导入名字，或用 import math as m 起别名。',
            '把多个模块放进一个文件夹并加 __init__.py 就构成包（Python 3 中 __init__.py 可省略，称命名空间包）。合理拆分模块是组织大型项目的关键。',
            'Python 自带"电池"（batteries included）标准库极其丰富：os/pathlib 处理路径、datetime 处理时间、json 处理数据、re 处理正则、collections 提供增强容器、itertools 提供迭代工具。善用标准库能少写很多代码。'
          ],
          code: `import math\nfrom pathlib import Path\nfrom collections import Counter\n\nprint(math.sqrt(16))          # 4.0\nprint(math.pi)\n\np = Path.home() / "notes.txt"\nprint(p.exists(), p.name)\n\nwords = ["a", "b", "a", "c", "b", "a"]\nprint(Counter(words))         # Counter({'a': 3, 'b': 2, 'c': 1})\n\nimport json\ndata = json.dumps({"name": "小明", "age": 25}, ensure_ascii=False)\nprint(data)`,
          codeCaption: '导入模块与使用标准库',
          keyPoints: [
            '一个 .py 文件就是模块，用 import / from ... import 导入。',
            '多个模块组成包，用文件夹 + __init__.py 组织。',
            '标准库丰富：pathlib / datetime / json / re / collections 等。',
            '优先用标准库，避免重复造轮子。'
          ]
        },
        {
          title: '第 13 章 · 异常处理',
          body: [
            'Python 用 try / except 捕获异常。把可能出错的代码放进 try，出错时跳到 except。可以指定异常类型 except ValueError:，也可以用 finally 放无论成功失败都要执行的清理代码。',
            'else 块在 try 没出错时执行。主动抛出异常用 raise ValueError("...")。自定义异常继承 Exception 类。',
            '异常处理原则是"只在能处理的地方捕获"，不要滥用 try/except 吞掉所有错误。with 语句（上下文管理器）能自动管理资源，比如打开文件后自动关闭，比 try/finally 更优雅。'
          ],
          code: `try:\n    age = int(input("请输入年龄："))\n    print(f"明年你 {age + 1} 岁")\nexcept ValueError:\n    print("输入不是有效数字！")\nelse:\n    print("输入成功")\nfinally:\n    print("处理结束")\n\n# with 自动管理资源\nfrom pathlib import Path\nwith open("demo.txt", "w", encoding="utf-8") as f:\n    f.write("你好\\n")   # 离开 with 自动关闭文件`,
          codeCaption: 'try/except 与 with 语句',
          keyPoints: [
            'try/except 捕获异常，可指定类型，finally 必定执行。',
            'else 在无异常时执行，raise 主动抛出异常。',
            '自定义异常继承 Exception。',
            'with + 上下文管理器自动释放资源，优先使用。'
          ]
        },
        {
          title: '第 14 章 · 文件与数据持久化',
          body: [
            '用 open() 打开文件，模式 r（读）、w（写，覆盖）、a（追加），建议始终指定 encoding="utf-8"。with open(...) as f 是推荐写法，离开代码块自动关闭文件。',
            '逐行读取用 for line in f，一次性读取用 f.read()。写入用 f.write() 或 f.writelines()。处理 CSV 用 csv 模块，处理 JSON 用 json 模块的 dump/load。',
            'pathlib 提供了面向对象的路径操作，Path("dir") / "file.txt" 用 / 运算符拼接路径，跨平台且直观，是现代 Python 处理文件路径的推荐方式。'
          ],
          code: `from pathlib import Path\nimport json\n\npath = Path("data.json")\n\n# 写入 JSON\nwith path.open("w", encoding="utf-8") as f:\n    json.dump({"name": "小明", "scores": [90, 85]}, f, ensure_ascii=False)\n\n# 读取 JSON\nwith path.open("r", encoding="utf-8") as f:\n    data = json.load(f)\nprint(data["name"], sum(data["scores"]))\n\n# 逐行读文本文件\nfor line in Path("notes.txt").read_text(encoding="utf-8").splitlines():\n    print(line)`,
          codeCaption: '文件读写与 JSON',
          keyPoints: [
            'open() 模式 r/w/a，务必指定 encoding="utf-8"。',
            'with open(...) as f 自动关闭文件，推荐。',
            'json 模块：dump/load 处理 JSON 数据。',
            'pathlib 用 / 拼路径，跨平台且面向对象。'
          ]
        },
        {
          title: '第 15 章 · 现代 Python 与下一步',
          body: [
            '掌握前面的内容后，你已具备 Python 核心能力。现代 Python 还有几件利器：类型提示（def f(x: int) -> str）配合 mypy 做静态检查；f-string（3.6+）、海象运算符 :=（3.8+）、match/case 模式匹配（3.10+）。',
            'async/await 协程（3.5+）用于高并发 I/O：async def 定义协程，await 挂起等待，asyncio.gather 并发执行多个任务。3.11 的 CPython 提速 10%–60%，3.13 引入实验性的自由线程（无 GIL）与 JIT。',
            '工程实践上，用 venv 或 uv 管理虚拟环境隔离依赖，用 pip 安装第三方包，用 pytest 写测试。接下来按方向深入：Web（FastAPI/Django）、数据（pandas/numpy）、AI（PyTorch）、自动化。也可以看看本站受 Python 影响的 Go、Rust 等语言。编程能力终究靠不断写代码与解决问题。'
          ],
          code: `from typing import Optional\n\n# 类型提示\ndef greet(name: str) -> str:\n    return f"你好，{name}"\n\n# match/case（3.10+）\ndef describe(x):\n    match x:\n        case 0:\n            return "零"\n        case [a, b]:\n            return f"两个元素：{a}, {b}"\n        case _:\n            return "其他"\n\n# async/await（3.5+）\nimport asyncio\n\nasync def task(n):\n    await asyncio.sleep(0.1)\n    return n * 2\n\nasync def main():\n    print(await asyncio.gather(task(1), task(2)))\n\nasyncio.run(main())`,
          codeCaption: '类型提示、模式匹配与协程',
          keyPoints: [
            '类型提示 + mypy 做静态检查，提升大型项目可维护性。',
            'match/case 结构化模式匹配（3.10+），可解构列表/字典。',
            'async/await 协程处理高并发 I/O，asyncio.gather 并发。',
            '用 venv/uv 管环境、pip 装包、pytest 写测试。'
          ],
          note: 'match/case 需要 Python 3.10+；自由线程与 JIT 是 3.13 的实验特性，生产环境请留意成熟度。'
        }
      ]
    }
  ]
});
