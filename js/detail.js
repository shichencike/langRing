/**
 * 语言详情页渲染逻辑
 * 两条线索：纵向年轮（版本演进） + 横向谱系（影响关系）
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

  // 横向谱系节点
  const influencedByHtml = lang.influencedBy.length
    ? lang.influencedBy.map(nid => {
        const n = findNode(nid);
        if (!n) return '';
        const linked = getLangById(nid);
        const cls = linked ? 'node-chip linked' : 'node-chip static';
        const href = linked ? `href="detail.html?lang=${nid}"` : '';
        return `<a ${href} class="${cls}" style="--node-color:${getColor(nid)}">
                  <span class="node-dot"></span>${n.name}
                  <span class="node-born">${n.born}</span>
                </a>`;
      }).join('')
    : '<span class="lineage-empty">暂无 · 作为源头语言</span>';

  const influencesHtml = lang.influences.length
    ? lang.influences.map(nid => {
        const n = findNode(nid);
        if (!n) return '';
        const linked = getLangById(nid);
        const cls = linked ? 'node-chip linked' : 'node-chip static';
        const href = linked ? `href="detail.html?lang=${nid}"` : '';
        return `<a ${href} class="${cls}" style="--node-color:${getColor(nid)}">
                  <span class="node-dot"></span>${n.name}
                  <span class="node-born">${n.born}</span>
                </a>`;
      }).join('')
    : '<span class="lineage-empty">暂无记录</span>';

  // 纵向年轮
  const timelineHtml = lang.rings.map(r => `
    <div class="tl-item">
      <div class="tl-node"></div>
      <div class="tl-year">${r.year}</div>
      <div class="tl-version">${r.version}</div>
      <div class="tl-title">${r.title}</div>
      <div class="tl-desc">${r.desc}</div>
    </div>
  `).join('');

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
        <button class="tab active" data-panel="panel-rings"><span class="dot"></span>生长年轮</button>
        <button class="tab" data-panel="panel-lineage"><span class="dot"></span>影响谱系</button>
      </div>

      <div class="tab-panel active" id="panel-rings">
        <div class="timeline">${timelineHtml}</div>
      </div>

      <div class="tab-panel" id="panel-lineage">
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
    </section>
  `;

  // Tab 切换
  document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById(tab.dataset.panel).classList.add('active');
    });
  });
}

document.addEventListener('DOMContentLoaded', renderDetail);
