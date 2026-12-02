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
      title: '现代 C++ 入门：从 Hello World 开始',
      level: '入门',
      desc: '用 C++11 起的现代写法写第一个程序，理解 iostream 与编译流程。',
      code: `#include <iostream>\n#include <string>\n\nint main() {\n    std::string name = "LangRings";\n    std::cout << "Hello, " << name << "!\\n";\n    return 0;\n}\n\n/* 编译：g++ -std=c++17 hello.cpp -o hello */`,
      note: '建议从 C++17 起步，这是目前工程界的主流基线。'
    },
    {
      title: 'RAII 与智能指针：告别手动 delete',
      level: '进阶',
      desc: '理解 RAII（资源获取即初始化），用 unique_ptr / shared_ptr 自动管理内存。',
      code: `#include <memory>\n#include <iostream>\n\nstruct Connection {\n    Connection()  { std::cout << "连接已建立\\n"; }\n    ~Connection() { std::cout << "连接已释放\\n"; }\n};\n\nint main() {\n    auto conn = std::make_unique<Connection>();\n    // 离开作用域自动析构，无需手动 delete\n    return 0;\n}\n\n/* 编译：g++ -std=c++14 demo.cpp */`,
      note: 'RAII 是 C++ 资源管理的核心思想，`make_unique` 需要 C++14。'
    },
    {
      title: 'STL 容器与算法',
      level: '中级',
      desc: '掌握 vector、map 等容器，配合标准算法写出简洁高效的代码。',
      code: `#include <vector>\n#include <algorithm>\n#include <iostream>\n\nint main() {\n    std::vector<int> v{5, 2, 9, 1};\n    std::sort(v.begin(), v.end());\n    for (int x : v) std::cout << x << ' ';\n    // 输出：1 2 5 9\n    return 0;\n}`,
      note: '优先使用标准算法而非手写循环，配合范围 for（C++11）更易读。'
    },
    {
      title: 'C++20 Concepts 与 Ranges',
      level: '前沿',
      desc: '用 Concepts 约束模板、用 Ranges 组合式处理序列，体验现代 C++ 的表达力。',
      code: `#include <ranges>\n#include <vector>\n#include <iostream>\n\nint main() {\n    std::vector<int> v{1, 2, 3, 4, 5, 6};\n    auto evens = v | std::views::filter([](int n){ return n % 2 == 0; })\n                   | std::views::transform([](int n){ return n * n; });\n    for (int x : evens) std::cout << x << ' ';  // 4 16 36\n    return 0;\n}\n\n/* 编译：g++ -std=c++20 demo.cpp */`,
      note: 'Ranges 是惰性求值的视图，需要 C++20 及支持该特性的编译器。'
    }
  ]
});
