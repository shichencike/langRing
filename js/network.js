/**
 * 全局关系网络图 —— 纯原生 SVG + 自写力导向布局，零第三方依赖。
 * 数据来自 languages/bundle.js（ENTITIES / EXTERNAL_NODES / findEntity）。
 * 谱系边：e.influencedBy 中的每个 id → e，按方向去重。
 */
(function () {
  'use strict';

  const SVG_NS = 'http://www.w3.org/2000/svg';
  const W = 1200, H = 820, CX = W / 2, CY = H / 2;

  const $ = id => document.getElementById(id);
  const svg = $('network-svg');
  const viewport = $('network-viewport');
  const edgesG = $('network-edges');
  const nodesG = $('network-nodes');
  const tip = $('network-tip');
  const statsEl = $('network-stats');
  const filterBar = $('network-filter');
  const searchInput = $('network-search-input');
  const searchClear = $('network-search-clear');
  const resetBtn = $('network-reset');
  if (!svg || !viewport || !edgesG || !nodesG || !tip) return;

  const entities = (typeof ENTITIES !== 'undefined' && Array.isArray(ENTITIES)) ? ENTITIES : [];
  const externals = (typeof EXTERNAL_NODES !== 'undefined' && EXTERNAL_NODES) ? EXTERNAL_NODES : {};
  const lookup = id => (typeof findEntity === 'function')
    ? findEntity(id)
    : entities.find(e => e.id === id);

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function parseYear(v) {
    if (typeof v === 'number') return v;
    const m = String(v == null ? '' : v).match(/\d{3,4}/);
    return m ? parseInt(m[0], 10) : NaN;
  }
  function svgEl(tag, attrs, parent) {
    const el = document.createElementNS(SVG_NS, tag);
    if (attrs) for (const k in attrs) el.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(el);
    return el;
  }

  // ---------------------------------------------------------------- 建图
  const nodes = [];
  const nodeMap = new Map();

  function addNode(id) {
    if (!id) return null;
    if (nodeMap.has(id)) return nodeMap.get(id);
    const e = lookup(id);
    let n;
    if (e) {
      const inN = (e.influencedBy || []).length;
      const outN = (e.influences || []).length;
      const isOS = e.type === 'os';
      const deg = inN + outN;
      n = {
        id, label: e.name || id, zhName: e.zhName || '', born: e.born,
        paradigm: e.paradigm || '', color: e.color || 'var(--accent)',
        type: isOS ? 'os' : 'language', external: false, data: e,
        inData: inN, outData: outN, degree: deg,
        r: 9 + Math.min(24, deg) * 0.32,
        w: 30 + Math.min(24, deg) * 0.55,
        h: 21 + Math.min(24, deg) * 0.22
      };
    } else if (externals[id]) {
      const d = externals[id];
      n = {
        id, label: d.name || id, zhName: '', born: d.born, paradigm: '',
        color: 'var(--text-faint)', type: 'external', external: true, data: d,
        inData: 0, outData: 0, degree: 0, r: 4.6, w: 12, h: 12
      };
    } else {
      return null;
    }
    nodeMap.set(id, n);
    nodes.push(n);
    return n;
  }

  entities.forEach(e => addNode(e.id));

  const edges = [];
  const edgeKeys = new Set();
  const reverseSeen = new Set();
  entities.forEach(e => {
    (e.influencedBy || []).forEach(srcId => {
      const src = addNode(srcId);
      const dst = nodeMap.get(e.id);
      if (!src || !dst || src === dst) return;
      const key = src.id + '\u0000' + dst.id;
      const rev = dst.id + '\u0000' + src.id;
      if (edgeKeys.has(key) || reverseSeen.has(key)) return;
      edgeKeys.add(key);
      reverseSeen.add(rev); // 同一对节点双向出现时只保留一条线，避免重复箭头
      edges.push({
        source: src, target: dst,
        external: src.external || dst.external,
        ideal: (src.external || dst.external) ? 112 : 94
      });
    });
  });

  // 外部节点的度数按实际连线统计（用于节点大小与提示）
  edges.forEach(ed => {
    if (ed.source.external) { ed.source.degree++; ed.source.outData++; }
    if (ed.target.external) { ed.target.degree++; ed.target.inData++; }
  });

  const externalNeighbors = new Set();
  edges.forEach(ed => {
    if (ed.source.external) externalNeighbors.add(ed.target.id);
    if (ed.target.external) externalNeighbors.add(ed.source.id);
  });

  // ---------------------------------------------------------------- 初始布局（按诞生年打底）
  let seed = 1947;
  function rnd() { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }
  const years = nodes.map(n => parseYear(n.born)).filter(y => !isNaN(y));
  const minYear = years.length ? Math.min.apply(null, years) : 1947;
  const maxYear = years.length ? Math.max.apply(null, years) : 2020;
  nodes.forEach(n => {
    const y = parseYear(n.born);
    n.x = isNaN(y) ? CX + (rnd() - 0.5) * 460
      : 70 + ((y - minYear) / (maxYear - minYear || 1)) * (W - 140);
    n.y = CY + (rnd() - 0.5) * 420;
    n.vx = 0; n.vy = 0; n.fixed = false;
  });

  // ---------------------------------------------------------------- 力导向
  let alpha = 1;
  function tick() {
    if (alpha < 0.008) return false;
    const a = alpha;
    // 斥力 + 近距离碰撞
    for (let i = 0; i < nodes.length; i++) {
      const p = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const q = nodes[j];
        let dx = q.x - p.x, dy = q.y - p.y;
        let d2 = dx * dx + dy * dy;
        if (d2 < 0.01) { dx = rnd() - 0.5; dy = rnd() - 0.5; d2 = dx * dx + dy * dy + 0.01; }
        const d = Math.sqrt(d2);
        const minD = (p.r || 10) + (q.r || 10) + (p.type === 'os' || q.type === 'os' ? 16 : 18);
        let f = 7000 / d2;
        if (d < minD) f += (minD - d) * 0.18;
        const fx = dx / d * f, fy = dy / d * f;
        if (!p.fixed) { p.vx -= fx; p.vy -= fy; }
        if (!q.fixed) { q.vx += fx; q.vy += fy; }
      }
    }
    // 弹簧引力
    edges.forEach(ed => {
      const p = ed.source, q = ed.target;
      const dx = q.x - p.x, dy = q.y - p.y;
      const d = Math.sqrt(dx * dx + dy * dy) || 0.01;
      const f = (d - ed.ideal) * 0.014;
      const fx = dx / d * f, fy = dy / d * f;
      if (!p.fixed) { p.vx += fx; p.vy += fy; }
      if (!q.fixed) { q.vx -= fx; q.vy -= fy; }
    });
    // 向心力 + 速度积分
    nodes.forEach(n => {
      if (n.fixed) { n.vx = n.vy = 0; return; }
      n.vx += (CX - n.x) * 0.0018;
      n.vy += (CY - n.y) * 0.0018;
      n.vx *= 0.8; n.vy *= 0.8;
      n.x += n.vx * a; n.y += n.vy * a;
      n.x = Math.max(34, Math.min(W - 34, n.x));
      n.y = Math.max(34, Math.min(H - 34, n.y));
    });
    alpha *= 0.985;
    return true;
  }

  let running = false;
  function frame() {
    const active = tick();
    renderPositions();
    if (active) requestAnimationFrame(frame);
    else running = false;
  }
  function reheat(value) {
    alpha = Math.max(alpha, value || 0.3);
    if (!running) { running = true; requestAnimationFrame(frame); }
  }

  // ---------------------------------------------------------------- 绘制
  edges.forEach(ed => {
    ed.el = svgEl('line', {
      'class': 'network-edge' + (ed.external ? ' network-edge-ext' : ''),
      'marker-end': ed.external ? 'url(#network-arrow-ext)' : 'url(#network-arrow)'
    }, edgesG);
  });

  nodes.forEach(n => {
    const g = svgEl('g', { 'class': 'network-node' + (n.external ? ' network-node-ext' : '') }, nodesG);
    g.setAttribute('data-id', n.id);
    const halo = svgEl('circle', { 'class': 'network-node-halo', cx: 0, cy: 0, r: n.r + 8 }, g);
    let shape;
    if (n.type === 'os') {
      shape = svgEl('rect', {
        'class': 'network-node-shape', x: -n.w / 2, y: -n.h / 2,
        width: n.w, height: n.h, rx: 7, ry: 7
      }, g);
    } else {
      shape = svgEl('circle', { 'class': 'network-node-shape', cx: 0, cy: 0, r: n.r }, g);
    }
    shape.style.fill = n.color;
    const label = svgEl('text', {
      'class': 'network-node-label',
      x: n.type === 'os' ? n.w / 2 + 8 : n.r + 7,
      y: 4
    }, g);
    label.textContent = n.label;

    n.el = g; n.shape = shape; n.halo = halo;
    g.addEventListener('pointerenter', ev => { if (n.visible !== false) hoverNode(n, ev); });
    g.addEventListener('pointermove', ev => moveTip(ev));
    g.addEventListener('pointerleave', clearHover);
    g.addEventListener('pointerdown', ev => startNodeDrag(ev, n));
  });

  function boundaryDist(n, ux, uy) {
    if (n.type === 'os') {
      const tx = Math.abs(ux) > 1e-6 ? (n.w / 2 + 2) / Math.abs(ux) : Infinity;
      const ty = Math.abs(uy) > 1e-6 ? (n.h / 2 + 2) / Math.abs(uy) : Infinity;
      return Math.min(tx, ty);
    }
    return n.r + 2;
  }

  function renderPositions() {
    nodes.forEach(n => n.el.setAttribute('transform', 'translate(' + n.x + ',' + n.y + ')'));
    edges.forEach(ed => {
      const p = ed.source, q = ed.target;
      const dx = q.x - p.x, dy = q.y - p.y;
      const d = Math.sqrt(dx * dx + dy * dy) || 1;
      const ux = dx / d, uy = dy / d;
      const s = boundaryDist(p, ux, uy);
      const t = boundaryDist(q, -ux, -uy);
      ed.el.setAttribute('x1', (p.x + ux * s).toFixed(2));
      ed.el.setAttribute('y1', (p.y + uy * s).toFixed(2));
      ed.el.setAttribute('x2', (q.x - ux * t).toFixed(2));
      ed.el.setAttribute('y2', (q.y - uy * t).toFixed(2));
    });
  }

  // 先离线迭代到基本稳定，再显示，避免初次打开时满屏乱飞
  for (let i = 0; i < 320; i++) tick();
  alpha = 0.02;
  renderPositions();

  // ---------------------------------------------------------------- 视图变换
  const view = { x: 0, y: 0, k: 1 };
  function applyView() {
    viewport.setAttribute('transform',
      'translate(' + view.x + ',' + view.y + ') scale(' + view.k + ')');
  }
  function toUser(ev) {
    const p = svg.createSVGPoint();
    p.x = ev.clientX; p.y = ev.clientY;
    const m = svg.getScreenCTM();
    return m ? p.matrixTransform(m.inverse()) : { x: ev.clientX, y: ev.clientY };
  }
  function toWorld(ev) {
    const u = toUser(ev);
    return { x: (u.x - view.x) / view.k, y: (u.y - view.y) / view.k };
  }
  function focusNode(n) {
    view.k = Math.max(view.k, 1.25);
    view.x = CX - n.x * view.k;
    view.y = CY - n.y * view.k;
    applyView();
  }

  // ---------------------------------------------------------------- 悬停高亮 / 浮层
  let hovered = null;
  let tipVisible = false;

  function applyHighlight() {
    if (hovered) {
      const nset = new Set([hovered.id]);
      const eset = new Set();
      edges.forEach(ed => {
        if (ed.source === hovered || ed.target === hovered) {
          nset.add(ed.source.id); nset.add(ed.target.id); eset.add(ed);
        }
      });
      nodes.forEach(n => {
        const on = nset.has(n.id);
        n.el.classList.toggle('network-dim', !on && !n.match);
        n.el.classList.toggle('network-hl', on);
      });
      edges.forEach(ed => {
        const on = eset.has(ed);
        ed.el.classList.toggle('network-hl', on);
        ed.el.classList.toggle('network-dim', !on);
        ed.el.setAttribute('marker-end',
          on ? 'url(#network-arrow-hl)' : (ed.external ? 'url(#network-arrow-ext)' : 'url(#network-arrow)'));
      });
    } else {
      nodes.forEach(n => {
        n.el.classList.remove('network-dim');
        n.el.classList.remove('network-hl');
      });
      edges.forEach(ed => {
        ed.el.classList.remove('network-hl', 'network-dim');
        ed.el.setAttribute('marker-end',
          ed.external ? 'url(#network-arrow-ext)' : 'url(#network-arrow)');
      });
    }
  }

  function tipHtml(n) {
    if (n.external) {
      return '<div class="network-tip-title">' + esc(n.label) +
        '<span class="network-tip-tag">外部节点</span></div>' +
        '<div class="network-tip-row">诞生：<b>' + esc(n.born) + '</b></div>' +
        '<div class="network-tip-row">关联影响：<b>' + n.degree + '</b> 条</div>' +
        '<div class="network-tip-row">谱系中未单独建卡</div>';
    }
    return '<div class="network-tip-title">' + esc(n.label) +
      '<span class="network-tip-zh">' + esc(n.zhName) + '</span></div>' +
      '<div class="network-tip-row">诞生：<b>' + esc(n.born) + '</b> · ' +
      (n.type === 'os' ? '操作系统' : '编程语言') + '</div>' +
      '<div class="network-tip-row">范式：' + esc(n.paradigm || '—') + '</div>' +
      '<div class="network-tip-row">影响关系：被影响 <b>' + n.inData +
      '</b> · 影响 <b>' + n.outData + '</b> · 共 <b>' + n.degree + '</b></div>';
  }

  function showTip(n, ev) {
    tip.innerHTML = tipHtml(n);
    tip.classList.add('network-visible');
    tipVisible = true;
    moveTip(ev);
  }
  function hideTip() {
    tipVisible = false;
    tip.classList.remove('network-visible');
  }
  function moveTip(ev) {
    if (!tipVisible) return;
    const pad = 16;
    const w = tip.offsetWidth || 240, h = tip.offsetHeight || 96;
    let x = ev.clientX + pad, y = ev.clientY + pad;
    if (x + w > window.innerWidth - 8) x = ev.clientX - w - pad;
    if (y + h > window.innerHeight - 8) y = ev.clientY - h - pad;
    tip.style.left = x + 'px';
    tip.style.top = y + 'px';
  }
  function hoverNode(n, ev) {
    hovered = n;
    applyHighlight();
    showTip(n, ev);
  }
  function clearHover() {
    if (!hovered) return;
    hovered = null;
    applyHighlight();
    hideTip();
  }

  // ---------------------------------------------------------------- 拖拽 / 缩放 / 平移
  const pointers = new Map();
  const dragPointers = new Map();
  let dragNode = null, dragOffset = { x: 0, y: 0 };
  let dragStart = null, dragMoved = false;
  let panStart = null, pinchStart = null;

  function pinchInfo() {
    const pts = Array.from(pointers.values());
    const dx = pts[1].x - pts[0].x, dy = pts[1].y - pts[0].y;
    return { dist: Math.sqrt(dx * dx + dy * dy) || 1, cx: (pts[0].x + pts[1].x) / 2, cy: (pts[0].y + pts[1].y) / 2 };
  }
  function beginPinch() {
    const p = pinchInfo();
    const u = toUser({ clientX: p.cx, clientY: p.cy });
    pinchStart = { dist: p.dist, k: view.k, wx: (u.x - view.x) / view.k, wy: (u.y - view.y) / view.k };
  }

  function startNodeDrag(ev, n) {
    if (n.visible === false) return;
    ev.stopPropagation();
    ev.preventDefault();
    clearHover();
    dragNode = n;
    n.fixed = true;
    const w = toWorld(ev);
    dragOffset = { x: n.x - w.x, y: n.y - w.y };
    dragStart = { x: ev.clientX, y: ev.clientY };
    dragMoved = false;
    dragPointers.set(ev.pointerId, n);
    n.el.classList.add('network-dragging-node');
    if (n.el.setPointerCapture) n.el.setPointerCapture(ev.pointerId);
  }

  function onPointerMove(ev) {
    if (dragNode && dragPointers.has(ev.pointerId)) {
      const w = toWorld(ev);
      dragNode.x = w.x + dragOffset.x;
      dragNode.y = w.y + dragOffset.y;
      renderPositions();
      if (!dragMoved && dragStart &&
          Math.hypot(ev.clientX - dragStart.x, ev.clientY - dragStart.y) > 6) dragMoved = true;
      return;
    }
    if (!pointers.has(ev.pointerId)) return;
    pointers.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
    if (pointers.size >= 2 && pinchStart) {
      const p = pinchInfo();
      const k2 = Math.max(0.45, Math.min(3.2, pinchStart.k * p.dist / pinchStart.dist));
      const u = toUser({ clientX: p.cx, clientY: p.cy });
      view.k = k2;
      view.x = u.x - pinchStart.wx * k2;
      view.y = u.y - pinchStart.wy * k2;
      applyView();
      return;
    }
    if (panStart) {
      const u = toUser(ev);
      view.x = panStart.x + (u.x - panStart.u.x);
      view.y = panStart.y + (u.y - panStart.u.y);
      applyView();
    }
  }

  function onPointerUp(ev) {
    if (dragNode && dragPointers.has(ev.pointerId)) {
      const n = dragNode;
      n.fixed = false;
      n.el.classList.remove('network-dragging-node');
      dragPointers.delete(ev.pointerId);
      dragNode = null;
      reheat(0.22);
      if (!dragMoved) activateNode(n);
    }
    if (pointers.has(ev.pointerId)) pointers.delete(ev.pointerId);
    if (pointers.size < 2) pinchStart = null;
    if (pointers.size === 0) {
      panStart = null;
      svg.classList.remove('network-dragging');
    }
    dragStart = null;
  }

  function activateNode(n) {
    if (n.external) {
      // 外部节点没有档案卡：只做短暂高亮并居中
      n.el.classList.add('network-match');
      setTimeout(() => { if (!n.match) n.el.classList.remove('network-match'); }, 1400);
      focusNode(n);
      return;
    }
    window.location.href = 'detail.html?lang=' + encodeURIComponent(n.id);
  }

  svg.addEventListener('pointerdown', ev => {
    if (ev.target.closest && ev.target.closest('.network-node')) return;
    svg.setPointerCapture(ev.pointerId);
    pointers.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
    if (pointers.size === 1) {
      panStart = { u: toUser(ev), x: view.x, y: view.y };
      svg.classList.add('network-dragging');
      clearHover();
    } else if (pointers.size === 2) {
      panStart = null;
      beginPinch();
    }
  });
  svg.addEventListener('pointermove', onPointerMove);
  svg.addEventListener('pointerup', onPointerUp);
  svg.addEventListener('pointercancel', onPointerUp);
  svg.addEventListener('wheel', ev => {
    ev.preventDefault();
    const u = toUser(ev);
    const wx = (u.x - view.x) / view.k, wy = (u.y - view.y) / view.k;
    const k2 = Math.max(0.45, Math.min(3.2, view.k * Math.pow(0.9985, ev.deltaY)));
    view.x = u.x - wx * k2;
    view.y = u.y - wy * k2;
    view.k = k2;
    applyView();
  }, { passive: false });

  // ---------------------------------------------------------------- 筛选 / 搜索 / 统计
  let filter = 'all';
  let searchMatches = [];

  function isVisible(n) {
    switch (filter) {
      case 'language': return n.type === 'language';
      case 'os': return n.type === 'os';
      case 'external': return n.external || externalNeighbors.has(n.id);
      default: return true;
    }
  }
  function updateStats() {
    const shownNodes = nodes.filter(n => n.visible);
    const shownEdges = edges.filter(ed => ed.visible);
    const total = nodes.length, totalEdges = edges.length;
    statsEl.textContent = (shownNodes.length === total
      ? total + ' 个节点 · ' + totalEdges + ' 条影响关系'
      : '显示 ' + shownNodes.length + ' / ' + total + ' 个节点 · ' + shownEdges.length + ' / ' + totalEdges + ' 条关系');
  }
  function applyFilter() {
    nodes.forEach(n => {
      n.visible = isVisible(n);
      n.el.style.display = n.visible ? '' : 'none';
    });
    edges.forEach(ed => {
      ed.visible = ed.source.visible && ed.target.visible;
      ed.el.style.display = ed.visible ? '' : 'none';
    });
    clearHover();
    applySearch();
    updateStats();
  }
  function applySearch() {
    const q = searchInput.value.trim().toLowerCase();
    searchMatches = [];
    nodes.forEach(n => {
      const hit = !!q && n.visible &&
        (n.id.toLowerCase().indexOf(q) >= 0 ||
         n.label.toLowerCase().indexOf(q) >= 0 ||
         (n.zhName || '').indexOf(q) >= 0);
      n.match = hit;
      n.el.classList.toggle('network-match', hit);
      if (hit) searchMatches.push(n);
    });
    if (searchMatches.length) focusNode(searchMatches[0]);
    applyHighlight();
  }

  if (filterBar) {
    filterBar.addEventListener('click', ev => {
      const btn = ev.target.closest('[data-filter]');
      if (!btn) return;
      filter = btn.getAttribute('data-filter');
      filterBar.querySelectorAll('[data-filter]').forEach(b => b.classList.toggle('active', b === btn));
      applyFilter();
    });
  }
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      if (searchClear) searchClear.classList.toggle('visible', !!searchInput.value);
      applySearch();
    });
  }
  if (searchClear) {
    searchClear.addEventListener('click', () => {
      searchInput.value = '';
      searchClear.classList.remove('visible');
      applySearch();
      searchInput.focus();
    });
  }
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      view.x = 0; view.y = 0; view.k = 1;
      applyView();
      searchInput.value = '';
      if (searchClear) searchClear.classList.remove('visible');
      if (filterBar) {
        filter = 'all';
        filterBar.querySelectorAll('[data-filter]').forEach(b =>
          b.classList.toggle('active', b.getAttribute('data-filter') === 'all'));
      }
      clearHover();
      applyFilter();
    });
  }

  applyFilter();
})();
