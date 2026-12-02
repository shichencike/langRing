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

  // ---- 教程 ----
  const tutorials = lang.tutorials || [];
  const tutorialsHtml = tutorials.length
    ? tutorials.map((t, i) => `
        <article class="tut-card">
          <div class="tut-head">
            <span class="tut-level level-${t.level}">${t.level}</span>
            <h3>${t.title}</h3>
          </div>
          <p class="tut-desc">${t.desc}</p>
          ${t.code ? `<div class="code-wrap">
            <div class="code-bar"><span class="code-lang">${lang.name}</span>
              <button class="copy-btn" data-code="tut-code-${i}">复制</button>
            </div>
            <pre class="code-block"><code id="tut-code-${i}">${esc(t.code)}</code></pre>
          </div>` : ''}
          ${t.note ? `<p class="tut-note">💡 ${t.note}</p>` : ''}
        </article>
      `).join('')
    : `<div class="tut-empty">这门语言的教程正在整理中。<br>想先读完整的？去看看 <a href="detail.html?lang=c">C 语言教程 →</a></div>`;

  root.innerHTML = `
    <section class="detail-hero">
      <div class="container">
        <a class="back-link" href="index.html">← 返回语言图鉴</a>
        <div class="detail-head">
          <div class="detail-ring-big">${lang.name.charAt(0)}</div>
          <div class="detail-title">
            <h1>${lang.name}</h1>
            <div class="zh">${lang.zhName}</div>
            <p class="tagline">${lang.tagline}</p>
          </div>
        </div>
        <div class="fact-row">
          <div class="fact"><div class="label">诞生年份</div><div class="value">${born}</div></div>
          <div class="fact"><div class="label">创造者</div><div class="value">${lang.creator}</div></div>
          <div class="fact"><div class="label">编程范式</div><div class="value">${lang.paradigm}</div></div>
          <div class="fact"><div class="label">年轮节点</div><div class="value">${lang.rings.length} 个</div></div>
        </div>
      </div>
    </section>

    <section class="container">
      <div class="tabs">
        <button class="tab active" data-panel="panel-rings"><span class="dot"></span>成长历史</button>
        <button class="tab" data-panel="panel-lineage"><span class="dot"></span>影响谱系</button>
        <button class="tab" data-panel="panel-tutorials"><span class="dot"></span>教程 ${tutorials.length ? `(${tutorials.length})` : ''}</button>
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
          <div class="viz-hint">中心是 ${lang.name}，左侧为受其影响的语言，右侧为它影响的语言。点击节点可跳转。</div>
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

      <div class="tab-panel" id="panel-tutorials">
        <div class="tutorials">${tutorialsHtml}</div>
      </div>
    </section>
  `;

  bindTabs();
  bindCopy();
  // 渲染 SVG 可视化
  if (typeof renderRingViz === 'function') renderRingViz(lang);
  if (typeof renderLineageViz === 'function') renderLineageViz(lang);
}

function activateTab(panelId) {
  const tab = document.querySelector(`.tab[data-panel="${panelId}"]`);
  if (!tab) return;
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  tab.classList.add('active');
  document.getElementById(panelId).classList.add('active');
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
