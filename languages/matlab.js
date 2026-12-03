/* MATLAB · 语言档案（已校准）
   依据：MATLAB 官方历史、MathWorks 发布说明、LINPACK 发展史
   关键事实：1970 年代 Cleve Moler 编写 Fortran 数值辅助程序；
   1984 年 MathWorks 成立并发布 MATLAB 1.0；1990 年代工具箱生态成形；
   2004 年 MATLAB 7（R14）；2020 年后以 R202x 版本持续更新。
   定位：矩阵计算、工程仿真与科学可视化的标准环境。*/
LANG_REGISTRY.push({
  id: "matlab",
  name: "MATLAB",
  zhName: "矩阵实验室",
  born: 1984,
  creator: "Cleve Moler / MathWorks",
  color: "#e16737",
  paradigm: "数值计算 / 矩阵语言 / 命令式与函数式",
  tagline: "以矩阵为核心的科学计算环境，把复杂的数值算法浓缩成简洁表达式，是工程与科研的必备工具。",
  flagship: false,

  rings: [
    {
      year: 1979,
      version: "LINPACK Fortran 例程",
      title: "源于数值计算",
      desc: "Cleve Moler 为提高学生使用 LINPACK 与 EISPACK 数值库的效率，编写了一批 Fortran 辅助程序。这些交互式例程是 MATLAB 的直接前身，矩阵计算的思想由此奠基。"
    },
    {
      year: 1984,
      version: "MATLAB 1.0",
      title: "正式诞生",
      desc: "Cleve Moler 与 Jack Little、Steve Bangert 共同创立 MathWorks，并发布 MATLAB 1.0。它把 Fortran 例程用 C 语言重写，加入可编程语法与绘图功能，从此走向商业化。"
    },
    {
      year: 1992,
      version: "MATLAB 4 / 工具箱",
      title: "工具箱生态成形",
      desc: "MATLAB 4 带来更完善的图形与句柄图形系统，各个专业领域的工具箱相继出现。信号处理、控制系统、图像处理等工具箱让不同学科的工程师都能直接用上现成算法。"
    },
    {
      year: 2004,
      version: "MATLAB 7 (R14)",
      title: "迈向现代",
      desc: "MATLAB 7 发布，引入新版编辑器、匿名函数、函数句柄与更强大的数组类型。这一代版本在易用性与语言表达力上大幅提升，巩固了它在工程计算中的地位。"
    },
    {
      year: 2016,
      version: "R2016b",
      title: "隐式扩展与字符串",
      desc: "R2016b 引入隐式扩展，让不同尺寸的数组可以直接按元素运算，代码更接近数学写法；同时推出 string 字符串类型与实时脚本，改善了文本处理与交互式教学体验。"
    },
    {
      year: 2020,
      version: "R2020a",
      title: "智能与云端",
      desc: "这一时期的 MATLAB 深度整合人工智能、深度学习与云计算工具箱，实时编辑器支持在文档里混合代码、输出与说明，让算法探索和成果分享都更加顺畅。"
    },
    {
      year: 2024,
      version: "R2024b",
      title: "持续进化",
      desc: "MATLAB 保持每年两次的发布节奏，不断优化性能、图形渲染与工具箱覆盖。它仍是高校教学、工业研发与科学仿真中的主力语言之一。"
    }
  ],

  influencedBy: ["fortran", "c", "cobol"],
  influences: ["python", "r", "julia"],

  tutorials: [
    {
      id: "matlab-zero",
      title: "MATLAB 零基础完整教程",
      desc: "从第一行 disp 到矩阵运算、流程控制、函数与绘图，再到文件读写和 Simulink 生态，循序渐进掌握这门以矩阵为第一公民的工程计算语言。",
      level: "系统课程",
      chapters: [
        {
          title: "第 1 章 · 认识 MATLAB",
          body: [
            "MATLAB 的名字来自 Matrix Laboratory，意为矩阵实验室。它最初是 Cleve Moler 为方便学生调用 LINPACK 与 EISPACK 数值库而写的 Fortran 辅助程序，后来由 MathWorks 公司商业化，于 1984 年推出首个版本。",
            "MATLAB 把矩阵作为最基本的数据对象，标量只是特殊的一乘一矩阵。它的语法贴近数学书写习惯，一条语句就能完成整段向量化计算，因此在信号处理、控制系统与数值仿真中大受欢迎。",
            "MATLAB 还是一个完整的开发环境：命令窗口、编辑器、工作区与专业工具箱集成在一起。本教程从零开始，先讲变量与矩阵，再讲流程控制、函数与绘图，最后认识 Simulink 与学习路线。"
          ],
          keyPoints: [
            "名字源自矩阵实验室，一切数据都以矩阵为核心。",
            "诞生于 Fortran 数值计算辅助程序，1984 年商业化。",
            "语法贴近数学书写，向量化计算是最大特色。",
            "集开发环境、绘图与专业工具箱于一体。"
          ],
          code: `% 矩阵是 MATLAB 的核心
A = [1 2; 3 4];
b = [5; 6];
x = A \\ b;
disp(x);`,
          codeCaption: "用一条语句求解线性方程组"
        },
        {
          title: "第 2 章 · 环境与第一个程序",
          body: [
            "安装 MATLAB 后，主界面由命令窗口、左侧当前文件夹、右侧工作区和下方命令历史组成。命令窗口适合即时试验，编辑器用来写脚本，两者配合可以边写边看结果。",
            "新建脚本文件 hello.m，用 disp 输出文本，用 fprintf 做格式化输出。文件名必须以字母开头且不含空格，运行时在命令窗口输入文件名即可，末尾的分号用来抑制输出。",
            "MATLAB 语句从上到下执行，不需要 main 函数。注释以百分号开头，选中代码按 F9 可以单独运行选中的部分，这是调试时非常实用的技巧。"
          ],
          code: `% hello.m —— 第一个 MATLAB 脚本
disp('Hello, LangRings!');
x = 1 + 2;
fprintf('1 + 2 = %d\\n', x);
name = 'Matz';
fprintf('你好, %s!\\n', name);`,
          codeCaption: "第一个 MATLAB 脚本",
          keyPoints: [
            "命令窗口用于即时试验，编辑器用于编写脚本。",
            "脚本文件名以字母开头，运行时直接输入文件名。",
            "分号可以抑制语句输出，百分号开头是注释。",
            "选中代码按 F9 可单独执行，便于调试。"
          ]
        },
        {
          title: "第 3 章 · 变量与基本类型",
          body: [
            "MATLAB 变量无需声明类型，赋值即创建，变量名区分大小写且以字母开头。默认数值类型是双精度浮点数 double，此外还有单精度 single、整数类型、逻辑值 logical 与字符 char。",
            "用 who 查看当前变量名单，用 whos 查看名称、尺寸、字节数与类型。clear 可以清除变量，clc 清空命令窗口，这两个命令在日常调试中会被反复使用。",
            "字符用单引号包围，本质上是一个字符数组。从 R2016b 起还有 string 字符串类型，它用双引号包围，支持更自然的拼接与比较，处理文本时更加方便。"
          ],
          code: `x = 42;
y = 3.14;
flag = true;
ch = 'A';
txt = "MATLAB 字符串";
whos
clear y
who`,
          codeCaption: "变量、类型与工作区查看",
          keyPoints: [
            "变量无需声明，赋值即创建，且区分大小写。",
            "默认数值类型是双精度 double。",
            "who 列出变量，whos 显示尺寸与类型等详情。",
            "clear 清除变量，clc 清空命令窗口。"
          ]
        },
        {
          title: "第 4 章 · 矩阵与数组基础",
          body: [
            "创建矩阵用方括号，同一行元素用空格或逗号分隔，不同行用分号分隔。标量是特殊矩阵，向量是只有一行或一列的矩阵，理解这一点就理解了大半 MATLAB 语法。",
            "索引从 1 开始，与多数编程语言不同。A(2,3) 表示第二行第三列，冒号表示整行或整列，A(2,:) 取第二行，A(:,3) 取第三列。end 关键字代表最后一个索引。",
            "冒号运算符还能生成等差数列，1:5 得到一到五。linspace 按数量生成等距向量，zeros、ones、eye 则创建常用的特殊矩阵，它们是初始化数组的常用手段。"
          ],
          code: `A = [1 2 3; 4 5 6; 7 8 9];
row = A(2, :);
col = A(:, 3);
elem = A(2, 3);
last = A(end, end);
v = 1:5;
w = linspace(0, 1, 5);
Z = zeros(2, 3);
disp(row); disp(col); disp(w);`,
          codeCaption: "矩阵创建与索引",
          keyPoints: [
            "方括号创建矩阵，空格分隔同行元素，分号换行。",
            "索引从 1 开始，冒号代表整行或整列。",
            "end 表示最后一个索引，可简化边界访问。",
            "冒号、linspace、zeros 是常用的构造工具。"
          ]
        },
        {
          title: "第 5 章 · 运算符与表达式",
          body: [
            "MATLAB 区分矩阵运算与逐元素运算。星号是标准矩阵乘法，反斜杠是左除，用来求解线性方程组；而在运算符前加一个点，例如点乘与点除，就变成对元素逐个计算。",
            "加减法对矩阵与逐元素是一致的，乘方运算同样分矩阵幂与逐元素幂。两个整数相除默认得到浮点数，这与某些语言不同，因为 MATLAB 默认类型是 double。",
            "关系运算符返回逻辑矩阵，可以与逻辑与、或、非组合。把逻辑矩阵作为索引，就能按条件取出元素，这种逻辑索引是筛选数据最直观的方式。"
          ],
          code: `A = [1 2; 3 4];
B = [5 6; 7 8];
C = A + B;
D = A * B;
E = A .* B;
F = A \\ B;
g = 2 ^ 10;
h = 7 / 2;
idx = A > 2;
disp(D); disp(E); disp(F);`,
          codeCaption: "矩阵运算与逐元素运算的区别",
          keyPoints: [
            "星号是矩阵乘法，点星号是逐元素乘法。",
            "反斜杠为左除，可直接求解线性方程组。",
            "默认数值类型是双精度浮点数。",
            "关系运算产生逻辑矩阵，可用于逻辑索引。"
          ]
        },
        {
          title: "第 6 章 · 输入与输出",
          body: [
            "input 函数从命令窗口读取数据，第二个参数传入字母 s 时把输入当作文本。disp 直接显示变量内容，fprintf 则支持格式化输出，百分号 d 对应整数，百分号 f 对应浮点数。",
            "sprintf 把格式化结果存成字符串而不直接打印，适合拼接提示文本。格式化串里可以指定宽度与精度，例如保留两位小数，让输出整齐美观。",
            "save 把工作区变量保存为 mat 文件，load 再读回来。处理外部数据时常用 readtable 与 writetable，它们能直接读写带表头的表格文件。"
          ],
          code: `name = input('请输入姓名：', 's');
age = input('请输入年龄：');
fprintf('%s 今年 %d 岁\\n', name, age);
s = sprintf('圆周率约为 %.4f', pi);
disp(s);
save('data.mat', 'name', 'age');
clear name age
load('data.mat');
disp(name);`,
          codeCaption: "输入输出与工作区保存",
          keyPoints: [
            "input 加参数 s 表示把输入当作字符串读取。",
            "disp 直接显示，fprintf 支持格式化输出。",
            "sprintf 生成字符串而不打印。",
            "save 与 load 用于保存和恢复工作区变量。"
          ]
        },
        {
          title: "第 7 章 · 选择结构",
          body: [
            "if 语句以 end 结尾，条件成立时执行对应分支，elseif 实现多分支，else 处理其余情况。条件表达式结果是逻辑值，非零数值在用作条件时也视为真。",
            "switch 语句根据表达式的值匹配 case，case 后可以是一个值或由花括号包围的多个候选值，otherwise 处理所有未匹配的情况，适合离散取值的分派。",
            "MATLAB 没有三元运算符，但可以把简单判断写成逻辑表达式。注意代码缩进虽不影响语法，却极大影响可读性，养成缩进习惯非常重要。"
          ],
          code: `score = 85;
if score >= 90
    disp('优秀');
elseif score >= 60
    disp('及格');
else
    disp('不及格');
end

switch score / 10
    case {9, 10}
        disp('A');
    case {8, 7}
        disp('B');
    otherwise
        disp('C');
end`,
          codeCaption: "if 与 switch 选择结构",
          keyPoints: [
            "if 块以 end 结束，elseif 实现多分支判断。",
            "switch 的 case 可用花括号列出多个候选值。",
            "otherwise 处理所有未被匹配的分支。",
            "条件应为逻辑值，非零数值也视为真。"
          ]
        },
        {
          title: "第 8 章 · 循环结构",
          body: [
            "for 循环让计数器依次取遍一个向量，最常见的写法是 for i = 1:n。循环体以 end 结尾，配合步长可以写成 1:2:10，表示每次递增二。",
            "while 循环在条件为真时反复执行，适合迭代次数事先未知的场景。break 立即退出循环，continue 跳过本次迭代直接进入下一轮，含义与其他语言一致。",
            "MATLAB 强项在于向量化：能用 sum、cumsum、矩阵运算完成的事，尽量不写循环。循环在 MATLAB 中相对较慢，把思路转化为整块数组运算往往能带来数量级的加速。"
          ],
          code: `s = 0;
for i = 1:10
    s = s + i;
end
fprintf('1 到 10 的和 = %d\\n', s);

i = 1;
while i <= 5
    fprintf('i = %d\\n', i);
    i = i + 1;
end

v = 1:10;
total = sum(v);
fprintf('向量化结果 = %d\\n', total);`,
          codeCaption: "for、while 与向量化对比",
          keyPoints: [
            "for 让计数器遍历向量，可用步长控制递增。",
            "while 在条件为真时持续执行。",
            "break 退出循环，continue 跳过本次迭代。",
            "向量化运算通常远快于显式循环。"
          ]
        },
        {
          title: "第 9 章 · 数组与矩阵运算",
          body: [
            "size 返回矩阵各维度长度，length 返回最长维度，numel 返回元素总数。sum、mean、max、min 等统计函数可以指定作用维度，默认按列计算。",
            "转置运算符是单引号，reshape 在不改变元素顺序的前提下重排尺寸。冒号把矩阵拉直成列向量，这在需要统一处理所有元素时非常方便。",
            "find 返回满足条件的元素位置，而更常用的是直接用逻辑矩阵索引取值。例如 A(A>4) 一次取出所有大于四的元素，代码简洁且易于理解。"
          ],
          code: `A = [1 2 3; 4 5 6];
[m, n] = size(A);
colSum = sum(A, 1);
rowMean = mean(A, 2);
B = A';
C = reshape(A, 3, 2);
flat = A(:);
idx = find(A > 4);
vals = A(A > 4);
fprintf('尺寸 %d x %d，共 %d 个元素\\n', m, n, numel(A));`,
          codeCaption: "矩阵尺寸、统计与逻辑索引",
          keyPoints: [
            "size 返回各维长度，numel 返回元素总数。",
            "sum、mean 等函数可指定按行或按列计算。",
            "单引号转置，reshape 改变尺寸但不改变元素。",
            "逻辑索引能按条件直接提取元素。"
          ]
        },
        {
          title: "第 10 章 · 字符串与元胞数组",
          body: [
            "字符数组用单引号创建，支持 upper、lower、length 等函数，strsplit 按分隔符切分，strjoin 把片段重新连接。字符串 string 类型用双引号创建，拼接与比较更直观。",
            "元胞数组用花括号创建，每个单元可以存放不同类型的数据，用花括号索引取出实际内容。它适合把文本、数字与矩阵混合组织在一起。",
            "结构体用点号定义字段，例如 st.name 与 st.age，可以按名字组织相关信息。处理表格数据时，table 类型更进一步，兼具列名与列式访问能力。"
          ],
          code: `s = 'Hello, MATLAB';
disp(upper(s));
disp(length(s));
parts = strsplit(s, ',');
disp(strjoin(parts, '-'));

txt = "MATLAB 字符串";
disp(txt + " 很好用");

c = {'apple', 3.14, true};
disp(c{1});

st.name = '小明';
st.age = 20;
fprintf('%s 今年 %d 岁\\n', st.name, st.age);`,
          codeCaption: "字符、字符串、元胞与结构体",
          keyPoints: [
            "字符数组用单引号，string 类型用双引号。",
            "strsplit 切分字符串，strjoin 重新拼接。",
            "元胞数组可混合类型，用花括号索引取内容。",
            "结构体用点号访问字段，适合组织记录。"
          ]
        },
        {
          title: "第 11 章 · 函数",
          body: [
            "函数以 function 开头，格式为 function 输出 = 函数名(输入)，并以 end 结尾。函数文件名通常与函数名一致，函数内部变量是局部变量，不会污染基础工作区。",
            "脚本文件也可以包含函数，但函数必须放在文件末尾，且脚本中的函数只能被该脚本及同文件其他函数调用。多个函数可以依次写在同一文件里，第一个是主函数。",
            "匿名函数用 at 符号加括号定义，适合快速创建简单函数并作为参数传递。nargin 与 nargout 能查询实际传入和请求的参数个数，varargin 支持可变数量的输入。"
          ],
          code: `r = 3;
a = circleArea(r);
fprintf('半径 %d 的圆面积 = %.2f\\n', r, a);

f = @(x) x ^ 2 + 1;
disp(f(4));

function area = circleArea(radius)
    area = pi * radius ^ 2;
end`,
          codeCaption: "局部函数与匿名函数",
          keyPoints: [
            "function 定义函数，变量默认是局部的。",
            "脚本内的函数必须写在文件末尾。",
            "at 符号定义匿名函数，便于快速传参。",
            "nargin、varargin 处理可变输入。"
          ]
        },
        {
          title: "第 12 章 · 脚本、作用域与调试",
          body: [
            "脚本直接操作基础工作区的变量，适合把一系列命令串起来执行；函数拥有独立工作区，只能通过输入输出交换数据。理解这一点，就能避免许多难以察觉的变量冲突。",
            "global 声明全局变量，让不同函数共享同一份数据，但要谨慎使用，因为它破坏了函数的独立性。persistent 变量则在函数调用之间保持值，适合计数或缓存。",
            "调试时可以设置断点、单步执行并查看工作区数值。try catch 结构能捕获运行错误，在 catch 块中记录原因，让程序在异常情况下仍能给出友好提示。"
          ],
          code: `global GLOBAL_COUNT
GLOBAL_COUNT = 0;
increment();
increment();
fprintf('计数 = %d\\n', GLOBAL_COUNT);

try
    x = 10 / 0;
catch err
    fprintf('捕获错误：%s\\n', err.message);
end

function increment()
    global GLOBAL_COUNT
    GLOBAL_COUNT = GLOBAL_COUNT + 1;
end`,
          codeCaption: "全局变量与异常捕获",
          keyPoints: [
            "脚本共享基础工作区，函数拥有独立工作区。",
            "global 共享数据，persistent 在调用间保持值。",
            "breakpoint 与单步执行是常用调试手段。",
            "try catch 用于捕获并报告运行错误。"
          ]
        },
        {
          title: "第 13 章 · 绘图与可视化",
          body: [
            "plot 是最基本的二维绘图函数，传入 x 与 y 向量即可画线。第三个参数可以指定线型与颜色，例如蓝色实线或红色虚线，LineWidth 属性控制线宽。",
            "hold on 让多张图叠加在同一坐标系，xlabel、ylabel、title 添加标签与标题，legend 显示图例，grid on 打开网格。figure 则新建图形窗口。",
            "subplot 把窗口切成网格，分别绘制多张子图。MATLAB 还支持三维曲线、曲面与等高线，配合工具箱可以做出出版级质量的图形。"
          ],
          code: `x = linspace(0, 2*pi, 100);
figure;
plot(x, sin(x), 'b-', 'LineWidth', 2);
hold on;
plot(x, cos(x), 'r--', 'LineWidth', 2);
xlabel('x');
ylabel('y');
title('正弦与余弦曲线');
legend('sin(x)', 'cos(x)');
grid on;

subplot(1, 2, 1);
plot(x, sin(x));
subplot(1, 2, 2);
plot(x, cos(x));`,
          codeCaption: "二维绘图与子图布局",
          keyPoints: [
            "plot 绘制二维曲线，可指定颜色与线型。",
            "hold on 叠加图形，legend 显示图例。",
            "xlabel、ylabel、title 添加说明，grid on 显示网格。",
            "subplot 在一个窗口内排列多张子图。"
          ]
        },
        {
          title: "第 14 章 · 文件读写与数据导入",
          body: [
            "readtable 把带表头的表格文件读成 table 类型，列可以通过点号访问，writetable 则把 table 写回文件。对于纯数值文件，load 与 save 操作 mat 格式最快捷。",
            "fopen 打开文件并返回文件标识，fprintf 配合标识把格式化文本写入文件，最后用 fclose 关闭。务必成对打开与关闭，否则可能造成数据未刷新。",
            "处理大规模数据时还可以用 datastore，它按块读取而不把整份数据装入内存。理解不同格式的取舍，是写出健壮数据脚本的关键。"
          ],
          code: `T = readtable('scores.csv');
disp(T(1:3, :));
avg = mean(T.Score);
fprintf('平均分 = %.2f\\n', avg);

T.Result = T.Score >= 60;
writetable(T, 'out.csv');

fid = fopen('note.txt', 'w');
fprintf(fid, 'hello %s\\n', 'MATLAB');
fclose(fid);`,
          codeCaption: "表格文件与文本文件读写",
          keyPoints: [
            "readtable 与 writetable 处理带表头的表格文件。",
            "table 的列可用点号按列名访问。",
            "fopen 与 fclose 必须成对使用。",
            "datastore 适合按块读取大规模数据。"
          ]
        },
        {
          title: "第 15 章 · 工具箱、Simulink 与学习路线",
          body: [
            "工具箱是 MATLAB 生态的核心，信号处理、控制系统、图像处理、优化与人工智能等数十个工具箱提供大量经过验证的函数。Simulink 则通过框图建模，对动态系统进行多域仿真。",
            "学习路线建议：先熟练矩阵索引与逻辑索引，再掌握脚本、函数与可视化，然后针对自己的专业深入一个工具箱，最后用 Simulink 做系统级建模。",
            "MATLAB 与 Python、C 与 Java 都能互操作，可以把 MATLAB 算法集成到更大的工程系统里。坚持向量化思维，你的代码会既简洁又高效。"
          ],
          code: `% 一阶系统的阶跃响应
t = linspace(0, 5, 200);
tau = 1;
y = 1 - exp(-t / tau);
figure;
plot(t, y, 'LineWidth', 2);
grid on;
title('一阶系统阶跃响应');
xlabel('时间 t'); ylabel('输出 y');

% 多项式拟合对比
p = polyfit(t, y, 3);
hold on;
plot(t, polyval(p, t), 'r--');`,
          codeCaption: "用 MATLAB 做仿真与拟合",
          keyPoints: [
            "工具箱提供各领域经过验证的算法函数。",
            "Simulink 用框图建模并仿真动态系统。",
            "进阶路线：矩阵索引 → 函数绘图 → 专业工具箱 → Simulink。",
            "MATLAB 可与 Python、C、Java 等语言互操作。"
          ]
        }
      ]
    }
  ]
});
