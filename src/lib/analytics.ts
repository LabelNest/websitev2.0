// One Google Analytics 4 tag for the LabelNest website. A single ID and a single snippet.
// The admin pages are not measured; the check runs once, when the page loads, before any tag is loaded.
export const GA_MEASUREMENT_ID = 'G-E4ETE6M94P'

export const GA_SNIPPET = `
if (!/^\\/admin(\\/|$)/.test(location.pathname)) {
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}';
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', '${GA_MEASUREMENT_ID}');
}
`
