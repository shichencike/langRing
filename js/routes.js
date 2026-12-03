/**
 * 推荐学习路线页：内置路线、章节统计、谱系衔接标记与 URL 深链。
 * 纯原生实现，无任何第三方依赖。数据来自 languages/bundle.js 的 ENTITIES / findEntity。
 */
(function () {
  'use strict';

  /** 全部内置路线。color 取自站点低饱和自然色板。 */
  var ROUTES = [
    {
      id: 'starter',
      name: '零基础通用入门',
      subtitle: '从机器直觉到 everyday 编程',
      desc: '先用 C 看清程序如何真正运行，再用 Python 高效解决实际问题，最后用 JavaScript 把代码放进每个人的浏览器。',
      color: '#b07d62',
      steps: [
        { id: 'c', reason: '第一门语言就该少些魔法：C 把变量、内存、指针与编译过程摊开给你看，先建立「程序如何运行」的直觉。它承接汇编的机器视角，又为后面的 Python 提供底层参照。' },
        { id: 'python', reason: '接过 C 的系统直觉，用接近伪代码的语法快速写出真正可用的程序。它吸收了 C 与 Lisp 的思路，让你把精力放在解题而非语法细节上，并为下一步的多范式写法做好铺垫。' },
        { id: 'javascript', reason: '把 Python 积累的编程思路搬进浏览器，第一次写出别人点开就能看到的程序。它与 Python 同属动态语言一脉（Python 影响了 JavaScript），往后可自然延伸到 TypeScript。' }
      ]
    },
    {
      id: 'systems',
      name: '系统编程与底层',
      subtitle: '从助记符到内存安全',
      desc: '沿着一条真实的谱系向下扎根：汇编 → C → C++ → Rust，逐步理解机器、抽象与安全的边界。',
      color: '#7d8b9c',
      steps: [
        { id: 'assembly', reason: '起点：直接面对寄存器、栈与指令，理解「程序最终是怎么跑起来的」。它是 C 的谱系源头，也是后面所有系统语言的共同地基。' },
        { id: 'c', reason: '站在汇编之上，用可移植的高级语法保留对内存的直接控制。C 受汇编影响，又把这份贴近机器的基因传给下一步的 C++。' },
        { id: 'cpp', reason: '在 C 的体系中加入面向对象与泛型，学会组织百万行级的系统代码。它直接继承 C，并把系统级抽象的接力棒交给 Rust。' },
        { id: 'rust', reason: '用所有权与类型系统在编译期解决 C / C++ 的老问题。它延续 C++ 的系统定位（C++ 影响 Rust），让这条路线从「能写」走向「写得对」。' }
      ]
    },
    {
      id: 'web',
      name: 'Web 全栈',
      subtitle: '浏览器 + 类型 + 服务端',
      desc: '从浏览器里的脚本起步，给前端加上类型，再补上服务端与数据能力，串起一个完整应用。',
      color: '#b99358',
      steps: [
        { id: 'javascript', reason: '全栈的起点：唯一能原生跑在浏览器里的语言，先把交互、事件与异步模型练熟。它向上衍生 TypeScript，也能借 Node.js 走向服务端。' },
        { id: 'typescript', reason: '在 JavaScript 之上补一层类型系统（TypeScript 直接受 JavaScript 影响），让大型前端代码可读、可重构。它是同一条谱系的演进，而不是另起炉灶。' },
        { id: 'python', reason: '转向后端：用 Python 写 API、脚本与数据处理，与前面的类型化前端互补。它与 TypeScript 并非直系，但共享工程化表达的目标，两者配合就能完成一个完整应用。' }
      ]
    },
    {
      id: 'data',
      name: '数据科学与 AI',
      subtitle: '统计、计算与性能',
      desc: '以 Python 打底，用 R 建立统计视角，再借 Julia 突破性能天花板。',
      color: '#8a9b7a',
      steps: [
        { id: 'python', reason: '从通用语言切入数据世界：NumPy、pandas 与深度学习框架把生态铺好，语法门槛低，先建立处理数据的手感，再谈工具之间的差别。' },
        { id: 'r', reason: '转到统计视角：R 为统计而生，绘图与建模表达极为紧凑。它与 Python 是协作关系而非直系传承，但会让你理解数据语言的另一套设计哲学。' },
        { id: 'julia', reason: '最后解决性能瓶颈：Julia 受 Python 与 R 影响，保留脚本般的写法却能逼近 C 的速度，把前两步的经验带进高性能科学计算。' }
      ]
    },
    {
      id: 'jvm',
      name: 'JVM 工程',
      subtitle: '在虚拟机上构建大型系统',
      desc: '以 Java 的基本盘为地基，先看 Kotlin 的现代写法，再看 Scala 的函数式抽象。',
      color: '#9b7f92',
      steps: [
        { id: 'java', reason: '先掌握 JVM 的基本盘：类型系统、虚拟机、GC 与庞大的库生态。后面两门语言都站在它的肩上，懂 Java 才能看懂 JVM 的共同约定。' },
        { id: 'kotlin', reason: '在 Java 之上做减法：更少的样板代码、空安全与协程，且能与 Java 双向互操作。它受 Java 影响，是从存量工程走向现代写法的第一步。' },
        { id: 'scala', reason: '再走向 JVM 上的另一极：把面向对象与函数式融合，用强类型抽象构建复杂系统。Scala 同样源自 Java，与 Kotlin 共享平台却取舍不同，对照着看最能理解 JVM 生态。' }
      ]
    },
    {
      id: 'functional',
      name: '函数式思维',
      subtitle: '从列表到纯函数与并发',
      desc: '四门一脉相承的语言，把「用表达式组合程序」的思维一路练到分布式系统。',
      color: '#7f9474',
      steps: [
        { id: 'lisp', reason: '起点是函数式的活化石：代码即数据、递归与宏，先建立用表达式组合程序的直觉。它影响了后面的 Haskell 与 Clojure。' },
        { id: 'haskell', reason: '接过 Lisp 的函数式火种（Haskell 受 Lisp 影响），用纯函数、静态类型与惰性求值，把「无副作用」的思维方式练到极致。' },
        { id: 'clojure', reason: '把函数式带回工程现场：Clojure 是跑在 JVM 上的现代 Lisp，也受 Haskell 影响，不可变数据与序列组合让上一步的抽象真正落到项目里。' },
        { id: 'elixir', reason: '终点是并发：Elixir 受 Haskell 等函数式语言影响，运行在 Erlang VM 上，用不可变数据与消息传递把函数式思维变成高容错服务。' }
      ]
    },
    {
      id: 'apple',
      name: 'Apple 生态',
      subtitle: '从 C 到 Swift 的演进',
      desc: '读懂苹果平台三层语言的关系：底层 C、过渡期的 Objective-C，以及今天首选的 Swift。',
      color: '#b07d62',
      steps: [
        { id: 'c', reason: '苹果的 Foundation 与 Core 系列 API 本质上都是 C 的延伸，先懂 C 才能读懂底层框架里的类型与内存约定；它向上催生了 Objective-C。' },
        { id: 'objective-c', reason: '在 C 之上嫁接 Smalltalk 式消息机制（Objective-C 受 C 影响），撑起 iOS 早期生态。学它才能读懂海量存量代码，也才能理解 Swift 为何这样设计。' },
        { id: 'swift', reason: '苹果为替代 Objective-C 而打造的现代语言，直接继承其生态与互操作能力。类型安全、协议与值语义，让 Apple 平台开发回到简洁的一端。' }
      ]
    },
    {
      id: 'concurrent',
      name: '并发与分布式',
      subtitle: '从协程到容错系统',
      desc: '先用 Go 建立工程手感，再理解 Erlang 的容错哲学，最后用 Elixir 写出可维护的高并发服务。',
      color: '#8a9b7a',
      steps: [
        { id: 'go', reason: '以 goroutine 与 channel 把并发变成日常工具，语法简洁、部署简单，适合先从工程角度理解「同时做很多事」这件事。' },
        { id: 'erlang', reason: '深入并发的本质：轻量级进程、消息传递与「让它崩溃」的容错哲学。它源自电信行业对高可用系统的要求，也是下一步 Elixir 的直接基石。' },
        { id: 'elixir', reason: '站在 Erlang VM 之上，用更现代的语法写出同样高并发、高容错的服务。它直接受 Erlang 影响，把前两步的经验汇成可维护的生产代码。' }
      ]
    }
  ];

  var grid = document.getElementById('routes-grid');
  var wrap = document.getElementById('routes-detail-wrap');
  var detail = document.getElementById('routes-detail');
  var countEl = document.getElementById('routes-count');
  var activeId = null;
  var lastTrigger = null;

  /** 读取某门语言首门课程的章节数；缺数据时返回 0。 */
  function chaptersOf(id) {
    var e = typeof findEntity === 'function' ? findEntity(id) : null;
    if (!e || !e.tutorials || !e.tutorials[0]) return 0;
    var chapters = e.tutorials[0].chapters;
    return Array.isArray(chapters) ? chapters.length : 0;
  }

  function totalChapters(route) {
    return route.steps.reduce(function (sum, step) {
      return sum + chaptersOf(step.id);
    }, 0);
  }

  /** 站点数据中的谱系关系：A 影响 B，或 B 受 A 影响。 */
  function hasLineage(aId, bId) {
    var a = findEntity(aId);
    var b = findEntity(bId);
    if (!a || !b) return false;
    return (a.influences || []).indexOf(bId) !== -1 ||
      (b.influencedBy || []).indexOf(aId) !== -1;
  }

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function renderCards() {
    if (!grid) return;
    grid.innerHTML = ROUTES.map(function (route, i) {
      var chain = route.steps.map(function (step) {
        var e = findEntity(step.id);
        return e ? e.zhName : step.id;
      }).join(' → ');
      return '<button type="button" class="routes-card" data-route="' + esc(route.id) + '"' +
        ' style="--routes-color:' + esc(route.color) + '" aria-pressed="false"' +
        ' aria-label="展开路线：' + esc(route.name) + '">' +
        '<span class="routes-card-bar" aria-hidden="true"></span>' +
        '<span class="routes-card-top">' +
          '<span class="routes-card-index">路线 ' + String(i + 1).padStart(2, '0') + '</span>' +
          '<span class="routes-card-total">' + totalChapters(route) + ' 章</span>' +
        '</span>' +
        '<span class="routes-card-title">' + esc(route.name) + '</span>' +
        '<span class="routes-card-sub">' + esc(route.subtitle) + '</span>' +
        '<span class="routes-card-desc">' + esc(route.desc) + '</span>' +
        '<span class="routes-card-chain" title="' + esc(chain) + '">' + esc(chain) + '</span>' +
        '<span class="routes-card-foot"><span>' + route.steps.length + ' 门语言</span>' +
          '<span>查看路线 →</span></span>' +
      '</button>';
    }).join('');

    if (countEl) {
      var total = ROUTES.reduce(function (sum, r) { return sum + totalChapters(r); }, 0);
      countEl.textContent = ROUTES.length + ' 条路线 · 共 ' + total + ' 章课程';
    }
  }

  function renderDetail(route) {
    if (!detail) return;
    var stepsHtml = route.steps.map(function (step, i) {
      var e = findEntity(step.id);
      var name = e ? e.zhName : step.id;
      var en = e ? e.name : step.id;
      var tagline = e ? e.tagline : '';
      var color = e && e.color ? e.color : 'var(--accent)';
      var n = chaptersOf(step.id);
      var stepHtml =
        '<article class="routes-step" style="--routes-lang-color:' + esc(color) + '">' +
          '<span class="routes-step-no" aria-hidden="true">' + String(i + 1).padStart(2, '0') + '</span>' +
          '<div class="routes-step-main">' +
            '<div class="routes-step-heading">' +
              '<span class="routes-step-dot" aria-hidden="true"></span>' +
              '<span class="routes-step-name">' + esc(name) + '</span>' +
              '<span class="routes-step-en">' + esc(en) + '</span>' +
              '<span class="routes-step-chapters">本章路线共 ' + n + ' 章课程</span>' +
            '</div>' +
            '<p class="routes-step-tagline">' + esc(tagline) + '</p>' +
            '<p class="routes-step-reason"><strong>推荐理由</strong>' + esc(step.reason) + '</p>' +
            '<a class="routes-step-cta" href="detail.html?lang=' + encodeURIComponent(step.id) + '&tab=tutorials">进入档案 →</a>' +
          '</div>' +
        '</article>';

      if (i === route.steps.length - 1) return stepHtml;

      var next = route.steps[i + 1];
      var linked = hasLineage(step.id, next.id);
      var marker = linked
        ? '<span class="routes-lineage" title="' + esc(name + ' → ' + (findEntity(next.id) || {}).zhName) + '">谱系相连</span>'
        : '<span class="routes-link-arrow" aria-hidden="true">↓</span>';
      return stepHtml +
        '<div class="routes-link' + (linked ? ' is-lineage' : '') + '">' +
          '<span class="routes-link-line" aria-hidden="true"></span>' + marker +
        '</div>';
    }).join('');

    detail.innerHTML =
      '<div class="routes-detail-head" style="--routes-color:' + esc(route.color) + '">' +
        '<div>' +
          '<div class="routes-detail-kicker">路线详情 · ' + route.steps.length + ' 步 · ' + totalChapters(route) + ' 章</div>' +
          '<h3 class="routes-detail-title">' + esc(route.name) + '</h3>' +
          '<p class="routes-detail-sub">' + esc(route.subtitle) + '</p>' +
        '</div>' +
        '<button type="button" class="routes-close" id="routes-close" aria-label="收起路线详情">收起路线 ×</button>' +
      '</div>' +
      '<p class="routes-detail-desc">' + esc(route.desc) + '</p>' +
      '<div class="routes-steps">' + stepsHtml + '</div>';
  }

  /** 展开路线详情，并同步 ?route= 深链。 */
  function openRoute(id, scroll) {
    var route = ROUTES.filter(function (r) { return r.id === id; })[0];
    if (!route || !wrap) return false;

    activeId = id;
    renderDetail(route);
    wrap.classList.remove('hidden');

    if (grid) {
      Array.prototype.forEach.call(grid.querySelectorAll('.routes-card'), function (btn) {
        var on = btn.getAttribute('data-route') === id;
        btn.classList.toggle('active', on);
        btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
    }

    var url = new URL(window.location.href);
    url.searchParams.set('route', id);
    history.replaceState(null, '', url);

    if (scroll) {
      requestAnimationFrame(function () {
        wrap.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
    return true;
  }

  /** 收起详情并移除 ?route= 参数。 */
  function closeRoute(restoreFocus) {
    if (!activeId) return;
    activeId = null;
    wrap.classList.add('hidden');
    if (detail) detail.innerHTML = '';

    if (grid) {
      Array.prototype.forEach.call(grid.querySelectorAll('.routes-card'), function (btn) {
        btn.classList.remove('active');
        btn.setAttribute('aria-pressed', 'false');
      });
    }

    var url = new URL(window.location.href);
    url.searchParams.delete('route');
    history.replaceState(null, '', url);

    if (restoreFocus && lastTrigger && document.contains(lastTrigger)) lastTrigger.focus();
  }

  document.addEventListener('DOMContentLoaded', function () {
    renderCards();

    if (grid) {
      grid.addEventListener('click', function (ev) {
        var card = ev.target.closest ? ev.target.closest('.routes-card') : null;
        if (!card) return;
        lastTrigger = card;
        openRoute(card.getAttribute('data-route'), true);
      });
    }

    if (detail) {
      detail.addEventListener('click', function (ev) {
        var btn = ev.target.closest ? ev.target.closest('#routes-close') : null;
        if (btn) closeRoute(true);
      });
    }

    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && activeId) closeRoute(true);
    });

    var routeParam = new URLSearchParams(window.location.search).get('route');
    if (routeParam) {
      if (openRoute(routeParam, true)) {
        // 深链进入时把焦点交给关闭按钮，方便键盘用户继续操作
        var close = document.getElementById('routes-close');
        if (close) close.focus({ preventScroll: true });
      }
    }
  });
})();
