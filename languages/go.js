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
      title: 'Go 入门：第一个程序',
      level: '入门',
      desc: '写 Hello World，理解包、函数与 go run。',
      code: `package main\n\nimport "fmt"\n\nfunc main() {\n    fmt.Println("Hello, LangRings!")\n}\n\n/* 运行：go run hello.go */`,
      note: 'Go 用包（package）组织代码，main 包的可执行入口是 main 函数。'
    },
    {
      title: 'goroutine 与 channel 并发',
      level: '进阶',
      desc: '用 goroutine 启动轻量线程、channel 在协程间通信，这是 Go 的招牌特性。',
      code: `package main\n\nimport "fmt"\n\nfunc worker(id int, ch chan<- string) {\n    ch <- fmt.Sprintf("worker %d 完成", id)\n}\n\nfunc main() {\n    ch := make(chan string, 3)\n    for i := 1; i <= 3; i++ {\n        go worker(i, ch)\n    }\n    for i := 0; i < 3; i++ {\n        fmt.Println(<-ch)\n    }\n}`,
      note: 'goroutine 由 Go 运行时调度，远比系统线程轻量；channel 保证通信安全。'
    },
    {
      title: 'defer 资源释放',
      level: '中级',
      desc: '用 defer 延迟执行清理逻辑，确保文件、连接等资源被正确释放。',
      code: `package main\n\nimport (\n    "fmt"\n    "os"\n)\n\nfunc main() {\n    f, err := os.Open("data.txt")\n    if err != nil { return }\n    defer f.Close()  // 函数返回前自动执行\n\n    fmt.Println("文件已打开")\n    // 无论何时返回，Close 都会被调用\n}`,
      note: 'defer 后进先出（LIFO）执行，常用于成对的资源获取/释放。'
    },
    {
      title: 'Go 泛型（1.18+）',
      level: '前沿',
      desc: '用类型参数编写可复用的通用函数，体验 Go 1.18 引入的泛型。',
      code: `package main\n\nimport "fmt"\n\n// T 必须支持 ~int | ~float64\nfunc Sum[T ~int | ~float64](xs []T) T {\n    var total T\n    for _, x := range xs {\n        total += x\n    }\n    return total\n}\n\nfunc main() {\n    fmt.Println(Sum([]int{1, 2, 3}))       // 6\n    fmt.Println(Sum([]float64{1.5, 2.5}))  // 4\n}`,
      note: '泛型自 Go 1.18 引入，[T ~int | ~float64] 是类型约束的语法。'
    }
  ]
});
