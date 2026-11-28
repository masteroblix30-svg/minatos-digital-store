// Lightweight analytics. Configure by setting window.GA_MEASUREMENT_ID or window.ANALYTICS_ENDPOINT before this script.
(function(){
  const GA_ID = window.GA_MEASUREMENT_ID || null; // e.g. "G-XXXX"
  const ENDPOINT = window.ANALYTICS_ENDPOINT || null; // your own collector URL

  // Load GA4 if an ID is provided
  if (GA_ID) {
    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    function gtag(){ window.dataLayer.push(arguments); }
    window.gtag = gtag;
    gtag('js', new Date());
    gtag('config', GA_ID, { send_page_view: false });
  }

  function track(name, props){
    props = props || {};
    const payload = Object.assign({ event: name, ts: Date.now(), url: location.href }, props);
    // GA4
    if (window.gtag) { window.gtag('event', name, props); }
    // Custom endpoint
    if (ENDPOINT) {
      try {
        const blob = new Blob([JSON.stringify(payload)], { type: 'application/json' });
        if (navigator.sendBeacon) navigator.sendBeacon(ENDPOINT, blob);
        else fetch(ENDPOINT, { method:'POST', body: JSON.stringify(payload), keepalive:true }).catch(()=>{});
      } catch(e){}
    }
    // Dev console
    if (location.hostname === 'localhost' || location.hostname === '127.0.0.1') {
      console.log('[analytics]', name, props);
    }
  }

  window.track = track;
  // Auto page view
  track('page_view', { page: location.pathname });
})();
