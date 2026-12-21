(function () {
  'use strict';
  var lessons = window.LESSONS || [];
  var root = new URL('../', document.currentScript.src); // the /go/vignesh/ folder
  var LETTERS = 'ABCDEFGHJKLMNOPQRST';

  function el(tag, props, children) {
    var node = Object.assign(document.createElement(tag), props || {});
    (children || []).forEach(function (child) { node.append(child); });
    return node;
  }
  function lessonUrl(lesson) { return new URL('lessons/' + lesson.slug + '/', root).href; }

  /* Home page: lesson list */
  var list = document.querySelector('[data-lesson-list]');
  if (list) {
    lessons.forEach(function (lesson, i) {
      list.append(el('li', {}, [
        el('span', { className: 'stone', textContent: i + 1 }),
        el('div', { className: 'about' }, [
          el('h3', {}, [el('a', { href: lessonUrl(lesson), textContent: lesson.title })]),
          el('p', { textContent: lesson.date }),
          el('p', { textContent: lesson.summary })
        ])
      ]));
    });
  }
  var latest = document.querySelector('[data-latest-lesson]');
  if (latest && lessons.length) {
    latest.href = lessonUrl(lessons[lessons.length - 1]);
    latest.textContent = 'Open lesson ' + lessons.length;
    latest.hidden = false;
  }

  /* Home page: reading problem */
  var problemBox = document.querySelector('[data-problem]');
  if (problemBox) {
    var withProblem = lessons.filter(function (lesson) { return lesson.problem; }).pop();
    if (withProblem) {
      problemBox.parentElement.classList.add('has-problem');
      drawProblem(problemBox, withProblem);
    }
  }

  function drawProblem(box, lesson) {
    var p = lesson.problem, n = p.size, stones = {}, done = false, buttons = {};
    p.black.forEach(function (at) { stones[at] = 'black'; });
    p.white.forEach(function (at) { stones[at] = 'white'; });

    var goban = el('div', { className: 'goban' });
    goban.setAttribute('role', 'group');
    goban.setAttribute('aria-label', n + ' by ' + n + ' board. Black: ' + p.black.join(', ') +
      '. White: ' + p.white.join(', ') + '. Arrow keys move between empty points.');
    var svgHolder = el('div');
    var reply = el('p', { className: 'reply' });
    reply.setAttribute('role', 'status');
    goban.append(svgHolder);
    box.append(goban, el('h2', { textContent: p.title }), el('p', { textContent: p.question }), reply);

    function name(x, y) { return LETTERS[x] + (n - y); }
    function draw() {
      var s = '<svg viewBox="0 0 ' + n + ' ' + n + '" aria-hidden="true"><g stroke="#4a3517" stroke-width=".025" stroke-linecap="square">';
      for (var i = 0; i < n; i++) {
        s += '<path d="M.5 ' + (i + 0.5) + 'H' + (n - 0.5) + 'M' + (i + 0.5) + ' .5V' + (n - 0.5) + '"/>';
      }
      s += '</g>';
      var edge = n > 9 ? 3 : 2, mid = (n - 1) / 2;
      var stars = [[edge, edge], [n - 1 - edge, edge], [edge, n - 1 - edge], [n - 1 - edge, n - 1 - edge]];
      if (n % 2) { stars.push([mid, mid]); }
      stars.forEach(function (c) { s += '<circle cx="' + (c[0] + 0.5) + '" cy="' + (c[1] + 0.5) + '" r=".07" fill="#4a3517"/>'; });
      for (var y = 0; y < n; y++) {
        for (var x = 0; x < n; x++) {
          var color = stones[name(x, y)];
          if (color) {
            s += '<circle cx="' + (x + 0.52) + '" cy="' + (y + 0.55) + '" r=".47" fill="#3b2608" opacity=".4"/>' +
              '<circle cx="' + (x + 0.5) + '" cy="' + (y + 0.5) + '" r=".47" fill="' + (color === 'black' ? '#1b1d1c' : '#ece7da') + '"/>';
          }
        }
      }
      if (p.lastMove && !done) { // ring on the stone just played
        var lx = LETTERS.indexOf(p.lastMove[0]), ly = n - p.lastMove.slice(1);
        s += '<circle cx="' + (lx + 0.5) + '" cy="' + (ly + 0.5) + '" r=".22" fill="none" stroke="' + (stones[p.lastMove] === 'black' ? '#ece7da' : '#1b1d1c') + '" stroke-width=".06"/>';
      }
      svgHolder.innerHTML = s + '</svg>';
    }

    function play(at) {
      if (done) { return; }
      if ([].concat(p.answer).indexOf(at) === -1) {
        reply.textContent = (p.replies && p.replies[at]) || p.wrong;
        return;
      }
      done = true;
      (p.captures || []).forEach(function (c) { delete stones[c]; });
      stones[at] = p.toPlay;
      draw();
      Object.keys(buttons).forEach(function (key) { buttons[key].disabled = true; });
      var link = el('a', { href: lessonUrl(lesson) + '#move-' + p.move, textContent: 'See it in the game' });
      reply.replaceChildren(p.right + ' ', link);
      link.focus({ preventScroll: true });
    }

    draw();
    for (var y = 0; y < n; y++) {
      for (var x = 0; x < n; x++) {
        var at = name(x, y);
        if (stones[at]) { continue; }
        var b = el('button', { type: 'button', tabIndex: -1 });
        b.setAttribute('aria-label', at);
        b.dataset.x = x; b.dataset.y = y;
        b.style.cssText = 'left:' + (x + 0.03) / n * 100 + '%;top:' + (y + 0.03) / n * 100 + '%;width:' + 94 / n + '%;height:' + 94 / n + '%';
        b.addEventListener('click', play.bind(null, at));
        buttons[at] = b;
        goban.append(b);
      }
    }
    // One tab stop for the whole board, arrow keys inside it.
    var first = Object.keys(buttons)[0];
    if (first) { buttons[first].tabIndex = 0; }
    goban.addEventListener('keydown', function (e) {
      var step = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
      if (!step || !e.target.dataset.x) { return; }
      e.preventDefault();
      var x = +e.target.dataset.x + step[0], y = +e.target.dataset.y + step[1];
      while (x >= 0 && y >= 0 && x < n && y < n) {
        var next = buttons[name(x, y)];
        if (next) {
          e.target.tabIndex = -1; next.tabIndex = 0; next.focus();
          return;
        }
        x += step[0]; y += step[1];
      }
    });
  }

  /* Lesson pages: previous and next */
  var nav = document.querySelector('[data-lesson-nav]');
  if (nav) {
    var here = lessons.findIndex(function (lesson) { return location.pathname.indexOf('/lessons/' + lesson.slug + '/') !== -1; });
    var prev = lessons[here - 1], next = here >= 0 && lessons[here + 1];
    nav.append(prev ? el('a', { className: 'button quiet', href: lessonUrl(prev), textContent: 'Previous: ' + prev.title })
      : el('a', { className: 'button quiet', href: root.href, textContent: 'All lessons' }));
    if (next) { nav.append(el('a', { className: 'button', href: lessonUrl(next), textContent: 'Next: ' + next.title })); }
  }

  /* Boards. data-sgf is a file next to the page. */
  document.querySelectorAll('[data-board]').forEach(function (holder) {
    var options = {
      size: holder.dataset.size || 9,
      coord: 'western',
      panels: holder.dataset.panels || 'control+names+comment+tool+tree+file',
      maxwidth: 1092,
      landratio: 165,
      minpanelsheight: 480,
      nowheel: true // let the page scroll when the pointer is over the board
    };
    if (!holder.dataset.sgf) { mount(holder, options); return; }

    // BesoGo only downloads absolute URLs and hides loading errors, so fetch
    // the file here, check it, then hand over the text.
    fetch(new URL(holder.dataset.sgf, location.href)).then(function (res) {
      if (!res.ok) { throw new Error('HTTP ' + res.status); }
      return res.text();
    }).then(function (text) {
      besogo.parseSgf(text); // throws if the file is broken
      options.sgf = text.trim();
      var editor = mount(holder, options);
      if (holder.id === 'game') { connectMoves(holder, editor); }
    }).catch(function (err) {
      console.error('Could not load ' + holder.dataset.sgf, err);
      holder.replaceChildren(el('p', {
        className: 'board-error',
        textContent: 'The game did not load. Refresh the page, or download the SGF file below.'
      }));
    });
  });

  function mount(holder, options) {
    var box = el('div');
    holder.replaceChildren(box);
    besogo.create(box, options);
    box.querySelectorAll('button[title]').forEach(function (b) { b.setAttribute('aria-label', b.title); });
    return box.besogoEditor;
  }

  // Buttons with data-move="49", and links ending in #move-49, jump the board.
  function connectMoves(holder, editor) {
    function show(move) {
      editor.prevNode(-1);
      editor.nextNode(move);
      holder.scrollIntoView({ block: 'start' });
      holder.firstChild.focus({ preventScroll: true });
    }
    document.querySelectorAll('[data-move]').forEach(function (b) {
      b.addEventListener('click', function () { show(+b.dataset.move); });
    });
    function fromHash() {
      var match = location.hash.match(/^#move-(\d+)$/);
      if (match) { show(+match[1]); }
    }
    window.addEventListener('hashchange', fromHash);
    fromHash();
  }
})();
