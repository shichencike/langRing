/**
 * LangRings · 全站增强（纯原生，零依赖）
 * 1) 向标准页头注入全局快捷导航（图鉴 / 时间轴 / 网络图 / 搜索 / 对比 / 路线）
 * 2) 整理页头右侧容器（导航 + 主题切换 + 年代标识）
 * 3) 注册 Service Worker（离线可用）
 *
 * 说明：所有页面共用同一段 <header class="site-header"> 结构。
 * 本脚本在 theme.js 之后加载，因此能把主题按钮一并收纳进右侧容器。
 */
(function (global) {
  'use strict';

  var LINKS = [
    { href: 'index.html',            label: '图鉴',   icon: '▦', key: 'index' },
    { href: 'index.html?view=timeline', label: '时间轴', icon: '⌁', key: 'timeline' },
    { href: 'network.html',          label: '关系网络', icon: '✣', key: 'network' },
    { href: 'search.html',           label: '全文搜索', icon: '⌕', key: 'search' },
    { href: 'compare.html',          label: '对比',   icon: '⇄', key: 'compare' },
    { href: 'routes.html',           label: '学习路线', icon: '➤', key: 'routes' }
  ];

  function currentKey() {
    var path = (global.location.pathname || '').split('/').pop() || 'index.html';
    var params = new URLSearchParams(global.location.search);
    if (path === 'index.html' || path === '' ) {
      return params.get('view') === 'timeline' ? 'timeline' : 'index';
    }
    var map = { 'network.html': 'network', 'search.html': 'search', 'compare.html': 'compare', 'routes.html': 'routes', 'detail.html': 'index' };
    return map[path] || 'index';
  }

  function buildNav() {
    var container = document.querySelector('.site-header .container');
    if (!container || document.getElementById('quick-nav')) return;

    // 找到或创建右侧容器
    var right = container.querySelector('.header-right');
    if (!right) {
      right = document.createElement('div');
      right.className = 'header-right';
      // 把主题按钮（若 theme.js 已注入）与年代标识收纳
      var sw = document.getElementById('theme-switcher');
      var meta = container.querySelector('.header-meta');
      if (meta) right.appendChild(meta);
      if (sw) right.appendChild(sw);
      container.appendChild(right);
    } else {
      var sw2 = document.getElementById('theme-switcher');
      if (sw2 && sw2.parentNode !== right) right.appendChild(sw2);
      var meta2 = container.querySelector('.header-meta');
      if (meta2 && meta2.parentNode !== right) right.appendChild(meta2);
    }

    var nav = document.createElement('nav');
    nav.className = 'quick-nav';
    nav.id = 'quick-nav';
    var key = currentKey();
    nav.innerHTML = LINKS.map(function (l) {
      return '<a href="' + l.href + '" class="qn-link' + (l.key === key ? ' active' : '') + '"' +
        (l.key === key ? ' aria-current="page"' : '') + ' title="' + l.label + '">' +
        '<span class="qn-icon">' + l.icon + '</span><span class="qn-label">' + l.label + '</span></a>';
    }).join('');

    // 插入到 logo 之后、right 之前
    var logo = container.querySelector('.logo');
    if (logo && logo.nextSibling) container.insertBefore(nav, logo.nextSibling);
    else container.insertBefore(nav, right);
  }

  function registerSW() {
    if ('serviceWorker' in navigator && global.location.protocol !== 'file:') {
      global.addEventListener('load', function () {
        navigator.serviceWorker.register('sw.js').catch(function () {});
      });
    }
  }

  function init() {
    buildNav();
    registerSW();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
