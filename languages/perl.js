/* Perl · 语言档案（已校准）
   依据：Wikipedia Perl 时间线、perl.org 官方历史、CPAN 史料
   关键事实：1987 年 Larry Wall 发布 Perl 1.0；
   1994 年 Perl 5.0；1995 年 CPAN 出现；
   2015 年 Perl 5.22；2020 年 Perl 5.32；2024 年 Perl 5.40。
   注：Perl 6 已更名为 Raku，与 Perl 5 是不同语言。*/
LANG_REGISTRY.push({
  id: "perl",
  name: "Perl",
  zhName: "Perl 语言",
  born: 1987,
  creator: "Larry Wall",
  color: "#0298c3",
  paradigm: "多范式 / 脚本 / 文本处理",
  tagline: "实用提取与报表语言，以强大的正则与文本处理能力著称的脚本先驱。",
  flagship: false,

  rings: [
    {
      year: 1987,
      version: "Perl 1.0",
      title: "初版发布",
      desc: "Larry Wall 发布 Perl 1.0，最初是作为 Unix 上的文本处理与报表生成工具。它融合 C、sed、awk 与 shell 的习惯，迅速成为系统管理员的利器。"
    },
    {
      year: 1994,
      version: "Perl 5.0",
      title: "现代 Perl 成型",
      desc: "Perl 5.0 发布，引入模块系统、引用与面向对象能力，语言从脚本工具进化为可构建大型应用的通用语言，社区生态由此爆发式增长。"
    },
    {
      year: 1995,
      version: "CPAN",
      title: "模块生态诞生",
      desc: "CPAN（Comprehensive Perl Archive Network）建立，集中托管数以万计的 Perl 模块。它让代码复用变得空前简单，成为 Perl 长盛不衰的核心武器。"
    },
    {
      year: 2015,
      version: "Perl 5.22",
      title: "稳定迭代",
      desc: "Perl 5.22 发布，带来新的语言特性与大量修复。同期 Perl 6 仍在独立演进，社区逐步明确 Perl 5 与 Perl 6 是两条不同的发展路线。"
    },
    {
      year: 2020,
      version: "Perl 5.32",
      title: "持续维护",
      desc: "Perl 5.32 发布，继续改进正则、Unicode 支持与性能。Perl 5 坚持每年发布的节奏，展现出惊人的稳定性与长期维护能力。"
    },
    {
      year: 2024,
      version: "Perl 5.40",
      title: "历久弥新",
      desc: "Perl 5.40 发布，引入多项语法增强与弃用清理。Perl 5 至今仍在活跃维护，而 Perl 6 早已在 2019 年更名为 Raku，成为独立语言。"
    }
  ],

  influencedBy: ["c", "lisp", "unix"],
  influences: ["ruby", "php", "python", "javascript"],

  tutorials: [
    {
      id: "perl-zero",
      title: "Perl 零基础完整教程",
      desc: "从标量、数组、哈希到正则、模块、引用与面向对象，系统掌握这门文本处理能力极强的脚本语言。",
      level: "系统课程",
      chapters: [
        {
          title: "第 1 章 · 认识 Perl",
          body: [
            "Perl 由 Larry Wall 于 1987 年发布，全称是实用提取与报表语言。它最初是 Unix 系统管理员处理文本与生成报表的工具，融合了 C、awk、sed 与 shell 的诸多习惯，以「 There Is More Than One Way To Do It 」为哲学，鼓励灵活表达。",
            "Perl 的黄金时代在九十年代 Web 初期，大量动态网站用 CGI 脚本写成，CPAN 模块库更是精益求精。今天 Perl 仍在系统运维、日志分析、生物信息等领域广泛使用，被称作 Unix 生态里的「瑞士军刀」。",
            "需要分清两条脉络：Perl 5 是持续维护至今的主流版本，本教程全部基于它；Perl 6 是重写路线，2019 年更名为 Raku，与 Perl 5 并不兼容，应视为另一门语言。"
          ],
          codeCaption: "本章为概念介绍，无需运行代码",
          keyPoints: [
            "1987 年由 Larry Wall 发布，全称实用提取与报表语言。",
            "CPAN 模块库是 Perl 生态的核心竞争力。",
            "Perl 5 与更名为 Raku 的 Perl 6 是不同语言。",
            "擅长文本处理、系统运维与快速脚本开发。"
          ],
          note: "Perl 强调灵活，本教程会同时给出推荐写法与常见陷阱。"
        },
        {
          title: "第 2 章 · 环境与第一个程序",
          body: [
            "多数 Unix 与 Linux 系统预装 Perl，用 perl -v 可查看版本。编写脚本时以 shebang 行开头，指明解释器路径；保存后赋予执行权限即可运行，也可直接用 perl 命令加脚本名执行。",
            "Perl 程序由一系列语句组成，语句以分号结尾。print 是最常用的输出函数，把内容送到标准输出。注释以井号开头，直到行尾。Perl 不强制缩进，但良好的排版对可读性至关重要。",
            "从一开始就启用 strict 与 warnings 两个编译指令是强烈推荐的习惯。strict 要求变量先声明、限制裸字符串，warnings 会提示潜在问题。它们能把许多隐蔽错误提前暴露，是写出可靠 Perl 的基石。"
          ],
          code: `#!/usr/bin/env perl
use strict;
use warnings;

print "Hello, LangRings!\\n";
print "1 + 2 = ", 1 + 2, "\\n";
print "多参数输出 ", 3 * 4, " 完成\\n";

# 这是单行注释
# 运行：perl hello.pl`,
          codeCaption: "第一个 Perl 脚本",
          keyPoints: [
            "用 perl -v 检查环境，shebang 行指明解释器。",
            "语句以分号结尾，井号开始单行注释。",
            "print 可接收多个参数，依次输出。",
            "始终启用 use strict 与 use warnings。"
          ]
        },
        {
          title: "第 3 章 · 标量、数组与哈希",
          body: [
            "Perl 有三种基本数据结构。标量用美元符号加变量名表示，可存放数字或字符串；数组用 at 符号，存放有序元素列表；哈希用百分号，存放键值对。变量名区分大小写，声明用 my 创建词法作用域变量。",
            "访问数组元素用 at 符号加变量名与方括号下标，下标从零开始；scalar 作用于数组可得到元素个数。访问哈希值用美元符号加变量名与花括号包裹的键。数组与哈希在标量上下文中会自动给出长度信息。",
            "列表可直接用圆括号字面量赋值，哈希用键箭头值的形式初始化，也可用逗号分隔的键值对。理解标量、列表与哈希三种上下文，是掌握 Perl 数据操作的关键一步。"
          ],
          code: `use strict;
use warnings;

my $name = "Perl";
my $count = 42;
my @colors = ("red", "green", "blue");
my %scores = (Alice => 90, Bob => 80, Carol => 95);

print $name, "\\n";
print $colors[0], "\\n";
print "颜色数量: ", scalar(@colors), "\\n";
print "Alice 得分: ", $scores{Alice}, "\\n";
print "全部颜色: @colors\\n";`,
          codeCaption: "标量、数组与哈希的基本用法",
          keyPoints: [
            "标量用美元符号，数组用 at 符号，哈希用百分号。",
            "my 声明词法作用域变量，变量名区分大小写。",
            "数组下标从零开始，scalar 可得元素个数。",
            "哈希用键箭头值初始化，按花括号键访问。"
          ]
        },
        {
          title: "第 4 章 · 运算符与表达式",
          body: [
            "Perl 的算术运算符与 C 类似，支持加减乘除、取余与幂运算。除法总是按浮点数进行。字符串拼接使用点号，重复字符串用字母 x。数值比较与字符串比较使用不同的运算符，这是新手最容易混淆的地方。",
            "数值比较用双等号、不等号、大小于等符号；字符串比较则用 eq、ne、lt、gt 等字母运算符。把字符串当数字比较或反之，都会得到错误结果，务必根据数据类型选择正确的一组。",
            "太空船运算符能一次比较两值并返回负一、零或一，常用于排序。逻辑运算用 and、or、not 或双与号、双竖线。三元运算符由问号与冒号构成，可在表达式内完成选择。"
          ],
          code: `use strict;
use warnings;

my $a = 7;
my $b = 3;
print $a + $b, "\\n";
print $a / $b, "\\n";
print $a % $b, "\\n";
print $a ** 2, "\\n";
print "拼接: ", "ab" . "cd", "\\n";
print "重复: ", "x" x 3, "\\n";

print "数值相等\\n" if $a == 7;
print "字符串相等\\n" if "perl" eq "perl";
my $order = $a <=> $b;
print "比较结果: $order\\n";
my $msg = $a > $b ? "大于" : "不大于";
print $msg, "\\n";`,
          codeCaption: "算术、比较与逻辑运算符",
          keyPoints: [
            "除法按浮点计算，点号拼接，字母 x 重复字符串。",
            "数值比较用符号，字符串比较用 eq/ne/lt/gt。",
            "太空船运算符返回负一、零或一，便于排序。",
            "三元运算符由问号与冒号构成。"
          ]
        },
          {
          title: "第 5 章 · 控制结构",
          body: [
            "Perl 的条件语句由 if、elsif 与 else 组成，条件写在圆括号内，分支写在花括号内。unless 是 if 的反义，条件为假时执行。语句修饰符形式允许把条件写在语句末尾，适合简单判断，代码更紧凑。",
            "循环有 for、foreach 与 while。for 适合计数循环，foreach 直接遍历列表元素，while 在条件为真时持续执行。循环内可用 last 退出、next 跳过本次、redo 重做本次，分别对应其他语言的 break 与 continue。",
            " foreach 遍历数组时，若不指定变量则默认使用特殊变量 dollar 下划线。掌握三种循环与三种控制词，能从容处理绝大多数重复任务，也是后续学习 map 与 grep 的基础。"
          ],
          code: `use strict;
use warnings;

my $score = 85;
if ($score >= 90) {
    print "优秀\\n";
} elsif ($score >= 60) {
    print "及格\\n";
} else {
    print "不及格\\n";
}

print "是偶数\\n" if $score % 2 == 0;
print "不是高分\\n" unless $score >= 90;

for (my $i = 1; $i <= 5; $i++) {
    print "i = $i\\n";
}

my @items = ("苹果", "香蕉", "梨");
foreach my $item (@items) {
    next if $item eq "香蕉";
    print "水果: $item\\n";
}

my $n = 0;
while ($n < 3) {
    print "while $n\\n";
    $n++;
}`,
          codeCaption: "条件判断与三种循环",
          keyPoints: [
            "if/elsif/else 构成分支，unless 条件为假时执行。",
            "语句修饰符把简单条件写在语句末尾。",
            "for 计数、foreach 遍历、while 按条件循环。",
            "last 退出、next 跳过、redo 重做本次循环。"
          ]
        },
        {
          title: "第 6 章 · 子程序与作用域",
          body: [
            "子程序用 sub 关键字定义，参数通过特殊数组 at 下划线接收。调用时传入的实参会自动放入该数组，通常用列表赋值取出命名参数。return 返回结果，省略时返回最后一条表达式的值。",
            "用 my 声明的词法变量只在当前代码块内可见，是最推荐的作用域方式。our 声明包级全局变量，local 则在当前作用域内临时覆盖全局变量的值，退出后自动恢复。优先使用 my 能显著降低命名冲突风险。",
            "Perl 的子程序也可作为回调函数传递，引用写法是在子程序名前加反斜杠。原型能约束参数个数与类型，但现代 Perl 通常不依赖原型。理解参数传递与作用域，是写出可维护脚本的前提。"
          ],
          code: `use strict;
use warnings;

sub add {
    my ($a, $b) = @_;
    return $a + $b;
}

sub greet {
    my ($name, $prefix) = @_;
    $prefix //= "你好";
    print "$prefix, $name\\n";
}

sub sum_all {
    my $total = 0;
    $total += \$_ for @_;
    return $total;
}

print add(3, 4), "\\n";
greet("小明");
greet("小红", "早上好");
print "总和: ", sum_all(1, 2, 3, 4), "\\n";

{
    my $inner = "块内可见";
    print $inner, "\\n";
}
# print $inner;  # 这里不可见，会报错`,
          codeCaption: "子程序、参数与词法作用域",
          keyPoints: [
            "sub 定义子程序，参数通过 at 下划线数组接收。",
            "my 词法变量优先，our 是包变量，local 临时覆盖。",
            "return 可省略，默认返回最后表达式的值。",
            "双斜杠等号运算符在左侧未定义时提供默认值。"
          ]
        },
        {
          title: "第 7 章 · 字符串与正则入门",
          body: [
            "Perl 的字符串可用单引号或双引号包裹。单引号内容原样保留，只有反斜杠转义单引号与自身有效；双引号则支持变量插值与转义序列，如换行符。掌握两者的差别，能避免大量输出格式问题。",
            "正则匹配是 Perl 的看家本领。绑定运算符由波浪线构成，左边是待匹配字符串，右边是斜杠包裹的正则表达式。标量表量词表示零或多次，加号表示一次或多次，问号表示零或一次，点号匹配任意字符。",
            "替换运算符以 s 开头，格式为 s/模式/替换/，默认只替换第一处，加上 g 修饰符则全局替换。常用字符串函数还包括 length、uc、lc、substr 与 index，它们与正则配合能完成绝大多数文本处理任务。"
          ],
          code: `use strict;
use warnings;

my $single = '原样 $name 不插值';
my $name = "Perl";
my $double = "你好, $name\\n";

print $single, "\\n";
print $double;

my $text = "Perl 6 was renamed to Raku in 2019.";
if ($text =~ /Perl/) {
    print "找到 Perl\\n";
}
if ($text =~ /\\d+/) {
    print "文本中含有数字\\n";
}

my $changed = $text;
$changed =~ s/Raku/Perl 6/;
print $changed, "\\n";
print "长度: ", length($text), "\\n";
print "大写: ", uc($name), "\\n";`,
          codeCaption: "字符串、正则匹配与替换",
          keyPoints: [
            "单引号不插值，双引号支持变量与转义序列。",
            "绑定运算符用波浪线连接字符串与正则。",
            "量词星号、加号、问号分别表示不同重复次数。",
            "s/模式/替换/ 完成替换，加 g 全局替换。"
          ]
        },
        {
          title: "第 8 章 · 正则进阶",
          body: [
            "字符类用方括号表示可选字符集合，预定义类如反斜杠 d 表示数字、反斜杠 w 表示单词字符、反斜杠 s 表示空白。捕获组用圆括号包裹，匹配结果依次存入数字变量，可在后续代码中直接引用。",
            "修饰符写在结尾斜杠之后：i 忽略大小写，g 全局匹配，m 多行模式，s 让点号匹配换行符。在列表上下文中使用全局匹配，可一次性取出所有符合的结果，非常适合解析结构化文本。",
            "非贪婪匹配在量词后加问号，让匹配尽可能短。先行断言与后行断言可实现复杂的边界判断。正则能力强大但可读性差，建议配合注释与 x 修饰符拆分书写，必要时使用命名捕获组。"
          ],
          code: `use strict;
use warnings;

my $log = "user=alice age=30 user=bob age=25";
while ($log =~ /user=(\\w+)\\s+age=(\\d+)/g) {
    print "用户: $1, 年龄: $2\\n";
}

my $line = "Name: Alice; Age: 30";
if ($line =~ /^Name: (\\w+); Age: (\\d+)$/) {
    print "姓名: $1, 年龄: $2\\n";
}

my $s = "a1 b2 c3";
$s =~ s/(\\d)/[$1]/g;
print $s, "\\n";

my $html = "<b>标题</b>";
$html =~ s/<[^>]+>//g;
print "去标签: $html\\n";

print "匹配 Yes\\n" if "YES" =~ /yes/i;`,
          codeCaption: "捕获组、修饰符与高级替换",
          keyPoints: [
            "反斜杠 d/w/s 分别表示数字、单词字符与空白。",
            "圆括号捕获结果存入数字变量 $1、$2 等。",
            "修饰符 i/g/m/s 改变匹配行为。",
            "方括号取反与量词问号可实现灵活匹配。"
          ]
        },
        {
          title: "第 9 章 · 文件读写",
          body: [
            "Perl 用 open 函数打开文件，模式大于号表示写入、小于号表示读取、双大于号表示追加。三参数形式把文件句柄、模式与文件名分开，比旧式写法更安全，应优先使用。open 失败时用 die 终止并输出错误信息。",
            "写入用 print 加文件句柄，读取用尖括号运算符包裹句柄，逐行返回内容。chomp 函数去掉行尾换行符，是处理文本行时的常用步骤。操作完成后用 close 关闭句柄，释放系统资源。",
            "特殊变量 dollar 感叹号保存最近一次系统错误信息，常用于 open 失败提示。逐行处理文件是 Perl 最典型的任务，配合正则与哈希，能高效完成日志分析、数据抽取与报表生成。"
          ],
          code: `use strict;
use warnings;

my $file = "data.txt";

open(my $out, ">", $file) or die "无法写入: $!";
print $out "第一行\\n";
print $out "第二行\\n";
close($out);

open(my $in, "<", $file) or die "无法读取: $!";
while (my $line = <$in>) {
    chomp $line;
    print "读到的行: $line\\n";
}
close($in);

my @lines;
open(my $again, "<", $file) or die $!;
@lines = <$again>;
close($again);
print "共 ", scalar(@lines), " 行\\n";`,
          codeCaption: "文件写入与逐行读取",
          keyPoints: [
            "open 的三参数形式更安全，模式大于号写入、小于号读取。",
            "尖括号句柄逐行读取，chomp 去掉行尾换行。",
            "特殊变量 dollar 感叹号保存系统错误信息。",
            "操作结束后用 close 关闭文件句柄。"
          ]
        },
        {
          title: "第 10 章 · 哈希深入",
          body: [
            "哈希是 Perl 最重要的数据结构之一。keys 函数返回所有键的列表，values 返回所有值，each 每次返回一对键值。遍历哈希通常用 foreach 配合 sort keys，保证输出顺序稳定，便于阅读与测试。",
            "exists 函数判断某个键是否存在，即使对应的值为 undef 也能正确判断；直接访问哈希值无法区分「不存在」与「值为空」。delete 函数删除指定键。这些操作让哈希成为灵活的数据容器。",
            "哈希常用于计数与分组统计：把单词作为键、出现次数作为值，遇到一次就加一。切片语法可一次访问多个键对应的值。理解哈希的上下文行为，是写出简洁 Perl 数据处理代码的关键。"
          ],
          code: `use strict;
use warnings;

my %scores = (Alice => 90, Bob => 80, Carol => 95);

foreach my $name (sort keys %scores) {
    print "$name: $scores{$name}\\n";
}

print "Bob 存在\\n" if exists $scores{Bob};
delete $scores{Bob};
print "删除后 Bob 存在? ", (exists $scores{Bob} ? "是" : "否"), "\\n";

my $text = "perl perl ruby perl php ruby";
my %freq;
foreach my $word (split /\\s+/, $text) {
    $freq{$word}++;
}
foreach my $w (sort keys %freq) {
    print "$w 出现 $freq{$w} 次\\n";
}

my @two = @scores{"Alice", "Carol"};
print "切片: @two\\n";`,
          codeCaption: "哈希遍历、存在判断与计数统计",
          keyPoints: [
            "keys、values、each 用于遍历哈希。",
            "exists 区分不存在的键与空值，delete 删除键。",
            "哈希适合计数与分组，键自增即可累计次数。",
            "哈希切片可一次访问多个键的值。"
          ]
        },
        {
          title: "第 11 章 · 列表处理：map、grep 与 sort",
          body: [
            "map 对列表中每个元素执行一段代码，收集所有返回值组成新列表。它适合做批量转换，例如把一组数字全部翻倍。grep 则按条件筛选元素，保留判断为真的那些，类似其他语言中的 filter。",
            "sort 默认按字符串排序，若要数值排序需提供比较块。使用太空船运算符可升序排列，交换两侧操作数则降序。比较块中特殊变量 a 与 b 代表正在比较的两个元素，由 Perl 自动提供。",
            "这些函数支持链式组合：先 grep 过滤，再 map 转换，最后 sort 排序。默认变量 dollar 下划线代表当前元素，让代码极为紧凑。合理使用它们能大幅提升数据处理的表达力与效率。"
          ],
          code: `use strict;
use warnings;

my @nums = (1, 2, 3, 4, 5, 6);

my @doubled = map { \$_ * 2 } @nums;
my @evens   = grep { \$_ % 2 == 0 } @nums;
my @asc     = sort { \$a <=> \$b } @nums;
my @desc    = sort { \$b <=> \$a } @nums;

print "原数组: @nums\\n";
print "加倍: @doubled\\n";
print "偶数: @evens\\n";
print "升序: @asc\\n";
print "降序: @desc\\n";

my @names = sort { length(\$a) <=> length(\$b) }
            qw(Perl Ruby Python Go);
print "按长度: @names\\n";`,
          codeCaption: "map、grep 与 sort 的组合使用",
          keyPoints: [
            "map 转换每个元素并收集返回值。",
            "grep 按条件筛选元素，类似 filter。",
            "sort 配合太空船运算符实现数值排序。",
            "默认变量 dollar 下划线代表当前元素。"
          ]
        },
        {
          title: "第 12 章 · 模块与 CPAN",
          body: [
            "use 语句在编译期加载模块并导入其函数。Perl 自带大量核心模块，无需额外安装。use strict 与 use warnings 本质上也是加载编译指令模块，是每段脚本的标准开头。",
            "CPAN 是 Perl 的模块仓库，收录数以万计的模块。传统安装方式是用 cpan 或 cpanm 命令，例如 cpanm List::Util。导入函数时可在 use 后加导入列表，qw 操作符能简洁地写出多个函数名。",
            "模块让 Perl 从脚本语言成长为可构建大型系统的平台。编写自己的模块时，文件放在 lib 目录、包名与路径对应，最后以真值一结束。善用 CPAN 是提升开发效率最直接的方式。"
          ],
          code: `use strict;
use warnings;
use List::Util qw(sum max min shuffle);

my @nums = (3, 1, 4, 1, 5, 9);
print "和: ", sum(@nums), "\\n";
print "最大: ", max(@nums), "\\n";
print "最小: ", min(@nums), "\\n";

my @mixed = shuffle(@nums);
print "打乱: @mixed\\n";

my @found = grep { \$_ > 3 } @nums;
print "大于 3: @found\\n";

# 安装第三方模块：cpanm List::Util
# 核心模块通常已随 Perl 一起安装`,
          codeCaption: "use 加载模块与 List::Util 实践",
          keyPoints: [
            "use 在编译期加载模块并可导入函数列表。",
            "CPAN 是庞大模块库，用 cpanm 安装。",
            "qw 操作符简洁写出多个裸函数名。",
            "核心模块随 Perl 分发，无需额外安装。"
          ]
        },
        {
          title: "第 13 章 · 引用与复杂数据结构",
          body: [
            "引用是 Perl 中实现复杂数据结构的基础。在数组或哈希前加反斜杠可获得其引用，引用是标量，能存入数组或哈希，从而构造嵌套结构。解引用时根据目标类型使用不同的花括号或方括号形式。",
            "数组引用用方括号解引用，哈希引用用花括号解引用。箭头运算符能简洁地访问嵌套结构的元素，例如从数组引用中取出内部数组的元素。匿名结构用方括号创建数组引用、花括号创建哈希引用，无需先命名变量。",
            "引用让 Perl 能表达矩阵、树的节点与配置对象。配合 Storable 或 JSON 模块，可把复杂结构序列化保存。理解引用是掌握 Perl 面向对象与高级数据处理的必经之路。"
          ],
          code: `use strict;
use warnings;

my @arr = (1, 2, 3);
my %hash = (a => 1, b => 2);
my $aref = \\@arr;
my $href = \\%hash;

print "数组引用首元素: $aref->[0]\\n";
print "哈希引用 a: $href->{a}\\n";

my $matrix = [ [1, 2], [3, 4], [5, 6] ];
print "矩阵元素: ", $matrix->[1][0], "\\n";
for my $row (@$matrix) {
    print "行: @$row\\n";
}

my $person = {
    name => "Alice",
    age  => 30,
    tags => ["perl", "dev"],
};
print "姓名: $person->{name}\\n";
print "第一个标签: $person->{tags}[0]\\n";`,
          codeCaption: "引用、箭头运算符与匿名结构",
          keyPoints: [
            "反斜杠取引用，引用是标量，可构造嵌套结构。",
            "箭头运算符简洁访问嵌套元素。",
            "方括号创建匿名数组引用，花括号创建匿名哈希引用。",
            "解引用时用 at 符号或百分号加花括号。"
          ]
        },
        {
          title: "第 14 章 · 面向对象基础",
          body: [
            "Perl 的面向对象建立在包与引用之上。包名就是类名，new 构造函数接收类名，用 bless 把一个哈希引用绑定到该类，使其变成对象。对象本质是带类标记的引用，方法则是包里的子程序。",
            "调用方法用箭头语法：对象箭头方法名。Perl 会把对象作为第一个参数传入方法，因此方法内部先取出 self，再用哈希引用的形式访问属性。这种约定简单而灵活，是 Perl 对象模型的核心。",
            "继承通过特殊数组 at 下划线 ISA 声明父类列表。子类可重写同名方法实现多态。现代 Perl 也推荐使用 Moose 或 Moo 等模块，它们提供声明式属性、类型约束与角色，大幅简化面向对象开发。"
          ],
          code: `use strict;
use warnings;

{
    package Animal;
    sub new {
        my ($class, %args) = @_;
        return bless { name => $args{name} }, $class;
    }
    sub speak {
        my ($self) = @_;
        print $self->{name}, " 发出声音\\n";
    }
}

{
    package Dog;
    our @ISA = ("Animal");
    sub speak {
        my ($self) = @_;
        print $self->{name}, " 汪汪叫\\n";
    }
}

my $animal = Animal->new(name => "动物");
$animal->speak();

my $dog = Dog->new(name => "旺财");
$dog->speak();
print "是 Animal 吗? ", ($dog->isa("Animal") ? "是" : "否"), "\\n";`,
          codeCaption: "bless 构造函数、方法与继承",
          keyPoints: [
            "包名即类名，bless 把引用绑定为对象。",
            "方法第一个参数是对象，用箭头语法调用。",
            "at 下划线 ISA 数组声明父类，实现继承。",
            "Moose/Moo 提供现代声明式面向对象能力。"
          ]
        },
        {
          title: "第 15 章 · 综合实战与学习路线",
          body: [
            "把正则、哈希与文件操作组合起来，就能写出实用的日志分析脚本：逐行读取文件，用正则提取关键字段，用哈希累计统计，最后按次数排序输出。这正是 Perl 最擅长的工作场景。",
            "进阶学习应掌握：引用构成的复杂数据结构、CPAN 上常用的模块、正则表达式的深入技巧、以及 Moose/Moo 面向对象框架。同时了解 Perl 5 与 Raku 的区别，避免混淆两者的语法。",
            "虽然 Perl 已不像九十年代那样流行，但它在运维、文本处理与遗留系统中依然不可替代。大量成熟脚本与模块仍在运行，掌握 Perl 能让你轻松维护和扩展这些系统，理解脚本语言设计的诸多经典思想。"
          ],
          code: `use strict;
use warnings;

my $log = <<'END';
ERROR disk full
WARN  high load
ERROR disk full
INFO  all good
END

my %count;
my @errors;
foreach my $line (split /\\n/, $log) {
    next unless $line =~ /^(ERROR|WARN|INFO)\\s+(.+)$/;
    my ($level, $msg) = ($1, $2);
    $count{$level}++;
    push @errors, $msg if $level eq "ERROR";
}

foreach my $level (sort keys %count) {
    print "$level: $count{$level} 次\\n";
}
print "错误详情: @errors\\n";

# 学习路线：引用 → CPAN → 正则 → Moose/Moo → Raku 对比`,
          codeCaption: "综合实战：日志级别统计",
          keyPoints: [
            "综合运用正则、哈希计数与列表筛选。",
            "heredoc 用双小于号加标记书写多行文本。",
            "按级别计数并按次数排序输出。",
            "进阶：引用、CPAN、正则与 Moose/Moo 框架。"
          ]
        }
      ]
    }
  ]
});
