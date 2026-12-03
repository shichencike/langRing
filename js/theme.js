/**
 * LangRings · 主题自定义（纯原生，零依赖）
 * 提供四套主题：暖墨（默认）、浅纸、深墨、跟随系统。
 * 通过 document.documentElement.dataset.theme 切换 CSS 变量，
 * 选择保存到 localStorage。切换按钮自动注入到标准页头。
 */
(function (global) {
  'use strict';

  var KEY = 'langrings.v1.theme';

  var OPTIONS = [
    { key: 'warm',  name: '暖墨',  desc: '温暖的琥珀墨底（默认）', swatch: ['#15120f', '#c9a170'] },
    { key: 'paper', name: '浅纸',  desc: '米白纸感，适合白天阅读', swatch: ['#f4efe6', '#9a6f3f'] },
    { key: 'ink',   name: '深墨',  desc: '更深的近黑，沉浸专注',   swatch: ['#0d0c0b', '#c9a170'] },
    { key: 'auto',  name: '跟随系统', desc: '按系统明暗自动切换',   swatch: ['#15120f', '#f4efe6'] }
  ];

  function get() {
    try {
      var v = localStorage.getItem(KEY);
      return v && OPTIONS.some(function (o) { return o.key === v; }) ? v : 'warm';
    } catch (e) { return 'warm'; }
  }

  function set(key) {
    if (!OPTIONS.some(function (o) { return o.key === key; })) key = 'warm';
    try { localStorage.setItem(KEY, key); } catch (e) {}
    apply();
  }

  function apply() {
    var key = get();
    document.documentElement.setAttribute('data-theme', key);
    // 跟随系统：把最终明暗写到 data-scheme，供 CSS 细分
    var scheme = 'dark';
    if (key === 'paper') scheme = 'light';
    else if (key === 'auto') {
      scheme = (global.matchMedia && global.matchMedia('(prefers-color-scheme: light)').matches) ? 'light' : 'dark';
    }
    document.documentElement.setAttribute('data-scheme', scheme);
    updateActiveLabel();
  }

  function updateActiveLabel() {
    var label = document.querySelector('.theme-current');
    var cur = OPTIONS.find(function (o) { return o.key === get(); });
    if (label && cur) label.textContent = cur.name;
    document.querySelectorAll('.theme-option').forEach(function (btn) {
      btn.classList.toggle('selected', btn.dataset.theme === get());
    });
  }

  function buildSwitcher() {
    var headerInner = document.querySelector('.header-right') || document.querySelector('.site-header .container');
    if (!headerInner || document.getElementById('theme-switcher')) return;

    var wrap = document.createElement('div');
    wrap.className = 'theme-switcher';
    wrap.id = 'theme-switcher';

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'theme-trigger';
    btn.setAttribute('aria-label', '切换主题');
    btn.setAttribute('aria-expanded', 'false');
    btn.title = '切换主题';
    btn.innerHTML = '<svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true">' +
      '<path fill="currentColor" d="M12 3a9 9 0 1 0 0 18c.6 0 1-.5 1-1.1 0-.6-.5-1-1-1a2.9 2.9 0 0 1 0-5.8h1.2A5.8 5.8 0 0 0 19 7.4C17.6 4.8 15 3 12 3z"/>' +
      '</svg><span class="theme-current"></span>';

    var menu = document.createElement('div');
    menu.className = 'theme-menu hidden';
    menu.innerHTML = '<div class="theme-menu-title">选择主题</div>' + OPTIONS.map(function (o) {
      return '<button type="button" class="theme-option" data-theme="' + o.key + '">' +
        '<span class="theme-swatch" style="background:' + o.swatch[0] + ';border-color:' + o.swatch[1] + '"><i style="background:' + o.swatch[1] + '"></i></span>' +
        '<span class="theme-opt-text"><b>' + o.name + '</b><small>' + o.desc + '</small></span>' +
        '<span class="theme-check">✓</span></button>';
    }).join('');

    wrap.appendChild(btn);
    wrap.appendChild(menu);
    headerInner.appendChild(wrap);

    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = menu.classList.toggle('hidden');
      btn.setAttribute('aria-expanded', String(!open));
    });
    menu.addEventListener('click', function (e) {
      e.stopPropagation();
      var opt = e.target.closest('.theme-option');
      if (opt) {
        set(opt.dataset.theme);
        menu.classList.add('hidden');
        btn.setAttribute('aria-expanded', 'false');
      }
    });
    document.addEventListener('click', function () {
      menu.classList.add('hidden');
      btn.setAttribute('aria-expanded', 'false');
    });

    // 跟随系统：监听系统主题变化
    if (global.matchMedia) {
      var mq = global.matchMedia('(prefers-color-scheme: light)');
      var onChange = function () { if (get() === 'auto') apply(); };
      if (mq.addEventListener) mq.addEventListener('change', onChange);
      else if (mq.addListener) mq.addListener(onChange);
    }

    updateActiveLabel();
  }

  function init() {
    apply();
    buildSwitcher();
  }

  global.LRTheme = { get: get, set: set, apply: apply, init: init, options: OPTIONS };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
