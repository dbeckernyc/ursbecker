// Fotofenster: jedes Foto mit data-gruppe öffnet sich gross, geordnet wie auf der Seite.
const fenster = document.querySelector('.fenster');
const buehne = fenster.querySelector('.buehne');
const legende = fenster.querySelector('.legende');
const ruhig = matchMedia('(prefers-reduced-motion: reduce)');
let fotos = [];
let stelle = 0;

function beschriften() {
  const text = fotos[stelle].dataset.legende;
  legende.textContent = `${text ? text + ' · ' : ''}${stelle + 1} von ${fotos.length}`;
}

function zeigen(n, gleitend = true) {
  stelle = (n + fotos.length) % fotos.length;
  buehne.scrollTo({
    left: stelle * buehne.clientWidth,
    behavior: gleitend && !ruhig.matches ? 'smooth' : 'instant',
  });
  beschriften();
}

function oeffnen(knopf) {
  const gruppe = knopf.dataset.gruppe;
  fotos = [...document.querySelectorAll(`[data-gruppe="${gruppe}"]`)];
  fenster.querySelector('strong').textContent = gruppe;
  buehne.replaceChildren(...fotos.map((k) => {
    const klein = k.querySelector('img');
    const gross = new Image(klein.getAttribute('width'), klein.getAttribute('height'));
    gross.loading = 'lazy';
    gross.alt = klein.alt;
    gross.src = k.dataset.gross;
    const platz = document.createElement('div');
    platz.append(gross);
    return platz;
  }));
  fenster.showModal();
  zeigen(fotos.indexOf(knopf), false);
}

document.querySelectorAll('[data-gruppe]').forEach((k) => k.addEventListener('click', () => oeffnen(k)));
fenster.querySelector('.zu').addEventListener('click', () => fenster.close());
fenster.querySelector('.zurueck').addEventListener('click', () => zeigen(stelle - 1));
fenster.querySelector('.vor').addEventListener('click', () => zeigen(stelle + 1));
fenster.addEventListener('keydown', (e) => {
  const schritt = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
  if (!schritt) return;
  e.preventDefault();
  zeigen(stelle + schritt);
});
// Nach dem Wischen: Zähler nachführen
let pause;
buehne.addEventListener('scroll', () => {
  clearTimeout(pause);
  pause = setTimeout(() => {
    if (!fenster.open) return;
    stelle = Math.round(buehne.scrollLeft / buehne.clientWidth);
    beschriften();
  }, 120);
});
addEventListener('resize', () => { if (fenster.open) zeigen(stelle, false); });

// Menü: roter Strich unter dem aktuellen Bereich. Landart gehört zu Kunst.
const links = document.querySelectorAll('.kopf nav a');
const waechter = new IntersectionObserver((eintraege) => {
  for (const { isIntersecting, target } of eintraege) {
    if (!isIntersecting) continue;
    const ziel = '#' + (target.id === 'landart' ? 'kunst' : target.id);
    links.forEach((a) => {
      if (a.getAttribute('href') === ziel) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  }
}, { rootMargin: '-40% 0px -59% 0px' });
document.querySelectorAll('main > section').forEach((s) => waechter.observe(s));
