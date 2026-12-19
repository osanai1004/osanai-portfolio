// テーマ初期化（描画前）。CSP の script-src 'self' に適合させるため外部ファイル。
// 優先順位: localStorage > prefers-color-scheme > light（既定）
(function () {
	var stored = null;
	try {
		stored = localStorage.getItem('theme');
	} catch (_) {
		/* localStorage 無効環境では OS 設定へフォールバック */
	}

	var theme = 'light';
	if (stored === 'light' || stored === 'dark') {
		theme = stored;
	} else {
		try {
			if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
				theme = 'dark';
			}
		} catch (_) {
			/* matchMedia 非対応時はライト */
		}
	}

	document.documentElement.dataset.theme = theme;

	var reduceMotion = false;
	try {
		reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	} catch (_) {
		/* 演出なし */
	}
	if (!reduceMotion) {
		document.documentElement.dataset.reveal = 'on';
	}
})();
