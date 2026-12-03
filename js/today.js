/**
 * LangRings · 历史上的今天
 * 展示语言 / 操作系统历史上"今天"发生的关键事件。
 *
 * 数据原则：只收录有明确月日、且经公开权威来源核实的历史节点。
 * 每条都带 source 字段，页面上可查看出处。若某天没有事件，
 * 则展示距离最近的一个历史时刻，并可展开完整年表。
 * 纯原生实现，零依赖。
 */
(function (global) {
  'use strict';

  // date 格式 YYYY-MM-DD；entityId 对应 ENTITIES / EXTERNAL_NODES 的 id
  var EVENTS = [
    {
      date: '1994-01-26', entityId: 'python',
      title: 'Python 1.0.0 发布',
      desc: 'Guido van Rossum 发布 Python 1.0.0，这门以简洁可读著称的语言开始走向成熟，日后成为数据科学与 AI 的基石。',
      source: 'python.org 官方 Python 时间线'
    },
    {
      date: '1991-02-20', entityId: 'python',
      title: 'Python 0.9.0 首次公开发布',
      desc: 'Guido 把 Python 0.9.0 发布到 alt.sources 新闻组，这是 Python 第一次向世界公开。他后来回忆，Python 在"开源"这个词出现之前就已经是开源软件。',
      source: 'python.org · Guido 个人历史 A Brief Timeline of Python'
    },
    {
      date: '2011-03-27', entityId: 'cpp',
      title: 'C++11 最终草案获批',
      desc: 'ISO C++ 委员会批准 C++11 最终国际标准草案（FDIS），随后于同年 9 月正式发布。C++11 引入智能指针、lambda、右值引用等，被称作"现代 C++"的起点。',
      source: 'isocpp.org 标准化纪要；ISO/IEC 14882:2011'
    },
    {
      date: '2014-04-02', entityId: 'typescript',
      title: 'TypeScript 1.0 发布',
      desc: '微软发布 TypeScript 1.0，作为 JavaScript 的静态类型超集。它后来成为大型前端工程的标配，并在 2025 年前后取代 Python 成为 GitHub 上贡献者最多的语言。',
      source: 'Microsoft DevBlogs · Announcing TypeScript 1.0'
    },
    {
      date: '2015-05-15', entityId: 'rust',
      title: 'Rust 1.0 正式发布',
      desc: 'Rust 官方宣布 1.0 发布，结束了语言与标准库的不稳定期，开启"稳定承诺"。它把底层性能控制与内存安全结合起来，且不依赖垃圾回收器。',
      source: 'Rust 官方博客 · 发布 Rust 1.0'
    },
    {
      date: '1995-05-23', entityId: 'java',
      title: 'Java 在 SunWorld 正式发布',
      desc: 'Sun 公司在 SunWorld 95 大会上正式发布 Java 1.0 与 HotJava 浏览器，喊出"一次编写，处处运行"的口号。当天恰逢 Java 之父 James Gosling 40 岁生日后第四天。',
      source: '百度百科 / 科普中国 / 清华大学出版社教材'
    },
    {
      date: '2014-06-02', entityId: 'swift',
      title: 'Apple 在 WWDC 发布 Swift',
      desc: '苹果在 2014 年全球开发者大会（WWDC）上公开 Swift，同时发布第一個用 Swift 编写的 WWDC 应用与 500 页官方指南。Swift 旨在以更安全的方式替代 Objective-C。',
      source: 'Wikipedia · Swift (programming language)；iThome'
    },
    {
      date: '1991-08-25', entityId: 'linux',
      title: 'Linus 首次公开 Linux 计划',
      desc: '21 岁的芬兰学生 Linus Torvalds 在 comp.os.minix 新闻组发帖，宣布自己正在开发一个"只是业余爱好、不会像 GNU 那样庞大专业"的免费操作系统——这就是 Linux 的起点。',
      source: 'Wikipedia · Linux kernel；林纳斯·托瓦兹词条'
    },
    {
      date: '1991-09-17', entityId: 'linux',
      title: 'Linux 0.01 上传发布',
      desc: 'Linus 把 Linux 0.01 上传到芬兰大学与研究网络（FUNET）的 FTP 服务器。Linus 本人在 30 周年时确认："0.01 正是在 1991 年 9 月 17 日上传的。"',
      source: 'LKML · Linus Torvalds 30 周年确认；Wikipedia'
    },
    {
      date: '2009-11-10', entityId: 'go',
      title: 'Go 作为开源项目公开发布',
      desc: 'Google 将 Go 作为开源项目公开发布。Go 官方 FAQ 记载：Robert Griesemer、Rob Pike 与 Ken Thompson 于 2007 年 9 月 21 日在白板上勾勒这门语言的目标。',
      source: 'go.dev 官方 FAQ 与博客 · Go: one year ago today'
    },
    {
      date: '2008-12-03', entityId: 'python',
      title: 'Python 3.0 发布',
      desc: 'Python 3.0 发布，这是一次不兼容旧版的重大升级，修正了语言设计中的诸多历史缺陷。经过多年迁移，Python 3 最终成为绝对主流。',
      source: 'python.org 官方 Python 时间线'
    }
  ];

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function pad(n) { return n < 10 ? '0' + n : '' + n; }

  function parts(dateStr) {
    var p = dateStr.split('-');
    return { y: p[0], m: parseInt(p[1], 10), d: parseInt(p[2], 10) };
  }

  function entityName(id) {
    if (typeof findEntity === 'function') {
      var e = findEntity(id);
      if (e) return e.name;
    }
    if (typeof EXTERNAL_NODES !== 'undefined' && EXTERNAL_NODES[id]) return EXTERNAL_NODES[id].name;
    return id;
  }

  function entityUrl(id) {
    var isExternal = !(typeof findEntity === 'function' && findEntity(id));
    return isExternal ? 'index.html' : 'detail.html?lang=' + encodeURIComponent(id);
  }

  function daysUntil(dateStr, today) {
    var p = parts(dateStr);
    var thisYear = new Date(today.getFullYear(), p.m - 1, p.d);
    var target = thisYear >= new Date(today.getFullYear(), today.getMonth(), today.getDate())
      ? thisYear : new Date(today.getFullYear() + 1, p.m - 1, p.d);
    var diff = Math.round((target - new Date(today.getFullYear(), today.getMonth(), today.getDate())) / 86400000);
    return diff;
  }

  function eventCard(ev, opts) {
    var p = parts(ev.date);
    var name = entityName(ev.entityId);
    var years = opts && opts.showYears ? ' · ' + (new Date().getFullYear() - parseInt(p.y, 10)) + ' 年前' : '';
    return '<article class="today-event">' +
      '<div class="te-year">' + esc(p.y) + '</div>' +
      '<div class="te-body">' +
        '<div class="te-date">' + p.m + ' 月 ' + p.d + ' 日' + years + '</div>' +
        '<h4>' + esc(ev.title) + '</h4>' +
        '<p>' + esc(ev.desc) + '</p>' +
        '<div class="te-foot">' +
          '<a class="te-link" href="' + entityUrl(ev.entityId) + '">查看 ' + esc(name) + ' 档案 →</a>' +
          '<span class="te-source">来源：' + esc(ev.source) + '</span>' +
        '</div>' +
      '</div>' +
    '</article>';
  }

  /** 渲染到 #today-wrap 容器 */
  function render() {
    var mount = document.getElementById('today-wrap');
    if (!mount) return;

    var now = new Date();
    var md = pad(now.getMonth() + 1) + '-' + pad(now.getDate());
    var todayEvents = EVENTS.filter(function (e) { return e.date.slice(5) === md; });

    // 按距离今天（月日）最近排序，取最近的若干条
    var withDist = EVENTS.map(function (e) {
      return { ev: e, dist: daysUntil(e.date, now) };
    }).sort(function (a, b) { return a.dist - b.dist; });

    var heading = todayEvents.length
      ? '今天是 ' + (now.getMonth() + 1) + ' 月 ' + now.getDate() + ' 日 · 历史上这一天'
      : '今天是 ' + (now.getMonth() + 1) + ' 月 ' + now.getDate() + ' 日 · 没有恰好对应的事件';

    var lead = todayEvents.length
      ? '历史上的今天，语言与系统的世界里发生过这些事。'
      : '今天没有精确对应的记录。来看看离今天最近的一个历史时刻。';

    // 主体事件：有当天事件则全展示，否则展示最近的一条
    var main = todayEvents.length
      ? todayEvents.map(function (e) { return eventCard(e, { showYears: true }); }).join('')
      : (withDist.length ? eventCard(withDist[0].ev, { showYears: true }) +
          '<div class="te-next">距下一次还有 <b>' + withDist[0].dist + '</b> 天 · ' +
          esc(parts(withDist[0].ev.date).m) + ' 月 ' + esc(parts(withDist[0].ev.date).d) + ' 日</div>' : '');

    // 全部年表
    var all = EVENTS.slice().sort(function (a, b) { return a.date < b.date ? -1 : 1; })
      .map(function (e) {
        var p = parts(e.date);
        return '<li class="tl-ev"><span class="tl-ev-date">' + esc(p.y) + '-' + pad(p.m) + '-' + pad(p.d) +
          '</span><span class="tl-ev-title">' + esc(e.title) + '</span><span class="tl-ev-ent">' + esc(entityName(e.entityId)) + '</span></li>';
      }).join('');

    mount.innerHTML =
      '<div class="section-head">' +
        '<h2>历史上的今天</h2>' +
        '<span class="count">' + esc(heading) + '</span>' +
      '</div>' +
      '<div class="today-card">' +
        '<p class="today-lead">' + esc(lead) + '</p>' +
        '<div class="today-main">' + main + '</div>' +
        '<button class="today-toggle" id="today-toggle" type="button" aria-expanded="false">查看完整历史年表（' + EVENTS.length + ' 个时刻）▾</button>' +
        '<div class="today-all hidden" id="today-all"><ul class="today-list">' + all + '</ul>' +
          '<p class="today-note">仅收录有明确月日、且经公开权威来源核实的历史节点；每条事件的出处均可在卡片中查看。</p>' +
        '</div>' +
      '</div>';

    var toggle = document.getElementById('today-toggle');
    var allBox = document.getElementById('today-all');
    if (toggle && allBox) {
      toggle.addEventListener('click', function () {
        var open = allBox.classList.toggle('hidden');
        toggle.setAttribute('aria-expanded', String(!open));
        toggle.textContent = open
          ? '查看完整历史年表（' + EVENTS.length + ' 个时刻）▾'
          : '收起历史年表 ▴';
      });
    }
  }

  global.LRToday = { render: render, EVENTS: EVENTS };
})(window);
