// Bygger sidhuvud, galleri, tester, skills och sidfot av det som står i innehall.js.
{
  const el = (tagg, egenskaper = {}, ...barn) => {
    const e = Object.assign(document.createElement(tagg), egenskaper);
    e.append(...barn.filter(Boolean));
    return e;
  };
  const plats = id => document.getElementById(id);
  const lugn = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const arFilm = fil => /\.(mp4|webm|mov)$/i.test(fil);

  function media(fil, alt, kontroller) {
    const m = arFilm(fil)
      ? el("video", { src: fil, muted: true, loop: true, playsInline: true, preload: "metadata",
          controls: kontroller, autoplay: !lugn, ariaLabel: alt })
      : el("img", { src: fil, alt });
    m.onerror = () => m.replaceWith(el("p", { className: "saknas",
      textContent: `Hittar inte ${fil}. Kontrollera att filen är uppladdad och att namnet stämmer, även stora och små bokstäver.` }));
    return m;
  }

  // Sidhuvud
  const har = location.pathname.split("/").pop() || "index.html";
  const huvud = plats("huvud");
  huvud.append(
    el("a", { className: "namn", href: "index.html" },
      el("strong", { textContent: SIDA.namn }), el("span", { textContent: SIDA.titel })),
    el("nav", { ariaLabel: "Meny" }, ...SIDA.meny.map(m => {
      const a = el("a", { href: m.fil, textContent: m.namn });
      // GitHub Pages visar även sidor utan .html i adressen.
      if (m.fil === har || m.fil === har + ".html") a.setAttribute("aria-current", "page");
      return a;
    })));

  // Portfolio
  if (plats("galleri")) {
    plats("intro").append(SIDA.intro + " ", el("a", { href: "#kontakt", textContent: "Om mig och kontakt" }));
    const ruta = plats("arbete");
    let oppnad;
    const byt = andra => document.startViewTransition && !lugn ? document.startViewTransition(andra).finished : (andra(), Promise.resolve());

    const oppna = (arbete, knapp) => {
      const forsta = () => ruta.querySelector(".filer > *");
      oppnad = knapp;
      knapp.firstChild.style.viewTransitionName = "arbete";
      byt(() => {
        knapp.firstChild.style.viewTransitionName = "";
        plats("arbete-titel").textContent = arbete.titel;
        plats("arbete-program").textContent = arbete.program;
        plats("arbete-text").textContent = arbete.text;
        ruta.querySelector(".filer").replaceChildren(...arbete.filer.map(f => media(f, arbete.titel, true)));
        forsta().style.viewTransitionName = "arbete";
        ruta.showModal();
        ruta.scrollTop = 0;
      }).then(() => { if (forsta()) forsta().style.viewTransitionName = ""; });
    };
    ruta.querySelector("button").onclick = () => ruta.close();
    ruta.onclose = () => { ruta.querySelector(".filer").replaceChildren(); oppnad.focus({ preventScroll: true }); };

    plats("galleri").append(...ARBETEN.map(arbete => {
      const knapp = el("button", { type: "button", className: arbete.bredd === "halv" ? "halv" : "hel" },
        el("span", { className: "bild" }, media(arbete.filer[0], "", false)),
        el("span", { className: "titel", textContent: arbete.titel }),
        el("span", { className: "program", textContent: arbete.program }));
      knapp.onclick = () => oppna(arbete, knapp);
      return knapp;
    }));
  }

  // Tester
  if (plats("tester")) {
    const visa = () => {
      const test = TESTER.find(t => "#" + t.mapp === location.hash) || TESTER[0];
      if (!test) { plats("testyta").hidden = true; plats("tester").textContent = "Det finns inga tester här än."; return; }
      const fil = `tester/${test.mapp}/index.html`;
      for (const a of plats("tester").children) a.toggleAttribute("aria-current", a.hash === "#" + test.mapp);
      plats("test-namn").textContent = test.namn;
      plats("test-text").textContent = test.text;
      plats("test-lank").href = fil;
      // Ny ram varje gång, så att bakåtknappen inte fastnar i testet.
      plats("ram").replaceChildren(el("iframe", { src: fil, title: test.namn, allow: "fullscreen" }));
    };
    plats("tester").append(...TESTER.map(t => el("a", { href: "#" + t.mapp, textContent: t.namn })));
    addEventListener("hashchange", visa);
    visa();
  }

  // Skills
  if (plats("skills")) plats("skills").append(...SKILLS.map(g => el("section", {},
    el("h2", { textContent: g.grupp }),
    el("ul", {}, ...g.lista.map(s => el("li", {},
      el("strong", { textContent: s.namn }), el("span", { textContent: s.text })))))));

  // Sidfot
  const lank = (href, text) => href && el("li", {}, el("a", { href, textContent: text }));
  plats("kontakt").append(
    SIDA.portratt && el("img", { src: SIDA.portratt, alt: "Porträtt av " + SIDA.namn }) || "",
    el("div", {}, el("h2", { textContent: "Om mig" }), el("p", { textContent: SIDA.om })),
    el("ul", {},
      lank(SIDA.epost && "mailto:" + SIDA.epost, SIDA.epost),
      lank(SIDA.telefon && "tel:" + SIDA.telefon.replace(/[^\d+]/g, ""), SIDA.telefon),
      lank(SIDA.instagram, "Instagram"),
      lank(SIDA.linkedin, "LinkedIn"),
      lank(SIDA.cv, "CV som PDF")));
}
