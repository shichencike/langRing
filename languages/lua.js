/* Lua · 语言档案（已校准）
   依据：Lua 官方网站 lua.org 历史、PIL（《Programming in Lua》）版本记录
   关键事实：1993 年由 Roberto Ierusalimschy、Luiz Henrique de Figueiredo、
   Waldemar Celes 在巴西 PUC-Rio 创建；Lua 5.1（2006）是使用最广的版本；
   Lua 5.2（2012）、5.3（2015，引入整数与位运算）、5.4（2020，引入待关闭变量与常量）。*/
LANG_REGISTRY.push({
  id: "lua",
  name: "Lua",
  zhName: "轻量脚本语言",
  born: 1993,
  creator: "Roberto Ierusalimschy 等 / PUC-Rio（巴西）",
  color: "#2c5aa0",
  paradigm: "多范式 / 脚本 / 嵌入式",
  tagline: "小巧可嵌入的胶水语言，游戏脚本与嵌入式世界的常青树。",
  flagship: false,

  rings: [
    {
      year: 1993,
      version: "Lua 1.0",
      title: "月亮诞生",
      desc: "Roberto Ierusalimschy 等人在巴西 PUC-Rio 推出首个版本，最初是作为配置语言为工业项目开发的，后来逐渐发展为一门通用轻量脚本语言。"
    },
    {
      year: 1995,
      version: "Lua 2.x",
      title: "元表机制",
      desc: "引入元表（metatable），让表能被赋予自定义行为，大幅增强了语言的扩展性。Lua 2.5 版本发布后，开始在南美与欧洲的研究机构传播。"
    },
    {
      year: 2003,
      version: "Lua 5.0",
      title: "协程与闭包",
      desc: "加入协程、完整闭包与更完善的元表机制，性能大幅提升。这一版确立了现代 Lua 的核心面貌，为日后在游戏领域的爆发打下基础。"
    },
    {
      year: 2006,
      version: "Lua 5.1",
      title: "最广泛使用的版本",
      desc: "Lua 5.1 成为历史上使用最广的版本，被 LuaJIT 与众多商业引擎采用。魔兽世界的界面插件系统正是基于这一版本，影响极其深远。"
    },
    {
      year: 2012,
      version: "Lua 5.2",
      title: "环境与 goto",
      desc: "引入 _ENV 环境机制、goto 语句与位运算库（bit32），并调整了模块系统，让语言在保持轻量的同时具备更规范的作用域控制。"
    },
    {
      year: 2015,
      version: "Lua 5.3",
      title: "原生整数与位运算",
      desc: "引入原生整数类型与位运算符，移除 bit32 库，数学库与字符串库得到增强。整数与浮点分离让数值计算更精确可控。"
    },
    {
      year: 2020,
      version: "Lua 5.4",
      title: "待关闭变量与常量",
      desc: "引入待关闭变量（to-be-closed）与常量（const），改进泛型 for 与随机数生成器，进一步强化资源管理与安全编程能力。"
    }
  ],

  influencedBy: ["c", "scheme", "python"],
  influences: ["javascript", "ruby", "python"],

  tutorials: [
    {
      id: "lua-zero",
      title: "Lua 零基础完整教程",
      desc: "从第一行代码到表、函数、元表、协程与模块，用这门轻量语言掌握脚本编程与嵌入式开发的完整体系。",
      level: "系统课程",
      chapters: [
        {
          title: "第 1 章 · 认识 Lua",
          body: [
            "Lua 在葡萄牙语中意为「月亮」，1993 年诞生于巴西里约热内卢天主教大学，由 Roberto Ierusalimschy、Luiz Henrique de Figueiredo 与 Waldemar Celes 共同设计。它最初是作为配置语言为工业项目开发的，后来发展成一门通用轻量脚本语言。",
            "Lua 的设计目标是小巧、可嵌入、易扩展。整个解释器只有几万行 C 代码，编译后体积不到一兆，却提供闭包、协程、元表等现代特性。它常作为胶水语言嵌入 C 与 C++ 程序，为宿主提供脚本能力。",
            "Lua 在游戏与嵌入领域应用极广：魔兽世界的界面插件、Roblox 的 Luau、Redis 脚本、OpenResty、LÖVE 游戏框架都使用它。本教程从零基础出发，覆盖语法、表、函数、元表、协程与工程实践。"
          ],
          code: `-- 一览：表、函数与闭包
local t = {name = "Lua", born = 1993}
print(t.name, t.born)

local function greet(who)
    return "你好，" .. who
end
print(greet("Lua 读者"))`,
          codeCaption: "Lua 初体验",
          keyPoints: [
            "1993 年诞生于巴西 PUC-Rio，设计目标是轻量与可嵌入。",
            "常作为胶水语言嵌入 C 与 C++ 宿主程序。",
            "游戏（魔兽世界、Roblox）与嵌入式领域应用广泛。",
            "具备闭包、协程、元表等现代语言特性。"
          ]
        },
        {
          title: "第 2 章 · 环境与第一个程序",
          body: [
            "学习 Lua 最简单的方式是安装官方解释器。在 Linux 上可用包管理器安装 lua5.4，macOS 用 Homebrew，Windows 可用 LuaDist 或 WSL。运行 lua -v 验证版本，REPL 交互式环境适合边写边试。",
            "Lua 程序以 .lua 为扩展名。注释用两个连字符，多行注释用长括号包裹。语句之间不必写分号，换行即可分隔。print 函数把参数打印到标准输出，是初学者最直接的观察工具。",
            "运行脚本用 lua hello.lua。Lua 是动态类型语言，变量无需声明类型，但大小写敏感。全局变量无需声明即可使用，不过现代实践推荐尽量用 local 声明局部变量，避免污染全局命名空间。"
          ],
          code: `-- hello.lua —— 第一个 Lua 程序
print("Hello, LangRings!")
print("1 + 2 =", 1 + 2)

-- 单行注释；多行注释用 --[[ ... ]]
local name = "Lua"
print("你好，" .. name)   -- .. 是字符串连接`,
          codeCaption: "第一个 Lua 程序",
          keyPoints: [
            "用 lua -v 验证解释器，lua hello.lua 运行脚本。",
            "两个连字符开始单行注释，长括号包裹多行注释。",
            "Lua 大小写敏感，语句无需分号结尾。",
            "优先用 local 声明局部变量，避免滥用全局变量。"
          ]
        },
        {
          title: "第 3 章 · 变量与基本类型",
          body: [
            "Lua 有八种基本类型：nil、boolean、number、string、function、table、userdata 与 thread。number 在 5.3 之前统一为双精度浮点，5.3 起区分整数与浮点数。用 type 函数可查看任意值的类型。",
            "变量默认是全局的，用 local 声明才是局部。未初始化的变量值为 nil。nil 在布尔上下文中为假，其余所有值（包括 0 与空字符串）都为真，这与许多语言不同，需要特别注意。",
            "字符串可用双引号或单引号包裹（两者等价），长字符串用双方括号界定。字符串是不可变的，两个点号用于连接。Lua 会在数字与字符串间自动转换，但过度依赖隐式转换容易埋下隐患。"
          ],
          code: `-- 基本类型与 type 函数
print(type(nil))        -- nil
print(type(true))       -- boolean
print(type(42))         -- number
print(type(3.14))       -- number
print(type("Lua"))      -- string
print(type(print))      -- function
print(type({}))         -- table

local a = 10
print("a =", a, "b =", b)   -- b 是 nil

local long = [[
这是长字符串
可以跨多行
]]
print(long)`,
          codeCaption: "八种基本类型与局部变量",
          keyPoints: [
            "八种类型：nil/boolean/number/string/function/table/userdata/thread。",
            "只有 nil 和 false 为假，0 与空字符串都为真。",
            "local 声明局部变量，未初始化变量值为 nil。",
            "字符串可用引号或双方括号，两个点号用于连接。"
          ]
        },
        {
          title: "第 4 章 · 运算符与表达式",
          body: [
            "Lua 支持算术运算符加、减、乘、除、取模与幂，以及 5.3 起的整除与位运算。幂运算是右结合的，2 的 3 次方的 2 次方等于 2 的 9 次方，也就是 512。理解结合性对数学表达式很重要。",
            "关系运算符包括等于、不等于、小于、大于、小于等于、大于等于，注意不等号写作波浪号加等号，而不是感叹号加等号。逻辑运算符为 and、or、not，采用短路求值。",
            "Lua 的逻辑运算返回操作数本身而非布尔值：a and b 在 a 为真时返回 b，a or b 在 a 为假时返回 b。利用这一特性可以简洁地设置默认值，是地道 Lua 代码中极常见的写法。"
          ],
          code: `print(2 ^ 10)          -- 1024
print(7 // 2)          -- 3，整除（5.3+）
print(7 % 2)           -- 1
print(2^3^2)           -- 512，右结合

print(1 == 1.0)        -- true
print(1 ~= 2)          -- true，注意不等号写法
print(nil == false)    -- false

-- and/or 返回操作数，可做默认值
local name = nil
print(name or "默认名字")
print(true and 100)
print(false or 0)
print(not nil)`,
          codeCaption: "算术、关系与逻辑运算",
          keyPoints: [
            "整除、幂（右结合）与位运算是 5.3 引入的。",
            "不等号写作波浪号加等号，不是感叹号加等号。",
            "and/or 短路求值并返回操作数，常用于设置默认值。",
            "nil 和 false 为假，其余一切皆为真。"
          ]
        },
        {
          title: "第 5 章 · 字符串",
          body: [
            "Lua 字符串是字节序列，可包含任意二进制数据。可用引号或双方括号定义，长括号形式不解析转义，适合写多行文本与模式。字符串长度用井号操作符获取，字符串本身不可变。",
            "字符串库提供丰富函数：大小写转换、截取子串、重复、反转、格式化输出，以及查找、匹配与替换。这些函数都以 string 为前缀，调用时也可写成冒号形式，如 s:sub(1, 5)。",
            "Lua 的模式匹配不同于正则表达式，但足够强大：百分号加 d 表示数字，加 a 表示字母，加 s 表示空白，配合加号、星号与问号等量词。捕获组用圆括号，替换时可传入函数实现动态处理。"
          ],
          code: `local s = "Hello, Lua"
print(#s)                       -- 10
print(string.upper(s))          -- HELLO, LUA
print(string.sub(s, 1, 5))      -- Hello
print(string.rep("ab", 3))      -- ababab
print(string.format("%d + %d = %d", 1, 2, 3))

-- 模式匹配
local text = "订单号：A123，B456"
for code in string.gmatch(text, "%u%d+") do
    print("匹配到:", code)
end
print(string.gsub("hello world", "world", "Lua"))`,
          codeCaption: "字符串库与模式匹配",
          keyPoints: [
            "字符串可用引号或双方括号定义，长度用井号。",
            "string.format/string.sub/string.rep 是常用函数。",
            "模式匹配用百分号加字母与量词表达。",
            "string.gmatch 迭代匹配，string.gsub 执行替换。"
          ]
        },
        {
          title: "第 6 章 · 表：Lua 的核心",
          body: [
            "表是 Lua 唯一的数据结构，既是数组又是字典。用花括号构造：一串数字构成数组，带键的形式构成字典。数组下标从 1 开始，这与其他多数语言从 0 开始不同，是初学者最容易踩的坑。",
            "访问字段用方括号或点号，当键是合法标识符时两者等价。给不存在的键赋值即插入元素，赋 nil 即删除。表是引用类型，赋值与传参传递的是引用而非副本，修改会互相影响。",
            "表可作数组、集合、记录与队列。构造器支持数组部分与哈希部分混用。用 pairs 遍历所有键值对，用 ipairs 只遍历从 1 开始的连续数组部分。理解表，就理解了 Lua 的一半。"
          ],
          code: `-- 数组
local arr = {10, 20, 30, 40}
print(arr[1], arr[4])      -- 10  40，下标从 1 开始
print(#arr)                -- 4

-- 字典
local person = {name = "小张", age = 18, city = "深圳"}
print(person.name, person["age"])

-- 增删改
person.job = "工程师"
person.city = nil
print(person.job, person.city)

-- 遍历
for i, v in ipairs(arr) do
    print(i, v)
end
for k, v in pairs(person) do
    print(k, v)
end`,
          codeCaption: "表的数组与字典用法",
          keyPoints: [
            "表是 Lua 唯一的数据结构，可当数组或字典。",
            "数组下标从 1 开始，井号加表名取数组长度。",
            "点号访问等价于方括号访问，赋 nil 表示删除。",
            "ipairs 遍历连续数组，pairs 遍历所有键。"
          ]
        },
        {
          title: "第 7 章 · 函数",
          body: [
            "函数用 function 关键字定义，可以返回多个值。调用时接收变量不足会丢弃多余值，变量过多则用 nil 补齐。多返回值常用于同时返回结果与状态，标准库中的查找函数就是典型例子。",
            "Lua 函数是第一类值，可赋值给变量、作为参数传递、作为返回值。它支持闭包：内部函数可访问外部函数的局部变量，即使外部函数已经返回。这是 Lua 强大表达力的重要来源。",
            "函数参数默认是局部的，可用 local function 声明局部函数。可变参数用三个点表示，可打包成表处理。函数定义与调用时，若参数是单个表或字符串，括号可以省略，写法更简洁。"
          ],
          code: `-- 基本函数与多返回值
local function divmod(a, b)
    return a // b, a % b
end
local q, r = divmod(17, 5)
print(q, r)                  -- 3  2

-- 闭包：计数器
local function counter()
    local n = 0
    return function()
        n = n + 1
        return n
    end
end
local c = counter()
print(c(), c(), c())         -- 1  2  3

-- 可变参数
local function sum(...)
    local s = 0
    for _, v in ipairs({...}) do
        s = s + v
    end
    return s
end
print(sum(1, 2, 3, 4))       -- 10

print "字符串参数可省略括号"`,
          codeCaption: "多返回值、闭包与可变参数",
          keyPoints: [
            "函数可返回多个值，接收不足补 nil，多余丢弃。",
            "函数是第一类值，可作为实参、返回值与表元素。",
            "闭包能捕获外层局部变量，让状态得以保留。",
            "可变参数用三个点，打包成表后可遍历。"
          ]
        },
        {
          title: "第 8 章 · 控制结构",
          body: [
            "条件语句以 if 条件 then 开始，以 end 结束，中间可用 elseif 与 else 分支。Lua 没有 switch 语句，常用 elseif 链或表驱动的分支。注意只有 false 与 nil 为假，其他一切皆为真。",
            "循环有三种：while 条件循环、repeat 直到型循环（至少执行一次）、数值 for 循环。数值 for 的写法是从初值到终值可带步长，步长省略时默认为 1，循环变量在循环体内是局部的。",
            "循环内可用 break 跳出。泛型 for 配合迭代器遍历集合，如 pairs 与 ipairs。Lua 5.2 起支持 goto 语句，配合标签可以模拟 continue。合理选择循环形式能让代码更清晰高效。"
          ],
          code: `local score = 85
if score >= 90 then
    print("优秀")
elseif score >= 60 then
    print("及格")
else
    print("不及格")
end

local i = 1
while i <= 5 do
    print("i =", i)
    i = i + 1
end

local j = 1
repeat
    print("j =", j)
    j = j + 1
until j > 3

for k = 1, 10, 2 do
    io.write(k, " ")
end
print()

local t = {"a", "b", "c"}
for idx, val in ipairs(t) do
    print(idx, val)
end`,
          codeCaption: "if / while / repeat / for",
          keyPoints: [
            "if 以 end 结束，elseif 实现多分支，没有 switch。",
            "repeat 循环至少执行一次，条件为真时结束。",
            "数值 for 的步长可省略，循环变量是局部的。",
            "泛型 for 配合 ipairs 与 pairs 遍历表。"
          ]
        },
        {
          title: "第 9 章 · 表作为数组、集合与栈",
          body: [
            "Lua 用表模拟数组，但下标从 1 开始，且出现空洞时长度操作符的结果未定义。因此增删元素要小心：插入用 table.insert，删除用 table.remove，它们会自动维护数组的连续性。",
            "集合可用表实现：把元素作为键、值设为 true。并集、交集与差集只需遍历键即可完成。这是 Lua 中极常见的技巧，因为表查找基于哈希，效率很高，适合做成员判定与去重。",
            "栈直接用尾部插入与删除实现，遵循后进先出。队列若用头部删除会有搬移开销，通常用两个索引维护。理解表在不同数据结构角色下的用法，是写出高效 Lua 代码的关键。"
          ],
          code: `local a = {10, 20, 30}
table.insert(a, 40)          -- 尾部追加
table.insert(a, 2, 15)       -- 在位置 2 插入
print(table.concat(a, ","))
table.remove(a, 1)           -- 删除第一个
print(table.concat(a, ","))

local set = {}
for _, v in ipairs({1, 2, 2, 3}) do set[v] = true end
print(set[2], set[4])

local stack = {}
table.insert(stack, "a")
table.insert(stack, "b")
print(table.remove(stack))   -- b，后进先出`,
          codeCaption: "数组、集合与栈的实现",
          keyPoints: [
            "table.insert/remove 维护数组连续性，concat 拼接。",
            "集合用表键表示，查找是哈希级效率。",
            "长度操作符对有空洞的数组未定义，增删要谨慎。",
            "栈用尾部插入删除，队列应避免头部删除。"
          ]
        },
        {
          title: "第 10 章 · 元表与元方法",
          body: [
            "元表是 Lua 的扩展机制，可为表定义运算符重载与默认行为。用 setmetatable 设置，用 getmetatable 获取。元方法在键不存在时被调用，常用于实现继承、默认值与拦截读写。",
            "常见元方法包括重载算术运算的加法等、定义字符串表示的 tostring、相等比较、让表可被调用的 call，以及拦截读写的 index 与 newindex。运算符元方法只在操作数类型不匹配时触发。",
            "面向对象、运算符重载与只读表都可通过元表实现。当 index 指向另一张表时，键不存在就会到那张表查找，这是原型式继承的基石。理解元表，才算真正掌握 Lua 的精髓。"
          ],
          code: `-- 用 __index 设置默认值
local defaults = {color = "红", size = 10}
local obj = setmetatable({}, {
    __index = defaults,
    __tostring = function(self)
        return "对象(color=" .. self.color .. ")"
    end
})
print(obj.color)
print(tostring(obj))

-- 重载加法：向量相加
local mt = {}
mt.__add = function(a, b)
    return setmetatable({a[1] + b[1], a[2] + b[2]}, mt)
end
mt.__tostring = function(v)
    return "(" .. v[1] .. "," .. v[2] .. ")"
end
local v1 = setmetatable({1, 2}, mt)
local v2 = setmetatable({3, 4}, mt)
print(v1 + v2)          -- (4,6)`,
          codeCaption: "__index、__tostring 与运算符重载",
          keyPoints: [
            "setmetatable 设置元表，__index 处理不存在的键。",
            "__add 等元方法可重载运算符，__tostring 定制输出。",
            "__index 指向表可实现原型继承与默认值。",
            "元表是 Lua 实现面向对象与扩展语义的基础。"
          ]
        },
        {
          title: "第 11 章 · 模块与包",
          body: [
            "Lua 5.1 用 module 函数定义模块，现已不推荐。5.2 起推荐把模块写成返回一张表的文件。require 加载模块时会执行文件并把返回值缓存起来，因此同一模块只会加载一次，状态得以共享。",
            "模块文件通常放在 package.path 指定的目录。require 会依次尝试把模块名中的点替换成路径分隔符来查找文件。自定义路径可修改 package.path，第三方包则通过 LuaRocks 安装管理。",
            "一个模块就是把需要导出的函数与常量放进表并返回。用 local 隐藏内部实现，只暴露必要接口。理解 require 的缓存机制与路径规则，是组织大型 Lua 项目的基础能力。"
          ],
          code: `-- mathutil.lua —— 一个模块文件
local M = {}

function M.square(x) return x * x end
function M.cube(x) return x * x * x end

local version = "1.0"    -- 内部局部，不导出
function M.info()
    return "mathutil v" .. version
end

return M`,
          codeCaption: "定义一个 Lua 模块",
          keyPoints: [
            "模块是返回一张表的 .lua 文件，require 加载并缓存结果。",
            "package.loaded 保证同一模块只执行一次。",
            "用 local 隐藏内部细节，只导出必要函数。",
            "package.path 决定搜索路径，LuaRocks 管理第三方包。"
          ]
        },
        {
          title: "第 12 章 · 面向对象编程",
          body: [
            "Lua 没有类的语法，但可用表加元表模拟面向对象。方法写成函数并约定第一个参数为 self，用冒号调用时会自动传入 self。构造函数通常是一个返回新表并设置元表的函数。",
            "继承通过让子类的 index 元方法指向父类实现。调用方法时若子类没有，就到父类查找。self 的灵活绑定让方法可被任意对象复用，这是基于原型的实现方式，与类继承有所不同。",
            "完整实现包含构造函数、方法定义、继承与访问控制。许多知名框架都采用这种模式。理解其背后的表与元表机制，比记住固定写法更重要，能让你灵活设计自己的对象体系。"
          ],
          code: `-- 基类 Animal
local Animal = {}
Animal.__index = Animal

function Animal.new(name)
    local obj = {name = name}
    return setmetatable(obj, Animal)
end
function Animal:speak()
    return self.name .. " 发出声音"
end

-- 子类 Dog 继承 Animal
local Dog = setmetatable({}, {__index = Animal})
Dog.__index = Dog
function Dog.new(name)
    local obj = Animal.new(name)
    return setmetatable(obj, Dog)
end
function Dog:speak()
    return self.name .. " 汪汪叫"
end

local a = Animal.new("动物")
local d = Dog.new("小狗")
print(a:speak())
print(d:speak())`,
          codeCaption: "用元表实现类与继承",
          keyPoints: [
            "表加元表与 __index 模拟类与方法查找。",
            "冒号语法自动传入 self 作为第一个参数。",
            "构造函数返回设置好元表的新对象。",
            "子类 __index 指向父类即实现继承。"
          ]
        },
        {
          title: "第 13 章 · 协程",
          body: [
            "协程是协作式多线程，由程序显式控制切换。Lua 的协程通过 create 创建，resume 启动或恢复，yield 挂起。它不占用系统线程，切换开销极小，适合实现生成器与协作式调度。",
            "协程常用于生成器、迭代器与异步流程：生产者 yield 出值，消费者 resume 获取。wrap 函数返回一个普通函数，每次调用就恢复协程并返回值，用起来更像标准迭代器。",
            "协程有挂起、运行、正常与死亡四种状态，status 函数可查询。注意协程间并不并行，只在 resume 与 yield 点切换；它适合 I/O 等待与状态机，不适合 CPU 密集型任务。"
          ],
          code: `local co = coroutine.create(function(a, b)
    print("协程开始", a, b)
    local x = coroutine.yield("第一次挂起")
    print("收到:", x)
    coroutine.yield("第二次挂起")
    return "结束"
end)

print(coroutine.status(co))
print(coroutine.resume(co, 1, 2))
print(coroutine.status(co))
print(coroutine.resume(co, "数据"))
print(coroutine.resume(co))
print(coroutine.status(co))

local gen = coroutine.wrap(function()
    for i = 1, 3 do coroutine.yield(i) end
end)
print(gen(), gen(), gen())`,
          codeCaption: "协程的创建、挂起与恢复",
          keyPoints: [
            "create 创建、resume 恢复、yield 挂起协程。",
            "resume 返回是否出错以及传入的值。",
            "coroutine.wrap 返回可调用的函数形式。",
            "协程是协作式的，不并行，适合生成器与异步流程。"
          ]
        },
        {
          title: "第 14 章 · 错误处理",
          body: [
            "Lua 用 error 抛出错误，用 pcall（受保护调用）捕获。pcall 返回状态与结果，第一个值为 true 表示成功，为 false 表示失败，其后是错误信息。xpcall 可附带自定义错误处理函数。",
            "assert 在条件为假时抛错，常用于参数检查。Lua 5.4 引入待关闭变量与更好的回溯信息。错误处理是编写健壮脚本的关键，尤其是在宿主环境中运行的插件，不能让脚本崩溃拖垮宿主。",
            "约定上，库函数可用 nil 加错误信息表示失败，更轻量也更易组合；异常场景才用 error 加 pcall。调试时可借助 debug.traceback 获取完整调用栈，快速定位问题所在。"
          ],
          code: `local ok, result = pcall(function()
    error("故意抛出的错误")
end)
print(ok, result)

local ok2, v = pcall(function()
    return 10 * 2
end)
print(ok2, v)

local n = -5
assert(n >= 0, "n 不能为负数")

local function safeDiv(a, b)
    if b == 0 then return nil, "除数不能为零" end
    return a / b
end
print(safeDiv(10, 0))`,
          codeCaption: "pcall、assert 与错误约定",
          keyPoints: [
            "pcall 捕获错误，返回状态与结果或错误信息。",
            "assert 在条件为假时抛错，适合参数校验。",
            "xpcall 可传入自定义错误处理函数。",
            "库函数常用 nil 加错误信息表示失败，避免异常开销。"
          ]
        },
        {
          title: "第 15 章 · 嵌入、生态与实战",
          body: [
            "Lua 体积小、C API 简洁，极易嵌入宿主程序。宿主通过执行字符串、取全局变量、调用函数来与脚本交互。游戏引擎、Redis、OpenResty 都内嵌 Lua 作为扩展语言，让核心保持稳定而逻辑灵活可变。",
            "生态方面：LuaJIT 提供即时编译与外部函数接口，LuaRocks 是包管理器，LÖVE 是二维游戏框架，OpenResty 把 Lua 嵌入 Nginx 做高性能 Web。Roblox 使用 Luau 这一衍生方言。",
            "实战建议：用 local 管理作用域、用表组织数据、用元表实现抽象、用协程处理异步、用 pcall 保护边界。把热路径交给宿主或 LuaJIT，把业务逻辑留给 Lua，是典型的嵌入架构。"
          ],
          code: `-- 综合示例：统计词频并排序输出
local text = "lua is small lua is fast lua is embedded"
local freq = {}
for word in string.gmatch(text, "%a+") do
    freq[word] = (freq[word] or 0) + 1
end

local words = {}
for word, count in pairs(freq) do
    table.insert(words, {word, count})
end
table.sort(words, function(a, b) return a[2] > b[2] end)

for _, item in ipairs(words) do
    print(item[1], item[2])
end`,
          codeCaption: "词频统计综合示例",
          keyPoints: [
            "Lua 可嵌入 C 与 C++ 宿主，通过 C API 交互。",
            "LuaJIT、LuaRocks、LÖVE、OpenResty 是重要生态。",
            "Roblox 使用 Lua 的衍生方言 Luau。",
            "典型架构是热路径交给宿主，业务逻辑用 Lua。"
          ]
        }
      ]
    }
  ]
});
