/* ============================================================
   Linux · 操作系统档案（内核统称）
   事实依据：Linus Torvalds 1991 年 Usenet 发布记录、Linux 内核档案、
             GNU 项目历史
   ============================================================ */

SYS_REGISTRY.push({
  id: 'linux',
  name: 'Linux',
  zhName: 'Linux 操作系统',
  born: 1991,
  creator: 'Linus Torvalds（内核）、Richard Stallman（GNU 工具链）',
  color: '#f0a35e',
  paradigm: '类 UNIX / 开源',
  tagline: '由一个人写的 hobby 项目，长成驱动全球服务器与安卓的基石。',
  type: 'os',

  rings: [
    {
      year: 1991,
      version: '0.01',
      title: '一个大学生的兴趣项目',
      desc: '芬兰赫尔辛基大学学生 Linus Torvalds 参照 UNIX 与 Minix，在 386 PC 上写出了一个内核，于 10 月 5 日在 Usenet 发布 0.01 版。他最初只是想要一个"类 UNIX"的免费系统。'
    },
    {
      year: 1992,
      version: 'GPL + GNU',
      title: '与 GNU 工具链合流',
      desc: 'Linux 内核采用 GPL 许可证，并与 Richard Stallman 的 GNU 项目（GCC 编译器、bash、coreutils 等）结合，形成一个完整的自由操作系统。严格说，GNU 提供了"系统"，Linux 提供了"内核"——这也是"GNU/Linux"称谓的由来。'
    },
    {
      year: 1994,
      version: '1.0',
      title: '正式版发布',
      desc: 'Linux 内核 1.0 发布，已具备相当完整的 UNIX 兼容能力。全球协作的开发模式逐渐成型——通过互联网，来自世界各地的程序员共同参与内核开发。'
    },
    {
      year: 1999,
      version: '2.2 / 2.4',
      title: '进入企业市场',
      desc: '内核 2.2 与 2.4 系列大幅提升了网络、存储与多处理器能力，Linux 开始进入服务器市场。它运行在廉价 x86 硬件上，性价比极高，逐渐侵蚀商业 UNIX 的地盘。'
    },
    {
      year: 2003,
      version: '2.6',
      title: '可扩展性的飞跃',
      desc: 'Linux 内核 2.6 发布，引入更先进的调度器、内存管理与设备模型，显著提升了可扩展性与性能。这一版本成为企业级与嵌入式应用的稳固基础。'
    },
    {
      year: 2008,
      version: '安卓基石',
      title: '成为移动端底座',
      desc: 'Google 基于 Linux 内核打造 Android 系统。Linux 由此进入数十亿台手机。同年，Linux 也在超级计算机领域占据绝对主导——全球 500 强超算几乎全部运行 Linux。'
    },
    {
      year: "2010s",
      version: '云与容器',
      title: '云时代的基础设施',
      desc: '随着云计算与容器技术（Docker、Kubernetes）兴起，Linux 成为云数据中心与 DevOps 的基石。cgroups、namespace 等内核特性直接支撑了容器革命。'
    }
  ],

  influencedBy: ['unix', 'minix', 'c'],
  influences: ['android', 'go', 'rust', 'javascript', 'freebsd']
});
