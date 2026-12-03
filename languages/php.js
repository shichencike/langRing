/* PHP · 语言档案（已校准）
   依据：php.net官方历史、Wikipedia
   注意：1995 PHP/FI 首发；PHP 3(1998) 才成为独立语言；PHP 6 被放弃，直接跳到 7(2015) */
LANG_REGISTRY.push({
  id: 'php',
  name: 'PHP',
  zhName: 'PHP',
  born: 1995,
  creator: 'Rasmus Lerdorf',
  color: '#777bb4',
  paradigm: '脚本 / Web',
  tagline: '为 Web 而生的服务器端脚本语言。',
  flagship: false,

  rings: [
    {
      year: 1995,
      version: 'PHP/FI',
      title: '个人主页工具',
      desc: 'Rasmus Lerdorf 为管理个人主页编写的工具集（Personal Home Page / Forms Interpreter），1995 年 6 月公开，可嵌入 HTML 执行、连接数据库。'
    },
    {
      year: 1998,
      version: 'PHP 3',
      title: '成为独立语言',
      desc: 'Zeev Suraski 与 Andi Gutmans 重写解析器，PHP 3 于 1998 年 6 月正式发布，改名递归缩写"PHP: Hypertext Preprocessor"，加入面向对象与强扩展性。'
    },
    {
      year: 2000,
      version: 'PHP 4',
      title: 'Zend Engine',
      desc: '5 月发布，基于 Zend Engine 1.0（以 Zeev 与 Andi 命名），性能大幅提升，加入 HTTP Session、输出缓冲与更多 Web 服务器支持。'
    },
    {
      year: 2004,
      version: 'PHP 5',
      title: '面向对象强化',
      desc: '7 月发布，采用 Zend Engine 2.0，引入完整对象模型、异常处理、PDO 数据库抽象层，奠定了现代 PHP 的基础。'
    },
    {
      year: 2015,
      version: 'PHP 7',
      title: '性能飞跃',
      desc: 'PHP 6 的 Unicode 计划被放弃，直接跳到 7.0。Zend Engine 3.0 让性能比 5.6 快一倍、内存减半，引入标量类型声明、返回类型、?? 运算符、太空船运算符。'
    },
    {
      year: 2020,
      version: 'PHP 8',
      title: '现代化',
      desc: '11 月发布，引入 JIT 编译器、命名参数、联合类型、Attributes 注解、构造器属性提升、match 表达式、nullsafe 运算符 ?->，类型系统大幅强化。'
    },
    {
      year: 2024,
      version: 'PHP 8.4',
      title: '持续演进',
      desc: 'PHP 8.x 系列持续改进：属性钩子、`#[\Override]` 属性、不对称可见性、类型化常量等。PHP 保持每年一个大版本的节奏，仍是 Web 服务器端的主力语言。'
    }
  ],

  influencedBy: ['c', 'perl'],
  influences: [],

  tutorials: [
    {
      id: 'php-zero',
      title: 'PHP 零基础完整教程',
      desc: '从语法基础到数组、函数、面向对象、数据库与现代特性，循序渐进掌握 PHP。学完可独立开发动态网站与 Web API。',
      level: '系统课程',
      chapters: [
        {
          title: '第 1 章 · 认识 PHP',
          body: [
            'PHP 由 Rasmus Lerdorf 于 1995 年创建，最初是管理个人主页的工具集（PHP/FI）。1998 年 Zeev Suraski 与 Andi Gutmans 重写解析器，PHP 3 成为独立语言，改名"PHP: Hypertext Preprocessor"（递归缩写）。',
            'PHP 是服务器端脚本语言，专为 Web 设计：代码嵌入 HTML 执行，由服务器解释后把结果发给浏览器。它支撑了 WordPress、Drupal、Laravel 等大量网站与框架，至今仍是 Web 后端主力。',
            'PHP 语法借鉴 C 与 Perl，易学易用，部署简单。PHP 7（2015）性能翻倍，PHP 8（2020）引入 JIT 与强类型特性。本教程基于现代 PHP 8.x。'
          ],
          keyPoints: [
            'PHP 1995 年由 Rasmus Lerdorf 创建，1998 年 PHP 3 成为独立语言。',
            '服务器端脚本语言，嵌入 HTML，专为 Web 设计。',
            '语法借鉴 C/Perl，易学易用，WordPress/Laravel 生态庞大。',
            'PHP 7 性能翻倍，PHP 8 引入 JIT，本教程基于 8.x。'
          ]
        },
        {
          title: '第 2 章 · 搭建环境与第一个程序',
          body: [
            'PHP 需要 Web 服务器 + PHP 解释器。初学者用 XAMPP/WAMP（集成 Apache+PHP+MySQL）最省事，或 PHP 内置服务器：php -S localhost:8000。推荐 VS Code + PHP 扩展。',
            'PHP 文件以 .php 结尾，用 <?php ... ?> 标签包裹代码。放在服务器文档根目录，浏览器访问对应 URL 即可看到执行结果——PHP 在服务端运行，浏览器只收到 HTML。',
            '命令行用 php 文件名.php 直接执行。echo 输出文本，PHP 文件可在 HTML 中混排：<?php echo "Hi"; ?>。注释支持 //、# 与 /* */。'
          ],
          code: `<?php\n// hello.php\n$name = "LangRings";\necho "Hello, $name!\\n";\necho "你好，世界！\\n";\n?>\n\n<!-- 混排 HTML -->\n<p>当前时间：<?php echo date("Y-m-d"); ?></p>\n\n/* 命令行：php hello.php\n   内置服务器：php -S localhost:8000\n   浏览器访问：http://localhost:8000/hello.php */`,
          codeCaption: '第一个 PHP 程序',
          keyPoints: [
            '用 XAMPP 或 php -S localhost:8000 搭建环境。',
            'PHP 代码写在 <?php ... ?> 标签内，文件以 .php 结尾。',
            '服务端执行，浏览器只收到 HTML；echo 输出。',
            '可混排 HTML 与 PHP，命令行用 php 文件.php。'
          ]
        },
        {
          title: '第 3 章 · 变量与数据类型',
          body: [
            'PHP 变量以 $ 开头：$name = "小明";。弱类型、动态类型——变量类型由赋值决定，可随时改变。类型有 string、int、float、bool、array、object、null、resource。',
            '字符串可用单引号或双引号：双引号会解析变量与转义，单引号原样输出。 Heredoc/Nowdoc 写多行字符串。字符串拼接用点号 .（不是 +）。',
            '用 var_dump() 查看值与类型，gettype() 获取类型。常量用 define("PI", 3.14) 或 const PI = 3.14。PHP 8 有联合类型，但变量本身仍动态。'
          ],
          code: `<?php\n$name = "小明";\n$age = 25;\n$height = 1.75;\n$isStudent = true;\n$nothing = null;\n\n// 双引号解析变量，单引号不解析\necho "你好，$name\\n";\necho '你好，$name\\n';\n\nvar_dump($age);\n\n// 拼接用点号\necho $name . "今年" . $age . "岁\\n";\n\ndefine("PI", 3.14159);\necho PI * 4;`,
          codeCaption: '变量、字符串与类型',
          keyPoints: [
            '变量以 $ 开头，弱类型动态类型，类型由赋值决定。',
            '双引号解析变量转义，单引号原样，多行用 Heredoc。',
            '字符串拼接用点号 .，var_dump 查看类型值。',
            '常量 define() 或 const，PHP 8 支持联合类型。'
          ]
        },
        {
          title: '第 4 章 · 数组',
          body: [
            'PHP 数组是强大有序映射，可当列表、字典、集合用。索引数组 $nums = [1, 2, 3]，关联数组 $user = ["name" => "小明", "age" => 25]。短数组语法 [] 自 PHP 5.4 起推荐。',
            '常用操作：$arr[] = 值 追加，count($arr) 长度，isset($arr["k"]) 判断键存在，unset($arr["k"]) 删除。遍历用 foreach ($arr as $k => $v)。',
            '数组函数丰富：array_map、array_filter、array_reduce、sort/rsort、ksort、array_merge、array_slice、implode/explode。多维数组就是数组的数组。掌握数组是 PHP 的基本功。'
          ],
          code: `<?php\n$nums = [1, 2, 3];\n$nums[] = 4;\necho count($nums);  // 4\n\n$user = ["name" => "小明", "age" => 25];\necho $user["name"];\n\nforeach ($user as $key => $value) {\n    echo "$key: $value\\n";\n}\n\n$evens = array_filter([1,2,3,4], fn($n) => $n % 2 == 0);\n$doubled = array_map(fn($n) => $n * 2, [1,2,3]);\necho implode(", ", $doubled);  // 2, 4, 6`,
          codeCaption: '索引/关联数组与数组函数',
          keyPoints: [
            '数组是强大有序映射，索引数组与关联数组。',
            '[] 追加，count 长度，isset/unset 判断删除。',
            'foreach 遍历，键 => 值。',
            'array_map/filter/reduce 函数式处理，implode/explode 转换。'
          ]
        },
        {
          title: '第 5 章 · 运算符与控制流',
          body: [
            '算术 + - * / % **，字符串拼接 .，比较 ==（值相等）/ ===（严格相等，类型也要同）。逻辑 && || ! 或 and or xor。太空船运算符 <=> 返回 -1/0/1（PHP 7）。',
            '空合并 ??（PHP 7）：$x = $_GET["a"] ?? "default"; 简洁安全。nullsafe 运算符 ?->（PHP 8）：$user?->getAddress()?->city 链式安全访问。',
            'if/elseif/else、switch、while/do-while、for、foreach。break/continue。match 表达式（PHP 8）比 switch 更严格（严格比较、直接返回值、无需 break）。'
          ],
          code: `<?php\n$a = 10; $b = 3;\necho $a / $b, " ", $a % $b, " ", $a ** 2, "\\n";\n\nvar_dump(5 == "5");   // true\nvar_dump(5 === "5");  // false\n\n$name = $_GET["name"] ?? "匿名";\necho $name;\n\n$score = 85;\necho match(true) {\n    $score >= 90 => "优秀",\n    $score >= 60 => "及格",\n    default => "不及格"\n}, "\\n";\n\nfor ($i = 0; $i < 3; $i++) echo $i;`,
          codeCaption: '运算符、??、match 与循环',
          keyPoints: [
            '=== 严格相等更推荐，<=> 太空船运算符。',
            '?? 空合并安全取默认值，?-> nullsafe 链式访问。',
            'match 表达式严格比较、返回值、无需 break（PHP 8）。',
            'if/switch/for/foreach 控制流，与 C 类似。'
          ]
        },
        {
          title: '第 6 章 · 函数',
          body: [
            '函数用 function 定义：function add($a, $b) { return $a + $b; }。PHP 函数名大小写不敏感。参数可有默认值、类型声明（PHP 7+）：function add(int $a, int $b): int。',
            '可变参数用 ...$args，严格类型用 declare(strict_types=1)。返回值类型写在参数后 : int。匿名函数（闭包）function($x) {...}，可用 use 捕获外部变量。',
            '箭头函数 fn($x) => $x * 2（PHP 7.4）更简洁，自动按值捕获变量。函数可作为参数传递（回调），array_map 等常用。'
          ],
          code: `<?php\ndeclare(strict_types=1);\n\nfunction add(int $a, int $b): int {\n    return $a + $b;\n}\necho add(2, 3);\n\nfunction sum(...$nums): int {\n    return array_sum($nums);\n}\necho sum(1, 2, 3, 4);\n\n$factor = 10;\n$multiply = fn($x) => $x * $factor;  // 箭头函数自动捕获\necho $multiply(5);\n\n$double = function($x) { return $x * 2; };\necho array_map($double, [1,2,3])[2];`,
          codeCaption: '函数、类型声明与箭头函数',
          keyPoints: [
            'function 定义，参数/返回值可声明类型（PHP 7+）。',
            'strict_types=1 开启严格类型检查。',
            '...$args 可变参数，闭包用 use 捕获变量。',
            '箭头函数 fn($x) => 表达式 自动按值捕获（7.4+）。'
          ]
        },
        {
          title: '第 7 章 · 面向对象基础',
          body: [
            '类用 class 定义，属性用可见性修饰：public/protected/private。构造方法 __construct，析构 __destruct。$this 指代当前对象，new 创建对象，-> 访问成员。',
            '常量用 const 定义，静态成员用 static（self:: 访问）。属性类型声明（PHP 7.4+）：private string $name。构造方法属性提升（PHP 8）：constructor(private string $name) 一行完成声明与赋值。',
            '类可自动加载（spl_autoload_register / Composer），无需手动 require 每个文件。可见性控制封装，是 OOP 的基础。'
          ],
          code: `<?php\nclass User {\n    public function __construct(\n        private string $name,     // 构造器属性提升（PHP 8）\n        private int $age\n    ) {}\n\n    public function introduce(): string {\n        return $this->name . "今年" . $this->age . "岁";\n    }\n}\n\n$u = new User("小明", 25);\necho $u->introduce();\n\nclass Config {\n    public const VERSION = "8.4";\n    private static int $count = 0;\n    public static function inc(): int { return ++self::$count; }\n}\necho Config::VERSION;`,
          codeCaption: '类、属性与构造器属性提升',
          keyPoints: [
            'class 定义，public/protected/private 控制可见性。',
            '__construct 构造，$this 访问，new + -> 创建对象。',
            '属性类型声明（7.4+），构造器属性提升（PHP 8）。',
            'const 常量，static 静态成员用 self:: 访问。'
          ]
        },
        {
          title: '第 8 章 · 继承、接口与 Trait',
          body: [
            '继承用 extends：class Dog extends Animal。子类可重写父类方法，parent:: 调用父类。final 阻止继承或重写。抽象类 abstract class 可含抽象方法，不能直接实例化。',
            '接口 interface 定义方法契约，类用 implements 实现（可多个）。接口方法必须由实现者提供（或用 trait）。interface 与 abstract 的选择：多实现用接口。',
            'Trait 是 PHP 特色的代码复用机制：trait Loggable { function log() {...} }，类用 use Loggable 引入。它弥补 PHP 单继承的不足，比复制粘贴更安全。'
          ],
          code: `<?php\ninterface Flyable { public function fly(): string; }\n\nabstract class Animal {\n    public function __construct(protected string $name) {}\n    abstract public function speak(): string;\n}\n\ntrait Loggable {\n    public function log(string $msg): void {\n        echo "[LOG] $msg\\n";\n    }\n}\n\nclass Bird extends Animal implements Flyable {\n    use Loggable;\n    public function speak(): string { return $this->name . "：啾啾"; }\n    public function fly(): string { return $this->name . "在飞"; }\n}\n\n$b = new Bird("小鸟");\necho $b->speak();\n$b->log("开始飞");`,
          codeCaption: '继承、接口与 Trait',
          keyPoints: [
            'extends 继承，parent:: 调父类，final 阻止重写。',
            'abstract 抽象类，interface 接口可多实现。',
            'Trait 是 PHP 特色的水平代码复用，用 use 引入。',
            '三者配合构建灵活的类体系。'
          ]
        },
        {
          title: '第 9 章 · 命名空间与 Composer',
          body: [
            '命名空间 namespace 解决类名冲突：namespace App\\Models;。用 use 导入：use App\\Models\\User;。命名空间类似目录，PSR-4 自动加载规范把命名空间映射到文件路径。',
            'Composer 是 PHP 的依赖管理器：composer.json 声明依赖，composer install 安装到 vendor/，vendor/autoload.php 提供自动加载。require/require_once/include 手动引入已较少用。',
            'Packagist 是包仓库。Laravel、Symfony 等框架通过 Composer 安装。现代 PHP 开发离不开 Composer，它是生态的基石。'
          ],
          code: `<?php\nnamespace App\\Models;\n\nclass User {\n    public function __construct(public string $name) {}\n}\n\n// 另一个文件\nnamespace App\\Controllers;\nuse App\\Models\\User;\n\n$u = new User("小明");\necho $u->name;\n\n/* composer.json:\n{\n  "autoload": { "psr-4": { "App\\\\": "src/" } },\n  "require": { "monolog/monolog": "^3.0" }\n}\n\n   composer install → vendor/autoload.php\n*/`,
          codeCaption: '命名空间与 Composer 自动加载',
          keyPoints: [
            'namespace 避免类名冲突，use 导入，PSR-4 映射路径。',
            'Composer 管理依赖，composer.json + vendor/。',
            'require vendor/autoload.php 启用自动加载。',
            'Packagist 包仓库，Laravel/Symfony 都靠 Composer。'
          ]
        },
        {
          title: '第 10 章 · 超全局变量与表单',
          body: [
            'PHP 提供超全局变量（自动全局可用）：$_GET（URL 查询参数）、$_POST（POST 表单）、$_SERVER（服务器信息）、$_SESSION（会话）、$_COOKIE、$_FILES（上传文件）、$_REQUEST。',
            '处理表单：HTML 表单 method=post 提交到 PHP，用 $_POST["字段"] 读取。GET 参数用 $_GET。必须用 htmlspecialchars 转义输出防 XSS，用 filter_input 或验证函数校验输入。',
            'Session 用 session_start() 开启，$_SESSION 存用户状态。Cookie 用 setcookie 设置。文件上传用 $_FILES + move_uploaded_file。安全是 Web 开发第一要务：永远不信任用户输入。'
          ],
          code: `<?php\n// 表单处理示例\nsession_start();\n\n$name = trim($_POST["name"] ?? "");\nif ($_SERVER["REQUEST_METHOD"] === "POST") {\n    if ($name === "") {\n        echo "请输入名字";\n    } else {\n        $_SESSION["user"] = $name;   // 存会话\n        echo "你好，" . htmlspecialchars($name);  // 转义防 XSS\n    }\n}\n\n// GET 参数\n$page = filter_input(INPUT_GET, "page", FILTER_VALIDATE_INT) ?? 1;\necho "第 $page 页";`,
          codeCaption: '$_POST、$_SESSION 与输入安全',
          keyPoints: [
            '超全局：$_GET/$_POST/$_SERVER/$_SESSION/$_FILES。',
            '表单用 $_POST 读取，GET 参数用 $_GET。',
            'htmlspecialchars 转义输出防 XSS，filter_input 校验输入。',
            'session_start + $_SESSION 存用户状态。'
          ]
        },
        {
          title: '第 11 章 · 数据库 PDO',
          body: [
            'PDO（PHP Data Objects）是数据库抽象层，统一接口操作 MySQL、PostgreSQL、SQLite 等。用 DSN 连接：$pdo = new PDO("mysql:host=localhost;dbname=test", $user, $pass);。',
            '预处理语句防 SQL 注入：$stmt = $pdo->prepare("SELECT * FROM users WHERE id = ?"); $stmt->execute([$id]); $row = $stmt->fetch()。命名占位符 :id 也可。',
            'fetch/fetchAll 获取结果，fetchMode 设置模式。事务用 beginTransaction/commit/rollBack。PDO 的错误模式设 ERRMODE_EXCEPTION 便于排查。永远用预处理，绝不拼接 SQL。'
          ],
          code: `<?php\n$pdo = new PDO(\n    "mysql:host=localhost;dbname=test;charset=utf8mb4",\n    "root", "password",\n    [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]\n);\n\n// 预处理防注入\n$stmt = $pdo->prepare("SELECT * FROM users WHERE age > :age");\n$stmt->execute(["age" => 18]);\nforeach ($stmt->fetchAll(PDO::FETCH_ASSOC) as $row) {\n    echo $row["name"] . "\\n";\n}\n\n// 插入\n$stmt = $pdo->prepare("INSERT INTO users(name) VALUES(?)");\n$stmt->execute(["小明"]);\necho $pdo->lastInsertId();`,
          codeCaption: 'PDO 连接、预处理与查询',
          keyPoints: [
            'PDO 统一接口操作多种数据库，DSN 连接。',
            '预处理语句 + 占位符防 SQL 注入，绝不拼接 SQL。',
            'fetch/fetchAll 取结果，ATTR_ERRMODE 异常模式。',
            '事务 beginTransaction/commit/rollBack。'
          ]
        },
        {
          title: '第 12 章 · 异常处理',
          body: [
            '异常用 try/catch/finally：try { throw new Exception("错误"); } catch (Exception $e) { echo $e->getMessage(); } finally { 清理； }。异常类继承 Exception，可自定义。',
            'PHP 7+ 中大多数错误抛 Error（继承 Throwable），Exception 与 Error 都实现 Throwable 接口，可用 catch (Throwable $e) 统一捕获。Set_error_handler 可转换旧错误。',
            'finally 无论是否异常都执行。多个 catch 从具体到一般。不要空吞异常。生产环境用 set_exception_handler 统一处理并记录日志。'
          ],
          code: `<?php\nfunction divide(int $a, int $b): int {\n    if ($b === 0) throw new InvalidArgumentException("除数不能为0");\n    return intdiv($a, $b);\n}\n\ntry {\n    echo divide(10, 2);\n    echo divide(10, 0);\n} catch (InvalidArgumentException $e) {\n    echo "参数错误：" . $e->getMessage();\n} catch (Throwable $e) {\n    echo "未知错误：" . $e->getMessage();\n} finally {\n    echo "\\n清理完毕";\n}`,
          codeCaption: 'try/catch/finally 与 Throwable',
          keyPoints: [
            'try/catch 捕获，finally 必定执行。',
            '异常继承 Exception，Error 继承 Throwable，可统一捕获。',
            'throw 主动抛出，自定义异常继承 Exception。',
            '多 catch 从具体到一般，生产环境记录日志。'
          ]
        },
        {
          title: '第 13 章 · 现代 PHP 特性（7/8）',
          body: [
            'PHP 7 带来：标量类型声明、返回类型、?? 空合并、<=> 太空船、匿名类、错误异常化、性能翻倍。PHP 7.4 加入类型化属性、箭头函数 fn、预加载。',
            'PHP 8 带来：JIT 编译器、命名参数 f(x: 1)、联合类型 string|int、Attributes 注解 #[Attr]、构造器属性提升、match 表达式、nullsafe ?->、str_contains 等新函数。',
            'PHP 8.1/8.2/8.3/8.4 持续演进：枚举 enum（8.1）、只读类（8.2）、类型化常量、属性钩子（8.4）。PHP 从"脚本语言"成长为类型严谨的现代语言。'
          ],
          code: `<?php\n// 联合类型 + 命名参数（PHP 8）\nfunction greet(string|int $name, bool $loud = false): string {\n    $msg = "你好，$name";\n    return $loud ? strtoupper($msg) : $msg;\n}\necho greet(name: "小明", loud: true);\n\n// match 表达式\necho match(2) { 1 => "一", 2 => "二", default => "其他" };\n\n// 枚举（PHP 8.1）\nenum Status: string {\n    case Active = "active";\n    case Inactive = "inactive";\n}\necho Status::Active->value;\n\n//  nullsafe（PHP 8）\necho $user?->getAddress()?->city ?? "未知";`,
          codeCaption: '联合类型、命名参数、match 与枚举',
          keyPoints: [
            'PHP 7：类型声明、??、<=>、性能翻倍。',
            'PHP 8：JIT、命名参数、联合类型、Attributes、match、?->。',
            'PHP 8.1+ 枚举 enum、只读类、属性钩子。',
            'PHP 已成为类型严谨的现代语言。'
          ]
        },
        {
          title: '第 14 章 · 综合实践与下一步',
          body: [
            '至此你已掌握 PHP 核心知识体系：语法 → 数组 → 函数 → OOP → 命名空间 → 表单 → 数据库 → 异常 → 现代特性。这足以开发中小型 Web 应用。',
            '接下来学框架：Laravel（全栈、优雅、生态最丰富）、Symfony（组件化、企业级）、ThinkPHP（国内流行）。用 Composer 管理依赖，用 PSR 规范写代码。做一个真实项目——博客、待办应用或 REST API。',
            'PHP 仍是 Web 主力（WordPress 支撑大量网站）。想深入可研究：Laravel 源码、性能优化与 OPcache、高并发（Swoole）、单元测试（PHPUnit）。编程能力终究靠不断写代码与解决问题。'
          ],
          code: `<?php\n// 简单的 REST 路由示例\n$method = $_SERVER["REQUEST_METHOD"];\n$path = parse_url($_SERVER["REQUEST_URI"], PHP_URL_PATH);\n\nheader("Content-Type: application/json; charset=utf-8");\n\n$response = match("$method $path") {\n    "GET /api/users" => ["users" => ["小明", "小红"]],\n    "POST /api/users" => ["created" => true],\n    default => ["error" => "Not Found"],\n};\n\nhttp_response_code(isset($response["error"]) ? 404 : 200);\necho json_encode($response, JSON_UNESCAPED_UNICODE);\n\n/* 生产环境用 Laravel/Symfony 路由，\n   这里仅演示 PHP 处理 HTTP 的基本原理 */`,
          codeCaption: 'PHP 处理 REST 请求示例',
          keyPoints: [
            '核心：语法 → 数组 → 函数 → OOP → 表单 → PDO → 异常 → 现代特性。',
            '框架：Laravel/Symfony/ThinkPHP，Composer + PSR 规范。',
            '通过真实项目（博客、API）巩固。',
            '深入方向：框架源码、OPcache、Swoole、PHPUnit。'
          ]
        }
      ]
    }
  ]
});
