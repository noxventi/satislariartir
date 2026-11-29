/**
 * Sağlık açılış sayfası (/doktorlar-icin-seo/) betiği. Her şey ilerletici geliştirmedir: betik çalışmasa da sayfa okunur,
 * sahneler bitmiş hâlleriyle durur, katalog iner.
 *
 * - Üst alandaki arama kutusu: hasta aramaları sırayla yazılır. Hareket azaltma tercihinde ilk arama sabit kalır.
 * - [data-sahne]: görünüme girince bir kez oynar (data-oyna). Canlandırmalar CSS'tedir; burada yalnız tetiklenir.
 * - Katalog bağlantısı: tıklanınca "indirme başladı" notu görünür. Ölçüm olayı site.ts içinde data-olay ile yazılır.
 */
const hareketAz = matchMedia('(prefers-reduced-motion: reduce)').matches;

function aramaKutusu() {
  const el = document.querySelector<HTMLElement>('[data-arama-yazi]');
  if (!el || hareketAz) return;
  let liste: string[] = [];
  try {
    liste = JSON.parse(el.dataset.aramalar || '[]');
  } catch {
    return;
  }
  if (liste.length < 2) return;

  let sira = 0;
  let harf = liste[0].length;
  let yaziyor = false;
  let gorunur = true;

  const adim = () => {
    // Sekme arkadayken ya da kutu ekran dışındayken yazmayı bekletir.
    if (!gorunur || document.hidden) return void setTimeout(adim, 500);
    const hedef = liste[sira];
    if (yaziyor) {
      harf += 1;
      el.textContent = hedef.slice(0, harf);
      if (harf >= hedef.length) {
        yaziyor = false;
        return void setTimeout(adim, 2100);
      }
      return void setTimeout(adim, 58 + Math.random() * 46);
    }
    harf -= 1;
    el.textContent = hedef.slice(0, Math.max(harf, 0));
    if (harf <= 0) {
      sira = (sira + 1) % liste.length;
      yaziyor = true;
      return void setTimeout(adim, 280);
    }
    setTimeout(adim, 24);
  };

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([g]) => (gorunur = g.isIntersecting)).observe(el);
  }
  setTimeout(adim, 2600);
}

function sahneler() {
  const hepsi = [...document.querySelectorAll<HTMLElement>('[data-sahne]')];
  if (!hepsi.length) return;
  const oynat = (el: Element) => el.setAttribute('data-oyna', '');
  if (hareketAz || !('IntersectionObserver' in window)) return hepsi.forEach(oynat);
  const io = new IntersectionObserver(
    (girdiler) =>
      girdiler.forEach((g) => {
        if (!g.isIntersecting) return;
        oynat(g.target);
        io.unobserve(g.target);
      }),
    { rootMargin: '0px 0px -8% 0px', threshold: 0.3 },
  );
  hepsi.forEach((el) => io.observe(el));
}

function katalog() {
  const not = document.querySelector<HTMLElement>('[data-katalog-sonra]');
  if (!not) return;
  document.querySelectorAll<HTMLElement>('[data-katalog]').forEach((a) =>
    a.addEventListener('click', () => {
      not.hidden = false;
    }),
  );
}

aramaKutusu();
sahneler();
katalog();
