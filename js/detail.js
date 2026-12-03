/**
 * 语言详情页渲染逻辑
 * 一份语言档案三块内容：成长历史(年轮) / 影响谱系 / 教程
 */

function getLangById(id) {
  return LANGUAGES.find(l => l.id === id);
}

function findNode(id) {
  return LANGUAGES.find(l => l.id === id) || EXTERNAL_NODES[id];
}

function getColor(id) {
  const l = LANGUAGES.find(x => x.id === id);
  return l ? l.color : 'var(--accent)';
}

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/** 教程规模：完整课程返回章节总数，否则返回片段数 */
function courseChapterCount(tutorials) {
  const course = tutorials.find(t => Array.isArray(t.chapters) && t.chapters.length);
  return course ? course.chapters.length : tutorials.length;
}

/**
 * 渲染教程区。支持两种格式：
 *  1) 完整课程：tutorial.chapters = [{title, body[], code, codeCaption, keyPoints[], note}]
 *  2) 旧片段卡片：tutorial = {title, level, desc, code, note}
 */
function renderTutorials(tutorials, lang) {
  if (!tutorials.length) {
    return `<div class="tut-empty">这门语言的教程正在整理中。<br>想先读完整的？去看看 <a href="detail.html?lang=c">C 语言教程 →</a></div>`;
  }

  // 课程模式：只要有一个 tutorial 带 chapters，就按课程阅读器渲染
  const course = tutorials.find(t => Array.isArray(t.chapters) && t.chapters.length);
  if (course) {
    const chapters = course.chapters;
    const toc = chapters.map((ch, i) => `
      <li class="toc-item ${i === 0 ? 'active' : ''}" data-ch="${i}">
        <span class="toc-num">${String(i + 1).padStart(2, '0')}</span>
        <span class="toc-text">${esc(ch.title.replace(/^第\s*\d+\s*章\s*·\s*/, ''))}</span>
      </li>`).join('');

    const panels = chapters.map((ch, i) => {
      const paras = (ch.body || []).map(p => `<p>${esc(p)}</p>`).join('');
      const codeHtml = ch.code ? `<div class="code-wrap">
        <div class="code-bar"><span class="code-lang">${esc(lang.name)} · ${esc(ch.codeCaption || '示例')}</span>
          <button class="copy-btn" data-code="ch-code-${i}">复制</button>
        </div>
        <pre class="code-block"><code id="ch-code-${i}">${typeof LRHighlight !== 'undefined' ? LRHighlight.highlight(ch.code, lang.id) : esc(ch.code)}</code></pre>
      </div>` : '';
      const points = (ch.keyPoints || []).length ? `<div class="key-points">
        <div class="kp-title">本章要点</div>
        <ul>${ch.keyPoints.map(p => `<li>${esc(p)}</li>`).join('')}</ul>
      </div>` : '';
      const note = ch.note ? `<p class="tut-note">💡 ${esc(ch.note)}</p>` : '';
      const nav = `<div class="chapter-nav">
        ${i > 0 ? `<button class="ch-nav-btn" data-ch="${i - 1}">← 上一章</button>` : '<span></span>'}
        <span class="ch-progress">${i + 1} / ${chapters.length}</span>
        ${i < chapters.length - 1 ? `<button class="ch-nav-btn next" data-ch="${i + 1}">下一章 →</button>` : '<span></span>'}
      </div>`;
      return `<article class="chapter ${i === 0 ? 'active' : ''}" data-ch="${i}">
        <h3 class="chapter-title">${esc(ch.title)}</h3>
        <div class="chapter-body">${paras}</div>
        ${codeHtml}
        ${points}
        ${note}
        ${nav}
      </article>`;
    }).join('');

    return `<div class="course" data-course="${esc(course.id || lang.id)}">
      <div class="course-head">
        <div class="course-badge"><span class="tut-level level-课程">系统课程</span><span class="course-count">共 ${chapters.length} 章 · 从零基础开始</span></div>
        <h2>${esc(course.title)}</h2>
        <p class="course-desc">${esc(course.desc)}</p>
      </div>
      <div class="course-layout">
        <aside class="course-toc">
          <div class="toc-head">
            <span>课程目录</span>
            <button class="toc-toggle" type="button" aria-label="展开或收起目录" aria-expanded="true">收起 ▴</button>
          </div>
          <ol class="toc-list">${toc}</ol>
        </aside>
        <div class="course-content">${panels}</div>
      </div>
    </div>`;
  }

  // 旧片段卡片模式
  return tutorials.map((t, i) => `
      <article class="tut-card">
        <div class="tut-head">
          <span class="tut-level level-${t.level}">${t.level}</span>
          <h3>${t.title}</h3>
        </div>
        <p class="tut-desc">${t.desc}</p>
        ${t.code ? `<div class="code-wrap">
          <div class="code-bar"><span class="code-lang">${esc(lang.name)}</span>
            <button class="copy-btn" data-code="tut-code-${i}">复制</button>
          </div>
          <pre class="code-block"><code id="tut-code-${i}">${typeof LRHighlight !== 'undefined' ? LRHighlight.highlight(t.code, lang.id) : esc(t.code)}</code></pre>
        </div>` : ''}
        ${t.note ? `<p class="tut-note">💡 ${t.note}</p>` : ''}
      </article>
    `).join('');
}

function renderDetail() {
  const root = document.getElementById('detail-root');
  const params = new URLSearchParams(window.location.search);
  const id = params.get('lang');
  const lang = getLangById(id);

  if (!lang) {
    root.innerHTML = `
      <div class="container" style="padding-top:80px;text-align:center">
        <h1 style="margin-bottom:16px">未找到这门语言</h1>
        <a class="back-link" href="index.html">← 返回语言图鉴</a>
      </div>`;
    return;
  }

  document.title = `${lang.name} · 语言年轮 LangRings`;
  document.documentElement.style.setProperty('--lang-color', lang.color);

  const born = lang.born;

  // ---- 横向谱系 ----
  function chipHtml(nid) {
    const n = findNode(nid);
    if (!n) return '';
    const linked = getLangById(nid);
    const cls = linked ? 'node-chip linked' : 'node-chip static';
    const href = linked ? `href="detail.html?lang=${nid}"` : '';
    return `<a ${href} class="${cls}" style="--node-color:${getColor(nid)}">
              <span class="node-dot"></span>${n.name}
              <span class="node-born">${n.born}</span>
            </a>`;
  }
  const influencedByHtml = lang.influencedBy.length
    ? lang.influencedBy.map(chipHtml).join('')
    : '<span class="lineage-empty">暂无 · 作为源头语言</span>';
  const influencesHtml = lang.influences.length
    ? lang.influences.map(chipHtml).join('')
    : '<span class="lineage-empty">暂无记录</span>';

  // ---- 纵向年轮 ----
  const timelineHtml = lang.rings.map(r => `
    <div class="tl-item">
      <div class="tl-node"></div>
      <div class="tl-year">${r.year}</div>
      <div class="tl-version">${r.version}</div>
      <div class="tl-title">${r.title}</div>
      <div class="tl-desc">${r.desc}</div>
    </div>
  `).join('');

  // ---- 教程（支持新课程格式 chapters 与旧片段格式）----
  // 操作系统无教程：网上资料充足，档案只保留成长历史 + 影响谱系
  const isOS = lang.type === 'os';
  const tutorials = isOS ? [] : (lang.tutorials || []);
  const tutorialsHtml = isOS ? '' : renderTutorials(tutorials, lang);

  root.innerHTML = `
    <section class="detail-hero">
      <div class="container">
        <a class="back-link" href="index.html">← 返回年轮图鉴</a>
        <div class="detail-head">
          <div class="detail-ring-big">${lang.name.charAt(0)}</div>
          <div class="detail-title">
            <div class="detail-kicker"><span class="type-badge ${isOS ? 'os' : 'lang'}">${isOS ? '操作系统' : '编程语言'}</span>${isOS && lang.bare ? '<span class="type-badge bare">裸机 / 嵌入式</span>' : ''}</div>
            <h1>${lang.name}</h1>
            <div class="zh">${lang.zhName}</div>
            <p class="tagline">${lang.tagline}</p>
          </div>
        </div>
        <div class="fact-row">
          <div class="fact"><div class="label">诞生年份</div><div class="value">${born}</div></div>
          <div class="fact"><div class="label">创造者</div><div class="value">${lang.creator}</div></div>
          <div class="fact"><div class="label">${isOS ? '系统类型' : '编程范式'}</div><div class="value">${lang.paradigm}</div></div>
          <div class="fact"><div class="label">年轮节点</div><div class="value">${lang.rings.length} 个</div></div>
        </div>
      </div>
    </section>

    <section class="container">
      <div class="tabs">
        <button class="tab active" data-panel="panel-rings"><span class="dot"></span>成长历史</button>
        <button class="tab" data-panel="panel-lineage"><span class="dot"></span>影响谱系</button>
        ${isOS ? '' : `<button class="tab" data-panel="panel-tutorials"><span class="dot"></span>教程 ${courseChapterCount(tutorials) ? `(${courseChapterCount(tutorials)} 章)` : ''}</button>`}
      </div>

      <div class="tab-panel active" id="panel-rings">
        <div class="viz-intro">
          <div class="viz-title">${lang.name} 的成长年轮</div>
          <div class="viz-hint">由内向外，每一圈代表一个版本。悬停高亮，点击跳转到对应历史。</div>
        </div>
        <div class="viz-frame viz-frame-ring" id="ring-viz"></div>
        <div class="section-divider"><span>详细年轮</span></div>
        <div class="timeline">${timelineHtml}</div>
      </div>

      <div class="tab-panel" id="panel-lineage">
        <div class="viz-intro">
          <div class="viz-title">${lang.name} 的影响谱系</div>
          <div class="viz-hint">中心是 ${lang.name}，左侧为受其影响的实体，右侧为它影响的实体（语言与操作系统会互相塑造）。点击节点可跳转。</div>
        </div>
        <div class="viz-frame viz-frame-wide" id="lineage-viz"></div>
        <div class="section-divider"><span>关系列表</span></div>
        <div class="lineage">
          <div class="lineage-group">
            <h3>← 受谁影响</h3>
            <div class="lineage-nodes">${influencedByHtml}</div>
          </div>
          <div class="lineage-group">
            <h3>→ 影响了谁</h3>
            <div class="lineage-nodes">${influencesHtml}</div>
          </div>
        </div>
      </div>

      ${isOS ? '' : `<div class="tab-panel" id="panel-tutorials">
        <div class="tutorials">${tutorialsHtml}</div>
      </div>`}
    </section>
  `;

  bindTabs();
  bindCopy();
  bindChapters();
  // 学习工具：进度 / 自测 / 笔记（仅在有课程时）
  const courseEl = root.querySelector('.course');
  if (courseEl && typeof LRProgress !== 'undefined') {
    LRProgress.bindCourse(courseEl, lang.id, lang.name);
  }
  // 渲染 SVG 可视化
  if (typeof renderRingViz === 'function') renderRingViz(lang);
  if (typeof renderLineageViz === 'function') renderLineageViz(lang);
}

/** 章节切换：目录项 + 上一章/下一章按钮 + 目录折叠 */
function bindChapters() {
  const course = document.querySelector('.course');
  if (!course) return;
  const items = course.querySelectorAll('.toc-item');
  const chapters = course.querySelectorAll('.chapter');
  if (!items.length) return;

  // 目录折叠开关（手机端尤其有用）
  const toc = course.querySelector('.course-toc');
  const toggle = course.querySelector('.toc-toggle');
  if (toc && toggle) {
    toggle.addEventListener('click', () => {
      const collapsed = toc.classList.toggle('collapsed');
      toggle.textContent = collapsed ? '展开 ▾' : '收起 ▴';
      toggle.setAttribute('aria-expanded', String(!collapsed));
    });
  }

  function show(index, scroll) {
    const i = Math.max(0, Math.min(index, chapters.length - 1));
    items.forEach((el, k) => el.classList.toggle('active', k === i));
    chapters.forEach((el, k) => el.classList.toggle('active', k === i));
    // 让目录当前项滚动进入可视区（兼容手机端横向滚动条）
    const activeToc = items[i];
    if (activeToc) {
      activeToc.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }
    if (scroll) {
      const content = course.querySelector('.course-content');
      if (content) content.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    // 更新深链（不改历史）
    const url = new URL(window.location.href);
    url.searchParams.set('tab', 'tutorials');
    url.searchParams.set('chapter', String(i + 1));
    history.replaceState(null, '', url);
  }

  items.forEach(item => {
    item.addEventListener('click', () => show(parseInt(item.dataset.ch, 10), true));
  });
  course.querySelectorAll('.ch-nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const cur = parseInt(btn.closest('.chapter').dataset.ch, 10);
      const next = parseInt(btn.dataset.ch, 10);
      show(Number.isFinite(next) ? next : cur + (btn.classList.contains('next') ? 1 : -1), true);
    });
  });

  // 深链：?chapter=N
  const chParam = parseInt(new URLSearchParams(window.location.search).get('chapter'), 10);
  if (Number.isFinite(chParam) && chParam >= 1) show(chParam - 1, false);
}

function activateTab(panelId) {
  const tab = document.querySelector(`.tab[data-panel="${panelId}"]`);
  const panel = document.getElementById(panelId);
  if (!tab || !panel) return;
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  tab.classList.add('active');
  panel.classList.add('active');
}

function bindTabs() {
  document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', () => activateTab(tab.dataset.panel));
  });
  // 深链：?tab=tutorials / lineage / rings
  const tabParam = new URLSearchParams(window.location.search).get('tab');
  if (tabParam) {
    const map = { tutorials: 'panel-tutorials', lineage: 'panel-lineage', rings: 'panel-rings' };
    if (map[tabParam]) activateTab(map[tabParam]);
  }
}

function bindCopy() {
  document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', async () => {
      const code = document.getElementById(btn.dataset.code).textContent;
      try {
        await navigator.clipboard.writeText(code);
        btn.textContent = '已复制';
        setTimeout(() => btn.textContent = '复制', 1500);
      } catch (e) {
        btn.textContent = '复制失败';
        setTimeout(() => btn.textContent = '复制', 1500);
      }
    });
  });
}

document.addEventListener('DOMContentLoaded', renderDetail);
