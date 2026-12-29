/* GelStick: enabled only on the final exported gelstick.ru site. */
(() => {
  'use strict';
  if (location.hostname !== 'gelstick.ru' && location.hostname !== 'www.gelstick.ru') return;
  const tag = document.currentScript;
  const id = Number(tag?.dataset.counter);
  if (!Number.isSafeInteger(id) || id <= 0) return;
  const src = 'https://mc.yandex.ru/metrika/tag.js?id=' + id;
  window.ym = window.ym || function () { (window.ym.a = window.ym.a || []).push(arguments); };
  window.ym.l = Date.now();
  if (!Array.from(document.scripts).some(script => script.src === src)) {
    const script = document.createElement('script');
    script.async = true;
    script.src = src;
    document.head.appendChild(script);
  }
  window.ym(id, 'init', {
    ssr: true, webvisor: tag.dataset.webvisor === '1', clickmap: true,
    ecommerce: 'dataLayer', referrer: document.referrer, url: location.href,
    accurateTrackBounce: true, trackLinks: true
  });
})();
