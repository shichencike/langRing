/**
 * 语言并排对比：选择 2–4 个实体，按维度逐项对照并高亮差异。
 * 深链格式：compare.html?a=c&b=cpp&c=rust&d=go
 * 纯原生实现，无任何第三方依赖。
 */
(function () {
  'use strict';

  var MAX = 4;
  var SLOT_KEYS = ['a', 'b', 'c', 'd'];
  var selected = [];   // 已选实体对象，顺序即列顺序
  var keyword = '';

  /** 文本转义，防止实体数据中的特殊字符破坏结构 */
  function esc(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /** 谱系节点的显示名：优先实体库，其次 bundle 的外部谱系节点 */
  function nodeName(id) {
    var entity = findEntity(id);
    if (entity) return entity.name;
    if (typeof EXTERNAL_NODES !== 'undefined' && EXTERNAL_NODES[id]) return EXTERNAL_NODES[id].name;
    return id;
  }

  function ringCount(e) {
    return Array.isArray(e.rings) ? e.rings.length : 0;
  }

  function chapterCount(e) {
    if (!Array.isArray(e.tutorials)) return 0;
    return e.tutorials.reduce(function (sum, t) {
      return sum + (Array.isArray(t.chapters) ? t.chapters.length : 0);
    }, 0);
  }

  function latestRing(e) {
    if (!Array.isArray(e.rings) || !e.rings.length) return '—';
    var last = e.rings[e.rings.length - 1];
    return [last.version, last.year].filter(function (v) { return v != null && v !== ''; }).join(' · ') || '—';
  }

  function bornText(e) {
    if (e.born == null || e.born === '') return '—';
    return typeof e.born === 'number' ? e.born + ' 年' : String(e.born);
  }

  function lineageIds(e, key) {
    return Array.isArray(e[key]) ? e[key] : [];
  }

  function lineageValue(key) {
    return function (e) {
      var ids = lineageIds(e, key);
      if (!ids.length) return '—';
      return ids.length + ' 位：' + ids.map(nodeName).join('、');
    };
  }

  function lineageCell(key) {
    return function (e) {
      var ids = lineageIds(e, key);
      if (!ids.length) return '<span class="compare-none">—</span>';
      return '<span class="compare-lineage-count">' + ids.length + ' 位</span><br>' +
        ids.map(function (id) {
          return '<span class="compare-pill">' + esc(nodeName(id)) + '</span>';
        }).join('');
    };
  }

  /** 对比维度：value 用于判定差异，cell 用于渲染单元格 */
  var DIMS = [
    { label: '诞生年份', value: bornText },
    { label: '中文名', value: function (e) { return e.zhName || '—'; } },
    { label: '创造者 / 机构', value: function (e) { return e.creator || '—'; } },
    { label: '编程范式', value: function (e) { return e.paradigm || '—'; } },
    { label: '一句话定位', value: function (e) { return e.tagline || '—'; } },
    { label: '年轮节点数', value: function (e) { return ringCount(e) + ' 个'; } },
    { label: '课程章节总数', value: function (e) { return chapterCount(e) + ' 章'; } },
    { label: '受谁影响', value: lineageValue('influencedBy'), cell: lineageCell('influencedBy') },
    { label: '影响了谁', value: lineageValue('influences'), cell: lineageCell('influences') },
    { label: '最新年轮版本', value: latestRing }
  ];

  function has(id) {
    return selected.some(function (e) { return e.id === id; });
  }

  /** 从 URL 读取深链；无有效项时回退到默认的 C 与 C++ */
  function loadFromUrl() {
    var params = new URLSearchParams(window.location.search);
    var ids = [];
    SLOT_KEYS.forEach(function (key) {
      var id = params.get(key);
      if (!id || ids.indexOf(id) !== -1 || ids.length >= MAX) return;
      if (findEntity(id)) ids.push(id);
    });
    if (!ids.length) ids = ['c', 'cpp'];
    selected = ids.map(function (id) { return findEntity(id); }).filter(Boolean);
  }

  /** 选择变化后同步 URL，便于复制分享 */
  function syncUrl() {
    var url = new URL(window.location.href);
    SLOT_KEYS.forEach(function (key) { url.searchParams.delete(key); });
    selected.forEach(function (e, i) { url.searchParams.set(SLOT_KEYS[i], e.id); });
    history.replaceState(null, '', url.toString());
  }

  function renderChosen() {
    var host = document.getElementById('compare-chosen');
    var count = document.getElementById('compare-count');
    var hint = document.getElementById('compare-hint');
    var swap = document.getElementById('compare-swap');
    var clear = document.getElementById('compare-clear');

    if (count) count.textContent = '已选 ' + selected.length + ' / ' + MAX + ' 项';
    if (hint) hint.textContent = selected.length >= MAX ? '已达上限，先移除一项再添加' : '';
    if (swap) swap.disabled = selected.length < 2;
    if (clear) clear.disabled = selected.length === 0;

    if (!host) return;
    if (!selected.length) {
      host.innerHTML = '<span class="compare-chosen-empty">尚未选择，先添加至少一项开始对比</span>';
      return;
    }
    host.innerHTML = selected.map(function (e) {
      return '<button type="button" class="compare-chip" data-remove-id="' + esc(e.id) +
        '" title="移除 ' + esc(e.name) + '" aria-label="移除 ' + esc(e.name) + '">' +
        '<span class="compare-color-dot" style="--compare-color:' + esc(e.color || 'var(--accent)') + '"></span>' +
        '<span class="compare-chip-name">' + esc(e.name) + '</span>' +
        '<span class="compare-chip-x" aria-hidden="true">×</span></button>';
    }).join('');
  }

  function renderResults() {
    var host = document.getElementById('compare-results');
    if (!host) return;
    var q = keyword.trim().toLowerCase();
    var full = selected.length >= MAX;
    var list = ENTITIES.filter(function (e) {
      if (!q) return true;
      var haystack = [e.name, e.zhName, e.tagline, e.paradigm, e.creator, String(e.born)]
        .filter(Boolean).join(' ').toLowerCase();
      return haystack.indexOf(q) !== -1;
    });

    if (!list.length) {
      host.innerHTML = '<div class="compare-no-result">没有匹配的实体，换个关键词试试</div>';
      return;
    }

    host.innerHTML = list.map(function (e) {
      var picked = has(e.id);
      var disabled = full && !picked;
      return '<button type="button" class="compare-option' + (picked ? ' is-selected' : '') +
        '" data-add-id="' + esc(e.id) + '"' + (disabled ? ' disabled' : '') +
        ' aria-pressed="' + picked + '">' +
        '<span class="compare-color-dot" style="--compare-color:' + esc(e.color || 'var(--accent)') + '"></span>' +
        '<span class="compare-option-text">' +
          '<span class="compare-option-name">' + esc(e.name) + '</span>' +
          '<span class="compare-option-sub">' + esc(e.zhName || e.creator || '') + '</span>' +
        '</span>' +
        '<span class="compare-option-mark" aria-hidden="true">' + (picked ? '×' : '+') + '</span>' +
      '</button>';
    }).join('');
  }

  function renderTable() {
    var host = document.getElementById('compare-table');
    var diffCountEl = document.getElementById('compare-diff-count');
    if (!host) return;

    if (!selected.length) {
      host.innerHTML = '<div class="compare-empty"><div class="compare-empty-icon">◎</div>' +
        '<div>还没有对比项</div><div class="compare-empty-sub">在上方搜索并点选语言，即可生成对比表格</div></div>';
      if (diffCountEl) diffCountEl.textContent = '';
      return;
    }

    var minWidth = Math.max(620, 190 + selected.length * 210);
    var html = '<table class="compare-table" style="min-width:' + minWidth + 'px">' +
      '<thead><tr><th class="compare-dim-head" scope="col">对比维度<span class="compare-dim-head-sub">' +
      selected.length + ' 项</span></th>';

    selected.forEach(function (e) {
      html += '<th class="compare-entity-head" scope="col">' +
        '<span class="compare-color-dot compare-dot-large" style="--compare-color:' + esc(e.color || 'var(--accent)') + '"></span>' +
        '<button type="button" class="compare-remove" data-remove-id="' + esc(e.id) +
        '" title="移除 ' + esc(e.name) + '" aria-label="移除 ' + esc(e.name) + '">×</button>' +
        '<div class="compare-entity-title">' + esc(e.name) + '</div>' +
        '<div class="compare-entity-sub">' + esc(e.zhName || '') + '</div>' +
        '<a class="compare-detail-link" href="detail.html?lang=' + encodeURIComponent(e.id) + '">查看详情 →</a>' +
      '</th>';
    });
    html += '</tr></thead><tbody>';

    var diffCount = 0;
    DIMS.forEach(function (dim) {
      var values = selected.map(dim.value);
      var diff = values.some(function (v) { return v !== values[0]; });
      if (diff) diffCount++;
      html += '<tr class="compare-row' + (diff ? ' is-diff' : '') + '">' +
        '<th class="compare-dim-label" scope="row"><span class="compare-dim-text">' + dim.label + '</span>' +
        (diff ? '<span class="compare-diff-flag">有差异</span>' : '') + '</th>';
      selected.forEach(function (e) {
        html += '<td class="compare-cell">' + (dim.cell ? dim.cell(e) : esc(dim.value(e))) + '</td>';
      });
      html += '</tr>';
    });
    html += '</tbody></table>';

    host.innerHTML = html;
    if (diffCountEl) diffCountEl.textContent = diffCount + ' / ' + DIMS.length + ' 个维度存在差异';
  }

  function renderAll() {
    renderChosen();
    renderResults();
    renderTable();
    syncUrl();
  }

  function toggle(id) {
    var index = selected.findIndex(function (e) { return e.id === id; });
    if (index !== -1) {
      selected.splice(index, 1);
    } else if (selected.length < MAX) {
      var entity = findEntity(id);
      if (entity) selected.push(entity);
    }
    renderAll();
  }

  function copyLink() {
    var btn = document.getElementById('compare-copy');
    if (!btn) return;
    var original = '复制对比链接';
    var flash = function (text) {
      btn.textContent = text;
      setTimeout(function () { btn.textContent = original; }, 1800);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(window.location.href).then(
        function () { flash('链接已复制'); },
        function () { flash('请手动复制地址栏链接'); }
      );
    } else {
      flash('请手动复制地址栏链接');
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    loadFromUrl();

    var search = document.getElementById('compare-search');
    if (search) {
      search.addEventListener('input', function () {
        keyword = search.value;
        renderResults();
      });
    }

    var results = document.getElementById('compare-results');
    if (results) {
      results.addEventListener('click', function (ev) {
        var btn = ev.target.closest('[data-add-id]');
        if (btn && !btn.disabled) toggle(btn.getAttribute('data-add-id'));
      });
    }

    var chosen = document.getElementById('compare-chosen');
    if (chosen) {
      chosen.addEventListener('click', function (ev) {
        var btn = ev.target.closest('[data-remove-id]');
        if (btn) toggle(btn.getAttribute('data-remove-id'));
      });
    }

    var table = document.getElementById('compare-table');
    if (table) {
      table.addEventListener('click', function (ev) {
        var btn = ev.target.closest('[data-remove-id]');
        if (btn) toggle(btn.getAttribute('data-remove-id'));
      });
    }

    var swap = document.getElementById('compare-swap');
    if (swap) {
      swap.addEventListener('click', function () {
        if (selected.length < 2) return;
        var first = selected[0];
        selected[0] = selected[1];
        selected[1] = first;
        renderAll();
      });
    }

    var clear = document.getElementById('compare-clear');
    if (clear) {
      clear.addEventListener('click', function () {
        selected = [];
        renderAll();
      });
    }

    var copy = document.getElementById('compare-copy');
    if (copy) copy.addEventListener('click', copyLink);

    renderAll();
  });
})();
