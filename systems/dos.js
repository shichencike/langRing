/* ============================================================
   DOS · 操作系统档案（统称，涵盖 CP/M、86-DOS、MS-DOS、PC-DOS）
   事实依据：IBM PC 1981 发布、MS-DOS 历史
   ============================================================ */

SYS_REGISTRY.push({
  id: 'dos',
  name: 'DOS',
  zhName: '磁盘操作系统',
  born: 1981,
  creator: 'Microsoft / IBM（源于 86-DOS / CP/M）',
  color: '#9aa4b2',
  paradigm: '单用户 / 命令行',
  tagline: '命令行时代的个人电脑霸主，Windows 得以起飞的底座。',
  type: 'os',

  rings: [
    {
      year: 1981,
      version: 'PC-DOS 1.0',
      title: '搭上 IBM PC 的快车',
      desc: 'IBM PC 上市，IBM 原本想用 CP/M，谈判未果后选择微软购买的 86-DOS（QDOS），改名为 PC-DOS / MS-DOS。凭借 IBM PC 的销量，DOS 迅速占领个人电脑市场。'
    },
    {
      year: "1980s",
      version: '2.x–3.x',
      title: '事实标准',
      desc: 'DOS 成为 8/16 位个人电脑的事实标准，确立了命令行交互、文件分配表（FAT）与批处理脚本。大量 PC 软件围绕它构建。'
    },
    {
      year: "1990s",
      version: '5.x–6.x',
      title: '图形界面的底座',
      desc: 'Windows 早期版本运行在 DOS 之上，DOS 提供底层服务。此时的个人电脑同时运行两者——用户开机进 DOS，再启动 Windows。'
    },
    {
      year: 1995,
      version: '退场',
      title: '被 Windows 95 取代',
      desc: 'Windows 95 成为独立操作系统后，DOS 逐渐退出历史舞台。但它留下的命令行传统、FAT 文件系统与系统调用，至今仍以各种形式存在。'
    }
  ],

  influencedBy: ['cplm', 'assembly'],
  influences: ['windows', 'linux']
});
