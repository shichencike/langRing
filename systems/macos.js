/* ============================================================
   macOS / Apple · 操作系统档案（统称，涵盖 Mac OS → OS X → macOS → iOS）
   事实依据：苹果公司历史、Mac OS X 2001 发布、Darwin/XNU 内核
   ============================================================ */

SYS_REGISTRY.push({
  id: 'macos',
  name: 'macOS / iOS',
  zhName: '苹果操作系统',
  born: 1984,
  creator: 'Apple Inc.',
  color: '#c9a6f0',
  paradigm: '图形界面 / Unix 底座',
  tagline: '从 GUI 大众化的先驱，到 Unix 内核上的现代移动与桌面体验。',
  type: 'os',

  rings: [
    {
      year: 1984,
      version: 'System 1',
      title: '图形界面走向大众',
      desc: '苹果发布 Macintosh 与 Mac OS System 1.0，带来窗口、图标、鼠标、下拉菜单的图形界面。其灵感源自施乐 PARC 的 Alto，但苹果首次把它做成大众化消费品。'
    },
    {
      year: "1990s",
      version: '经典 Mac OS',
      title: '探索与困境',
      desc: '经典 Mac OS 迭代多年，但在多任务、内存管理与现代架构上逐渐力不从心。苹果尝试 Copland 等下一代系统未果，最终转向 NeXT。'
    },
    {
      year: 1997,
      version: 'NeXT 回归',
      title: '乔布斯归来，收购 NeXT',
      desc: '苹果收购乔布斯创立的 NeXT，其 NeXTSTEP 系统（基于 BSD Unix 与面向对象）成为 Mac OS X 的技术底座。这次收购也把 Objective-C 带入苹果生态。'
    },
    {
      year: 2001,
      version: 'Mac OS X',
      title: '转向 Unix 架构',
      desc: '苹果发布 Mac OS X 10.0，采用 Darwin/XNU 内核（源自 BSD、Mach 微内核）。Mac 系统从此获得 Unix 的稳定性和现代架构，同时保留精美的图形界面。'
    },
    {
      year: 2007,
      version: 'iPhone OS / iOS',
      title: '移动革命',
      desc: '苹果发布 iPhone，其操作系统 iOS 基于 macOS 的 Darwin/XNU 内核，开创了触控优先的交互范式，重塑了整个移动计算产业。'
    },
    {
      year: "2010s",
      version: '统一与开放',
      title: '桌面与移动融合',
      desc: 'macOS 与 iOS 逐步融合（通用应用、Apple Silicon 芯片统一架构）。2020 年 Mac 转向自研 ARM 芯片，苹果完成从硬件到操作系统的全栈掌控。'
    }
  ],

  influencedBy: ['unix', 'smalltalk', 'objective-c'],
  influences: ['swift', 'objective-c', 'ios', 'android']
});
