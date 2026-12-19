// ルート `/` アクセス時は日本語 `/ja/` を既定表示する
// CSP の script-src 'self' に適合させるため外部ファイル。
(function () {
	var hash = location.hash || '';
	location.replace('/ja/' + hash);
})();
