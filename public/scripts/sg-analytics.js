/* Google Analytics 4 with Consent Mode v2.
   Visitors in the EU, EEA, UK and Switzerland are asked first (cookie banner);
   everyone else is measured straight away. Ads features stay off everywhere.
   Choice is remembered in localStorage ("sv_analytics_consent"). */
(function () {
  var GA_ID = 'G-BQ2D1ZLHEC';
  var PRIVACY_URL = '/privacy-policy';
  var KEY = 'sv_analytics_consent';
  var ASK = ['AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IE','IT','LV','LT','LU','MT','NL','PL','PT','RO','SK','SI','ES','SE','IS','LI','NO','GB','CH'];

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = window.gtag || gtag;

  // Ask-first regions: nothing stored until the visitor accepts.
  gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied', region: ASK, wait_for_update: 500 });
  // Everywhere else: analytics on, ads off.
  gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' });

  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  if (saved === 'granted' || saved === 'denied') gtag('consent', 'update', { analytics_storage: saved });

  gtag('js', new Date());
  gtag('config', GA_ID);
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
  document.head.appendChild(s);

  // Show the banner only to visitors whose device is set to a European time zone.
  var tz = '';
  try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
  var inEurope = /^Europe\//.test(tz) || /^Atlantic\/(Reykjavik|Canary|Madeira|Azores|Faroe)$/.test(tz);
  if (saved || !inEurope) return;

  function choose(v) {
    try { localStorage.setItem(KEY, v); } catch (e) {}
    gtag('consent', 'update', { analytics_storage: v });
    if (v === 'granted' && typeof window.clarity === 'function') window.clarity('consent');
    var b = document.getElementById('sv-consent');
    if (b) b.remove();
  }

  function show() {
    if (document.getElementById('sv-consent')) return;
    var b = document.createElement('div');
    b.id = 'sv-consent';
    b.setAttribute('role', 'dialog');
    b.setAttribute('aria-label', 'Cookie preferences');
    b.style.cssText = 'position:fixed;left:16px;bottom:16px;z-index:2147483000;max-width:min(380px,calc(100vw - 32px));box-sizing:border-box;padding:16px 18px;border-radius:12px;background:rgba(18,18,18,.96);color:#ecebe8;box-shadow:0 12px 40px rgba(0,0,0,.45),inset 0 0 0 1px rgba(255,255,255,.12);font:14px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif';
    var link = PRIVACY_URL ? ' <a href="' + PRIVACY_URL + '" style="color:#ecebe8;text-decoration:underline;text-underline-offset:2px">Privacy policy</a>' : '';
    var btn = 'cursor:pointer;min-height:36px;padding:8px 16px;border-radius:8px;font:600 13px/1 system-ui,-apple-system,Roboto,Arial,sans-serif;';
    b.innerHTML = '<p style="margin:0 0 12px">We use analytics cookies to see how visitors use this site. Nothing is stored unless you accept.' + link + '</p>' +
      '<div style="display:flex;gap:8px;justify-content:flex-end">' +
      '<button type="button" data-c="denied" style="' + btn + 'border:1px solid rgba(255,255,255,.25);background:transparent;color:#ecebe8">Decline</button>' +
      '<button type="button" data-c="granted" style="' + btn + 'border:1px solid #ecebe8;background:#ecebe8;color:#121212">Accept</button></div>';
    b.addEventListener('click', function (e) {
      var v = e.target && e.target.getAttribute && e.target.getAttribute('data-c');
      if (v) choose(v);
    });
    document.body.appendChild(b);
  }

  if (document.body) show(); else document.addEventListener('DOMContentLoaded', show);
})();
