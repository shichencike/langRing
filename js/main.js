/**
 * 首页渲染逻辑：展示语言 + 操作系统两类实体，支持按类型筛选。
 */

let currentFilter = 'all';

function renderHome() {
  const grid = document.getElementById('lang-grid');
  const count = document.getElementById('lang-count');
  const filterBar = document.getElementById('filter-bar');
  if (!grid) return;

  const list = ENTITIES.filter(e => currentFilter === 'all' || e.type === currentFilter);

  const labels = { all: '全部实体', language: '门编程语言', os: '个操作系统' };
  count.textContent = `${labels[currentFilter]} · 共 ${list.length} ${currentFilter === 'all' ? '个' : ''} · 按诞生年份排列`;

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
        <h3>${e.name}</h3>
        <div class="zh">${e.zhName}</div>
        <p class="tagline">${e.tagline}</p>
        <div class="card-foot">
          <span class="paradigm">${e.paradigm}</span>
          <span class="arrow">→</span>
        </div>
      </a>
    `;
  }).join('');

  if (filterBar) {
    filterBar.querySelectorAll('.filter-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.filter === currentFilter);
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const filterBar = document.getElementById('filter-bar');
  if (filterBar) {
    filterBar.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        currentFilter = btn.dataset.filter;
        renderHome();
      });
    });
  }
  renderHome();
});
