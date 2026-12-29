// Jedan stil pojavljivanja: blago podizanje uz providnost, samo jednom. Hero se ne dira.
// Ako GSAP ne stigne ili je ukljuceno "smanji pokrete", sve ostaje vidljivo.
(function () {
  // GSAP se ucitava tek posle strane, da spor server ne zadrzi prikaz sajta
  var B = 'https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/';
  function ucitaj(fajl, otisak, dalje) {
    var s = document.createElement('script');
    s.src = B + fajl; s.integrity = otisak; s.crossOrigin = 'anonymous'; s.onload = dalje;
    document.head.appendChild(s);
  }
  ucitaj('gsap.min.js', 'sha384-HOvlOYPIs/zjoIkWUGXkVmXsjr8GuZLV+Q+rcPwmJOVZVpvTSXQChiN4t9Euv9Vc', function () {
    ucitaj('ScrollTrigger.min.js', 'sha384-P8VzCVnT9NBUkMrpcIZrJbA7EBjJvh/fJS6PmP+4nLIM284DtsImIv8D0fFjIkeh', pokreni);
  });
  function pokreni() {
  gsap.registerPlugin(ScrollTrigger);
  var grupe = ['#radovi .strip', '#ponuda article', '#usluge .strip', '#usluge .bento', '#sta-dobijate .cmp', '#kontakt .box'];
  var pokusaji = 0;
  // sadrzaj crta dc runtime posle ucitavanja, pa cekamo da se pojavi
  (function cekaj() {
    var spremno = ['#kontakt .box', '#sta-dobijate .cmp', '#usluge .strip, #usluge .bento'].every(function (s) { return document.querySelector(s); });
    if (!spremno && pokusaji++ < 100) return setTimeout(cekaj, 100);
    gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', function () {
      grupe.forEach(function (g) {
        // ono sto se vec vidi ne sakrivamo pa ponovo prikazujemo
        var els = gsap.utils.toArray(g).filter(function (e) { return e.getBoundingClientRect().top > innerHeight; });
        if (!els.length) return;
        gsap.from(els, {
          y: 24, opacity: 0, duration: 0.5, ease: 'power3.out', stagger: 0.06,
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: els[0], start: 'top 90%', once: true }
        });
      });
    });
    var t;
    new ResizeObserver(function () { clearTimeout(t); t = setTimeout(function () { ScrollTrigger.refresh(); }, 200); }).observe(document.body);
  })();
  }
})();
