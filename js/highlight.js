/**
 * 轻量语法高亮（纯原生，零依赖）
 * 通用分词器 + 按语言族的关键字集。先把原文切成 token，每段单独转义后包 <span>，
 * 因此天然防 XSS；高亮后 textContent 仍等于原代码，复制按钮不受影响。
 */
(function (global) {
  'use strict';

  // 各语言族关键字（用空格分隔的字符串）
  const KW = {
    clike: `auto break case char const continue default do double else enum extern float for goto if inline int long register restrict return short signed sizeof static struct switch typedef union unsigned void volatile while
      class namespace public private protected this new delete template typename operator virtual override final nullptr true false bool string
      interface implements extends package import synchronized transient instanceof throws try catch finally throw assert
      func var let val const def lambda yield async await match where when fun object data type init self super
      fn pub use impl trait move mut ref loop in of Some None Ok Err
      select from where group by order having insert into values update set delete create table drop alter join on as and or not null is like between exists distinct count sum avg min max primary key foreign references index view begin commit rollback
      function subroutine module program implicit none integer real complex logical character parameter dimension allocatable allocate deallocate pointer target result intent contains
      boolean number symbol divide
      print input then next step stop end dim redim option shared call byref byval declare single
      let rec in do fst snd
      package require puts attr_accessor do end
      void main size_t uint8_t int8_t int16_t int32_t int64_t uint32_t uint64_t`.split(/\s+/).filter(Boolean),
    python: `and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield True False None self`.split(/\s+/).filter(Boolean),
    lisp: `defun defmacro lambda let let* letrec cond case if when unless progn quote quasiquote unquote setq setf defvar defparameter defconstant defstruct nil t car cdr cons list append map filter foldl foldr reduce apply eval begin loop do dolist dotimes format princ prin1 print read load require provide define-syntax syntax-rules define-syntax-rule match define struct module display displayln newline string-append`.split(/\s+/).filter(Boolean),
    sql: `select from where group by order having insert into values update set delete create table drop alter join left right inner outer on as and or not null is in like between exists distinct union all limit offset count sum avg min max primary key foreign references index view begin commit rollback case when then else end`.split(/\s+/).filter(Boolean),
    prolog: `forall fail true repeat is mod div assert assertz retract consult dynamic initialization halt write writeln read nl`.split(/\s+/).filter(Boolean),
    erlang: `module export import record define if case of end fun receive after try catch throw ok error atom when start init handle_call handle_cast handle_info end`.split(/\s+/).filter(Boolean),
    haskell: `module import where data type newtype class instance deriving default hiding qualified let in case of do if then else otherwise fmap pure return`.split(/\s+/).filter(Boolean),
    basic: `print input let goto if then else elseif end for to step next do while loop until exit sub function declare as dim redim option base select case constant static shared public private call byref byval integer single double string boolean mod and or not stop system sleep screen color line circle pset`.split(/\s+/).filter(Boolean),
    cobol: `identification division program-id environment input-output file-control select assign organization data file section fd working-storage linkage picture pic value occurs move compute add subtract multiply divide perform vary until evaluate when other display accept open close read write goback stop run`.split(/\s+/).filter(Boolean),
    asm: `mov add sub inc dec mul imul div idiv lea xchg push pop call ret jmp je jne jz jnz jg jl ja jb jge jle cmp test and or xor not shl shr sal sar syscall section global extern db dw dd dq equ resb resw resd macro endm byte word dword qword ptr rax rbx rcx rdx rsi rdi rbp rsp rip eax ebx ecx edx al bl cl dl`.split(/\s+/).filter(Boolean)
  };

  const TYPES = new Set(`int long short char float double void bool string size_t uint8_t int8_t int16_t int32_t int64_t uint32_t uint64_t boolean var val object array list map hash set tuple option result Self Any Nothing Unit IO integer real complex logical character`.split(/\s+/).filter(Boolean));

  // 语言 id → 语法族
  const FAMILY = {
    c: 'clike', cpp: 'clike', java: 'clike', javascript: 'clike', typescript: 'clike',
    csharp: 'clike', go: 'clike', rust: 'clike', swift: 'clike', php: 'clike',
    kotlin: 'clike', scala: 'clike', dart: 'clike', ruby: 'clike', groovy: 'clike',
    'objective-c': 'clike', fsharp: 'clike', matlab: 'clike', julia: 'clike',
    fortran: 'clike', r: 'clike', lua: 'clike', perl: 'clike',
    python: 'python',
    scheme: 'lisp', lisp: 'lisp', clojure: 'lisp',
    sql: 'sql', prolog: 'prolog', erlang: 'erlang', elixir: 'erlang',
    haskell: 'haskell', basic: 'basic', cobol: 'cobol', assembly: 'asm'
  };

  // 行注释符（按族）
  const LINE_C = {
    clike: ['//', '#'], python: ['#'], r: ['#'], lua: ['--'], perl: ['#'],
    lisp: [';'], sql: ['--'], prolog: ['%'], erlang: ['%'], haskell: ['--'],
    basic: ["'", 'REM'], cobol: ['*>'], asm: [';'], matlab: ['%'], julia: ['#']
  };
  const BLOCK_C = { clike: ['/*', '*/'], sql: ['/*', '*/'] };

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  /** 返回高亮后的安全 HTML */
  function highlight(code, langId) {
    code = String(code == null ? '' : code);
    const fam = FAMILY[langId] || 'clike';
    const kws = new Set(KW[fam] || KW.clike);
    const lineC = LINE_C[fam] || LINE_C.clike;
    const block = BLOCK_C[fam];
    let out = '', i = 0;
    const n = code.length;

    while (i < n) {
      if (block && code.startsWith(block[0], i)) {
        let j = code.indexOf(block[1], i + block[0].length);
        j = j === -1 ? n : j + block[1].length;
        out += '<span class="tok-comment">' + esc(code.slice(i, j)) + '</span>';
        i = j; continue;
      }
      const lc = lineC.find(c => code.startsWith(c, i));
      if (lc) {
        let j = code.indexOf('\n', i);
        j = j === -1 ? n : j;
        out += '<span class="tok-comment">' + esc(code.slice(i, j)) + '</span>';
        i = j; continue;
      }
      const q = code[i];
      if (q === '"' || q === "'" || q === '`') {
        let j = i + 1;
        while (j < n) {
          if (code[j] === '\\') { j += 2; continue; }
          if (code[j] === q) { j++; break; }
          j++;
        }
        out += '<span class="tok-string">' + esc(code.slice(i, j)) + '</span>';
        i = j; continue;
      }
      if (/[0-9]/.test(q) && (i === 0 || !/[A-Za-z0-9_$]/.test(code[i - 1]))) {
        let j = i;
        while (j < n && /[0-9a-fA-FxXbBoO._]/.test(code[j])) j++;
        out += '<span class="tok-number">' + esc(code.slice(i, j)) + '</span>';
        i = j; continue;
      }
      if (/[A-Za-z_$]/.test(q)) {
        let j = i;
        while (j < n && /[A-Za-z0-9_$]/.test(code[j])) j++;
        const word = code.slice(i, j);
        const lower = word.toLowerCase();
        let k = j; while (k < n && code[k] === ' ') k++;
        if (kws.has(lower)) out += '<span class="tok-keyword">' + esc(word) + '</span>';
        else if (TYPES.has(lower)) out += '<span class="tok-type">' + esc(word) + '</span>';
        else if (code[k] === '(') out += '<span class="tok-func">' + esc(word) + '</span>';
        else out += esc(word);
        i = j; continue;
      }
      out += esc(q);
      i++;
    }
    return out;
  }

  global.LRHighlight = { highlight };
})(window);
