// Invite link page: https://syncgo.app/j/{token} (rewritten to join.html by _redirects).
// With the app installed, Android (App Links) and iPhone (universal links) open the app before this page shows.
// "Open in the app" hands the token over (syncgo://join/{token}); without the app, Android goes to Google Play.
// Store buttons: Android sees Google Play, iPhone/iPad sees the App Store, a computer sees both.
(function () {
  var PLAY = 'https://play.google.com/store/apps/details?id=app.syncgather.mobile';
  var IOS = 'https://apps.apple.com/app/id6842889133';
  var ua = navigator.userAgent;
  var android = /android/i.test(ua);
  var apple = /iphone|ipad|ipod/i.test(ua) || (/macintosh/i.test(ua) && navigator.maxTouchPoints > 1);   // iPadOS reports a Mac
  var stores = document.querySelectorAll('[data-store]');
  for (var i = 0; i < stores.length; i++) {
    var s = stores[i], ios = s.getAttribute('data-store') === 'ios';
    s.href = ios ? IOS : PLAY;
    if ((android && ios) || (apple && !ios)) s.style.display = 'none';
  }
  var m = /^\/j\/([A-Za-z0-9_-]{8,40})\/?$/.exec(location.pathname);
  if (!m) { document.body.className += ' invalid'; return; }
  var token = m[1];
  var href = android
    ? 'intent://join/' + token + '#Intent;scheme=syncgo;package=app.syncgather.mobile;S.browser_fallback_url=' + encodeURIComponent(PLAY) + ';end'
    : 'syncgo://join/' + token;
  var opens = document.querySelectorAll('[data-open]');
  for (var j = 0; j < opens.length; j++) opens[j].href = href;
})();
