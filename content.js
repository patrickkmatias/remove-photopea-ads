(() => {
  "use strict";

  const AD_IFRAME_HOSTS = [
    "googlesyndication.com",
    "doubleclick.net",
    "adtrafficquality.google",
    "openx.net",
    "rubiconproject.com",
    "pubmatic.com",
    "33across.com",
    "360yield.com",
    "onetag-sys.com",
    "lijit.com",
    "criteo.com",
    "yellowblue.io",
    "nextmillmedia.com",
    "smilewanted.com",
    "marphezis.com",
    "kueezrtb.com",
  ];

  const hideElement = (element) => {
    if (!element) {
      return;
    }

    element.style.setProperty("display", "none", "important");
    element.style.setProperty("visibility", "hidden", "important");
    element.style.setProperty("opacity", "0", "important");
    element.style.setProperty("pointer-events", "none", "important");
  };

  const isAdIframe = (iframe) => {
    const src = iframe.getAttribute("src") || "";
    return AD_IFRAME_HOSTS.some((host) => src.includes(host));
  };

  const removePhotopeaAds = () => {
    const directSelectors = [
      ".pgAdWrapper",
      ".adSpinner.ad-slot__label",
      "[id^='div-gpt-ad-photopeacom']",
      "[id*='google_ads_iframe_']",
      "iframe[aria-label='Advertisement']",
      "iframe[title='3rd party ad content']",
    ];

    document.querySelectorAll(directSelectors.join(",")).forEach(hideElement);

    document.querySelectorAll(".app > div").forEach((column) => {
      if (column.querySelector(".pgAdWrapper")) {
        hideElement(column);
      }
    });

    document.querySelectorAll("iframe").forEach((iframe) => {
      if (isAdIframe(iframe)) {
        hideElement(iframe);
      }
    });
  };

  let scheduled = false;
  const scheduleClean = () => {
    if (scheduled) {
      return;
    }
    scheduled = true;
    requestAnimationFrame(() => {
      scheduled = false;
      removePhotopeaAds();
    });
  };

  const observer = new MutationObserver(scheduleClean);
  observer.observe(document.documentElement, {
    childList: true,
    subtree: true,
  });

  scheduleClean();
  window.addEventListener("load", scheduleClean, { once: true });
  setTimeout(scheduleClean, 750);
  setTimeout(scheduleClean, 2000);
})();
