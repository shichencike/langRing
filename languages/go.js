/* Go · 语言档案（已校准）
   依据：go.dev 官方 Release History、Go 语言发展史资料 */
LANG_REGISTRY.push({
  id: 'go',
  name: 'Go',
  zhName: 'Golang',
  born: 2009,
  creator: 'Rob Pike / Ken Thompson / Robert Griesemer',
  color: '#00add8',
  paradigm: '过程式 / 并发',
  tagline: '为多核与云原生而生的简洁系统语言。',
  flagship: false,

  rings: [
    {
      year: 2007,
      version: '内部立项',
      title: '为解决 C++ 痛点而生',
      desc: 'Rob Pike、Ken Thompson 与 Robert Griesemer 在 Google 启动设计，目标是快速编译、原生并发、依赖管理简洁，应对多核与大规模分布式系统。'
    },
    {
      year: 2009,
      version: '开源',
      title: '正式公开',
      desc: '2009 年 11 月 10 日以 BSD 许可证开源，确立 goroutine、channel、defer 与垃圾回收四大基石。'
    },
    {
      year: 2012,
      version: 'Go 1.0',
      title: '第一个稳定版',
      desc: '2012 年 3 月 28 日发布 Go 1，冻结语法与核心 API，确立"向后兼容"承诺——为 Go 1 编写的程序应能在未来版本继续编译运行。'
    },
    {
      year: 2015,
      version: 'Go 1.5',
      title: '运行时重写',
      desc: '2015 年 8 月发布，运行时完全用 Go 重写（仅保留约 1% 汇编），垃圾回收升级为并发标记清除，STW 停顿从数百毫秒降至 100 微秒以下。'
    },
    {
      year: 2018,
      version: 'Go 1.11',
      title: '模块系统',
      desc: '引入 Go modules（go mod），终结 GOPATH 时代，依赖版本可精确锁定；同时加入 WebAssembly 支持。'
    },
    {
      year: 2022,
      version: 'Go 1.18',
      title: '泛型落地',
      desc: '2022 年 3 月发布，引入类型参数与约束（type parameters & constraints），显著增强库的抽象能力。'
    },
    {
      year: 2020,
      version: '云原生基石',
      title: '容器时代的主导语言',
      desc: 'Docker、Kubernetes、etcd、Prometheus、Terraform 等云原生基础设施大量采用 Go，CNCF 报告显示超八成生产级云原生项目使用 Go。'
    }
  ],

  influencedBy: ['c', 'cpp', 'newsqueak', 'limbo'],
  influences: [],

  tutorials: [
    {
      id: 'go-zero',
      title: 'Go 零基础完整教程',
      desc: '从第一行代码到并发、接口、错误处理与泛型，循序渐进掌握 Go 核心。学完可独立编写命令行工具与后端服务。',
      level: '系统课程',
      chapters: [
        {
          title: '第 1 章 · 认识 Go',
          body: [
            'Go（又称 Golang）由 Rob Pike、Ken Thompson 和 Robert Griesemer 于 2007 在 Google 发起，2009 年 11 月开源。设计初衷是解决 C++/Java 在多核、大规模分布式系统中的痛点：编译慢、依赖复杂、并发难写。',
            'Go 的核心特点是：语法简洁、编译极快、原生并发（goroutine）、静态类型、自带垃圾回收。它刻意保持语言小而精——没有继承、没有泛型（1.18 前）、没有异常，一切追求简单明确。',
            'Go 是云原生时代的主导语言：Docker、Kubernetes、etcd、Prometheus、Terraform 都由 Go 编写。Go 1.0（2012）确立了向后兼容承诺——为 Go 1 写的程序应能在未来版本继续编译。'
          ],
          keyPoints: [
            'Go 2007 年由 Pike/Thompson/Griesemer 在 Google 发起，2009 开源。',
            '设计目标：简洁、快编译、原生并发，应对多核与分布式。',
            '语法精简，无继承无异常（早期），追求简单。',
            '云原生基石：Docker/K8s 等，Go 1.0 承诺向后兼容。'
          ]
        },
        {
          title: '第 2 章 · 搭建环境与第一个程序',
          body: [
            '到 go.dev/dl 下载并安装 Go，用 go version 验证。Go 自带工具链：go run（直接运行）、go build（编译成二进制）、go fmt（格式化代码）。推荐 VS Code + Go 扩展。',
            '新建 hello.go。每个 Go 程序都属于某个 package，main 包是可执行程序入口，func main() 是入口函数。fmt.Println 输出并换行。',
            '用 go run hello.go 直接运行，或 go build hello.go 生成可执行文件再运行。Go 代码不需要分号结尾，由编译器自动插入。花括号必须和 func 在同一行——这是强制的代码风格。'
          ],
          code: `// hello.go\npackage main\n\nimport "fmt"\n\nfunc main() {\n    fmt.Println("Hello, LangRings!")\n    fmt.Println("你好，世界！")\n}\n\n/* 运行：go run hello.go\n   编译：go build hello.go && ./hello */`,
          codeCaption: '第一个 Go 程序',
          keyPoints: [
            '用 go version 验证安装，go run 直接运行。',
            'main 包 + func main() 是可执行程序入口。',
            'fmt.Println 输出换行，import 导入包。',
            '无需分号，左花括号必须与 func 同行。'
          ]
        },
        {
          title: '第 3 章 · 变量与基本类型',
          body: [
            'Go 是静态类型语言。声明变量：var x int = 10，或用短声明 x := 10（只能在函数内使用，类型自动推断）。const PI = 3.14 声明常量。',
            '基本类型：bool、string、整数（int/int8/int64、uint 系列）、浮点（float32/float64）、复数（complex64/128）。int 的大小依赖平台（32 或 64 位）。',
            'Go 强调明确：类型不会自动转换，int 和 int64 是不同类型，必须显式转换 int64(x)。未使用的变量或导入会导致编译错误——这保证了代码整洁。零值机制：变量声明未赋值时自动获得零值（数值 0、字符串 ""、bool false）。'
          ],
          code: `package main\n\nimport "fmt"\n\nfunc main() {\n    var a int = 10\n    b := 20               // 短声明，类型推断\n    const PI = 3.14159\n    var name string       // 零值 ""\n    var ok bool           // 零值 false\n\n    fmt.Println(a, b, PI, name, ok)\n    fmt.Printf("类型：%T\\n", b)\n\n    var x int = 5\n    fmt.Println(int64(x))  // 显式转换\n}`,
          codeCaption: '变量声明、类型与零值',
          keyPoints: [
            'var x int 声明，x := 10 短声明（函数内）。',
            '静态类型，不自动转换，需显式 int64(x)。',
            '未使用的变量/导入会编译报错，保证整洁。',
            '零值：数值 0、字符串 ""、bool false。'
          ]
        },
        {
          title: '第 4 章 · 控制流',
          body: [
            'Go 只有一种循环关键字 for，没有 while/do-while。for i := 0; i < 10; i++ 是标准形式，for cond {} 相当于 while，for {} 是无限循环。',
            'if 语句可直接跟一个初始化语句：if x := f(); x > 0 { ... }，变量 x 作用域限于 if 块。if/else 的花括号必须和条件同一行。',
            'switch 比 C/Java 更灵活：默认自动 break（不需要显式写），case 可有多个值，可省略表达式作条件判断（switch true）。没有三元运算符，只能用 if/else。'
          ],
          code: `package main\n\nimport "fmt"\n\nfunc main() {\n    for i := 0; i < 3; i++ {\n        fmt.Println("第", i+1, "次")\n    }\n\n    score := 85\n    if score >= 90 {\n        fmt.Println("优秀")\n    } else if score >= 60 {\n        fmt.Println("及格")\n    } else {\n        fmt.Println("不及格")\n    }\n\n    switch score / 10 {\n    case 9, 10:\n        fmt.Println("A")\n    case 8:\n        fmt.Println("B")  // 自动 break\n    default:\n        fmt.Println("C")\n    }\n}`,
          codeCaption: 'for、if 与 switch',
          keyPoints: [
            '只有 for 一种循环，可模拟 while 和无限循环。',
            'if 可带初始化语句：if x := f(); x > 0。',
            'switch 自动 break，case 可多值，可省略表达式。',
            '没有三元运算符，用 if/else 替代。'
          ]
        },
        {
          title: '第 5 章 · 数组与切片',
          body: [
            '数组是定长的：var arr [5]int，长度是类型的一部分，[3]int 和 [5]int 是不同类型。数组赋值会整体拷贝，所以很少直接用，多用切片。',
            '切片（slice）是动态的、最常用的序列类型：nums := []int{1, 2, 3}。它是对底层数组的视图，包含长度 len 和容量 cap。append(s, x) 追加元素，超出容量会自动扩容。',
            '切片支持切片操作 s[1:3]（含头不含尾）。make([]int, 长度, 容量) 创建切片。切片是引用语义——传递给函数后修改会影响底层数组。理解切片与数组的区别是 Go 的关键。'
          ],
          code: `package main\n\nimport "fmt"\n\nfunc main() {\n    arr := [3]int{1, 2, 3}    // 数组，定长\n    s := []int{1, 2, 3}       // 切片，动态\n\n    s = append(s, 4, 5)\n    fmt.Println(s, len(s), cap(s))\n\n    sub := s[1:3]             // [2 3]\n    fmt.Println(sub)\n\n    // 切片是引用：修改影响底层\n    sub[0] = 99\n    fmt.Println(s)            // [1 99 3 4 5]\n\n    m := make([]int, 3, 5)\n    fmt.Println(m, len(m), cap(m))\n}`,
          codeCaption: '数组、切片与 append',
          keyPoints: [
            '数组定长，长度是类型一部分；切片动态，最常用。',
            'append 追加，超出容量自动扩容。',
            '切片 s[low:high] 含头不含尾，len/cap 查长度容量。',
            '切片是引用语义，make 可指定长度与容量。'
          ]
        },
        {
          title: '第 6 章 · Map 与结构体',
          body: [
            'map 是键值对集合（哈希表）：m := make(map[string]int)，或字面量 m := map[string]int{"a": 1}。用 m["key"] 读写，key 不存在返回零值。用 v, ok := m["key"] 判断是否存在。',
            'map 的 key 必须可比较（如 string、int），value 任意类型。用 delete(m, key) 删除。map 是引用类型，传递给函数会共享同一份数据。遍历顺序是随机的，不要依赖顺序。',
            '结构体 struct 把多个字段组合成一个类型：type Person struct { Name string; Age int }。用 Person{Name: "小明", Age: 20} 创建，用 p.Name 访问字段。结构体是值类型，赋值会拷贝。'
          ],
          code: `package main\n\nimport "fmt"\n\ntype Person struct {\n    Name string\n    Age  int\n}\n\nfunc main() {\n    scores := map[string]int{"小明": 90, "小红": 95}\n    scores["小刚"] = 88\n    fmt.Println(scores["小明"])\n\n    if v, ok := scores["无名"]; ok {\n        fmt.Println("找到：", v)\n    } else {\n        fmt.Println("不存在")\n    }\n    delete(scores, "小刚")\n\n    p := Person{Name: "小明", Age: 20}\n    fmt.Println(p.Name, p.Age)\n}`,
          codeCaption: 'map 与结构体',
          keyPoints: [
            'map 是哈希表，v, ok := m[k] 判断键是否存在。',
            'map key 必须可比较，遍历顺序随机，delete 删除。',
            'struct 组合字段，用 type 定义，p.Name 访问。',
            'map 引用类型，struct 值类型。'
          ]
        },
        {
          title: '第 7 章 · 函数',
          body: [
            'Go 函数用 func 定义：func add(a, b int) int { return a + b }。参数类型相同可合并写 a, b int。Go 支持多返回值：func div(a, b int) (int, error)，这在错误处理中极为常见。',
            '命名返回值可在函数签名里给返回值起名字，直接 return 即可返回当前值。可变参数用 ...T：func sum(nums ...int) int。',
            '函数是一等公民，可作为值传递、作为返回值。闭包是引用了外部变量的函数。defer 语句延迟执行函数调用，常用于资源释放——defer 在函数返回前执行，多个 defer 按后进先出（LIFO）顺序执行。'
          ],
          code: `package main\n\nimport "fmt"\n\nfunc add(a, b int) int { return a + b }\n\nfunc div(a, b int) (int, error) {\n    if b == 0 { return 0, fmt.Errorf("除数不能为 0") }\n    return a / b, nil\n}\n\nfunc sum(nums ...int) int {\n    total := 0\n    for _, n := range nums { total += n }\n    return total\n}\n\nfunc main() {\n    fmt.Println(add(2, 3))\n    q, err := div(10, 2)\n    fmt.Println(q, err)\n    fmt.Println(sum(1, 2, 3, 4))\n\n    defer fmt.Println("最后执行")\n    fmt.Println("先执行")\n}`,
          codeCaption: '多返回值、可变参数与 defer',
          keyPoints: [
            'func 定义函数，参数类型可合并，支持多返回值。',
            '多返回值常用于返回结果 + error。',
            '可变参数 ...T，函数是一等公民。',
            'defer 延迟到函数返回前执行，多个按 LIFO。'
          ]
        },
        {
          title: '第 8 章 · 错误处理',
          body: [
            'Go 没有异常机制，而是用显式的 error 返回值。约定：错误作为最后一个返回值，nil 表示成功。调用方必须检查 if err != nil { ... }。这是 Go 的标志性风格——错误是普通值，流程清晰可见。',
            '用 errors.New("消息") 或 fmt.Errorf("格式化 %v", x) 创建错误。fmt.Errorf 可用 %w 包装错误，保留原始错误链，errors.Is 和 errors.As 用于判断错误类型。',
            'panic 用于真正无法恢复的严重错误，会终止程序；recover 配合 defer 可捕获 panic，但一般不滥用。日常错误处理应优先返回 error，而非 panic。'
          ],
          code: `package main\n\nimport (\n    "errors"\n    "fmt"\n)\n\nfunc divide(a, b int) (int, error) {\n    if b == 0 {\n        return 0, errors.New("除数不能为 0")\n    }\n    return a / b, nil\n}\n\nfunc main() {\n    if v, err := divide(10, 2); err != nil {\n        fmt.Println("错误：", err)\n    } else {\n        fmt.Println("结果：", v)\n    }\n\n    if _, err := divide(10, 0); err != nil {\n        fmt.Println("捕获：", err)\n    }\n}`,
          codeCaption: 'error 返回值与检查',
          keyPoints: [
            'Go 用显式 error 返回值，nil 表示成功。',
            'errors.New / fmt.Errorf 创建错误，%w 包装错误链。',
            '调用方用 if err != nil 检查。',
            'panic/recover 用于严重情况，日常优先返回 error。'
          ]
        },
        {
          title: '第 9 章 · 方法、接口与嵌入',
          body: [
            '方法是绑定到类型上的函数，通过接收者定义：func (p Person) SayHi() {...}。接收者可以是值或指针——指针接收者 *Person 能修改原对象，值接收者是拷贝。',
            '接口是一组方法签名的集合：type Speaker interface { Speak() string }。任何实现了这些方法的类型都自动满足该接口——这是隐式实现，无需显式声明 implements。这是 Go 多态的核心。',
            '空接口 interface{}（或 any）可表示任意类型。接口组合可构建复杂抽象。Go 没有继承，但结构体嵌入（把一个类型作为匿名字段嵌入）能复用字段和方法，实现类似组合的效果。'
          ],
          code: `package main\n\nimport "fmt"\n\ntype Speaker interface { Speak() string }\n\ntype Dog struct { Name string }\n\n// 值接收者方法\nfunc (d Dog) Speak() string { return d.Name + "：汪汪" }\n\ntype Counter struct { n int }\n\n// 指针接收者：可修改对象\nfunc (c *Counter) Inc() { c.n++ }\nfunc (c *Counter) Get() int { return c.n }\n\nfunc main() {\n    var s Speaker = Dog{Name: "小黑"}\n    fmt.Println(s.Speak())\n\n    c := &Counter{}\n    c.Inc(); c.Inc()\n    fmt.Println(c.Get())  // 2\n\n    var anything any = 42\n    fmt.Println(anything)\n}`,
          codeCaption: '方法、接口与指针接收者',
          keyPoints: [
            '方法通过接收者定义，指针接收者可修改对象。',
            '接口是方法签名集合，隐式实现，无需 implements。',
            '空接口 any 表示任意类型。',
            '无继承，用结构体嵌入实现组合复用。'
          ]
        },
        {
          title: '第 10 章 · goroutine 并发',
          body: [
            'goroutine 是 Go 的招牌特性——由 Go 运行时调度的轻量级线程。用 go 关键字启动：go f()。它比系统线程轻得多，一个程序可轻松运行数万个 goroutine。',
            'main 函数返回时程序会立即退出，不会等待其他 goroutine。需要等待时用 sync.WaitGroup：Add(n) 设置计数，Done() 减一，Wait() 阻塞直到计数归零。',
            '多个 goroutine 访问共享数据会有竞态（race）。用 sync.Mutex 加锁保护临界区：mu.Lock()/Unlock()。用 go run -race 可检测竞态。并发编程的核心是"不要通过共享内存来通信，而要通过通信来共享内存"——这正是 channel 的理念。'
          ],
          code: `package main\n\nimport (\n    "fmt"\n    "sync"\n)\n\nfunc worker(id int, wg *sync.WaitGroup) {\n    defer wg.Done()\n    fmt.Printf("worker %d 完成\\n", id)\n}\n\nfunc main() {\n    var wg sync.WaitGroup\n    for i := 1; i <= 3; i++ {\n        wg.Add(1)\n        go worker(i, &wg)\n    }\n    wg.Wait()  // 等待所有 goroutine\n    fmt.Println("全部完成")\n\n    // 检测竞态：go run -race main.go\n}`,
          codeCaption: 'goroutine 与 WaitGroup',
          keyPoints: [
            'go f() 启动 goroutine，轻量，由运行时调度。',
            'main 返回程序即退出，用 WaitGroup 等待。',
            'sync.Mutex 保护共享数据，go run -race 检测竞态。',
            '通过通信共享内存，而非共享内存通信。'
          ]
        },
        {
          title: '第 11 章 · channel 通道',
          body: [
            'channel 是 goroutine 之间通信的管道，遵循 FIFO。用 make(chan T) 创建无缓冲通道，make(chan T, n) 创建容量为 n 的缓冲通道。发送 ch <- x，接收 x := <-ch。',
            '无缓冲通道是同步的：发送和接收必须同时就绪，否则阻塞。缓冲通道可暂存 n 个值，满了发送阻塞、空了接收阻塞。用 close(ch) 关闭通道，接收方可用 v, ok := <-ch 判断通道是否关闭。',
            'select 语句同时等待多个通道操作，哪个就绪就执行哪个，类似通道的 switch。结合 for range 可循环接收直到通道关闭。channel 是 Go 并发模型的灵魂，掌握它才能写出优雅的并发代码。'
          ],
          code: `package main\n\nimport "fmt"\n\nfunc producer(ch chan<- int) {\n    for i := 1; i <= 3; i++ {\n        ch <- i\n    }\n    close(ch)\n}\n\nfunc main() {\n    ch := make(chan int, 2)  // 缓冲通道\n    go producer(ch)\n\n    for v := range ch {     // 直到通道关闭\n        fmt.Println("收到：", v)\n    }\n\n    // select 等待多个通道\n    a, b := make(chan string), make(chan string)\n    go func(){ a <- "来自 A" }()\n    go func(){ b <- "来自 B" }()\n    select {\n    case msg := <-a: fmt.Println(msg)\n    case msg := <-b: fmt.Println(msg)\n    }\n}`,
          codeCaption: 'channel 收发、关闭与 select',
          keyPoints: [
            'channel 用 make 创建，ch <- x 发送，<-ch 接收。',
            '无缓冲同步，缓冲可暂存 n 个值。',
            'close 关闭通道，v, ok 判断是否关闭。',
            'select 同时等待多个通道，for range 循环接收。'
          ]
        },
        {
          title: '第 12 章 · 包管理与模块',
          body: [
            'Go 用包（package）组织代码。每个目录是一个包，包名通常在文件顶部声明。同一包内的文件可直接互相访问。main 包生成可执行程序，其他包作为库被导入。',
            '大写开头的标识符是导出的（public，外部可访问），小写开头是私有的（仅包内可见）。这是 Go 独特的可见性规则——没有 public/private 关键字，用大小写区分。',
            'Go modules（1.11 引入）是现代依赖管理方案。go mod init 创建 go.mod，go get 添加依赖，go mod tidy 整理依赖。go.mod 记录模块名和依赖版本，go.sum 校验完整性。这终结了 GOPATH 时代。'
          ],
          code: `// main.go\npackage main\n\nimport (\n    "fmt"\n    "strings"  // 标准库包\n)\n\nfunc main() {\n    fmt.Println(strings.ToUpper("hello"))\n}\n\n/* 包管理命令：\n   go mod init example.com/myapp   # 初始化模块\n   go get github.com/xxx/yyy       # 添加依赖\n   go mod tidy                     # 整理依赖\n\n   规则：标识符大写=导出(public)，小写=私有\n*/`,
          codeCaption: '包、导入与 Go modules',
          keyPoints: [
            '每个目录是一个包，main 包生成可执行程序。',
            '大写标识符导出，小写私有——用大小写控制可见性。',
            'Go modules：go mod init / go get / go mod tidy。',
            'go.mod 记依赖版本，go.sum 校验完整性。'
          ]
        },
        {
          title: '第 13 章 · 泛型（Go 1.18+）',
          body: [
            'Go 1.18 引入泛型，用类型参数编写可复用的通用代码。方括号声明类型参数：func Sum[T int | float64](xs []T) T。T 是类型参数，int | float64 是类型约束。',
            '~ 表示底层类型：~int 表示所有底层是 int 的类型。约束也可以是接口——定义只包含类型列表的接口作为约束。泛型函数和泛型类型都支持。',
            'Go 的泛型设计相对保守，目标是够用且编译快。类型推断让很多场景可省略显式类型实参：Sum([]int{1,2,3}) 自动推断 T 为 int。泛型主要用于容器、算法库等需要抽象类型的场景。'
          ],
          code: `package main\n\nimport "fmt"\n\n// 类型参数 T，约束为 int 或 float64\nfunc Sum[T int | float64](xs []T) T {\n    var total T\n    for _, x := range xs { total += x }\n    return total\n}\n\n// ~int 表示底层类型为 int 的类型\ntype Number interface { ~int | ~float64 | ~float32 }\n\nfunc Max[T Number](a, b T) T {\n    if a > b { return a }\n    return b\n}\n\nfunc main() {\n    fmt.Println(Sum([]int{1, 2, 3}))        // 6\n    fmt.Println(Sum([]float64{1.5, 2.5}))   // 4\n    fmt.Println(Max(3, 7))                  // 7（类型推断）\n}`,
          codeCaption: '泛型函数与类型约束',
          keyPoints: [
            'Go 1.18 引入泛型，[T 约束] 声明类型参数。',
            'int | float64 类型约束，~int 表示底层类型。',
            '类型推断可省略显式类型实参。',
            '泛型主要用于容器与算法库的抽象。'
          ],
          note: '泛型需 Go 1.18+。'
        },
        {
          title: '第 14 章 · 综合实践与下一步',
          body: [
            '至此你已掌握 Go 核心知识体系：基础语法 → 数组切片 → map 结构体 → 函数 → 错误 → 方法接口 → 并发 → channel → 包 → 泛型。这条路径以"简单 + 并发"为特色。',
            '接下来做真实项目巩固：写一个并发网页爬虫（练 goroutine + channel）、一个 RESTful API 服务（练 net/http + 结构体）、一个命令行工具（练 flag + 文件 IO）。写的过程中用 go fmt 格式化、go vet 检查、go test 测试。',
            'Go 是云原生与服务端的强力工具。想深入可研究：标准库 net/http、context 包（控制 goroutine 生命周期）、sync 包高级用法、性能调优与 pprof。也可看看本站影响 Go 的 C 语言，以及 Go 催生的云原生生态。编程能力终究靠不断写代码与解决问题。'
          ],
          code: `package main\n\nimport (\n    "fmt"\n    "net/http"\n)\n\n// 一个简单的 Web 服务\nfunc handler(w http.ResponseWriter, r *http.Request) {\n    fmt.Fprintf(w, "你好，Go！路径：%s", r.URL.Path)\n}\n\nfunc main() {\n    http.HandleFunc("/", handler)\n    fmt.Println("服务启动于 :8080")\n    http.ListenAndServe(":8080", nil)\n\n    // 测试命令：go test ./...\n    // 格式化：go fmt ./...\n    // 静态检查：go vet ./...\n}`,
          codeCaption: '用 net/http 写 Web 服务',
          keyPoints: [
            '核心：语法 → 切片map → 函数 → 错误 → 接口 → 并发 → channel → 泛型。',
            '通过真实项目（爬虫、API、CLI）巩固。',
            '用 go fmt / go vet / go test 保证质量。',
            '深入方向：net/http、context、sync、pprof 调优。'
          ]
        }
      ]
    }
  ]
});
