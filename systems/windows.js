/* ============================================================
   Windows · 操作系统档案（统称，不列具体分支版本）
   事实依据：微软 Windows 历史、Windows NT 发布记录（1993）
   ============================================================ */

SYS_REGISTRY.push({
  id: 'windows',
  name: 'Windows',
  zhName: '微软视窗',
  born: 1985,
  creator: 'Microsoft',
  color: '#5aa9f5',
  paradigm: '图形界面 / 多任务',
  tagline: '把图形界面带进千家万户，统治桌面四十年的操作系统。',
  type: 'os',

  rings: [
    {
      year: 1985,
      version: '1.0',
      title: 'DOS 上的图形外壳',
      desc: '微软发布 Windows 1.0。它最初只是 MS-DOS 之上的一个图形化程序，提供窗口、鼠标与菜单。其灵感来自施乐 PARC 与苹果 Macintosh 的图形界面探索。'
    },
    {
      year: 1990,
      version: '3.x',
      title: '真正普及的图形界面',
      desc: 'Windows 3.0/3.1 改进了界面与内存管理，成为 DOS 时代普及度最高的 Windows 版本，让个人电脑用户大规模接触图形界面。'
    },
    {
      year: 1993,
      version: 'NT 内核',
      title: '全新 32 位内核奠基',
      desc: '微软发布 Windows NT 3.1，由前 VMS 架构师 Dave Cutler 主导。NT 是全新的 32 位抢占式多任务内核，支持多处理器、硬件抽象层（HAL）与 NTFS，奠定了现代 Windows 的根基。'
    },
    {
      year: 1995,
      version: '95',
      title: '消费级里程碑',
      desc: 'Windows 95 带来开始菜单、任务栏与即插即用，成为个人电脑发展史上的里程碑。32 位、图形化、多任务——它让 PC 真正走入家庭。'
    },
    {
      year: 2001,
      version: 'XP',
      title: '消费级与商业级合流',
      desc: 'Windows XP 首次将面向家庭的 9x 系列与面向企业的 NT 系列统一到 NT 内核之上。此后所有现代 Windows 都是 NT 血统。'
    },
    {
      year: "2000s",
      version: '企业与服务',
      title: '服务器与域生态',
      desc: 'Windows Server 系列与 Active Directory 让微软在企业与数据中心市场站稳脚跟，形成完整的商业生态。'
    },
    {
      year: "2010s",
      version: '云与现代',
      title: '跨设备与云服务',
      desc: '从 Windows 8/10 到云端的 Azure，微软把操作系统与云服务、触控设备、开发者工具（Visual Studio、.NET、WSL）整合。WSL 更是把 Linux 子系统带进 Windows，体现两大生态的融合。'
    }
  ],

  influencedBy: ['dos', 'macos', 'unix'],
  influences: ['csharp', 'typescript', 'visual-basic', 'linux']
});
