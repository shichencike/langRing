/**
 * LangRings 可视化模块（纯 SVG，无外部依赖）
 * - renderRingViz(lang): 同心圆年轮图，每个版本一圈
 * - renderLineageViz(lang): 谱系网络图，中心 + 影响节点
 */

const SVG_NS = 'http://www.w3.org/2000/svg';

function el(tag, attrs, text) {
  const node = document.createElementNS(SVG_NS, tag);
  for (const k in attrs) node.setAttribute(k, attrs[k]);
  if (text != null) node.textContent = text;
  return node;
}

/* ============ 同心圆年轮图 ============ */
function renderRingViz(lang) {
  const wrap = document.getElementById('ring-viz');
  if (!wrap || !lang.rings.length) return;

  const size = 440;
  const viewW = 680; // 右侧留出标签空间
  const cx = size / 2, cy = size / 2;
  const maxR = 190, minR = 34;
  const n = lang.rings.length;
  const step = (maxR - minR) / Math.max(n - 1, 1);
  const svg = el('svg', {
    viewBox: `0 0 ${viewW} ${size}`,
    class: 'ring-svg',
    role: 'img',
    'aria-label': `${lang.name} 年轮图`
  });

  // 最中心的"树心"
  svg.appendChild(el('circle', {
    cx, cy, r: 9, fill: lang.color, opacity: 0.9
  }));
  svg.appendChild(el('circle', {
    cx, cy, r: 18, fill: 'none', stroke: lang.color,
    'stroke-width': 1, opacity: 0.35
  }));

  const rings = lang.rings;
  rings.forEach((r, i) => {
    const radius = minR + step * i;
    // 年轮圈：越向外越淡，最新的高亮
    const isLast = i === rings.length - 1;
    const circle = el('circle', {
      cx, cy, r: radius,
      fill: 'none',
      stroke: lang.color,
      'stroke-width': isLast ? 3 : 1.5,
      opacity: isLast ? 0.95 : 0.5 - i * 0.02,
      class: 'ring-circle',
      'data-index': i
    });
    svg.appendChild(circle);

    // 年份 + 版本标签：沿右侧一条竖线排列，纵向错开，避免与小圆环重叠
    const labelX = cx + maxR + 12;
    const labelY = cy - maxR + 14 + i * ((2 * maxR) / n);
    // 引线：从圆环右端连到标签
    const leader = el('line', {
      x1: cx + radius, y1: cy,
      x2: labelX - 6, y2: labelY - 3,
      stroke: lang.color, 'stroke-width': 1, opacity: 0.3
    });
    svg.appendChild(leader);
    const label = el('text', {
      x: labelX, y: labelY,
      'font-size': 10.5,
      'font-family': 'var(--mono)',
      fill: isLast ? lang.color : 'var(--text-dim)',
      class: 'ring-label',
      'data-index': i
    });
    label.textContent = `${r.year} · ${r.version}`;
    svg.appendChild(label);

    // 交互：悬停/点击高亮对应时间轴节点
    [circle, label].forEach(node => {
      node.addEventListener('mouseenter', () => highlightRing(i, true));
      node.addEventListener('mouseleave', () => highlightRing(i, false));
      node.addEventListener('click', () => focusTimelineItem(i));
    });
  });

  wrap.innerHTML = '';
  wrap.appendChild(svg);
}

function highlightRing(index, on) {
  document.querySelectorAll(`.ring-circle[data-index="${index}"]`).forEach(c => {
    c.setAttribute('stroke-width', on ? 5 : (c.classList.contains('latest') ? 3 : 1.5));
    c.setAttribute('opacity', on ? 1 : '');
    if (!on) c.removeAttribute('opacity');
  });
  const item = document.querySelectorAll('.tl-item')[index];
  if (item) item.classList.toggle('highlight', on);
}

function focusTimelineItem(index) {
  const item = document.querySelectorAll('.tl-item')[index];
  if (item) {
    item.scrollIntoView({ behavior: 'smooth', block: 'center' });
    item.classList.add('highlight');
    setTimeout(() => item.classList.remove('highlight'), 1600);
  }
}

/* ============ 谱系网络图 ============ */
function renderLineageViz(lang) {
  const wrap = document.getElementById('lineage-viz');
  if (!wrap) return;

  const nodes = [];
  const centerId = lang.id;
  // 中心节点
  nodes.push({ id: centerId, name: lang.name, color: lang.color, born: lang.born, center: true });

  // 上游（受谁影响）放左侧，下游（影响了谁）放右侧
  const upstream = (lang.influencedBy || []).map(id => {
    const n = ENTITIES.find(l => l.id === id) || EXTERNAL_NODES[id];
    return n ? { id, name: n.name, color: n.color || 'var(--text-faint)', born: n.born, type: n.type || 'external', side: 'left' } : null;
  }).filter(Boolean);

  const downstream = (lang.influences || []).map(id => {
    const n = ENTITIES.find(l => l.id === id) || EXTERNAL_NODES[id];
    return n ? { id, name: n.name, color: n.color || 'var(--text-faint)', born: n.born, type: n.type || 'external', side: 'right' } : null;
  }).filter(Boolean);

  const width = 900, height = Math.max(420, Math.max(upstream.length, downstream.length) * 90 + 80);
  const svg = el('svg', {
    viewBox: `0 0 ${width} ${height}`,
    class: 'lineage-svg',
    role: 'img',
    'aria-label': `${lang.name} 影响谱系图`
  });

  const cx = width / 2, cy = height / 2;

  function place(list, side) {
    const n = list.length;
    list.forEach((node, i) => {
      const spread = (i - (n - 1) / 2) * Math.min(80, (height - 100) / Math.max(n, 1));
      node.x = side === 'left' ? cx - 300 : cx + 300;
      node.y = cy + spread;
    });
  }
  place(upstream, 'left');
  place(downstream, 'right');

  // 连线
  function line(from, to, color, dashed) {
    const path = el('path', {
      d: `M ${from.x} ${from.y} Q ${(from.x + to.x) / 2} ${(from.y + to.y) / 2} ${to.x} ${to.y}`,
      fill: 'none',
      stroke: color,
      'stroke-width': 1.5,
      opacity: 0.5,
      'marker-end': 'url(#arrow)'
    });
    if (dashed) path.setAttribute('stroke-dasharray', '5 4');
    return path;
  }

  // 箭头定义
  const defs = el('defs');
  const marker = el('marker', {
    id: 'arrow', viewBox: '0 0 10 10', refX: 9, refY: 5,
    markerWidth: 6, markerHeight: 6, orient: 'auto-start-reverse'
  });
  marker.appendChild(el('path', { d: 'M 0 0 L 10 5 L 0 10 z', fill: 'var(--text-dim)' }));
  defs.appendChild(marker);
  svg.appendChild(defs);

  upstream.forEach(n => svg.appendChild(line(n, { x: cx, y: cy }, 'var(--text-dim)', true)));
  downstream.forEach(n => svg.appendChild(line({ x: cx, y: cy }, n, 'var(--text-dim)', false)));

  // 节点
  function drawNode(node, linked) {
    const g = el('g', {
      class: 'lin-node' + (linked ? ' linked' : ''),
      transform: `translate(${node.x}, ${node.y})`
    });
    const isOS = node.type === 'os';
    if (node.center) {
      g.appendChild(el('circle', { r: 34, fill: 'var(--bg)', stroke: node.color, 'stroke-width': 2.5 }));
      g.appendChild(el('circle', { r: 42, fill: 'none', stroke: node.color, 'stroke-width': 1, opacity: 0.3 }));
    } else if (isOS) {
      // 操作系统用圆角矩形，和编程语言的圆形区分
      g.appendChild(el('rect', {
        x: -30, y: -20, width: 60, height: 40, rx: 10,
        fill: 'var(--surface)', stroke: node.color, 'stroke-width': 1.8
      }));
    } else {
      g.appendChild(el('circle', { r: 22, fill: 'var(--surface)', stroke: node.color, 'stroke-width': 1.5 }));
    }
    const label = el('text', {
      x: 0, y: node.center ? 5 : 4,
      'text-anchor': 'middle',
      'font-size': node.center ? 14 : (isOS ? 11 : 12),
      'font-weight': 700,
      fill: node.center ? node.color : 'var(--text)'
    });
    label.textContent = node.name;
    g.appendChild(label);
    if (!node.center) {
      const born = el('text', {
        x: 0, y: isOS ? 33 : 38, 'text-anchor': 'middle',
        'font-size': 10, fill: 'var(--text-faint)', 'font-family': 'var(--mono)'
      });
      born.textContent = node.born;
      g.appendChild(born);
    }
    if (linked) {
      g.style.cursor = 'pointer';
      g.addEventListener('click', () => {
        window.location.href = `detail.html?lang=${node.id}`;
      });
    }
    return g;
  }

  // 中心节点带类型信息
  const centerNode = { ...nodes[0], x: cx, y: cy, type: lang.type || 'language' };
  svg.appendChild(drawNode(centerNode, false));
  upstream.forEach(n => svg.appendChild(drawNode(n, !!ENTITIES.find(l => l.id === n.id))));
  downstream.forEach(n => svg.appendChild(drawNode(n, !!ENTITIES.find(l => l.id === n.id))));

  // 图例
  const legend = el('g', { transform: `translate(20, 26)` });
  legend.appendChild(el('text', { x: 0, y: 0, 'font-size': 11, fill: 'var(--text-faint)' },
    '虚线 ← 受其影响    实线 → 影响于它'));
  legend.appendChild(el('text', { x: 0, y: 17, 'font-size': 10, fill: 'var(--text-faint)' },
    '圆形＝编程语言    圆角方形＝操作系统'));
  svg.appendChild(legend);

  wrap.innerHTML = '';
  wrap.appendChild(svg);
}
