/* NOESE KMS documentation: the page menu on phones and the search. The index is one script per language, loaded at the
   first use of the search box (a script and not fetch, so the pages also work when opened from the disk). */
(function () {
	'use strict';
	document.documentElement.classList.add('js');
	document.addEventListener('DOMContentLoaded', function () {
		var btn = document.querySelector('.menu-btn');
		var side = document.querySelector('.side');
		btn.addEventListener('click', function () {
			btn.setAttribute('aria-expanded', String(side.classList.toggle('open')));
		});
		var here = side.querySelector('[aria-current]');
		if (here && side.scrollHeight > side.clientHeight) side.scrollTop = here.offsetTop - side.clientHeight / 2;

		var input = document.getElementById('q');
		var list = document.querySelector('.results');
		var index = null;
		var loading = false;

		// Lower case, no accents, final sigma as sigma. `map[i]` is the place in `s` of the i-th character of the result.
		function fold(s) {
			var out = '';
			var map = [];
			for (var i = 0; i < s.length; i++) {
				var c = s[i].normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/ς/g, 'σ');
				for (var j = 0; j < c.length; j++) map.push(i);
				out += c;
			}
			return { text: out, map: map };
		}
		function load() {
			if (index || loading) return;
			loading = true;
			var s = document.createElement('script');
			s.src = input.dataset.index;
			s.onload = function () {
				index = window.NOESE_DOCS_INDEX.map(function (e) {
					return { url: e[0], page: e[1], head: e[2], body: e[3], p: fold(e[1]).text, h: fold(e[2]).text, b: fold(e[3]) };
				});
				run();
			};
			s.onerror = function () { loading = false; };
			document.head.appendChild(s);
		}
		function find(words) {
			var hits = [];
			index.forEach(function (e, n) {
				var score = 0;
				for (var i = 0; i < words.length; i++) {
					var w = words[i];
					var s = (e.h.indexOf(w) >= 0 ? 6 : 0) + (e.p.indexOf(w) >= 0 ? 4 : 0) + (e.b.text.indexOf(w) >= 0 ? 1 : 0);
					if (!s) return;
					score += s;
				}
				var phrase = words.join(' ');
				if (words.length > 1 && (e.h + ' ' + e.b.text).indexOf(phrase) >= 0) score += 5;
				hits.push({ e: e, score: score, n: n });
			});
			return hits.sort(function (a, b) { return b.score - a.score || a.n - b.n; }).slice(0, 20);
		}
		// The text around the first word found, with every word marked.
		function excerpt(e, words) {
			var el = document.createElement('small');
			var first = Infinity;
			words.forEach(function (w) { var i = e.b.text.indexOf(w); if (i >= 0 && i < first) first = i; });
			var start = first === Infinity ? 0 : Math.max(0, e.b.map[first] - 50);
			var end = Math.min(e.body.length, start + 170);
			var part = e.body.slice(start, end);
			var f = fold(part);
			var on = [];
			words.forEach(function (w) {
				for (var i = f.text.indexOf(w); i >= 0; i = f.text.indexOf(w, i + w.length)) for (var k = 0; k < w.length; k++) on[f.map[i + k]] = true;
			});
			if (start) el.append('… ');
			for (var a = 0; a < part.length; ) {
				var b = a;
				while (b < part.length && !!on[b] === !!on[a]) b++;
				if (on[a]) { var m = document.createElement('mark'); m.textContent = part.slice(a, b); el.append(m); } else el.append(part.slice(a, b));
				a = b;
			}
			if (end < e.body.length) el.append(' …');
			return el;
		}
		function run() {
			var words = fold(input.value).text.split(/\s+/).filter(Boolean);
			list.textContent = '';
			list.hidden = !words.length || words.join('').length < 2;
			if (list.hidden || !index) return;
			var hits = find(words);
			hits.forEach(function (h) {
				var li = document.createElement('li');
				var a = document.createElement('a');
				a.href = h.e.url;
				var t = document.createElement('strong');
				t.textContent = h.e.head && h.e.head !== h.e.page ? h.e.page + ' › ' + h.e.head : h.e.page;
				a.append(t, excerpt(h.e, words));
				li.append(a);
				list.append(li);
			});
			if (!hits.length) {
				var none = document.createElement('li');
				none.className = 'none';
				none.textContent = input.dataset.none;
				list.append(none);
			}
		}
		input.addEventListener('focus', function () { load(); if (input.value) run(); });
		input.addEventListener('input', function () { load(); run(); });
		document.addEventListener('keydown', function (ev) {
			var typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName);
			if (ev.key === '/' && !typing && !ev.ctrlKey && !ev.metaKey) { ev.preventDefault(); input.focus(); }
			else if (ev.key === 'Escape' && !list.hidden) { list.hidden = true; input.focus(); }
			else if ((ev.key === 'ArrowDown' || ev.key === 'ArrowUp') && !list.hidden && ev.target.closest('.search')) {
				var links = Array.prototype.slice.call(list.querySelectorAll('a'));
				var i = links.indexOf(document.activeElement) + (ev.key === 'ArrowDown' ? 1 : -1);
				ev.preventDefault();
				if (i < 0) input.focus(); else if (links[i]) links[i].focus();
			} else if (ev.key === 'Enter' && document.activeElement === input) {
				var top = list.querySelector('a');
				if (top && !list.hidden) { list.hidden = true; location.href = top.href; }
			}
		});
		document.addEventListener('click', function (ev) {
			if (!ev.target.closest('.search') || ev.target.closest('.results a')) list.hidden = true;
		});
	});
})();
