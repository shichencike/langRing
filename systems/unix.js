/* ============================================================
   UNIX · 操作系统档案
   事实依据：贝尔实验室历史、ACM《The UNIX Time-Sharing System》(1974)、
            丹尼斯·里奇《C 语言程序设计》、计算机历史博物馆口述史
   ============================================================ */

SYS_REGISTRY.push({
  id: 'unix',
  name: 'UNIX',
  zhName: 'UNIX 操作系统',
  born: 1969,
  creator: 'Ken Thompson、Dennis Ritchie（贝尔实验室）',
  color: '#63c7c2',
  paradigm: '分时 / 多用户',
  tagline: '一切皆是文件——现代操作系统的活化石，与 C 语言共生演化。',
  type: 'os',
  flagship: true,

  /* ---------- 成长年轮 ---------- */
  rings: [
    {
      year: 1969,
      version: '诞生',
      title: '从一台闲置 PDP-7 开始',
      desc: 'Ken Thompson 在贝尔实验室用闲置的 PDP-7 写了一款"太空旅行"游戏，为了让游戏跑起来，他顺手做了一个操作系统雏形。它脱胎于失败的 Multics 项目，被 Brian Kernighan 戏称为 UNICS（单工版 Multics），后演变为 UNIX。第一版完全用汇编写成。'
    },
    {
      year: 1971,
      version: 'B 语言',
      title: '引入 B 语言重写部分内核',
      desc: 'Thompson 以 BCPL 为基础简化出 B 语言，并用它重写了 UNIX 的部分代码。B 语言没有类型系统，这为后来 C 语言的诞生埋下伏笔。'
    },
    {
      year: 1973,
      version: 'C 重写',
      title: '与 C 语言共生——最关键的一年',
      desc: 'Dennis Ritchie 在 B 语言基础上加入类型系统，创造出 C 语言；随后他与 Thompson 用 C 重写了 UNIX 内核。这在"系统程序必须用汇编写"的年代是革命性的——UNIX 从此获得了前所未有的可移植性。C 与 UNIX 成为一体，彼此成就。'
    },
    {
      year: 1974,
      version: '公开',
      title: '论文发表，走向世界',
      desc: 'Thompson 与 Ritchie 在 ACM 通讯发表《The UNIX Time-Sharing System》，首次向外界介绍 UNIX。因其简洁优雅的设计，各大学纷纷索取源码用于教学，UNIX 迅速在学术界流行。'
    },
    {
      year: 1978,
      version: 'V7',
      title: '第七版——传播最广的版本',
      desc: 'UNIX 第七版（Version 7）发布，成为后续众多分支的共同祖先。它确立了 UNIX 的核心哲学与编程环境，深刻影响了后来的 BSD、System V 以及无数类 UNIX 系统。'
    },
    {
      year: "1980s",
      version: '分裂与标准化',
      title: 'BSD 与 System V 之争',
      desc: '伯克利大学的 BSD 与 AT&T 的商业版 System V 形成两大流派，引发了"UNIX 战争"。这场分裂也催生了 POSIX 标准——它统一了 UNIX 的接口规范，让不同实现保持兼容。今天 macOS、Linux 都遵循 POSIX。'
    },
    {
      year: "1990s",
      version: '后继',
      title: '开源后继与商业化',
      desc: 'BSD 血统衍生出 FreeBSD、NetBSD、OpenBSD；AT&T 的商业版几经转手。而 Linux 作为"类 UNIX"的独立实现异军突起，GNU 工具链 + Linux 内核构成了今天广泛使用的自由操作系统。'
    }
  ],

  /* ---------- 影响谱系：与语言双向影响是重点 ---------- */
  influencedBy: ['assembly', 'b', 'multics'],
  influences: ['c', 'linux', 'macos', 'cpp', 'go', 'javascript', 'android', 'freebsd']
});
