/* R · 语言档案（已校准）
   依据：R Project 官方网站历史、R Core Team 发布记录
   关键事实：1993 年 Ross Ihaka 与 Robert Gentleman 在新西兰奥克兰大学启动项目；
   1997 年 R Core Team 成立；2000 年发布 1.0.0；2020 年 4.0.0 起字符串默认不转因子；
   统计计算与数据科学的主流语言。*/
LANG_REGISTRY.push({
  id: "r",
  name: "R",
  zhName: "统计计算语言",
  born: 1993,
  creator: "Ross Ihaka / Robert Gentleman",
  color: "#276dc3",
  paradigm: "函数式 / 统计计算 / 数据科学",
  tagline: "为统计而生的语言，数据科学与学术研究的主力工具。",
  flagship: false,

  rings: [
    {
      year: 1993,
      version: "项目启动",
      title: "奥克兰的起点",
      desc: "Ross Ihaka 与 Robert Gentleman 在新西兰奥克兰大学开始开发一个用于统计计算的解释型语言，名字取自两人姓氏首字母，也致敬贝尔实验室的 S 语言。"
    },
    {
      year: 1997,
      version: "R Core Team",
      title: "核心团队成立",
      desc: "R 的核心开发团队正式成立，项目转为全球协作的开源工程，并由 R Foundation 提供支持，为后续的稳定发展奠定组织基础。"
    },
    {
      year: 2000,
      version: "R 1.0.0",
      title: "正式成熟",
      desc: "发布 1.0.0 版本，标志 R 走向成熟稳定。此后 CRAN 上的贡献包快速增长，R 开始被学术界与工业界广泛采用。"
    },
    {
      year: 2010,
      version: "R 2.12.0",
      title: "生态扩张",
      desc: "R 2.12.0 发布，CRAN 上的贡献包数量快速膨胀，R 在统计建模、生物信息学与社会数据分析领域的应用进一步扩大。"
    },
    {
      year: 2020,
      version: "R 4.0.0",
      title: "重要转向",
      desc: "发布 4.0.0 版本，字符串默认不再自动转为因子（stringsAsFactors 默认为 FALSE），并改进内部表示，让数据处理更符合直觉。"
    },
    {
      year: 2024,
      version: "R 4.4",
      title: "持续演进",
      desc: "R 4.4 继续增强国际化支持、性能与包管理能力，巩固其作为统计计算与数据科学主流语言的地位。"
    }
  ],

  influencedBy: ["fortran", "scheme", "lisp"],
  influences: ["python", "julia"],

  tutorials: [
    {
      id: "r-zero",
      title: "R 零基础完整教程",
      desc: "从向量与数据框到 dplyr、ggplot2 与统计建模，用这门统计语言掌握数据清洗、可视化与分析的全流程。",
      level: "系统课程",
      chapters: [
        {
          title: "第 1 章 · 认识 R",
          body: [
            "R 是一门为统计计算与数据分析而生的语言，1993 年由新西兰奥克兰大学的 Ross Ihaka 与 Robert Gentleman 创建。它源自贝尔实验室的 S 语言，名字取自两位作者姓氏的首字母，也暗含对 S 的致敬。",
            "R 是 GNU 项目的一部分，完全开源免费。它擅长统计分析、数据清洗、可视化与建模，拥有 CRAN 上数以万计的高质量扩展包，覆盖从生物信息学到金融计量的几乎所有数据领域。",
            "R 与 Python 并列为数据科学两大主流工具：R 更偏统计建模与学术研究，Python 更偏工程与通用开发。RStudio 提供了强大的集成环境。本教程从零出发，覆盖向量、数据框、dplyr、ggplot2 与建模。"
          ],
          code: `# R 一览：向量、汇总
x <- c(1, 2, 3, 4, 5)
print(mean(x))
print(sum(x))
print(sd(x))`,
          codeCaption: "R 初体验",
          keyPoints: [
            "1993 年由 Ross Ihaka 与 Robert Gentleman 在奥克兰大学创建。",
            "源自 S 语言，开源免费，属于 GNU 项目。",
            "CRAN 提供海量扩展包，统计与可视化能力突出。",
            "与 Python 并列为数据科学主流工具。"
          ]
        },
        {
          title: "第 2 章 · 环境与第一个程序",
          body: [
            "从 CRAN 官网下载并安装 R，再安装 RStudio 桌面版获得更好的编辑体验。R 自带控制台，可直接输入表达式查看结果。运行 R --version 验证安装是否成功。",
            "R 的注释以井号开头。语句用换行分隔，也可用分号。赋值推荐用左箭头，也可写成等号，但左箭头在函数中含义更明确。print 函数把对象输出到控制台。",
            "R 变量名区分大小写，可包含点号与下划线。脚本保存为点 R 结尾的文件，用 source 函数执行或在 RStudio 中运行。安装包用 install.packages，加载用 library。"
          ],
          code: `# hello.R —— 第一个 R 程序
x <- 42
print(x)

name <- "LangRings"
cat("你好，", name, "！\\n")

# 基本算术
1 + 2
10^2
sqrt(16)`,
          codeCaption: "第一个 R 程序",
          keyPoints: [
            "用 install.packages 安装、library 加载扩展包。",
            "赋值推荐左箭头，注释用井号。",
            "R 区分大小写，脚本存为点 R 结尾的文件。",
            "控制台可直接求值，cat 与 print 输出结果。"
          ]
        },
        {
          title: "第 3 章 · 变量与基本类型",
          body: [
            "R 是动态类型语言，常见类型有数值型、整型、字符型、逻辑型、复数型与因子型。用 class 或 typeof 函数可查看对象的类型，不同函数给出的粒度略有差异。",
            "R 没有真正的标量，最小单位是向量。单个数字其实是长度为 1 的向量。用 c 函数创建向量，整数需要加大写 L 后缀，否则默认是数值型，这一点在精确控制类型时很重要。",
            "特殊值包括 NA 表示缺失、NULL 表示空对象、NaN 表示非数、Inf 表示无穷。is.na 可检测缺失值。变量赋值即创建对象，用 rm 函数可删除不再需要的对象。"
          ],
          code: `x <- 10            # numeric
y <- 10L           # integer
s <- "hello"       # character
b <- TRUE          # logical

print(class(x))
print(class(y))
print(typeof(s))

v <- c(1, 2, 3)
print(v)
print(length(v))

print(is.na(NA))
print(is.null(NULL))
rm(y)`,
          codeCaption: "基本类型与向量",
          keyPoints: [
            "R 的最小单位是向量，标量是长度为 1 的向量。",
            "用 c 创建向量，整数加 L，默认数值是数值型。",
            "NA 缺失、NULL 空对象、NaN 非数、Inf 无穷。",
            "class 与 typeof 查看类型，rm 删除对象。"
          ]
        },
        {
          title: "第 4 章 · 向量与运算",
          body: [
            "R 的向量化运算是核心特性：两个向量相加是按元素逐个进行，无需显式循环。若长度不同，短向量会循环补齐，这既方便也可能埋下隐患，需要留意两者长度的倍数关系。",
            "常用函数包括 length、sum、mean、sd、max、min、sort、rev、seq 与 rep。seq 生成序列，rep 重复元素。索引从 1 开始，用方括号取元素，负数索引表示排除该位置。",
            "逻辑索引非常强大：用条件表达式作为下标可取出满足条件的元素。向量比较返回逻辑向量，any 与 all 做整体判断。命名向量用 names 设置名称，之后可按名索引。"
          ],
          code: `x <- c(1, 2, 3, 4)
y <- c(10, 20, 30, 40)
print(x + y)          # 向量化逐元素相加
print(x * 2)          # 短向量循环补齐

print(sum(x)); print(mean(x)); print(sd(x))
print(seq(1, 10, by = 2))
print(rep("A", 3))

v <- c(3, 8, 1, 5)
print(v[2])           # 8，索引从 1 开始
print(v[v > 3])       # 逻辑索引筛选
names(v) <- c("a", "b", "c", "d")
print(v["b"])`,
          codeCaption: "向量化运算与索引",
          keyPoints: [
            "向量运算按元素进行，长度不同时短向量循环补齐。",
            "索引从 1 开始，负索引表示排除该位置。",
            "逻辑索引是筛选数据的常用手段。",
            "names 给向量命名后可按名访问。"
          ]
        },
        {
          title: "第 5 章 · 因子、列表与矩阵",
          body: [
            "因子用于表示分类数据，内部存储整数编码并保留类别水平。它让统计函数正确识别类别变量。注意 R 4.0 起字符串默认不再自动转成因子，需显式调用 factor 转换。",
            "列表是可容纳不同类型元素的容器，用 list 创建，用双方括号或美元符号访问。数据框本质上是各列等长的列表。列表是函数返回多个结果与存放模型的常用结构。",
            "矩阵是二维数组，用 matrix 创建时默认按列填充。数组可以是多维的。dim 查看或设置维度，t 做转置，百分号星号百分号执行矩阵乘法，这是线性代数的基础操作。"
          ],
          code: `# 因子
f <- factor(c("高", "中", "低", "高"))
print(f)
print(levels(f))

# 列表
lst <- list(name = "小张", age = 18, scores = c(90, 85))
print(lst$name)
print(lst[[3]])

# 矩阵按列填充
m <- matrix(1:6, nrow = 2, ncol = 3)
print(m)
print(t(m))
print(dim(m))
print(m %*% t(m))`,
          codeCaption: "因子、列表与矩阵",
          keyPoints: [
            "factor 表示分类数据，levels 保存类别水平。",
            "R 4.0 起字符串默认不再自动转为因子。",
            "list 可混合类型，用美元符号或双方括号访问。",
            "matrix 按列填充，百分号星号做矩阵乘法。"
          ]
        },
        {
          title: "第 6 章 · 数据框",
          body: [
            "数据框是 R 中最常用的数据结构，类似一张表格：每列是向量，同一行的各列构成一个观测。它要求各列等长，但列可以是不同类型。用 data.frame 函数创建。",
            "访问列用美元符号或双方括号。行筛选用行下标配合条件表达式，列选择用列下标或 subset 函数。head 与 tail 查看首尾，str 查看结构，summary 给出统计摘要。",
            "数据框是统计分析的标准输入：线性模型、ggplot2 与 dplyr 都以它为核心。理解数据框的向量化列操作与子集提取，是掌握 R 数据分析非常关键的一步。"
          ],
          code: `df <- data.frame(
  name = c("小张", "小李", "小王"),
  age = c(18, 22, 20),
  score = c(90, 85, 92)
)
print(df)
print(str(df))
print(head(df, 2))
print(summary(df))

print(df$age)
print(df[df$age > 18, ])
print(df[, c("name", "score")])
df$grade <- ifelse(df$score >= 90, "A", "B")
print(df)`,
          codeCaption: "数据框的创建与操作",
          keyPoints: [
            "data.frame 每列是向量，各列等长、类型可不同。",
            "用美元符号取列，行下标配合条件筛选行。",
            "head、str、summary 快速了解数据。",
            "ifelse 可向量化地新增列。"
          ]
        },
        {
          title: "第 7 章 · 数据导入与导出",
          body: [
            "R 内置 read.csv 与 read.table 读取文本数据，header 参数指定首行是否为表头，sep 参数指定分隔符。R 4.0 起 read.csv 的字符串默认不转因子。write.csv 把数据框写出为文件。",
            "Excel 文件可用 readxl 包的 read_excel，SPSS、SAS 与 Stata 数据可用 haven 包。数据库连接通过 DBI 与各驱动包实现，能直接查询关系型数据库中的表。",
            "读取后务必检查数据：dim 看行列数，str 看类型，head 看前几行，summary 看分布。用 setwd 设置工作目录，getwd 查看当前路径，避免相对路径带来的混乱。"
          ],
          code: `# 写入再读取 CSV（示例数据）
df <- data.frame(id = 1:3, value = c(10, 20, 30))
write.csv(df, "data.csv", row.names = FALSE)

df2 <- read.csv("data.csv")
print(df2)
print(dim(df2))
print(str(df2))

# tab 分隔文件的写法
# df3 <- read.table("data.txt", header = TRUE, sep = "\\t")
print(getwd())`,
          codeCaption: "CSV 读写与数据检查",
          keyPoints: [
            "read.csv 与 read.table 读取文本，header 与 sep 控制解析。",
            "write.csv 导出数据框，row.names 设为 FALSE 避免多余列。",
            "readxl、haven、DBI 扩展 Excel 与数据库读取。",
            "读入后用 dim、str、head、summary 快速检查。"
          ]
        },
        {
          title: "第 8 章 · 控制结构",
          body: [
            "条件语句以 if 加括号条件开始，后接花括号，可跟 else if 与 else。R 的 if 返回表达式的值，因此可写成简洁的赋值形式。多分支可用向量化的 ifelse 或 switch。",
            "循环包括 for 加圆括号中的遍历、while 条件循环、repeat 配合 break。R 的显式循环较慢，应尽量用向量化操作或 apply 家族替代，这也是 R 编程的重要习惯。",
            "next 跳过本次循环，break 退出循环。注意从 1 到 0 会产生两个元素导致意外迭代，遍历序列时用 seq_along 更安全，能正确处理长度为零的情况。"
          ],
          code: `x <- 85
if (x >= 90) {
  grade <- "A"
} else if (x >= 60) {
  grade <- "B"
} else {
  grade <- "C"
}
print(grade)

scores <- c(90, 55, 75)
print(ifelse(scores >= 60, "及格", "不及格"))

s <- 0
for (i in 1:10) s <- s + i
print(s)

i <- 0
while (TRUE) {
  i <- i + 1
  if (i %% 2 == 0) next
  if (i > 7) break
  print(i)
}`,
          codeCaption: "if / ifelse / for / while",
          keyPoints: [
            "if 与 else 分支，ifelse 是向量化版本。",
            "for 遍历序列，seq_along 比从 1 到长度更安全。",
            "next 跳到下一次，break 退出循环。",
            "R 显式循环较慢，优先用向量化或 apply。"
          ]
        },
        {
          title: "第 9 章 · 函数",
          body: [
            "R 用 function 加参数列表定义函数，函数体最后一个表达式的值自动返回，也可用 return 提前返回。函数可返回任意对象，包括列表、数据框与统计模型，非常灵活。",
            "参数可设默认值，R 采用惰性求值，参数只在真正用到时才计算。三个点表示可变参数，可转发给其他函数。函数本身也是对象，可以赋值、作为参数传递或作为返回值。",
            "R 采用词法作用域：函数内找不到变量时，会到函数定义时的环境查找。闭包是常见技巧，工厂函数可返回带内部状态的函数。调试可用 browser 或 debug 函数。"
          ],
          code: `add <- function(x, y = 10) {
  x + y
}
print(add(5))
print(add(5, 3))

stats <- function(v) {
  list(mean = mean(v), sd = sd(v), n = length(v))
}
print(stats(c(1, 2, 3, 4)))

make_counter <- function() {
  n <- 0
  function() { n <<- n + 1; n }
}
cnt <- make_counter()
print(cnt()); print(cnt())

f <- function(...) sum(...)
print(f(1, 2, 3, 4))`,
          codeCaption: "函数定义、默认参数与闭包",
          keyPoints: [
            "function 定义函数，最后一个表达式自动返回。",
            "参数可设默认值，三个点接收可变参数。",
            "词法作用域让函数向外层环境查找变量。",
            "双左箭头可修改外层变量，用于闭包状态。"
          ]
        },
        {
          title: "第 10 章 · apply 家族",
          body: [
            "apply 家族体现了 R 的向量化哲学，用于避免显式循环。lapply 对列表每个元素应用函数并返回列表，sapply 尝试简化结果，vapply 指定返回类型更安全，mapply 处理多参数。",
            "apply 对数组或矩阵按行或按列计算，如按列求均值。tapply 按因子分组汇总，split 把数据拆分。这些函数让批量统计计算写得简洁而清晰。",
            "purrr 包提供更一致的 map 系列函数。掌握 apply 家族能显著提升代码的简洁度与运行效率，是从 R 新手走向熟练用户的重要分水岭。"
          ],
          code: `lst <- list(a = 1:5, b = 6:10)
print(lapply(lst, mean))
print(sapply(lst, mean))

m <- matrix(1:12, nrow = 3)
print(apply(m, 1, sum))
print(apply(m, 2, mean))

group <- c("A", "B", "A", "B")
val <- c(10, 20, 30, 40)
print(tapply(val, group, mean))

print(mapply(function(a, b) a + b, 1:3, 4:6))`,
          codeCaption: "lapply / sapply / apply / tapply",
          keyPoints: [
            "lapply 返回列表，sapply 尝试简化结果。",
            "apply 按 MARGIN（1 行、2 列）对矩阵计算。",
            "tapply 按分组因子汇总。",
            "优先用 apply 家族替代 for 循环。"
          ]
        },
        {
          title: "第 11 章 · 数据清洗与 dplyr",
          body: [
            "dplyr 是 tidyverse 的核心包，提供一套语义清晰的数据动词：filter 筛选行、select 选择列、mutate 新增列、arrange 排序、summarise 汇总、group_by 分组。",
            "管道操作符把上一步的结果传给下一步，让代码像流水线一样易读。读入数据后，一串筛选、分组与汇总就能完成复杂聚合，是每个 R 数据分析师日常使用的高频工具。",
            "tidyr 包负责整理数据形态：宽表转长表、长表转宽表、拆分列、去除缺失。dplyr 与 tidyr 配合，让数据清洗变得声明式且易于维护，大幅提升分析效率。"
          ],
          code: `library(dplyr)

df <- data.frame(
  name = c("小张", "小李", "小王", "小赵"),
  gender = c("男", "女", "男", "女"),
  score = c(90, 85, 70, 95)
)

result <- df %>%
  filter(score > 75) %>%
  group_by(gender) %>%
  summarise(avg = mean(score), n = n())
print(result)

df %>%
  mutate(level = ifelse(score >= 90, "优秀", "良好")) %>%
  arrange(desc(score)) %>%
  print()`,
          codeCaption: "dplyr 管道与分组汇总",
          keyPoints: [
            "dplyr 动词包括 filter、select、mutate、arrange、summarise。",
            "group_by 配合 summarise 实现分组聚合。",
            "管道操作符让代码可读。",
            "tidyr 的调整函数改变数据形态。"
          ]
        },
        {
          title: "第 12 章 · 数据可视化",
          body: [
            "ggplot2 基于图形语法，用图层叠加的方式绘图：先指定数据与映射，再加上点、线、柱等几何对象，以及标题与主题等修饰。图层化的思路让复杂图形也能逐步构建。",
            "映射把变量关联到视觉属性，如横纵坐标、颜色与大小。分面可把数据按类别拆成多个子图，主题函数快速切换整体风格。一张清晰的图能快速揭示分布、趋势与关系。",
            "常见图形包括散点图看相关、直方图看分布、箱线图看分组差异、折线图看时间序列。ggsave 保存图片。ggplot2 是 R 最受欢迎的绘图包，也是学术展示的利器。"
          ],
          code: `library(ggplot2)

df <- data.frame(
  hour = rep(1:5, each = 2),
  group = rep(c("A", "B"), 5),
  value = c(10, 12, 15, 14, 20, 18, 25, 22, 30, 28)
)

p <- ggplot(df, aes(x = hour, y = value, color = group)) +
  geom_line(linewidth = 1) +
  geom_point(size = 3) +
  labs(title = "两组指标趋势", x = "时间", y = "数值") +
  theme_minimal()
print(p)

p2 <- ggplot(df, aes(x = group, y = value, fill = group)) +
  geom_boxplot()
print(p2)`,
          codeCaption: "ggplot2 图层式绘图",
          keyPoints: [
            "ggplot2 基于图形语法，用加号叠加图层。",
            "aes 把变量映射到坐标与颜色等视觉属性。",
            "geom_point、geom_line、geom_boxplot 是常用几何对象。",
            "labs、theme、facet 完善标题、主题与分面。"
          ]
        },
        {
          title: "第 13 章 · 统计分析与建模",
          body: [
            "R 内置强大的统计函数：summary 描述统计、cor 相关分析、t.test 假设检验、lm 线性模型、glm 广义线性模型。公式语法是 R 建模的标志性写法，用波浪号连接因变量与自变量。",
            "lm 返回模型对象，对它调用 summary 可查看系数、显著性与决定系数。predict 用模型预测新数据，resid 取残差。模型对象可用美元符号提取各项成分，便于进一步分析。",
            "建模流程通常是探索数据、拟合模型、诊断残差、评估预测。R 的统计生态涵盖时间序列、机器学习与贝叶斯方法，是统计研究与数据科学的重要工具。"
          ],
          code: `data(mtcars)
model <- lm(mpg ~ wt + hp, data = mtcars)
print(summary(model))

newdata <- data.frame(wt = c(2.5, 3.0), hp = c(100, 150))
print(predict(model, newdata))

print(cor(mtcars$mpg, mtcars$wt))
print(t.test(mtcars$mpg ~ mtcars$am))

print(head(resid(model)))`,
          codeCaption: "lm 线性回归与统计检验",
          keyPoints: [
            "公式语法用波浪号连接因变量与自变量。",
            "lm 拟合线性模型，summary 查看系数与 p 值。",
            "predict 预测、resid 取残差、cor 算相关。",
            "t.test 做假设检验，模型对象可用美元符号提取。"
          ]
        },
        {
          title: "第 14 章 · 包与工作区管理",
          body: [
            "R 的包是函数、数据与文档的集合。install.packages 从 CRAN 安装，library 加载。sessionInfo 查看已加载包与版本，help 函数查看帮助文档，学会查文档是自学 R 的必备技能。",
            "工作区用 getwd 与 setwd 管理路径，save.image 保存整个工作区，load 恢复。rm 加 list 参数可清空对象。项目级管理推荐 RStudio 项目或 here 包，避免路径混乱。",
            "发布自己的包需要按规范组织目录与描述文件，用 devtools 与 roxygen2 生成文档。掌握包管理，是从使用者走向贡献者的必经之路，也能更好地复用社区成果。"
          ],
          code: `# 安装包（首次需要时取消注释）
# install.packages("dplyr")
# library(dplyr)

print(getwd())
print(R.version.string)
print(sessionInfo()$platform)

x <- 1; y <- 2
print(ls())
rm(list = ls())
print(ls())`,
          codeCaption: "包管理与工作区",
          keyPoints: [
            "install.packages 安装，library 加载，sessionInfo 查看版本。",
            "getwd 与 setwd 管理路径，ls 列出对象。",
            "rm 加 list 参数清空工作区。",
            "devtools 与 roxygen2 用于开发自己的包。"
          ]
        },
        {
          title: "第 15 章 · R Markdown 与实战",
          body: [
            "R Markdown 把代码、结果与叙述整合到一份文档，可导出网页、PDF 与 Word。通过 knit 执行代码块并嵌入结果，它是可重复研究与报告生成的利器，让分析过程透明可追溯。",
            "一个完整分析项目通常是导入数据、清洗、探索、建模，最后用 R Markdown 呈现结论。把流程写成脚本与报告，便于复现与分享，也是团队协作中的良好实践。",
            "进阶方向包括 Shiny 构建交互式网页应用、targets 做可复现工作流、Rcpp 集成 C++ 提升性能。R 数十年的统计积累与活跃社区，使其在学术界长盛不衰。"
          ],
          code: `library(dplyr)
library(ggplot2)

data(mtcars)
summary_stats <- mtcars %>%
  group_by(cyl) %>%
  summarise(avg_mpg = mean(mpg), n = n())
print(summary_stats)

p <- ggplot(mtcars, aes(x = factor(cyl), y = mpg, fill = factor(cyl))) +
  geom_boxplot() +
  labs(title = "气缸数 vs 油耗", x = "气缸数", y = "mpg")
print(p)

fit <- lm(mpg ~ wt, data = mtcars)
print(summary(fit)$r.squared)`,
          codeCaption: "端到端数据分析实战",
          keyPoints: [
            "R Markdown 整合代码与叙述，支持多种导出格式。",
            "典型流程是导入、清洗、探索、建模、呈现。",
            "Shiny 做交互应用，Rcpp 集成 C++ 提速。",
            "把分析写成脚本与报告，保证可复现。"
          ]
        }
      ]
    }
  ]
});
