/* Comportamenti del tema: testata, menu, busta, animazioni, demo, galleria, varianti */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const riduci = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* testata: bordo quando si scorre */
  const testata = $(".testata");
  if (testata) {
    const agg = () => testata.classList.toggle("scorsa", scrollY > 8);
    addEventListener("scroll", agg, { passive: true }); agg();
  }

  /* menu mobile */
  const apriMenu = $(".apri-menu"), nav = $(".navigazione");
  if (apriMenu && nav) {
    const chiudi = () => { nav.classList.remove("aperta"); apriMenu.setAttribute("aria-expanded", "false"); };
    apriMenu.addEventListener("click", () => apriMenu.setAttribute("aria-expanded", String(nav.classList.toggle("aperta"))));
    $$("a", nav).forEach(a => a.addEventListener("click", chiudi));
    addEventListener("keydown", e => e.key === "Escape" && chiudi());
  }

  /* busta della home: si apre al tocco, con pioggia di foglie */
  const foglie = () => {
    if (riduci) return;
    for (let i = 0; i < 22; i++) {
      const f = document.createElement("i");
      f.className = "foglia";
      f.style.cssText = `left:${Math.random() * 100}vw;--s:${8 + Math.random() * 10}px;--d:${4 + Math.random() * 3}s;--r:${Math.random() * 1.2}s;--a:${Math.random() * 360}deg;--x:${(Math.random() - .5) * 40}vw`;
      document.body.appendChild(f);
      f.addEventListener("animationend", () => f.parentNode && f.parentNode.removeChild(f));
    }
  };
  $$("[data-busta]").forEach(scena => {
    const apri = () => {
      const aperta = scena.classList.toggle("aperta");
      scena.setAttribute("aria-pressed", String(aperta));
      if (aperta) { navigator.vibrate?.(15); setTimeout(foglie, 300); }
    };
    scena.addEventListener("click", apri);
    scena.addEventListener("keydown", e => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), apri()));
  });

  /* animazioni allo scorrimento */
  const io = "IntersectionObserver" in window && new IntersectionObserver(es => es.forEach(x => {
    if (x.isIntersecting) { x.target.classList.add("visto"); io.unobserve(x.target); }
  }), { threshold: .12, rootMargin: "0px 0px -40px" });
  $$(".appare").forEach(el => io ? io.observe(el) : el.classList.add("visto"));

  /* demo: carica l'invito nel telefono solo quando si avvicina allo schermo */
  $$("[data-demo]").forEach(box => {
    const carica = () => {
      if ($("iframe", box)) return;
      const f = document.createElement("iframe");
      f.src = box.dataset.demo; f.title = "Invito dimostrativo"; f.allow = "autoplay; fullscreen";
      f.addEventListener("load", () => { const s = $(".telefono-segnaposto", box); s && (s.hidden = true); });
      box.appendChild(f);
    };
    if (io) new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { carica(); o.disconnect(); } }, { rootMargin: "300px" }).observe(box);
    else carica();
  });

  /* galleria prodotto */
  $$("[data-galleria]").forEach(g => {
    const grande = $("[data-galleria-grande]", g);
    $$("[data-galleria-mini]", g).forEach(b => b.addEventListener("click", () => {
      grande.srcset = b.dataset.srcset || ""; grande.src = b.dataset.src; grande.alt = b.dataset.alt || "";
      $$("[data-galleria-mini]", g).forEach(x => x.setAttribute("aria-current", String(x === b)));
    }));
  });

  /* varianti: aggiorna prezzo e disponibilità */
  $$("[data-varianti]").forEach(sel => {
    const dati = JSON.parse(document.getElementById(sel.dataset.varianti).textContent);
    const form = sel.closest("form"), info = sel.closest(".prodotto-info") || document;
    const prezzo = $("[data-prezzo]", info), bottone = $("[name=add]", form);
    sel.addEventListener("change", () => {
      const v = dati.find(v => String(v.id) === sel.value); if (!v) return;
      if (prezzo) prezzo.textContent = v.prezzo;
      if (bottone) { bottone.disabled = !v.disponibile; bottone.textContent = v.disponibile ? bottone.dataset.testo : "Non disponibile"; }
      const u = new URL(location.href); u.searchParams.set("variant", v.id); history.replaceState(null, "", u);
    });
  });

  /* quantità nel carrello: invio automatico */
  $$("[data-aggiorna-carrello]").forEach(i => i.addEventListener("change", () => i.form.requestSubmit()));
})();
