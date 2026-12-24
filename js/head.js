/* Blocking, before the stylesheet: arms the entrance only if motion is allowed. */
(function(){try{if(!window.matchMedia||!matchMedia('(prefers-reduced-motion: reduce)').matches)
  document.documentElement.classList.add('anim');}catch(e){}})();
