/* Ghost Ship Files visitor analytics and affiliate click tracking. */
(function () {
  var measurementId = "G-07QLKL4BG1";
  var liveHost = location.hostname === "ghostshipfiles.com" || location.hostname === "www.ghostshipfiles.com";
  if (!liveHost || !/^G-[A-Z0-9]+$/.test(measurementId) || measurementId === "G-XXXXXXXXXX") return;

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag("js", new Date());
  gtag("config", measurementId, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false
  });

  var tag = document.createElement("script");
  tag.async = true;
  tag.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(measurementId);
  document.head.appendChild(tag);

  var stores = ["amazon.com", "amzn.to", "walmrt.us", "walmart.com"];
  function trackClick(event) {
    if (event.type === "auxclick" && event.button !== 1) return;
    var element = event.target;
    if (element && element.nodeType !== 1) element = element.parentElement;
    var link = element && element.closest ? element.closest("a[href]") : null;
    if (!link) return;
    var url;
    try { url = new URL(link.getAttribute("href"), document.baseURI); }
    catch (error) { return; }
    if (url.protocol !== "https:" && url.protocol !== "http:") return;
    var host = url.hostname.toLowerCase().replace(/\.$/, "");
    var matched = stores.some(function (store) {
      return host === store || host.endsWith("." + store);
    });
    if (!matched) return;
    gtag("event", "affiliate_click", {
      link_host: url.host,
      transport_type: "beacon",
      send_to: measurementId
    });
  }
  document.addEventListener("click", trackClick, true);
  document.addEventListener("auxclick", trackClick, true);
})();
