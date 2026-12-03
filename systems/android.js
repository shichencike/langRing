/* ============================================================
   Android · 操作系统档案（统称）
   事实依据：Google Android 历史、2008 年 Android 1.0 发布
   ============================================================ */

SYS_REGISTRY.push({
  id: 'android',
  name: 'Android',
  zhName: '安卓操作系统',
  born: 2008,
  creator: 'Google / Open Handset Alliance',
  color: '#8fbf5a',
  paradigm: '移动 / 开源',
  tagline: '架在 Linux 内核上的移动巨兽，全球装机量最大的操作系统。',
  type: 'os',

  rings: [
    {
      year: 2003,
      version: '起源',
      title: '从相机系统转向手机',
      desc: 'Android 最初由 Andy Rubin 等人创立，本意是为数码相机做操作系统，后转向手机。2005 年被 Google 收购。'
    },
    {
      year: 2007,
      version: '发布',
      title: '开放手机联盟',
      desc: 'Google 联合多家厂商成立开放手机联盟（OHA），发布 Android。它以开源（AOSP）与免费策略，对抗当时封闭的手机系统。'
    },
    {
      year: 2008,
      version: '1.0',
      title: '第一部安卓手机',
      desc: 'HTC Dream（T-Mobile G1）发布，搭载 Android 1.0。系统基于 Linux 内核，上层应用最初用 Java 编写、运行在 Dalvik 虚拟机上。'
    },
    {
      year: "2010s",
      version: '爆发',
      title: '成为全球第一',
      desc: '凭借开源、免费与厂商自由定制，Android 迅速占领全球智能手机市场，成为装机量最大的操作系统，并扩展到平板、电视、汽车等领域。'
    },
    {
      year: 2014,
      version: 'ART / Kotlin',
      title: '运行时与语言演进',
      desc: 'Android 用 ART 取代 Dalvik 提升性能；2017 年宣布 Kotlin 为一等开发语言。Java/Kotlin 与 Linux 内核的组合，体现了语言与操作系统的深度绑定。'
    },
    {
      year: "2020s",
      version: '现代',
      title: '统一与隐私',
      desc: 'Android 在跨设备（手机、平板、腕表、车机）统一体验、强化隐私保护的同时，也面临开源与商业化平衡的挑战。'
    }
  ],

  influencedBy: ['linux', 'java', 'unix'],
  influences: ['kotlin', 'java', 'rust']
});
