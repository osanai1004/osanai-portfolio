// テーマ切替・モック操作・控えめな表示演出。CSP のため外部ファイル。
(function () {
	var THEME_KEY = 'theme';

	function currentTheme() {
		return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
	}

	function applyTheme(theme) {
		document.documentElement.dataset.theme = theme;
		document.querySelectorAll('[data-theme-toggle]').forEach(function (button) {
			button.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
			var label = theme === 'dark' ? button.dataset.labelLight : button.dataset.labelDark;
			if (label) button.setAttribute('aria-label', label);
		});
	}

	applyTheme(currentTheme());

	document.querySelectorAll('[data-theme-toggle]').forEach(function (button) {
		button.addEventListener('click', function () {
			var next = currentTheme() === 'dark' ? 'light' : 'dark';
			applyTheme(next);
			try {
				localStorage.setItem(THEME_KEY, next);
			} catch (_) {
				/* 保存できない環境ではその場の切替のみ */
			}
		});
	});

	document.querySelectorAll('[data-lang-switch]').forEach(function (link) {
		link.addEventListener('click', function () {
			if (!location.hash) return;
			var href = link.getAttribute('href');
			if (!href) return;
			link.setAttribute('href', href.split('#')[0] + location.hash);
		});
	});

	document.querySelectorAll('details.menu').forEach(function (menu) {
		menu.querySelectorAll('a').forEach(function (link) {
			link.addEventListener('click', function () {
				menu.open = false;
			});
		});
	});

	function setPressed(buttons, active) {
		buttons.forEach(function (button) {
			var on = button === active;
			button.classList.toggle('is-active', on);
			button.setAttribute('aria-pressed', on ? 'true' : 'false');
		});
	}

	document.querySelectorAll('[data-mock]').forEach(function (root) {
		var tabs = Array.prototype.slice.call(root.querySelectorAll('[data-tab]'));
		var panels = Array.prototype.slice.call(root.querySelectorAll('[data-panel]'));
		var filters = Array.prototype.slice.call(root.querySelectorAll('[data-filter]'));

		function showTab(name) {
			tabs.forEach(function (tab) {
				var on = tab.dataset.tab === name;
				tab.classList.toggle('is-active', on);
				tab.setAttribute('aria-selected', on ? 'true' : 'false');
				tab.setAttribute('aria-pressed', on ? 'true' : 'false');
			});
			panels.forEach(function (panel) {
				panel.hidden = panel.dataset.panel !== name;
			});
		}

		tabs.forEach(function (tab) {
			tab.addEventListener('click', function () {
				showTab(tab.dataset.tab);
			});
		});

		function applyFilter(value) {
			root.querySelectorAll('[data-status]').forEach(function (row) {
				row.hidden = value !== 'all' && row.dataset.status !== value;
			});
		}

		filters.forEach(function (filter) {
			filter.addEventListener('click', function () {
				setPressed(filters, filter);
				applyFilter(filter.dataset.filter);
			});
		});

		var periods = Array.prototype.slice.call(root.querySelectorAll('[data-period]'));
		var periodPanels = Array.prototype.slice.call(root.querySelectorAll('[data-period-panel]'));
		periods.forEach(function (period) {
			period.addEventListener('click', function () {
				setPressed(periods, period);
				periodPanels.forEach(function (panel) {
					panel.hidden = panel.dataset.periodPanel !== period.dataset.period;
				});
			});
		});
	});

	document.querySelectorAll('[data-switch]').forEach(function (root) {
		var buttons = Array.prototype.slice.call(root.querySelectorAll('[data-switch-to]'));
		var panels = Array.prototype.slice.call(root.querySelectorAll('[data-switch-panel]'));
		buttons.forEach(function (button) {
			button.addEventListener('click', function () {
				buttons.forEach(function (item) {
					var on = item === button;
					item.classList.toggle('is-active', on);
					item.setAttribute('aria-pressed', on ? 'true' : 'false');
					item.setAttribute('aria-selected', on ? 'true' : 'false');
				});
				panels.forEach(function (panel) {
					panel.hidden = panel.dataset.switchPanel !== button.dataset.switchTo;
				});
			});
		});
	});

	document.querySelectorAll('[data-flow-root]').forEach(function (root) {
		var buttons = Array.prototype.slice.call(root.querySelectorAll('[data-flow]'));
		var panels = Array.prototype.slice.call(root.querySelectorAll('[data-flow-panel]'));
		buttons.forEach(function (button) {
			button.addEventListener('click', function () {
				buttons.forEach(function (item) {
					var on = item === button;
					item.classList.toggle('is-active', on);
					item.setAttribute('aria-pressed', on ? 'true' : 'false');
				});
				panels.forEach(function (panel) {
					panel.hidden = panel.dataset.flowPanel !== button.dataset.flow;
				});
			});
		});
	});

	if (document.documentElement.dataset.reveal === 'on' && 'IntersectionObserver' in window) {
		var observer = new IntersectionObserver(
			function (entries) {
				entries.forEach(function (entry) {
					if (entry.isIntersecting) {
						entry.target.classList.add('is-visible');
						observer.unobserve(entry.target);
					}
				});
			},
			{ threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
		);
		document.querySelectorAll('.reveal').forEach(function (el) {
			observer.observe(el);
		});
	} else {
		document.querySelectorAll('.reveal').forEach(function (el) {
			el.classList.add('is-visible');
		});
	}
})();
