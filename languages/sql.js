/* SQL · 语言档案（已校准）
   依据：SEQUEL 论文、Oracle 历史、ANSI/ISO SQL 标准发布记录
   关键事实：1974 年 Chamberlin 与 Boyce 在 IBM System R 提出 SEQUEL；
   1979 年 Oracle 推出商用关系数据库；1986 年 ANSI SQL-86；
   1992 年 SQL-92；1999 年 SQL:1999；2016 年 SQL:2016 加入 JSON 与时态特性。
   定位：关系型数据库的声明式通用查询语言。*/
LANG_REGISTRY.push({
  id: "sql",
  name: "SQL",
  zhName: "结构化查询语言",
  born: 1974,
  creator: "Donald Chamberlin / Raymond Boyce（IBM）",
  color: "#336791",
  paradigm: "声明式 / 关系型查询语言 / 集合导向",
  tagline: "用接近自然语言的语句描述「要什么」，把「怎么取」交给数据库，是关系型数据库世界的通用语。",
  flagship: false,

  rings: [
    {
      year: 1974,
      version: "SEQUEL 论文",
      title: "声明式查询诞生",
      desc: "Donald Chamberlin 与 Raymond Boyce 在 IBM 的 System R 项目中发表 SEQUEL 论文。它用类似英语的语句表达关系查询，让用户不再需要手写遍历数据的过程。"
    },
    {
      year: 1979,
      version: "Oracle V2",
      title: "走向商用",
      desc: "Oracle 发布首个商用版本，把关系模型与 SQL 带到真实业务系统中。从此 SQL 不再只是实验室概念，而成为商业数据库的核心接口。"
    },
    {
      year: 1986,
      version: "ANSI SQL-86",
      title: "第一个标准",
      desc: "美国国家标准协会发布 SQL-86，首次统一了语法与基本特性。不同数据库产品有了共同基准，SQL 的通用性由此确立。"
    },
    {
      year: 1992,
      version: "SQL-92",
      title: "广泛普及",
      desc: "SQL-92 大幅扩展标准，加入连接、外键、事务隔离等特性，并定义多个兼容级别。它成为此后二十年各数据库产品争相支持的事实基线。"
    },
    {
      year: 1999,
      version: "SQL:1999",
      title: "递归与对象特性",
      desc: "SQL:1999 引入递归查询、公共表表达式的雏形与用户自定义类型等对象特性，还加入 analysis 函数，让复杂层次数据的处理有了标准写法。"
    },
    {
      year: 2016,
      version: "SQL:2016",
      title: "拥抱 JSON 与时间",
      desc: "SQL:2016 正式加入 JSON 数据类型与相关函数，并完善时态表支持，让关系数据库能更自然地处理半结构化数据与随时间变化的历史信息。"
    },
    {
      year: 2023,
      version: "SQL:2023",
      title: "持续演进",
      desc: "SQL:2023 进一步强化 JSON 能力与属性图查询，把图数据模式纳入标准。SQL 在半个世纪后依然活跃，持续吸收新的数据形态。"
    }
  ],

  influencedBy: ["cobol", "fortran"],
  influences: ["python", "java", "javascript"],

  tutorials: [
    {
      id: "sql-zero",
      title: "SQL 零基础完整教程",
      desc: "从建表与第一行 SELECT 出发，循序渐进掌握过滤、排序、聚合、连接、子查询、窗口函数与事务，让声明式查询成为你得心应手的工具。",
      level: "系统课程",
      chapters: [
        {
          title: "第 1 章 · 认识 SQL",
          body: [
            "SQL 全称是结构化查询语言，1974 年由 Donald Chamberlin 与 Raymond Boyce 在 IBM 的 System R 项目中提出，最初名为 SEQUEL。它是一种声明式语言，你只描述想要的结果，如何取数据由数据库决定。",
            "SQL 大致分为数据定义、数据操作与数据控制三类：建表改表属于定义，增删改查属于操作，授权与事务属于控制。它不绑定某一款产品，是关系型数据库领域的事实标准。",
            "本教程从零开始，先学建表与最简单的查询，再逐步掌握过滤、排序、聚合、连接、子查询与窗口函数，最后了解视图、索引与事务，让你能独立完成日常数据分析任务。"
          ],
          keyPoints: [
            "1974 年诞生于 IBM 的 System R 项目，原名 SEQUEL。",
            "声明式语言，只描述结果而不描述过程。",
            "分为数据定义、数据操作与数据控制等类别。",
            "是关系型数据库领域跨平台通用的标准语言。"
          ],
          code: `-- SQL 用接近自然语言的方式描述需求
SELECT name, age
FROM students
WHERE age >= 18;`,
          codeCaption: "一条典型的 SQL 查询语句"
        },
        {
          title: "第 2 章 · 环境与第一个查询",
          body: [
            "学习 SQL 最轻量的方式是安装 SQLite，它无需服务器，一个命令行工具即可开始练习；也可以用 MySQL 或 PostgreSQL，它们更贴近生产环境。任一方式都能跟着本教程操作。",
            "SELECT 是查询的起点。SELECT 后面接要取的列名，FROM 指定表名，语句以分号结束。星号表示选取所有列，适合快速查看一张表的全貌。",
            "SQL 对大小写不敏感，关键字通常大写以示区分；列名与表名则按数据库的实际定义来写。学会阅读查询结果的行列结构，是后续一切操作的基础。"
          ],
          code: `-- 查询学生表的所有行与所有列
SELECT * FROM students;

-- 只取需要的列
SELECT name, age FROM students;

-- 关键字大小写不敏感，但习惯上大写
select name from students;`,
          codeCaption: "最简单的 SELECT 查询",
          keyPoints: [
            "SQLite 免安装服务器，适合初学者练习。",
            "SELECT 指定列，FROM 指定表，分号结束语句。",
            "星号代表选取所有列。",
            "SQL 关键字不区分大小写，习惯上用大写。"
          ]
        },
        {
          title: "第 3 章 · 关系模型与数据类型",
          body: [
            "关系型数据库把数据组织成二维表：每一行是一条记录，每一列是一个字段。表与表之间通过主键和外键建立关联，这种结构既直观又便于用集合运算处理。",
            "建表时为每个字段指定类型。整数用 INTEGER，变长文本用 VARCHAR，定点数用 DECIMAL，日期用 DATE 或 TIMESTAMP，布尔值在不少数据库中用 BOOLEAN 或整数表示。",
            "主键 PRIMARY KEY 唯一标识一行且不能为空，NOT NULL 约束保证字段必有值，DEFAULT 提供默认值。合理的表结构是写出高效查询的前提。"
          ],
          code: `CREATE TABLE students (
    id INTEGER PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    age INTEGER CHECK (age >= 0),
    email VARCHAR(100) UNIQUE,
    enrolled DATE DEFAULT CURRENT_DATE
);`,
          codeCaption: "创建一张带约束的学生表",
          keyPoints: [
            "表由行和列组成，行是记录，列是字段。",
            "常见类型有 INTEGER、VARCHAR、DECIMAL、DATE。",
            "主键唯一标识记录，不能为空。",
            "CHECK、UNIQUE、DEFAULT 是常用列约束。"
          ]
        },
        {
          title: "第 4 章 · 数据定义：改表与删表",
          body: [
            "CREATE TABLE 建表之后，需求变化时可以用 ALTER TABLE 调整结构，例如增加列、删除列或修改列类型。不同数据库对 ALTER 的支持细节略有差异，基本思路一致。",
            "DROP TABLE 会删除整张表及其数据，是不可逆操作，务必谨慎。加上 IF EXISTS 可以避免表不存在时报错，让脚本可以重复执行。",
            "TRUNCATE TABLE 只清空数据而保留结构，通常比逐行 DELETE 更快。理解定义操作与数据操作的区别，有助于写出安全可靠的数据库脚本。"
          ],
          code: `ALTER TABLE students ADD COLUMN phone VARCHAR(20);

ALTER TABLE students DROP COLUMN phone;

CREATE TABLE copy_of_students AS
SELECT * FROM students WHERE 1 = 0;

DROP TABLE IF EXISTS copy_of_students;`,
          codeCaption: "修改表结构与删除表",
          keyPoints: [
            "ALTER TABLE 用于增加、删除或修改列。",
            "DROP TABLE 删除整张表，操作不可逆。",
            "IF EXISTS 让删除语句在表不存在时不报错。",
            "CREATE TABLE AS 可用查询结果快速建表。"
          ]
        },
        {
          title: "第 5 章 · 基础查询：投影与别名",
          body: [
            "SELECT 后面列出的列称为投影，它决定结果集包含哪些字段。只取需要的列能减少数据传输，也能让结果更清晰，是良好查询习惯的第一步。",
            "DISTINCT 关键字去掉重复行，适合统计某个字段有哪些不同取值。它作用于后面所有列的组合，而不是单独某一列。",
            "AS 给列或表起别名，让结果标题更易读，在连接查询中还能简化书写。别名只在本次查询中有效，不会改变表本身的结构。"
          ],
          code: `SELECT name, age FROM students;

SELECT DISTINCT age FROM students;

SELECT name AS student_name, age AS student_age
FROM students;

SELECT id, name
FROM students
LIMIT 10;`,
          codeCaption: "投影、去重与列别名",
          keyPoints: [
            "投影只返回指定列，能减少传输量。",
            "DISTINCT 去掉重复行，作用于所有列出列的组合。",
            "AS 为列或表起别名，提升可读性。",
            "LIMIT 限制返回行数，便于抽样查看。"
          ]
        },
        {
          title: "第 6 章 · 条件过滤 WHERE",
          body: [
            "WHERE 子句按条件筛选行，只有满足条件的记录才进入结果。比较运算符包括等于、不等于、大于、小于等，文本需要用单引号包围，数字则直接书写。",
            "AND、OR、NOT 组合多个条件，BETWEEN 判断闭区间，IN 匹配一组离散值，LIKE 做模式匹配，其中百分号代表任意长度字符，下划线代表单个字符。",
            "SQL 中的 NULL 表示未知，不能用普通等号比较，必须用 IS NULL 或 IS NOT NULL。这是初学者最常踩的坑之一，务必牢记。"
          ],
          code: `SELECT * FROM students WHERE age >= 18;

SELECT * FROM students
WHERE age BETWEEN 18 AND 25;

SELECT * FROM students
WHERE name IN ('Alice', 'Bob');

SELECT * FROM students WHERE name LIKE 'A%';

SELECT * FROM students WHERE email IS NULL;`,
          codeCaption: "WHERE 子句的常见写法",
          keyPoints: [
            "WHERE 按条件逐行筛选记录。",
            "AND、OR、NOT 组合条件，BETWEEN 判断区间。",
            "LIKE 用百分号和下划线做模式匹配。",
            "NULL 必须用 IS NULL 判断，不能用等号。"
          ]
        },
        {
          title: "第 7 章 · 排序与分页",
          body: [
            "ORDER BY 对结果排序，默认是升序 ASC，指定 DESC 则降序。可以按多列排序，数据库先按第一列排，第一列相同时再按第二列排。",
            "ORDER BY 出现在 WHERE 之后、LIMIT 之前，这个先后顺序是 SQL 语法的固定规则。记住它能帮你读懂更复杂的查询。",
            "LIMIT 与 OFFSET 实现分页：LIMIT 决定取几行，OFFSET 决定跳过几行。注意不同数据库方言不同，PostgreSQL 与 MySQL 常用这套写法。"
          ],
          code: `SELECT name, age
FROM students
ORDER BY age DESC;

SELECT name, age
FROM students
ORDER BY age DESC, name ASC;

SELECT name, age
FROM students
ORDER BY age
LIMIT 5 OFFSET 5;`,
          codeCaption: "排序与分页查询",
          keyPoints: [
            "ORDER BY 默认升序，DESC 指定降序。",
            "多列排序时按书写顺序依次比较。",
            "ORDER BY 位于 WHERE 之后、LIMIT 之前。",
            "LIMIT 加 OFFSET 实现分页取数。"
          ]
        },
        {
          title: "第 8 章 · 聚合与分组",
          body: [
            "聚合函数对一组值计算单个结果：COUNT 计数，SUM 求和，AVG 求平均，MAX 与 MIN 取极值。COUNT 星号统计行数，COUNT 列名则忽略该列为 NULL 的行。",
            "GROUP BY 把行按某些列分组，聚合函数分别在每组内计算。没有 GROUP BY 时，整张表被视为一组，这就是简单的全表统计。",
            "HAVING 对分组后的结果再过滤，与 WHERE 过滤原始行不同。它常与 GROUP BY 搭配，用来筛掉记录数不足或指标不达标的组。"
          ],
          code: `SELECT COUNT(*) AS total FROM students;

SELECT AVG(age) AS avg_age, MAX(age) AS max_age
FROM students;

SELECT age, COUNT(*) AS cnt
FROM students
GROUP BY age;

SELECT age, COUNT(*) AS cnt
FROM students
GROUP BY age
HAVING COUNT(*) > 1;`,
          codeCaption: "聚合函数与分组统计",
          keyPoints: [
            "COUNT、SUM、AVG、MAX、MIN 是常用聚合函数。",
            "GROUP BY 按列分组，每组单独计算聚合值。",
            "HAVING 过滤分组结果，WHERE 过滤原始行。",
            "COUNT 星号与 COUNT 列名对 NULL 的处理不同。"
          ]
        },
        {
          title: "第 9 章 · 连接查询 JOIN",
          body: [
            "关系型数据库的威力在于把多张表按关联字段拼起来。INNER JOIN 只保留两表都能匹配上的行，ON 后面写匹配条件，通常是主键等于外键。",
            "LEFT JOIN 保留左表全部行，右表无匹配时对应列显示为 NULL；RIGHT JOIN 与之相反；FULL JOIN 保留两边所有行。按需要选择连接类型非常关键。",
            "给表起别名可以缩短语句，自连接则是把一张表和自己连接，用来查询上下级关系，例如员工与经理。连接条件写错常常导致行数意外膨胀，需要仔细检查。"
          ],
          code: `SELECT s.name, c.course_name
FROM students s
INNER JOIN enrollments e ON s.id = e.student_id
INNER JOIN courses c ON e.course_id = c.id;

SELECT s.name, c.course_name
FROM students s
LEFT JOIN enrollments e ON s.id = e.student_id
LEFT JOIN courses c ON e.course_id = c.id;

SELECT e1.name AS employee, e2.name AS manager
FROM employees e1
LEFT JOIN employees e2 ON e1.manager_id = e2.id;`,
          codeCaption: "内连接、左连接与自连接",
          keyPoints: [
            "INNER JOIN 只返回双方都匹配的行。",
            "LEFT JOIN 保留左表全部行，缺失处为 NULL。",
            "ON 指定连接条件，通常是主键等于外键。",
            "自连接把表与自身关联，适合查询层级关系。"
          ]
        },
        {
          title: "第 10 章 · 子查询",
          body: [
            "子查询是嵌套在另一条语句里的 SELECT。标量子查询返回单个值，可以作为比较对象，例如查询年龄高于平均年龄的学生。",
            "IN 子查询判断某值是否属于结果集合，EXISTS 子查询只关心是否至少存在一行，通常效率更好。把子查询放在 FROM 后面，则相当于生成一张临时表。",
            "相关子查询会引用外层查询的列，逐行执行，表达力强但要注意性能。多数相关子查询可以用连接改写，哪种更快取决于数据库优化器。"
          ],
          code: `SELECT name, age
FROM students
WHERE age > (SELECT AVG(age) FROM students);

SELECT name FROM students
WHERE id IN (SELECT student_id FROM enrollments);

SELECT s.name
FROM students s
WHERE EXISTS (
    SELECT 1 FROM enrollments e
    WHERE e.student_id = s.id
);

SELECT t.avg_age
FROM (SELECT AVG(age) AS avg_age FROM students) t;`,
          codeCaption: "标量子查询、IN、EXISTS 与派生表",
          keyPoints: [
            "标量子查询返回单个值，可用于比较。",
            "IN 判断属于集合，EXISTS 判断是否存在。",
            "FROM 后的子查询相当于临时表，需起别名。",
            "相关子查询引用外层列，逐行计算。"
          ]
        },
        {
          title: "第 11 章 · 集合运算与递归查询",
          body: [
            "UNION 把两个结果集合并并去重，UNION ALL 保留所有行；INTERSECT 取交集，EXCEPT 取差集。参与运算的查询必须拥有相同数量的列且类型兼容。",
            "公共表表达式 WITH 让复杂查询拆成清晰的步骤，每个步骤像一个临时视图。它只在本次查询中有效，却能极大提升可读性。",
            "RECURSIVE 关键字让公共表表达式引用自身，适合遍历树与图，例如从根节点向下展开组织结构。递归必须有明确的终止条件，否则会无限展开。"
          ],
          code: `SELECT name FROM students
UNION
SELECT name FROM teachers;

WITH top_students AS (
    SELECT id, name, age
    FROM students
    WHERE age >= 20
)
SELECT * FROM top_students ORDER BY age DESC;

WITH RECURSIVE nums(n) AS (
    SELECT 1
    UNION ALL
    SELECT n + 1 FROM nums WHERE n < 5
)
SELECT * FROM nums;`,
          codeCaption: "UNION、公共表表达式与递归",
          keyPoints: [
            "UNION 合并结果并去重，UNION ALL 保留重复。",
            "参与集合运算的列数与类型必须兼容。",
            "WITH 定义公共表表达式，拆分为清晰步骤。",
            "递归查询必须有终止条件。"
          ]
        },
        {
          title: "第 12 章 · 插入、更新与删除",
          body: [
            "INSERT INTO 向表中添加行，可以一次插入多条记录，用 VALUES 列出每组值。列名与值的个数、顺序必须一一对应，否则会报错。",
            "UPDATE 修改已有行，WHERE 决定影响范围。忘记写 WHERE 会更新整张表，这是最危险的错误之一，执行前先用 SELECT 验证条件。",
            "DELETE FROM 删除满足条件的行，同样依赖 WHERE 限定范围。数据修改语句通常位于事务中，确认无误后再提交，出现问题时可以回滚。"
          ],
          code: `INSERT INTO students (id, name, age)
VALUES (1, 'Alice', 20);

INSERT INTO students (id, name, age)
VALUES (2, 'Bob', 22), (3, 'Cindy', 19);

UPDATE students SET age = 21 WHERE name = 'Alice';

DELETE FROM students WHERE id = 3;

SELECT * FROM students;`,
          codeCaption: "插入、更新与删除数据",
          keyPoints: [
            "INSERT 指定列名与 VALUES，可一次插入多行。",
            "UPDATE 依赖 WHERE 限定范围，漏写会影响全表。",
            "DELETE 同样必须用 WHERE 控制删除范围。",
            "修改前先用 SELECT 验证条件是否准确。"
          ]
        },
        {
          title: "第 13 章 · 视图、索引与事务",
          body: [
            "视图是保存下来的查询，使用时像一张虚拟表。它能隐藏敏感列、简化复杂查询，并在底层表结构变化时提供稳定的接口。视图本身通常不存储数据。",
            "索引为常查询的列建立有序结构，显著加速查找，但会拖慢写入并占用空间。主键自动创建索引，其余列按需建立，不必盲目给每一列都加索引。",
            "事务把多条语句打包成一个不可分割的工作单元，具备原子性、一致性、隔离性与持久性。COMMIT 提交更改，ROLLBACK 撤销尚未提交的更改。"
          ],
          code: `CREATE VIEW adult_students AS
SELECT id, name, age FROM students WHERE age >= 18;

CREATE INDEX idx_students_age ON students(age);

BEGIN;
UPDATE students SET age = age + 1 WHERE id = 1;
SELECT * FROM students WHERE id = 1;
ROLLBACK;

SELECT * FROM adult_students;`,
          codeCaption: "视图、索引与事务回滚",
          keyPoints: [
            "视图是虚拟表，能简化查询并隐藏敏感数据。",
            "索引加速查询但会拖慢写入，应按需建立。",
            "事务保证多条语句要么全成功要么全失败。",
            "COMMIT 提交更改，ROLLBACK 撤销更改。"
          ]
        },
        {
          title: "第 14 章 · 窗口函数",
          body: [
            "窗口函数在不折叠行的前提下做计算，每一行都保留自己的明细，同时得到汇总信息。ROW_NUMBER 给行编号，RANK 处理并列排名，LAG 与 LEAD 取前后行的值。",
            "OVER 子句定义窗口范围。PARTITION BY 把数据分成若干组，ORDER BY 决定组内顺序，不写 PARTITION BY 时整张表是一个窗口。",
            "窗口函数非常适合计算累计和、移动平均与组内排名，常用来替代复杂的自连接或相关子查询，是进阶 SQL 的必备技能。"
          ],
          code: `SELECT name, age,
       ROW_NUMBER() OVER (ORDER BY age DESC) AS rn,
       RANK()       OVER (ORDER BY age DESC) AS rk,
       AVG(age)     OVER () AS overall_avg
FROM students;

SELECT name, age,
       SUM(age) OVER (
           PARTITION BY age
           ORDER BY name
           ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
       ) AS running_sum
FROM students;`,
          codeCaption: "排名、整体均值与累计和",
          keyPoints: [
            "窗口函数保留明细行，同时返回汇总值。",
            "ROW_NUMBER 编号，RANK 处理并列名次。",
            "PARTITION BY 分组，ORDER BY 决定窗口顺序。",
            "ROWS BETWEEN 可定义滑动的窗口框架。"
          ]
        },
        {
          title: "第 15 章 · JSON、字符串函数与学习路线",
          body: [
            "现代数据库普遍支持 JSON。SQL:2016 把 JSON 纳入标准，提供提取、修改与构造函数，让关系型表与半结构化文档可以共存于同一套查询语言中。",
            "字符串函数也很实用：UPPER 与 LOWER 转换大小写，LENGTH 取长度，SUBSTRING 截取片段，TRIM 去掉首尾空白，CONCAT 完成拼接。",
            "学习路线建议：先熟练过滤、排序与聚合，再攻克连接和子查询，然后学习窗口函数与执行计划，最后根据使用的数据库深入方言特性。多写多查，SQL 很快就会成为你的本能。"
          ],
          code: `SELECT UPPER(name) AS upper_name, LENGTH(name) AS len
FROM students;

SELECT SUBSTRING(name FROM 1 FOR 3) AS prefix
FROM students;

SELECT JSON_EXTRACT(profile, '$.city') AS city
FROM students
WHERE JSON_EXTRACT(profile, '$.city') IS NOT NULL;`,
          codeCaption: "字符串函数与 JSON 提取",
          keyPoints: [
            "SQL:2016 将 JSON 数据类型与函数纳入标准。",
            "UPPER、LOWER、LENGTH、SUBSTRING 是常用字符串函数。",
            "JSON_EXTRACT 按路径提取字段值。",
            "进阶路线：过滤聚合 → 连接子查询 → 窗口函数 → 执行计划。"
          ]
        }
      ]
    }
  ]
});
