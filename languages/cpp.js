/* C++ · 语言档案（已校准）
   依据：ISO/IEC 14882 各版本、cppreference C++ 历史
   注意：C++23 正式编号为 ISO/IEC 14882:2024（2023 年定稿） */
LANG_REGISTRY.push({
  id: 'cpp',
  name: 'C++',
  zhName: 'C Plus Plus',
  born: 1983,
  creator: 'Bjarne Stroustrup',
  color: '#f78166',
  paradigm: '多范式 / 系统',
  tagline: '在 C 之上加入面向对象与泛型，兼容并包。',
  flagship: false,

  rings: [
    {
      year: 1979,
      version: 'C with Classes',
      title: '带类的 C 萌芽',
      desc: 'Bjarne Stroustrup 在贝尔实验室开始开发"C with Classes"，在 C 基础上引入类，这是 C++ 的雏形。'
    },
    {
      year: 1983,
      version: '命名 C++',
      title: '正式得名',
      desc: '语言被正式命名为 C++（"++"是 C 的自增运算符，寓意"比 C 更进一步"）。此时加入虚函数、运算符重载等特性。'
    },
    {
      year: 1998,
      version: 'C++98',
      title: '第一个国际标准',
      desc: 'ISO/IEC 14882:1998，首个 C++ 国际标准。确立类、继承、模板、异常、命名空间与 STL（容器/迭代器/算法）。'
    },
    {
      year: 2003,
      version: 'C++03',
      title: '缺陷修订',
      desc: 'ISO/IEC 14882:2003，即技术勘误 TC1。无新语言特性，主要修正缺陷并明确值初始化、vector 连续存储等语义。'
    },
    {
      year: 2011,
      version: 'C++11',
      title: '现代 C++ 的起点',
      desc: 'ISO/IEC 14882:2011，被 Bjarne 称为"一门新语言"。引入 auto/decltype、右值引用与移动语义、lambda、智能指针、nullptr、constexpr、范围 for、原生多线程内存模型。'
    },
    {
      year: 2014,
      version: 'C++14',
      title: '增量完善',
      desc: 'ISO/IEC 14882:2014，C++11 的补充。引入泛型 lambda、返回类型推导、std::make_unique、放宽的 constexpr、二进制字面量。'
    },
    {
      year: 2017,
      version: 'C++17',
      title: '库大幅扩充',
      desc: 'ISO/IEC 14882:2017。引入结构化绑定、if constexpr、std::optional/variant/string_view、std::filesystem、折叠表达式、并行算法。'
    },
    {
      year: 2020,
      version: 'C++20',
      title: '四大特性',
      desc: 'ISO/IEC 14882:2020，范式级更新。落地 Concepts（概念）、Ranges（范围）、Coroutines（协程）、Modules（模块），另有 std::span、三路比较运算符 <=>。'
    },
    {
      year: 2024,
      version: 'C++23',
      title: '打磨与补全',
      desc: 'ISO/IEC 14882:2024（2023 年定稿，2024 年正式发布）。引入 std::expected、std::print/println、std::flat_map、显式对象形参（this 推导）等。'
    },
    {
      year: 2026,
      version: 'C++26（制定中）',
      title: '下一代标准',
      desc: '正在制定，预计 2026 年发布。方向包括静态反射、契约（Contracts）、执行模型与更多并发支持。'
    }
  ],

  influencedBy: ['c', 'smalltalk', 'simula'],
  influences: ['java', 'csharp', 'rust', 'go', 'd'],

  tutorials: [
    {
      id: 'cpp-zero',
      title: 'C++ 零基础完整教程',
      desc: '从第一行代码到面向对象、STL 与现代 C++，循序渐进掌握 C++ 核心。学完可独立编写中小型程序。',
      level: '系统课程',
      chapters: [
        {
          title: '第 1 章 · 认识 C++',
          body: [
            'C++ 由丹麦计算机科学家 Bjarne Stroustrup 于 1979 年在贝尔实验室创造，最初叫"C with Classes"（带类的 C）。它在 C 语言基础上加入类和面向对象特性，名字里的"++"是 C 的自增运算符，寓意"比 C 更进一步"。1983 年正式命名为 C++。',
            'C++ 的设计哲学是"零成本抽象"——你不用的特性不付出代价，你用的抽象编译后效率和手写底层代码相当。这让它既能写操作系统内核、游戏引擎，也能写高性能服务器，是性能敏感场景的主力语言。',
            '本教程从零基础开始，假设你没学过 C++（学过 C 会更快）。我们采用现代 C++（C++17）的写法——它比老式写法更安全简洁，也是当前工程界的主流基线。建议边读边敲。'
          ],
          keyPoints: [
            'C++ 1979 年诞生于贝尔实验室，由 Bjarne Stroustrup 创造，兼容 C。',
            '设计哲学"零成本抽象"：高效且贴近底层。',
            '教程基于 C++17 标准，这是当前主流基线。'
          ]
        },
        {
          title: '第 2 章 · 第一个 C++ 程序',
          body: [
            '源文件通常以 .cpp 结尾。用编辑器新建一个 hello.cpp，输入下面的代码。#include <iostream> 引入输入输出库，std::cout 是标准输出流，<< 是流插入运算符，把右边的内容送到左边。endl 表示换行并刷新缓冲区，也可以直接用 \\n。',
            'main 函数依然是程序入口，返回 int。编译用 g++，arg -std=c++17 指定标准。C++ 兼容 C，但输入输出习惯用 iostream 而非 printf。'
          ],
          code: `#include <iostream>\n#include <string>\n\nint main() {\n    std::string name = "LangRings";\n    std::cout << "Hello, " << name << "!" << std::endl;\n    return 0;\n}\n\n/* 编译：g++ -std=c++17 hello.cpp -o hello */`,
          codeCaption: '第一个 C++ 程序',
          keyPoints: [
            '源文件以 .cpp 结尾，用 g++ 编译。',
            '#include <iostream> 提供 std::cout 输出。',
            '<< 是流插入运算符，可连续拼接输出。',
            '编译命令：g++ -std=c++17 hello.cpp -o hello。'
          ]
        },
        {
          title: '第 3 章 · 变量与基本类型',
          body: [
            'C++ 的变量和 C 类似，但多了 bool 布尔类型和更严格的初始化。声明变量推荐用"列表初始化" int x{10}; 或 auto，能避免窄化转换（比如把 3.14 塞进 int 会报错）。',
            'auto 让编译器自动推导类型，例如 auto n = 42; 会自动推断为 int。这在类型冗长（如迭代器）时特别好用。C++ 是静态强类型语言，类型一旦确定不能改。',
            'const 表示常量，constexpr 表示编译期常量（在编译期就能算出值，可用于数组大小等场景）。'
          ],
          code: `#include <iostream>\n\nint main() {\n    int a{10};              // 列表初始化\n    double b = 3.14;\n    bool ok = true;\n    auto n = 42;            // 自动推导为 int\n    constexpr int SIZE = 5; // 编译期常量\n\n    std::cout << a << " " << b << " " << ok << " " << n << "\\n";\n    return 0;\n}`,
          codeCaption: '变量、auto 与常量',
          keyPoints: [
            '推荐列表初始化 T x{...}，可防止窄化转换。',
            'auto 让编译器自动推导类型，简化代码。',
            'constexpr 是编译期常量，比 const 语义更强。',
            'C++ 是静态强类型语言。'
          ]
        },
        {
          title: '第 4 章 · 控制流与函数',
          body: [
            'C++ 的条件（if/switch）和循环（for/while）语法与 C 基本一致，但增加了"范围 for"：for (int x : vec) 可以遍历容器每个元素，简洁又不易错。',
            '函数方面，C++ 支持默认参数和函数重载——同名函数可根据参数不同有多个版本。例如 print(int) 和 print(string) 可以同时存在，编译器按实参选择。',
            '引用（&）是 C++ 重要概念：int& r = x; 让 r 成为 x 的别名，修改 r 就是修改 x。函数参数用引用可以"按引用传递"，既避免拷贝开销，又能修改实参。'
          ],
          code: `#include <iostream>\n#include <vector>\n\nvoid print(int x)       { std::cout << "int: " << x << "\\n"; }\nvoid print(double x)    { std::cout << "double: " << x << "\\n"; }\n\nvoid addOne(int& x) { x += 1; }  // 引用：可修改实参\n\nint main() {\n    print(3);\n    print(3.5);           // 函数重载\n\n    std::vector<int> v{1, 2, 3};\n    for (int x : v) std::cout << x << " ";  // 范围 for\n    std::cout << "\\n";\n\n    int a = 5;\n    addOne(a);\n    std::cout << "a=" << a << "\\n";  // 6\n    return 0;\n}`,
          codeCaption: '重载、范围 for 与引用',
          keyPoints: [
            '范围 for：for (T x : 容器) 遍历每个元素。',
            '函数重载：同名函数按参数类型区分。',
            '引用 T& 是变量的别名，按引用传递可避免拷贝并修改实参。',
            '默认参数：void f(int x = 10)。'
          ]
        },
        {
          title: '第 5 章 · 类与对象（面向对象入门）',
          body: [
            '类是 C++ 的核心。class 把数据（成员变量）和操作数据的函数（成员函数）封装在一起，并可通过访问说明符控制可见性：public 对外公开，private 仅类内可访问。',
            '构造函数在创建对象时自动调用，用来初始化成员；析构函数在对象销毁时调用，用来释放资源。C++ 支持析构函数这一点，是它区别于 C 的关键。',
            '用类实例化出的具体东西叫"对象"。对象把状态（成员）和行为（方法）绑在一起，这是面向对象的基础。'
          ],
          code: `#include <iostream>\n\nclass Circle {\nprivate:\n    double radius;\npublic:\n    Circle(double r) : radius(r) {}   // 构造函数\n    double area() const { return 3.14159 * radius * radius; }\n};\n\nint main() {\n    Circle c(2.0);\n    std::cout << "面积=" << c.area() << "\\n";\n    return 0;\n}`,
          codeCaption: '定义并使用一个类',
          keyPoints: [
            'class 封装数据与行为，public/private 控制访问。',
            '构造函数在创建对象时初始化，析构函数在销毁时清理。',
            '对象 = 类的一个实例。',
            'const 成员函数承诺不修改对象状态。'
          ]
        },
        {
          title: '第 6 章 · 继承与多态',
          body: [
            '继承让一个类（派生类）复用另一个类（基类）的成员：class Dog : public Animal。派生类拥有基类的公有成员，并可添加自己的特性。',
            '多态指"同一调用，不同行为"。基类指针指向派生类对象时，调用虚函数会根据对象实际类型执行对应版本。虚函数用 virtual 声明，析构函数通常也应声明为 virtual。',
            '多态是面向对象最强大的能力之一——它让代码面向抽象编程，易于扩展。比如新增一种图形，无需修改使用它的代码。'
          ],
          code: `#include <iostream>\n\nclass Shape {\npublic:\n    virtual double area() const = 0;      // 纯虚函数\n    virtual ~Shape() = default;\n};\n\nclass Circle : public Shape {\n    double r;\npublic:\n    Circle(double r) : r(r) {}\n    double area() const override { return 3.14159 * r * r; }\n};\n\nint main() {\n    Shape* s = new Circle(2.0);\n    std::cout << s->area() << "\\n";   // 调用 Circle 的版本\n    delete s;\n    return 0;\n}`,
          codeCaption: '虚函数实现多态',
          keyPoints: [
            '继承用 class D : public B，复用基类成员。',
            'virtual 虚函数实现运行时多态，= 0 为纯虚函数。',
            'override 明确标记重写，编译器帮你检查。',
            '多态基类应声明虚析构函数。'
          ],
          note: '这里手动 new/delete 仅作演示。实际项目应使用智能指针（第 9 章）自动管理，避免内存泄漏。'
        },
        {
          title: '第 7 章 · 模板与泛型编程',
          body: [
            '模板让代码"与类型无关"。函数模板 template<typename T> T max(T a, T b) 可以对任意支持比较的类型工作，编译器按需生成具体版本。',
            '类模板最典型的就是标准库的容器：std::vector<int>、std::map<string, int>——同一个容器类能装不同类型的数据。',
            '模板是 C++ 泛型编程的基础，也是 STL（标准模板库）的核心。它在编译期展开，运行效率极高，但错误信息往往比较冗长——C++20 的 Concepts 就是为了改善这一点。'
          ],
          code: `#include <iostream>\n\ntemplate <typename T>\nT maximum(T a, T b) {\n    return a > b ? a : b;\n}\n\nint main() {\n    std::cout << maximum(3, 5) << "\\n";        // int\n    std::cout << maximum(2.5, 1.2) << "\\n";    // double\n    return 0;\n}`,
          codeCaption: '函数模板',
          keyPoints: [
            'template<typename T> 定义模板，T 在使用时推导。',
            '函数模板和类模板支持泛型，是 STL 的基础。',
            '模板在编译期实例化，无运行时开销。',
            'C++20 Concepts 可约束模板参数、改善错误信息。'
          ]
        },
        {
          title: '第 8 章 · STL 容器与迭代器',
          body: [
            'STL（标准模板库）是 C++ 的宝库，核心包括容器、算法和迭代器。常用容器：vector（动态数组，随机访问快）、list（链表，插入删除快）、map（有序键值对）、unordered_map（哈希键值对，查找快）、set（有序集合）。',
            '迭代器像"智能指针"，用于在容器上遍历，是连接容器和算法的桥梁。begin() 指向开头，end() 指向末尾的下一个位置。',
            '选择容器的关键是看操作特征：需要频繁随机访问选 vector，频繁中间插入选 list，按键查找选 map/unordered_map。'
          ],
          code: `#include <vector>\n#include <map>\n#include <string>\n#include <iostream>\n\nint main() {\n    std::vector<int> v{3, 1, 4, 1, 5};\n    v.push_back(9);\n    for (auto it = v.begin(); it != v.end(); ++it)\n        std::cout << *it << " ";\n    std::cout << "\\n";\n\n    std::map<std::string, int> score{{\"Alice\", 90}, {\"Bob\", 85}};\n    score[\"Carol\"] = 92;\n    for (const auto& [name, s] : score)  // C++17 结构化绑定\n        std::cout << name << ":" << s << " ";\n    std::cout << "\\n";\n    return 0;\n}`,
          codeCaption: 'vector、map 与迭代器',
          keyPoints: [
            'vector 动态数组、map 有序键值、unordered_map 哈希查找。',
            '迭代器 begin()/end() 用于遍历，连接容器与算法。',
            'push_back 在末尾添加元素。',
            'C++17 结构化绑定可拆解 pair：auto& [k, v]。'
          ]
        },
        {
          title: '第 9 章 · STL 算法与 Lambda',
          body: [
            'STL 提供了大量通用算法，如 sort、find、count、transform、accumulate。它们作用于迭代器区间，与具体容器解耦——同一算法能用于不同容器。',
            'Lambda 表达式是匿名函数，写法 [](参数){ 函数体 }。它让算法能接受自定义行为，例如 sort 时指定排序规则：[](int a, int b){ return a > b; } 实现降序。',
            'Lambda 的 [] 是捕获列表，可以捕获外部变量：[x] 按值捕获、[&x] 按引用捕获、[=] 全部按值、[&] 全部按引用。优先使用标准算法 + Lambda，比手写循环更简洁可靠。'
          ],
          code: `#include <algorithm>\n#include <vector>\n#include <numeric>\n#include <iostream>\n\nint main() {\n    std::vector<int> v{5, 2, 9, 1};\n    std::sort(v.begin(), v.end());                       // 升序\n    std::sort(v.begin(), v.end(), [](int a, int b){ return a > b; }); // 降序\n\n    int sum = std::accumulate(v.begin(), v.end(), 0);\n    std::cout << "和=" << sum << "\\n";\n\n    int threshold = 3;\n    auto cnt = std::count_if(v.begin(), v.end(),\n                             [threshold](int x){ return x > threshold; });\n    std::cout << "大于" << threshold << "的有" << cnt << "个\\n";\n    return 0;\n}`,
          codeCaption: '标准算法与 Lambda',
          keyPoints: [
            '算法作用于迭代器区间，与容器类型无关。',
            'Lambda 写法 [](参数){...}，可作算法的行为参数。',
            '捕获列表 []、[=]、[&] 控制外部变量访问方式。',
            '优先用标准算法而非手写循环。'
          ]
        },
        {
          title: '第 10 章 · RAII 与智能指针',
          body: [
            'RAII（Resource Acquisition Is Initialization，资源获取即初始化）是 C++ 资源管理的核心思想：把资源的生命周期绑定到对象生命周期——对象构造时获取资源，析构时自动释放。这样即使发生异常，资源也能正确释放。',
            '智能指针是 RAII 的典型应用。std::unique_ptr 独占所有权，不能复制只能移动；std::shared_ptr 共享所有权，用引用计数管理；std::weak_ptr 配合 shared_ptr 解决循环引用。',
            '现代 C++ 的原则：几乎不需要手写 new/delete，改用 make_unique 和 make_shared。这从根本上消除了内存泄漏和悬空指针问题。'
          ],
          code: `#include <memory>\n#include <iostream>\n\nstruct Connection {\n    Connection()  { std::cout << "连接建立\\n"; }\n    ~Connection() { std::cout << "连接释放\\n"; }\n};\n\nint main() {\n    auto p = std::make_unique<Connection>();   // 独占\n    auto q = std::make_shared<Connection>();   // 共享\n    // 离开作用域自动析构，无需 delete\n    return 0;\n}`,
          codeCaption: 'unique_ptr 与 shared_ptr',
          keyPoints: [
            'RAII：资源生命周期绑定对象生命周期，自动释放。',
            'unique_ptr 独占所有权，shared_ptr 共享（引用计数）。',
            '用 make_unique / make_shared 创建，避免裸 new。',
            '现代 C++ 基本不需要手写 delete。'
          ],
          note: 'make_unique 需要 C++14，make_shared 需要 C++11。'
        },
        {
          title: '第 11 章 · 异常处理',
          body: [
            'C++ 用 try/catch/throw 处理异常。可能出错的代码放在 try 块，出错时 throw 一个异常对象，由对应的 catch 捕获处理。',
            '异常类型可以是任意可拷贝对象，通常用标准异常类（std::runtime_error、std::invalid_argument 等）或自定义类。catch 按类型匹配，可有多个分支。',
            '异常配合 RAII 才能发挥最大威力——栈展开时局部对象会自动析构，资源自动释放。这就是 C++ 异常安全的保证。注意：异常不应滥用于正常流程控制。'
          ],
          code: `#include <stdexcept>\n#include <iostream>\n\ndouble divide(double a, double b) {\n    if (b == 0) throw std::invalid_argument("除数不能为零");\n    return a / b;\n}\n\nint main() {\n    try {\n        std::cout << divide(10, 2) << "\\n";\n        std::cout << divide(10, 0) << "\\n";  // 抛异常\n    } catch (const std::invalid_argument& e) {\n        std::cerr << "错误：" << e.what() << "\\n";\n    }\n    return 0;\n}`,
          codeCaption: 'try/catch/throw',
          keyPoints: [
            'throw 抛异常，try 包裹可能出错的代码，catch 按类型捕获。',
            '优先用标准异常类，如 std::runtime_error。',
            '异常配合 RAII 实现异常安全（自动释放资源）。',
            '异常用于异常情况，不滥用做流程控制。'
          ]
        },
        {
          title: '第 12 章 · 输入输出与文件',
          body: [
            'C++ 用 iostream 库做输入输出：std::cin 从标准输入读，std::cout 输出，std::cerr 输出错误。>> 是流提取运算符，用于读取。',
            '文件操作用 fstream：std::ifstream 读文件、std::ofstream 写文件、std::fstream 读写。用法和 cin/cout 类似，只是先要打开文件。',
            'getline 读取一整行（可含空格）。C++17 引入 std::filesystem，提供跨平台的路径、目录遍历等操作。'
          ],
          code: `#include <fstream>\n#include <string>\n#include <iostream>\n\nint main() {\n    std::ofstream out("data.txt");\n    out << "姓名：张三\\n年龄：18\\n";\n    out.close();\n\n    std::ifstream in("data.txt");\n    std::string line;\n    while (std::getline(in, line))\n        std::cout << line << "\\n";\n    return 0;\n}`,
          codeCaption: '文件读写',
          keyPoints: [
            'cin/cout/cerr 是标准输入输出流，>> 读取，<< 输出。',
            'ifstream 读文件，ofstream 写文件。',
            'getline 读取整行（保留空格）。',
            'C++17 std::filesystem 提供跨平台文件操作。'
          ]
        },
        {
          title: '第 13 章 · 移动语义与右值引用',
          body: [
            'C++11 引入右值引用 T&&，用来支持移动语义。右值是临时对象（如函数返回值），它很快会被销毁，其资源可以"移动"给新对象而非拷贝。',
            'std::move 把左值转为右值引用，显式触发移动。移动构造函数和移动赋值运算符用 T&& 参数，把资源"窃取"过来，避免深拷贝的大开销。',
            '移动语义是 C++11 最重要的特性之一，它让返回大对象、容器中存放大对象等场景高效得多。理解它是读懂现代 C++ 库代码的关键。'
          ],
          code: `#include <vector>\n#include <utility>\n#include <iostream>\n\nint main() {\n    std::vector<int> a{1, 2, 3, 4, 5};\n    std::vector<int> b = std::move(a);  // 移动，而非拷贝\n\n    std::cout << "b大小=" << b.size() << "\\n";\n    std::cout << "a大小=" << a.size() << "\\n";  // a 已被掏空\n    return 0;\n}`,
          codeCaption: 'std::move 移动语义',
          keyPoints: [
            '右值引用 T&& 绑定临时对象，支持移动语义。',
            'std::move 把左值转为右值引用，触发移动。',
            '移动"窃取"资源，避免昂贵拷贝。',
            'C++11 核心特性，现代 C++ 库的基础。'
          ]
        },
        {
          title: '第 14 章 · 多线程与并发',
          body: [
            'C++11 起，多线程成为语言标准的一部分（此前依赖平台库）。std::thread 创建线程，join 等待线程结束，detach 让线程独立运行。',
            '多线程共享数据时要用互斥锁 std::mutex 保护临界区，配合 std::lock_guard 或 std::unique_lock 实现 RAII 式加锁（自动释放）。std::atomic 提供原子操作，适合简单计数器。',
            '并发编程要警惕数据竞争和死锁。优先用高层抽象（如 std::async、条件变量），并养成用工具检测的习惯。'
          ],
          code: `#include <thread>\n#include <mutex>\n#include <iostream>\n\nstd::mutex mtx;\n\nvoid work(int id) {\n    std::lock_guard<std::mutex> lock(mtx);\n    std::cout << "线程" << id << "工作中\\n";\n}\n\nint main() {\n    std::thread t1(work, 1), t2(work, 2);\n    t1.join();\n    t2.join();\n    return 0;\n}\n/* 编译：g++ -std=c++11 demo.cpp -pthread */`,
          codeCaption: '线程与互斥锁',
          keyPoints: [
            'std::thread 创建线程，join 等待结束。',
            'std::mutex + lock_guard 保护共享数据（RAII 加锁）。',
            'std::atomic 提供无锁原子操作。',
            '编译多线程程序需加 -pthread。'
          ]
        },
        {
          title: '第 15 章 · 现代 C++ 新特性（C++17/20）',
          body: [
            '现代 C++ 引入许多提升表达力的特性。C++17 有：结构化绑定（auto [a,b] = pair）、std::optional（可能为空的值）、std::variant（类型安全的联合体）、std::string_view（轻量字符串视图）、if constexpr。',
            'C++20 带来四大特性：Concepts（约束模板）、Ranges（组合式序列处理）、Coroutines（协程）、Modules（模块）。还有三路比较运算符 <=>、std::span 等。',
            '这些特性让 C++ 更安全、更简洁。建议在实际项目中逐步采用——工程上常以 C++17 为基线，按需升级到 C++20。你可以在本站 C++ 的"成长历史"年轮里看到每个标准的完整演进。'
          ],
          code: `#include <optional>\n#include <ranges>\n#include <vector>\n#include <iostream>\n\nstd::optional<int> find(int x) {\n    if (x > 0) return x * 2;\n    return std::nullopt;\n}\n\nint main() {\n    if (auto v = find(5)) std::cout << *v << "\\n";  // C++17 optional\n\n    std::vector<int> nums{1,2,3,4,5,6};\n    auto evens = nums | std::views::filter([](int n){ return n%2==0; });\n    for (int x : evens) std::cout << x << " ";  // C++20 Ranges\n    return 0;\n}`,
          codeCaption: 'optional 与 Ranges',
          keyPoints: [
            'C++17：结构化绑定、optional、variant、string_view。',
            'C++20 四大特性：Concepts、Ranges、Coroutines、Modules。',
            'std::optional 表示"可能有值"，比哨兵值安全。',
            '工程上以 C++17 为基线，按需升级 C++20。'
          ],
          note: 'Ranges 需要 C++20 及支持该特性的编译器（GCC 10+、Clang 13+）。'
        },
        {
          title: '第 16 章 · 综合实践与下一步',
          body: [
            '至此你已掌握 C++ 的核心知识体系：基础语法 → 面向对象 → 模板泛型 → STL → RAII → 现代特性。这条路径既是 C++ 的，也是绝大多数现代语言的共同骨架。',
            '接下来建议做真实项目巩固：写一个通讯录（练类与容器）、一个小型游戏（练面向对象与多态）、一个文本处理工具（练算法与文件）。写的过程中学会用调试器和性能分析工具。',
            'C++ 学习曲线陡峭，但回报丰厚——它教会你理解内存、性能与抽象的本质。想深入可继续研究：模板元编程、并发模型、设计模式，以及本站里受 C++ 影响的 C#、Java、Rust 等语言。编程能力的提升，终究靠不断写代码与解决问题。'
          ],
          keyPoints: [
            'C++ 核心：语法 → 面向对象 → 模板 → STL → RAII → 现代特性。',
            '通过真实项目（通讯录、游戏、工具）巩固。',
            '善用调试器与性能分析工具。',
            '深入方向：模板元编程、并发、设计模式。'
          ]
        }
      ]
    }
  ]
});
