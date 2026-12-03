/**
 * 首页渲染逻辑：展示语言 + 操作系统两类实体，支持类型筛选与关键词搜索。
 * 纯原生实现，无任何第三方依赖。
 */

let currentFilter = 'all';
let currentQuery = '';
let currentView = 'grid';

function renderHome() {
  const grid = document.getElementById('lang-grid');
  const count = document.getElementById('lang-count');
  const filterBar = document.getElementById('filter-bar');
  const searchClear = document.getElementById('search-clear');
  if (!grid) return;

  const q = currentQuery.trim().toLowerCase();

  // 类型筛选 + 关键词搜索（组合），键盘友好
  const list = ENTITIES.filter(e => {
    if (currentFilter !== 'all' && e.type !== currentFilter) return false;
    if (!q) return true;
    const haystack = [e.name, e.zhName, e.tagline, e.paradigm, e.creator, String(e.born)]
      .filter(Boolean).join(' ').toLowerCase();
    return haystack.includes(q);
  });

  const labels = { all: '全部实体', language: '门编程语言', os: '个操作系统' };
  const unit = currentFilter === 'all' ? '个' : '';
  count.textContent = q
    ? `搜索「${currentQuery.trim()}」· 命中 ${list.length} ${unit}`
    : `${labels[currentFilter]} · 共 ${list.length} ${unit} · 按诞生年份排列`;

  if (searchClear) searchClear.classList.toggle('visible', !!currentQuery);

  if (!list.length) {
    grid.innerHTML = `
      <div class="search-empty">
        <div class="se-icon">⌕</div>
        <div class="se-title">没有找到匹配的实体</div>
        <div class="se-hint">试试其他关键词，或切换到「全部」类型</div>
        <button class="se-reset" id="se-reset">清除筛选与搜索</button>
      </div>`;
    const reset = document.getElementById('se-reset');
    if (reset) reset.addEventListener('click', resetAll);
  } else {
    grid.innerHTML = list.map((e, i) => {
      const isOS = e.type === 'os';
      const badge = isOS
        ? `<span class="type-badge os">系统${e.bare ? ' · 裸机' : ''}</span>`
        : (e.flagship ? '<span class="type-badge flagship">样板</span>' : '');
      return `
        <a class="lang-card ${isOS ? 'is-os' : ''}" href="detail.html?lang=${e.id}"
           style="--lang-color:${e.color}; animation-delay:${i * 0.03}s">
          ${badge}
          <div class="card-top">
            <span class="born">${e.born}</span>
            <span class="mini-ring"></span>
          </div>
          <h3>${highlight(e.name, q)}</h3>
          <div class="zh">${highlight(e.zhName, q)}</div>
          <p class="tagline">${highlight(e.tagline, q)}</p>
          <div class="card-foot">
            <span class="paradigm">${highlight(e.paradigm, q)}</span>
            <span class="arrow">→</span>
          </div>
        </a>
      `;
    }).join('');
  }

  if (filterBar) {
    filterBar.querySelectorAll('.filter-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.filter === currentFilter);
    });
  }

  // 时间轴视图复用同一份筛选结果
  if (typeof renderTimeline === 'function') renderTimeline(list);
}

/** 在文本中高亮匹配的关键词（安全：先转义再替换） */
function highlight(text, q) {
  const safe = String(text == null ? '' : text)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  if (!q) return safe;
  const escapedQ = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return safe.replace(new RegExp(`(${escapedQ})`, 'ig'), '<mark>$1</mark>');
}

function resetAll() {
  currentFilter = 'all';
  currentQuery = '';
  const input = document.getElementById('search-input');
  if (input) input.value = '';
  renderHome();
}

document.addEventListener('DOMContentLoaded', () => {
  // 深链：?q=关键词&type=language|os，可分享筛选结果
  const params = new URLSearchParams(window.location.search);
  const qParam = params.get('q');
  const typeParam = params.get('type');
  if (qParam) currentQuery = qParam;
  if (typeParam && ['language', 'os', 'all'].includes(typeParam)) currentFilter = typeParam;
  const inputInit = document.getElementById('search-input');
  if (inputInit && qParam) inputInit.value = qParam;

  const filterBar = document.getElementById('filter-bar');
  if (filterBar) {
    filterBar.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        currentFilter = btn.dataset.filter;
        renderHome();
      });
    });
  }

  const input = document.getElementById('search-input');
  if (input) {
    input.addEventListener('input', () => {
      currentQuery = input.value;
      renderHome();
    });
    // 回车时若唯一结果则直接进入，提升效率
    input.addEventListener('keydown', ev => {
      if (ev.key !== 'Enter') return;
      const first = document.querySelector('#lang-grid .lang-card');
      if (first && input.value.trim()) window.location.href = first.getAttribute('href');
    });
  }

  const clear = document.getElementById('search-clear');
  if (clear) clear.addEventListener('click', () => {
    currentQuery = '';
    if (input) { input.value = ''; input.focus(); }
    renderHome();
  });

  // 视图切换：图鉴 / 时间轴
  const viewSwitch = document.getElementById('view-switch');
  if (viewSwitch) {
    viewSwitch.querySelectorAll('.view-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        currentView = btn.dataset.view;
        applyView();
      });
    });
  }
  const viewParam = params.get('view');
  if (viewParam === 'timeline') currentView = 'timeline';
  applyView();

  renderHome();
  if (typeof LRProgress !== 'undefined') LRProgress.renderDashboard(ENTITIES);
  if (typeof LRToday !== 'undefined') LRToday.render();
});

/** 切换图鉴 / 时间轴视图，并同步深链参数 */
function applyView() {
  const grid = document.getElementById('view-grid');
  const tl = document.getElementById('view-timeline');
  if (grid) grid.classList.toggle('hidden', currentView !== 'grid');
  if (tl) tl.classList.toggle('hidden', currentView !== 'timeline');
  document.querySelectorAll('.view-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.view === currentView);
  });
  const url = new URL(window.location.href);
  if (currentView === 'timeline') url.searchParams.set('view', 'timeline');
  else url.searchParams.delete('view');
  history.replaceState(null, '', url);
}
