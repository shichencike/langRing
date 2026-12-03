/* LangRings · 课程内容全文搜索
 * 依赖：languages/bundle.js 提供的全局 ENTITIES
 * 纯原生 JS，无第三方依赖。
 */
(function () {
  'use strict';

  var ENTITIES = window.ENTITIES;
  if (!Array.isArray(ENTITIES)) return;

  var FIELD_DEFS = [
    { key: 'title', label: '章节标题' },
    { key: 'body', label: '正文' },
    { key: 'code', label: '代码' },
    { key: 'codeCaption', label: '代码说明' },
    { key: 'keyPoints', label: '要点' },
    { key: 'note', label: '注解' }
  ];

  var SNIPPET_RADIUS = 40;
  var MAX_SNIPPETS = 3;

  var input = document.getElementById('search-q');
  var clearBtn = document.getElementById('search-clear');
  var filterBox = document.getElementById('search-filters');
  var countBar = document.getElementById('search-countbar');
  var resultsBox = document.getElementById('search-results');
  if (!input || !resultsBox) return;

  /* ---------- 工具函数 ---------- */

  function escapeHtml(str) {
    return String(str).replace(/[&<>]/g, function (c) {
      if (c === '&') return '&amp;';
      if (c === '<') return '&lt;';
      return '&gt;';
    });
  }

  function escapeRegex(str) {
    return String(str).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  /** 先拆分原文再逐段转义，确保关键词高亮不会引入 XSS。 */
  function highlight(text, tokens) {
    var raw = String(text);
    if (!tokens.length) return escapeHtml(raw);
    var ordered = tokens.slice().sort(function (a, b) { return b.length - a.length; });
    var re = new RegExp('(' + ordered.map(escapeRegex).join('|') + ')', 'gi');
    var out = '';
    var last = 0;
    var m;
    while ((m = re.exec(raw)) !== null) {
      if (m.index > last) out += escapeHtml(raw.slice(last, m.index));
      out += '<mark>' + escapeHtml(m[0]) + '</mark>';
      last = m.index + m[0].length;
      if (m[0].length === 0) re.lastIndex += 1;
    }
    out += escapeHtml(raw.slice(last));
    return out;
  }

  /** 取最早命中处前后约 40 字，并高亮片段内所有关键词。 */
  function makeSnippet(text, tokens) {
    var lower = text.toLowerCase();
    var best = -1;
    tokens.forEach(function (t) {
      var i = lower.indexOf(t);
      if (i !== -1 && (best === -1 || i < best)) best = i;
    });
    if (best === -1) return '';

    var hitLen = 0;
    tokens.forEach(function (t) {
      if (lower.substr(best, t.length) === t && t.length > hitLen) hitLen = t.length;
    });
    var start = Math.max(0, best - SNIPPET_RADIUS);
    var end = Math.min(text.length, best + hitLen + SNIPPET_RADIUS);
    var prefix = start > 0 ? '…' : '';
    var suffix = end < text.length ? '…' : '';
    return prefix + highlight(text.slice(start, end), tokens) + suffix;
  }

  function countIn(text, token) {
    var lower = text.toLowerCase();
    var needle = token.toLowerCase();
    var n = 0;
    var from = 0;
    var pos;
    while ((pos = lower.indexOf(needle, from)) !== -1) {
      n += 1;
      from = pos + needle.length;
    }
    return n;
  }

  /* ---------- 建立章节索引（与详情页的课程结构保持一致） ---------- */

  var index = [];
  ENTITIES.forEach(function (entity) {
    var tutorials = Array.isArray(entity.tutorials) ? entity.tutorials : [];
    if (!tutorials.length) return;
    // 详情页以第一个含 chapters 的教程作为课程，章节序号按该课程计算。
    var course = null;
    for (var i = 0; i < tutorials.length; i++) {
      if (tutorials[i] && Array.isArray(tutorials[i].chapters) && tutorials[i].chapters.length) {
        course = tutorials[i];
        break;
      }
    }
    if (!course) return;

    course.chapters.forEach(function (chapter, idx) {
      var fields = [];
      FIELD_DEFS.forEach(function (def) {
        var value = chapter[def.key];
        if (Array.isArray(value)) {
          value.forEach(function (part) {
            var clean = String(part == null ? '' : part).replace(/\s+/g, ' ').trim();
            if (clean) fields.push({ label: def.label, text: clean });
          });
        } else if (typeof value === 'string') {
          var cleanValue = value.replace(/\s+/g, ' ').trim();
          if (cleanValue) fields.push({ label: def.label, text: cleanValue });
        }
      });
      index.push({
        entity: entity,
        chapterNumber: idx + 1,
        chapter: chapter,
        fields: fields
      });
    });
  });

  /* ---------- 检索 ---------- */

  function search(rawQuery, typeFilter) {
    var tokens = String(rawQuery || '').trim().toLowerCase().split(/\s+/).filter(Boolean);
    var groups = [];
    var byEntity = {};
    var chapterCount = 0;
    var matchCount = 0;

    index.forEach(function (item) {
      if (typeFilter === 'language' && item.entity.type !== 'language') return;

      var snippets = [];
      var matches = 0;
      item.fields.forEach(function (field) {
        var hits = 0;
        tokens.forEach(function (t) { hits += countIn(field.text, t); });
        if (!hits) return;
        matches += hits;
        if (snippets.length < MAX_SNIPPETS) {
          var html = makeSnippet(field.text, tokens);
          if (html) snippets.push({ label: field.label, html: html });
        }
      });
      if (!matches) return;

      var id = item.entity.id;
      if (!byEntity[id]) {
        var group = { entity: item.entity, items: [] };
        byEntity[id] = group;
        groups.push(group);
      }
      byEntity[id].items.push({
        chapterNumber: item.chapterNumber,
        title: item.chapter.title || '',
        snippets: snippets,
        matches: matches
      });
      chapterCount += 1;
      matchCount += matches;
    });

    return {
      tokens: tokens,
      groups: groups,
      langCount: groups.length,
      chapterCount: chapterCount,
      matchCount: matchCount
    };
  }

  /* ---------- 渲染 ---------- */

  function renderInitial() {
    countBar.textContent = '';
    countBar.classList.remove('visible');

    var languages = index.reduce(function (acc, item) {
      if (!acc[item.entity.id]) {
        acc[item.entity.id] = { entity: item.entity, count: 0 };
      }
      acc[item.entity.id].count += 1;
      return acc;
    }, {});
    var list = Object.keys(languages).map(function (k) { return languages[k]; });

    var chips = list.map(function (entry) {
      var e = entry.entity;
      var href = 'detail.html?lang=' + encodeURIComponent(e.id) + '&tab=tutorials';
      return '<a class="search-langchip" href="' + href + '" style="--lang-color:' + escapeHtml(e.color || '') + '">' +
        '<span class="search-dot"></span>' +
        '<span class="search-langchip-name">' + escapeHtml(e.zhName || e.name) + '</span>' +
        '<span class="search-langchip-sub">' + escapeHtml(e.name) + '</span>' +
        '<span class="search-langchip-count">' + entry.count + ' 章</span>' +
        '</a>';
    }).join('');

    resultsBox.innerHTML =
      '<div class="search-empty">' +
        '<div class="search-empty-icon">⌕</div>' +
        '<div class="search-empty-title">搜索全部课程章节</div>' +
        '<div class="search-empty-hint">共 ' + list.length + ' 门语言、' + index.length + ' 章课程可检索。' +
        '输入关键词（支持中文与英文，空格可分隔多个词）即可定位到具体章节。</div>' +
        '<div class="search-langlist">' + chips + '</div>' +
      '</div>';
  }

  function renderNoResult(query) {
    countBar.textContent = '在 0 门语言的 0 章课程中命中 0 处';
    countBar.classList.add('visible');
    resultsBox.innerHTML =
      '<div class="search-empty">' +
        '<div class="search-empty-icon">∅</div>' +
        '<div class="search-empty-title">没有找到与「' + escapeHtml(query) + '」相关的内容</div>' +
        '<div class="search-empty-hint">换个关键词试试，或使用英文术语（如 closure、pointer、compile）；多个词用空格分隔。</div>' +
        '<button type="button" class="search-empty-btn" id="search-reset">清空搜索</button>' +
      '</div>';
    var reset = document.getElementById('search-reset');
    if (reset) reset.addEventListener('click', function () {
      input.value = '';
      updateUrl('');
      clearBtn.classList.remove('visible');
      renderInitial();
      input.focus();
    });
  }

  function renderResult(result, query) {
    countBar.innerHTML = '在 <strong>' + result.langCount + '</strong> 门语言的 <strong>' +
      result.chapterCount + '</strong> 章课程中命中 <strong>' + result.matchCount + '</strong> 处';
    countBar.classList.add('visible');

    var groupsHtml = result.groups.map(function (group) {
      var e = group.entity;
      var head =
        '<div class="search-group-head" style="--lang-color:' + escapeHtml(e.color || '') + '">' +
          '<span class="search-dot"></span>' +
          '<span class="search-group-name">' + escapeHtml(e.name || '') +
            (e.zhName ? '<em>' + escapeHtml(e.zhName) + '</em>' : '') + '</span>' +
          '<span class="search-group-count">' + group.items.length + ' 章命中</span>' +
        '</div>';

      var items = group.items.map(function (hit) {
        var href = 'detail.html?lang=' + encodeURIComponent(e.id) +
          '&tab=tutorials&chapter=' + hit.chapterNumber;
        var title = highlight(hit.title, result.tokens);
        var snippets = hit.snippets.map(function (sn) {
          return '<div class="search-snippet">' +
            '<span class="search-field-label">' + escapeHtml(sn.label) + '</span>' +
            '<span class="search-snippet-text">' + sn.html + '</span>' +
          '</div>';
        }).join('');
        return '<a class="search-hit" href="' + href + '">' +
          '<div class="search-hit-top">' +
            '<span class="search-hit-title">' + title + '</span>' +
            '<span class="search-chapter">第 ' + hit.chapterNumber + ' 章</span>' +
          '</div>' +
          '<div class="search-snippets">' + snippets + '</div>' +
          '<span class="search-hit-go">阅读本章 →</span>' +
        '</a>';
      }).join('');

      return '<section class="search-group">' + head + items + '</section>';
    }).join('');

    resultsBox.innerHTML = groupsHtml;
  }

  /* ---------- 交互 ---------- */

  var currentType = 'all';

  function updateUrl(query) {
    try {
      var url = new URL(window.location.href);
      if (query) url.searchParams.set('q', query);
      else url.searchParams.delete('q');
      history.replaceState(null, '', url);
    } catch (err) { /* file:// 等环境可能不支持，忽略 */ }
  }

  function run() {
    var query = input.value.trim();
    clearBtn.classList.toggle('visible', input.value.length > 0);
    updateUrl(query);
    if (!query) {
      renderInitial();
      return;
    }
    var result = search(query, currentType);
    if (!result.matchCount) renderNoResult(query);
    else renderResult(result, query);
  }

  var timer = null;
  input.addEventListener('input', function () {
    clearTimeout(timer);
    timer = setTimeout(run, 150);
  });
  input.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape') {
      input.value = '';
      clearTimeout(timer);
      run();
    }
  });
  clearBtn.addEventListener('click', function () {
    clearTimeout(timer);
    input.value = '';
    run();
    input.focus();
  });
  filterBox.addEventListener('click', function (ev) {
    var btn = ev.target.closest ? ev.target.closest('.search-filter-btn') : null;
    if (!btn) return;
    currentType = btn.getAttribute('data-type') || 'all';
    filterBox.querySelectorAll('.search-filter-btn').forEach(function (b) {
      b.classList.toggle('active', b === btn);
    });
    clearTimeout(timer);
    run();
  });

  /* ---------- 初始化：支持 ?q= 深链 ---------- */

  var params = new URLSearchParams(window.location.search);
  var initialQuery = params.get('q');
  var initialType = params.get('type');
  if (initialType === 'language' || initialType === 'all') {
    currentType = initialType;
    filterBox.querySelectorAll('.search-filter-btn').forEach(function (b) {
      b.classList.toggle('active', (b.getAttribute('data-type') || 'all') === currentType);
    });
  }
  if (initialQuery) {
    input.value = initialQuery;
    run();
  } else {
    renderInitial();
  }
})();
