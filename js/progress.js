/**
 * 学习工具模块（纯原生 + localStorage，零依赖）
 *  - 章节完成进度
 *  - 要点自测（回想 → 揭晓 → 自评掌握）
 *  - 章节笔记（自动保存）
 *  - 首页跨语言学习仪表盘
 * 存储命名空间 langrings.v1.*
 */
(function (global) {
  'use strict';
  const NS = 'langrings.v1.';

  function load(key, def) {
    try {
      const raw = localStorage.getItem(NS + key);
      return raw ? JSON.parse(raw) : def;
    } catch (e) { return def; }
  }
  function save(key, val) {
    try { localStorage.setItem(NS + key, JSON.stringify(val)); } catch (e) {}
  }

  function getProgress() { return load('progress', {}); }
  function getNotes() { return load('notes', {}); }
  function getLast() { return load('last', {}); }

  function ensureProgress(langId) {
    const p = getProgress();
    if (!p[langId]) p[langId] = { done: {}, quiz: {} };
    if (!p[langId].done) p[langId].done = {};
    if (!p[langId].quiz) p[langId].quiz = {};
    return p;
  }

  /** 生成自测提示：取要点开头作为线索 */
  function clue(text) {
    const s = String(text || '');
    return s.length > 16 ? s.slice(0, 16) + '…' : s;
  }

  let saveTimer = null;

  /** 在详情页课程渲染后调用，绑定进度/自测/笔记 */
  function bindCourse(courseEl, langId, langName) {
    if (!courseEl) return;
    const chapters = courseEl.querySelectorAll('.chapter');
    const tocItems = courseEl.querySelectorAll('.toc-item');
    if (!chapters.length) return;

    const p = ensureProgress(langId);
    const notes = getNotes();
    if (!notes[langId]) notes[langId] = {};

    // 课程头部插入进度条
    const head = courseEl.querySelector('.course-head');
    if (head && !head.querySelector('.course-progress')) {
      const bar = document.createElement('div');
      bar.className = 'course-progress';
      head.appendChild(bar);
    }

    chapters.forEach((ch, i) => {
      // --- 完成按钮 ---
      const title = ch.querySelector('.chapter-title');
      if (title && !title.querySelector('.ch-done')) {
        const btn = document.createElement('button');
        btn.className = 'ch-done';
        btn.type = 'button';
        btn.title = '标记为已完成';
        btn.textContent = '✓';
        btn.setAttribute('aria-label', '标记本章完成');
        btn.addEventListener('click', () => {
          const cur = ensureProgress(langId);
          if (cur[langId].done[i]) delete cur[langId].done[i];
          else cur[langId].done[i] = true;
          save('progress', cur);
          syncDone(cur, langId, chapters, tocItems);
        });
        title.appendChild(btn);
      }

      // --- 自测区（基于 keyPoints 生成） ---
      const kps = ch.querySelectorAll('.key-points li');
      if (kps.length && !ch.querySelector('.ch-quiz')) {
        const quiz = document.createElement('div');
        quiz.className = 'ch-quiz';
        quiz.dataset.ch = String(i);
        const items = Array.from(kps).map((li, k) => {
          const full = li.textContent.trim();
          const key = i + '_' + k;
          const mastered = p[langId].quiz[key] === '1';
          return `<div class="quiz-item ${mastered ? 'mastered' : ''}" data-key="${key}">
            <span class="quiz-clue">${esc(clue(full))}</span>
            <div class="quiz-answer hidden">${esc(full)}</div>
            <div class="quiz-tools">
              <button type="button" class="quiz-reveal">揭晓答案</button>
              <button type="button" class="quiz-rate yes" title="已掌握">✓ 掌握</button>
              <button type="button" class="quiz-rate no" title="未掌握">✗ 再学</button>
            </div>
          </div>`;
        }).join('');
        quiz.innerHTML = `<div class="quiz-head">🧪 要点自测 · 先回想线索对应的内容，再揭晓对照 <span class="quiz-score"></span></div>
          <div class="quiz-list">${items}</div>`;
        // 插入到要点块之后
        const kpBlock = ch.querySelector('.key-points');
        if (kpBlock && kpBlock.nextSibling) kpBlock.parentNode.insertBefore(quiz, kpBlock.nextSibling);
        else if (kpBlock) kpBlock.parentNode.appendChild(quiz);
      }

      // --- 笔记区 ---
      if (!ch.querySelector('.ch-notes')) {
        const nb = document.createElement('div');
        nb.className = 'ch-notes';
        nb.innerHTML = `<div class="notes-head">📝 我的笔记 <span class="notes-status"></span></div>
          <textarea class="notes-input" data-ch="${i}" placeholder="写下这一章的笔记，输入即自动保存…">${esc(notes[langId][i] || '')}</textarea>`;
        const nav = ch.querySelector('.chapter-nav');
        if (nav && nav.parentNode) nav.parentNode.insertBefore(nb, nav);
        else ch.appendChild(nb);
      }
    });

    // 自测事件委托
    courseEl.querySelectorAll('.quiz-item').forEach(item => {
      const key = item.dataset.key;
      const reveal = item.querySelector('.quiz-reveal');
      const answer = item.querySelector('.quiz-answer');
      reveal.addEventListener('click', () => {
        answer.classList.toggle('hidden');
        reveal.textContent = answer.classList.contains('hidden') ? '揭晓答案' : '收起答案';
      });
      item.querySelectorAll('.quiz-rate').forEach(rate => {
        rate.addEventListener('click', () => {
          const cur = ensureProgress(langId);
          const yes = rate.classList.contains('yes');
          if (yes) cur[langId].quiz[key] = '1';
          else delete cur[langId].quiz[key];
          save('progress', cur);
          item.classList.toggle('mastered', yes);
          updateQuizScore(courseEl, cur, langId);
        });
      });
    });

    // 笔记自动保存（防抖）
    const noteInputs = courseEl.querySelectorAll('.notes-input');
    noteInputs.forEach(ta => {
      ta.addEventListener('input', () => {
        const status = ta.closest('.ch-notes').querySelector('.notes-status');
        if (status) status.textContent = '保存中…';
        clearTimeout(saveTimer);
        saveTimer = setTimeout(() => {
          const all = getNotes();
          if (!all[langId]) all[langId] = {};
          all[langId][ta.dataset.ch] = ta.value;
          save('notes', all);
          if (status) status.textContent = '已保存 ✓';
        }, 400);
      });
    });

    // 章节切换时记录最后阅读位置
    courseEl.querySelectorAll('.toc-item, .ch-nav-btn').forEach(el => {
      el.addEventListener('click', () => {
        setTimeout(() => {
          const active = courseEl.querySelector('.chapter.active');
          if (!active) return;
          const last = getLast();
          last[langId] = parseInt(active.dataset.ch, 10);
          save('last', last);
        }, 0);
      });
    });

    syncDone(p, langId, chapters, tocItems);
    updateQuizScore(courseEl, p, langId);
    updateProgressBar(head, p, langId, chapters.length);
  }

  function syncDone(p, langId, chapters, tocItems) {
    chapters.forEach((ch, i) => {
      const done = !!p[langId].done[i];
      ch.classList.toggle('done', done);
      const btn = ch.querySelector('.ch-done');
      if (btn) {
        btn.textContent = done ? '✓' : '';
        btn.classList.toggle('checked', done);
        btn.title = done ? '已完成，点击取消' : '标记为已完成';
      }
      if (tocItems[i]) tocItems[i].classList.toggle('done', done);
    });
    const head = chapters[0] ? chapters[0].closest('.course').querySelector('.course-head') : null;
    if (head) updateProgressBar(head, p, langId, chapters.length);
  }

  function updateQuizScore(courseEl, p, langId) {
    const items = courseEl.querySelectorAll('.quiz-item');
    const mastered = Array.from(items).filter(it => p[langId].quiz[it.dataset.key] === '1').length;
    courseEl.querySelectorAll('.quiz-score').forEach(el => {
      el.textContent = items.length ? `${mastered}/${items.length} 掌握` : '';
    });
  }

  function updateProgressBar(head, p, langId, total) {
    if (!head) return;
    const bar = head.querySelector('.course-progress');
    if (!bar) return;
    const done = p[langId] ? Object.keys(p[langId].done).length : 0;
    const pct = total ? Math.round(done / total * 100) : 0;
    bar.innerHTML = `<div class="cp-label"><span>学习进度</span><span>${done} / ${total} 章 · ${pct}%</span></div>
      <div class="cp-track"><div class="cp-fill" style="width:${pct}%"></div></div>`;
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  /** 首页学习仪表盘：跨语言进度、继续学习、要点掌握统计 */
  function renderDashboard(entities) {
    const mount = document.getElementById('learning-dashboard');
    if (!mount) return;
    const p = getProgress();
    const last = getLast();
    const started = Object.keys(p).filter(id => {
      const d = p[id].done || {};
      return Object.keys(d).length > 0;
    });

    if (!started.length) {
      mount.innerHTML = `<div class="dash-empty">
        <div class="de-icon">✎</div>
        <div class="de-title">还没有学习记录</div>
        <div class="de-hint">打开任意一门语言的教程，勾选「✓」完成章节，进度会自动保存在这里。</div>
        <button class="de-import" id="de-import">导入学习数据</button>
        <input type="file" id="de-file" accept="application/json,.json" class="hidden" />
      </div>`;
      bindImportOnly(document.getElementById('de-import'), document.getElementById('de-file'), entities);
      return;
    }

    let totalDone = 0, totalMastered = 0;
    const cards = started.map(id => {
      const ent = entities.find(e => e.id === id);
      const name = ent ? ent.name : id;
      const course = ent && ent.tutorials ? ent.tutorials.find(t => t.chapters) : null;
      const total = course ? course.chapters.length : Object.keys(p[id].done || {}).length;
      const done = Object.keys(p[id].done || {}).length;
      const mastered = Object.values(p[id].quiz || {}).filter(v => v === '1').length;
      totalDone += done; totalMastered += mastered;
      const pct = total ? Math.round(done / total * 100) : 0;
      const ch = last[id];
      const contUrl = 'detail.html?lang=' + id + '&tab=tutorials' + (Number.isFinite(ch) ? '&chapter=' + (ch + 1) : '');
      return `<a class="dash-card" href="${contUrl}" style="--lang-color:${ent ? ent.color : '#d4a373'}">
        <div class="dc-top"><span class="dc-name">${esc(name)}</span><span class="dc-pct">${pct}%</span></div>
        <div class="dc-track"><div class="dc-fill" style="width:${pct}%"></div></div>
        <div class="dc-meta">${done}/${total} 章 · ${mastered} 个要点已掌握</div>
        <div class="dc-cont">继续学习 →</div>
      </a>`;
    }).join('');

    mount.innerHTML = `<div class="dash-stats">
        <div class="ds-item"><div class="ds-num">${started.length}</div><div class="ds-label">正在学习</div></div>
        <div class="ds-item"><div class="ds-num">${totalDone}</div><div class="ds-label">完成章节</div></div>
        <div class="ds-item"><div class="ds-num">${totalMastered}</div><div class="ds-label">掌握要点</div></div>
        <div class="ds-actions">
          <button class="ds-btn" id="ds-export" title="导出学习数据为 JSON 文件">导出</button>
          <button class="ds-btn" id="ds-import" title="从 JSON 文件导入学习数据">导入</button>
          <button class="ds-btn danger" id="ds-reset" title="清空所有学习数据">清空</button>
          <input type="file" id="ds-file" accept="application/json,.json" class="hidden" />
        </div>
      </div>
      <div class="dash-cards">${cards}</div>`;

    const reset = document.getElementById('ds-reset');
    if (reset) reset.addEventListener('click', () => {
      if (confirm('确定清空所有学习进度、笔记和自测记录吗？此操作不可撤销。')) {
        clearAll();
        renderDashboard(entities);
      }
    });

    // 导出：把三个命名空间的数据打包下载
    const expBtn = document.getElementById('ds-export');
    if (expBtn) expBtn.addEventListener('click', () => {
      const payload = {
        app: 'LangRings', version: 1, exportedAt: new Date().toISOString(),
        progress: getProgress(), notes: getNotes(), last: getLast()
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'langrings-learning-' + new Date().toISOString().slice(0, 10) + '.json';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    });

    // 导入：校验结构后合并写入
    const impBtn = document.getElementById('ds-import');
    const fileInput = document.getElementById('ds-file');
    bindImportOnly(impBtn, fileInput, entities);
  }

  /** 绑定文件导入（主仪表盘与空状态共用） */
  function bindImportOnly(btn, fileInput, entities) {
    if (!btn || !fileInput) return;
    btn.addEventListener('click', () => fileInput.click());
    fileInput.addEventListener('change', () => {
      const file = fileInput.files && fileInput.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const data = JSON.parse(reader.result);
          if (!data || typeof data !== 'object') throw new Error('格式错误');
          const mode = confirm('点「确定」合并导入（保留现有记录），点「取消」覆盖全部现有记录。') ? 'merge' : 'replace';
          if (data.progress && typeof data.progress === 'object') {
            save('progress', mode === 'merge' ? deepMerge(getProgress(), data.progress) : data.progress);
          }
          if (data.notes && typeof data.notes === 'object') {
            save('notes', mode === 'merge' ? deepMerge(getNotes(), data.notes) : data.notes);
          }
          if (data.last && typeof data.last === 'object') {
            save('last', mode === 'merge' ? Object.assign(getLast(), data.last) : data.last);
          }
          alert('学习数据导入成功！');
          renderDashboard(entities);
        } catch (e) {
          alert('导入失败：文件不是有效的 LangRings 学习数据。');
        }
        fileInput.value = '';
      };
      reader.readAsText(file);
    });
  }

  function deepMerge(base, extra) {
    Object.keys(extra).forEach(k => {
      if (extra[k] && typeof extra[k] === 'object' && !Array.isArray(extra[k])) {
        if (!base[k] || typeof base[k] !== 'object') base[k] = {};
        deepMerge(base[k], extra[k]);
      } else {
        base[k] = extra[k];
      }
    });
    return base;
  }

  function clearAll() {
    [NS + 'progress', NS + 'notes', NS + 'last'].forEach(k => {
      try { localStorage.removeItem(k); } catch (e) {}
    });
  }

  global.LRProgress = { bindCourse, renderDashboard };
})(window);
