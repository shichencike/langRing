/**
 * 全局时间轴总览视图（纯原生 SVG，零依赖）
 * 把所有实体按其诞生年份铺在一条横向时间轴上，点击节点跳转到对应档案。
 * 支持与首页的类型筛选 / 搜索联动：只展示当前命中的实体。
 */

/** 把 born / year 解析为用于定位的年份数值（"1970s" → 1970） */
function parseYear(v) {
  if (typeof v === 'number') return v;
  const m = String(v).match(/\d{3,4}/);
  return m ? parseInt(m[0], 10) : NaN;
}

function timelineSvg(list) {
  if (!list.length) return '';
  const years = list.map(e => parseYear(e.born)).filter(n => !isNaN(n));
  const minY = Math.min(...years);
  const maxY = Math.max(...years);
  const start = Math.floor(minY / 10) * 10 - 5;
  const end = Math.ceil(maxY / 10) * 10 + 5;

  const W = 1200;
  const padL = 46, padR = 24;
  const innerW = W - padL - padR;
  const x = y => padL + ((y - start) / (end - start)) * innerW;

  const isOS = e => e.type === 'os';
  const n = list.length;
  const firstTop = 70;
  const rowH = Math.min(46, Math.max(28, 520 / n));
  const H = firstTop + n * rowH + 40;

  let parts = [];
  parts.push(`<svg class="timeline-svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMinYMin meet" role="img" aria-label="实体诞生时间轴">`);

  // 年份刻度
  for (let y = Math.ceil(start / 10) * 10; y <= end; y += 10) {
    const gx = x(y);
    parts.push(`<line x1="${gx}" y1="${firstTop - 24}" x2="${gx}" y2="${H - 22}" stroke="#2a2f3a" stroke-width="1" stroke-dasharray="2 4"/>`);
    parts.push(`<text x="${gx}" y="${firstTop - 32}" fill="#626978" font-size="11" text-anchor="middle" font-family="var(--mono)">${y}</text>`);
  }

  // 主轴
  parts.push(`<line x1="${padL}" y1="${firstTop - 12}" x2="${W - padR}" y2="${firstTop - 12}" stroke="#3a4150" stroke-width="2"/>`);

  // 每个实体一行
  list.forEach((e, i) => {
    const born = parseYear(e.born);
    const bx = x(born);
    const cy = firstTop + i * rowH + rowH / 2;
    const color = e.color || '#d4a373';
    const pts = [];
    // 年轮节点（只画可解析的年份）
    (e.rings || []).forEach(r => {
      const ry = parseYear(r.year);
      if (!isNaN(ry)) pts.push({ y: ry, title: r.version || r.title, desc: r.title });
    });
    pts.push({ y: born, title: '诞生', desc: e.zhName });

    // 生命线：从诞生年延伸到最后一个年轮节点
    const lastY = pts.reduce((m, p) => Math.max(m, p.y), born);
    const ex = x(lastY);
    parts.push(`<line x1="${bx}" y1="${cy}" x2="${ex}" y2="${cy}" stroke="${color}" stroke-width="3" opacity="0.32" stroke-linecap="round"/>`);

    // 左侧名称
    parts.push(`<text x="${padL - 8}" y="${cy + 4}" fill="#9aa0ad" font-size="11.5" text-anchor="end" font-family="var(--font)">${esc(e.name)}</text>`);

    // 诞生节点（语言=圆，系统=方）
    const node = isOS(e)
      ? `<rect x="${bx - 6}" y="${cy - 6}" width="12" height="12" rx="2" fill="${color}" stroke="#0d0f14" stroke-width="2"/>`
      : `<circle cx="${bx}" cy="${cy}" r="6.5" fill="${color}" stroke="#0d0f14" stroke-width="2"/>`;
    parts.push(`<a href="detail.html?lang=${e.id}" class="tl-node" data-tip="${esc(e.name + ' · ' + e.zhName + ' · 诞生于 ' + e.born)}">${node}</a>`);

    // 年轮节点（小圆点，悬停显示）
    pts.filter(p => p.y !== born).forEach((p, k) => {
      const px = x(p.y);
      parts.push(`<circle class="tl-ring" cx="${px}" cy="${cy}" r="3.4" fill="#0d0f14" stroke="${color}" stroke-width="1.8" data-tip="${esc(e.name + ' · ' + p.y + ' · ' + p.title + '：' + p.desc)}"/>`);
    });

    // 末尾年份标注
    parts.push(`<text x="${ex + 10}" y="${cy + 4}" fill="${color}" font-size="10.5" font-family="var(--mono)" opacity="0.75">${lastY}</text>`);
  });

  parts.push('</svg>');
  return parts.join('');
}

function esc(s) {
  return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

let activeDecade = null; // 当前选中的年代（如 1950），null=全部

/** 渲染时间轴视图（复用首页的筛选结果） */
function renderTimeline(list) {
  const svgMount = document.getElementById('timeline-svg');
  const countEl = document.getElementById('timeline-count');
  const bar = document.getElementById('decade-bar');
  if (!svgMount) return;

  // 统计每个十年诞生的实体数
  const buckets = {};
  list.forEach(e => {
    const y = parseYear(e.born);
    if (!isNaN(y)) {
      const d = Math.floor(y / 10) * 10;
      buckets[d] = (buckets[d] || 0) + 1;
    }
  });
  const decades = Object.keys(buckets).map(Number).sort((a, b) => a - b);

  // 若当前选中的年代已无实体，重置为全部
  if (activeDecade !== null && !buckets[activeDecade]) activeDecade = null;

  // 渲染年代筛选按钮
  if (bar) {
    let html = `<button class="decade-btn ${activeDecade === null ? 'active' : ''}" data-decade="">全部 <span>${list.length}</span></button>`;
    decades.forEach(d => {
      html += `<button class="decade-btn ${activeDecade === d ? 'active' : ''}" data-decade="${d}">${d}s <span>${buckets[d]}</span></button>`;
    });
    bar.innerHTML = html;
    bar.querySelectorAll('.decade-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const v = btn.dataset.decade;
        activeDecade = v === '' ? null : parseInt(v, 10);
        renderTimeline(list); // 重绘会按新的 activeDecade 重建按钮与 active 状态
      });
    });
  }

  const shown = activeDecade === null ? list : list.filter(e => {
    const y = parseYear(e.born);
    return !isNaN(y) && Math.floor(y / 10) * 10 === activeDecade;
  });
  const sorted = [...shown].sort((a, b) => (parseYear(a.born) || 0) - (parseYear(b.born) || 0));
  svgMount.innerHTML = timelineSvg(sorted) || '<div class="tl-empty">该年代没有匹配的实体</div>';
  if (countEl) {
    const extra = activeDecade !== null ? ` · 筛选 ${activeDecade}s` : '';
    countEl.textContent = `${sorted.length} 个实体 · 1947 — 至今${extra}`;
  }
  bindTimelineTips(svgMount);
}

/** 悬停提示：跟随鼠标显示 data-tip */
function bindTimelineTips(mount) {
  const tip = document.getElementById('timeline-tip');
  if (!tip) return;
  mount.querySelectorAll('[data-tip]').forEach(el => {
    el.addEventListener('mouseenter', ev => {
      tip.textContent = el.getAttribute('data-tip');
      tip.classList.add('visible');
      positionTip(ev, tip);
    });
    el.addEventListener('mousemove', ev => positionTip(ev, tip));
    el.addEventListener('mouseleave', () => tip.classList.remove('visible'));
  });
}

function positionTip(ev, tip) {
  const pad = 14;
  let left = ev.clientX + pad;
  let top = ev.clientY + pad;
  const w = tip.offsetWidth || 220;
  if (left + w > window.innerWidth - 8) left = ev.clientX - w - pad;
  tip.style.left = left + 'px';
  tip.style.top = top + 'px';
}
