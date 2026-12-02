/**
 * 首页渲染逻辑
 */

function renderHome() {
  const grid = document.getElementById('lang-grid');
  const count = document.getElementById('lang-count');
  if (!grid) return;

  count.textContent = `共 ${LANGUAGES.length} 门语言 · 按诞生年份排列`;

  grid.innerHTML = LANGUAGES.map((lang, i) => {
    const born = typeof lang.born === 'number' ? lang.born : lang.born;
    return `
      <a class="lang-card" href="detail.html?lang=${lang.id}"
         style="--lang-color:${lang.color}; animation-delay:${i * 0.035}s">
        ${lang.flagship ? '<span class="flagship">样板</span>' : ''}
        <div class="card-top">
          <span class="born">${born}</span>
          <span class="mini-ring"></span>
        </div>
        <h3>${lang.name}</h3>
        <div class="zh">${lang.zhName}</div>
        <p class="tagline">${lang.tagline}</p>
        <div class="card-foot">
          <span class="paradigm">${lang.paradigm}</span>
          <span class="arrow">→</span>
        </div>
      </a>
    `;
  }).join('');
}

document.addEventListener('DOMContentLoaded', renderHome);
