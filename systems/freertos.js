/* ============================================================
   FreeRTOS · 操作系统档案（裸机 / 嵌入式 RTOS 代表）
   事实依据：FreeRTOS 官网历史、Richard Barry 开发记录、MIT 许可
   ============================================================ */

SYS_REGISTRY.push({
  id: 'freertos',
  name: 'FreeRTOS',
  zhName: '实时操作系统（裸机/嵌入式）',
  born: 2003,
  creator: 'Richard Barry（后由 AWS 维护）',
  color: '#e0b45e',
  paradigm: '实时 / 微内核 / 裸机',
  tagline: '几百行 C 代码写就，跑在裸机 MCU 上，进驻数以亿计的设备。',
  type: 'os',
  bare: true,

  rings: [
    {
      year: 2003,
      version: '1.0',
      title: '一个人、三个 C 文件',
      desc: '英国工程师 Richard Barry 用几百行 C 代码写出 FreeRTOS 内核 1.0，只有 tasks.c、list.c、queue.c 三个文件。他为它定下几条原则：内核极小、移植成本极低、4KB RAM 也能跑、代码遵循 MISRA-C、MIT 许可完全自由。'
    },
    {
      year: 2004,
      version: '移植 ARM',
      title: '踩中 32 位 MCU 浪潮',
      desc: 'FreeRTOS 被移植到 ARM7 与 Cortex-M3（2004 年发布）。32 位微控制器大规模出货与物联网萌芽，让这种"通用、轻量"的 RTOS 变得极其稀缺而抢手。'
    },
    {
      year: 2008,
      version: '20+ 架构',
      title: '广泛的硬件覆盖',
      desc: '到 2008 年，FreeRTOS 已移植覆盖 20 多种处理器架构。它本质上是"线程库 + 调度器"——没有 Linux、Windows 那样复杂的设备驱动、虚拟内存与用户账户，专注小巧与实时性。'
    },
    {
      year: 2017,
      version: 'AWS 接管',
      title: '归入亚马逊',
      desc: 'Richard Barry 的公司 Real Time Engineers 把 FreeRTOS 的 stewardship 交给 Amazon Web Services，许可证从 GPL 转为 MIT。AWS 在内核之上加入连接云端的库，形成 Amazon FreeRTOS。'
    },
    {
      year: "2020s",
      version: '万物互联',
      title: '嵌入式事实标准',
      desc: 'FreeRTOS 支持 40+ 架构，运行在数以亿计的微控制器与联网设备上——从家电、传感器到工业控制。它是"裸机之上、完整操作系统之下"那一层的典型代表。'
    }
  ],

  influencedBy: ['c', 'assembly'],
  influences: ['rust', 'c']
});
