(function () {
  const cfg = window.LINKS_CONFIG;
  if (!cfg) return;

  const $ = (id) => document.getElementById(id);

  function el(tag, attrs = {}, children = []) {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v === undefined || v === null || v === false) continue;
      if (k === "class") node.className = v;
      else if (k === "text") node.textContent = v;
      else node.setAttribute(k, v);
    }
    for (const c of [].concat(children)) if (c) node.append(c);
    return node;
  }

  const icon = (cls) => el("i", { class: cls, "aria-hidden": "true" });

  // Acrescenta UTMs (sem sobrescrever as que já existirem). Não mexe em mailto:/tel:.
  function comUtm(url, campanha) {
    if (!cfg.utm || !cfg.utm.ativo || !/^https?:\/\//i.test(url)) return url;
    try {
      const u = new URL(url);
      if (!u.searchParams.has("utm_source")) u.searchParams.set("utm_source", cfg.utm.source);
      if (!u.searchParams.has("utm_medium")) u.searchParams.set("utm_medium", cfg.utm.medium);
      if (campanha && !u.searchParams.has("utm_campaign")) u.searchParams.set("utm_campaign", campanha);
      return u.toString();
    } catch {
      return url;
    }
  }

  function card(item, extraClass = "") {
    const externo = /^https?:\/\//i.test(item.url);
    const attrs = {
      class: ("link " + extraClass + (item.imagem ? " banner" : "")).trim(),
      href: comUtm(item.url, item.campanha),
      target: externo ? "_blank" : null,
      rel: externo ? "noopener" : null,
    };

    const texto = el("span", { class: "texto" }, [
      el("span", { class: "titulo", text: item.titulo }),
      item.descricao ? el("span", { class: "desc", text: item.descricao }) : null,
    ]);
    const seta = el("span", { class: "seta" }, icon("fa-solid fa-arrow-right"));
    const selo = item.selo ? el("span", { class: "selo", text: item.selo }) : null;

    if (item.imagem) {
      // Card só com a arte (igual à página do Rodrigo Silva). O texto fica no alt.
      return el("a", attrs, [
        selo,
        el("img", {
          src: item.imagem,
          alt: item.descricao ? `${item.titulo}: ${item.descricao}` : item.titulo,
          loading: "lazy",
          width: 1200,
          height: 500,
        }),
      ]);
    }

    return el("a", attrs, [
      selo,
      el("span", { class: "icone" }, icon(item.icone || "fa-solid fa-link")),
      texto,
      seta,
    ]);
  }

  // Cor de destaque
  if (cfg.corDestaque) document.documentElement.style.setProperty("--accent", cfg.corDestaque);

  // Perfil
  const p = cfg.perfil || {};
  document.title = p.nome ? `Links do ${p.nome}` : document.title;
  const avatar = $("avatar");
  if (p.foto) {
    avatar.append(el("img", { src: p.foto, alt: `Foto de ${p.nome || "perfil"}` }));
  } else {
    const iniciais = (p.nome || "?").split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
    avatar.append(el("span", { text: iniciais, "aria-hidden": "true" }));
  }
  $("nome").append(p.nome || "");
  if (p.verificado) $("nome").append(el("i", { class: "fa-solid fa-circle-check", title: "Verificado" }));
  $("usuario").textContent = p.usuario || "";
  $("bio").textContent = p.bio || "";

  // Redes
  for (const r of cfg.redes || []) {
    const externo = /^https?:\/\//i.test(r.url);
    $("redes").append(
      el("a", {
        href: comUtm(r.url),
        "aria-label": r.nome,
        title: r.nome,
        target: externo ? "_blank" : null,
        rel: externo ? "noopener" : null,
      }, icon(r.icone))
    );
  }

  // Destaques
  for (const d of cfg.destaques || []) $("destaques").append(card(d, "destaque"));

  // Seções
  let atraso = 0;
  for (const s of cfg.secoes || []) {
    const lista = el("div", { class: "lista" });
    for (const l of s.links || []) {
      const c = card(l);
      c.style.animationDelay = `${(atraso += 40)}ms`;
      lista.append(c);
    }
    $("secoes").append(el("section", { class: "secao" }, [s.titulo ? el("h2", { text: s.titulo }) : null, lista]));
  }

  $("rodape").textContent = cfg.rodape || "";

  // Compartilhar
  const toast = $("toast");
  function aviso(msg) {
    toast.textContent = msg;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2000);
  }
  $("compartilhar").addEventListener("click", async () => {
    const url = location.href.split("?")[0];
    if (navigator.share) {
      try { await navigator.share({ title: document.title, url }); } catch {}
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      aviso("Link copiado!");
    } catch {
      aviso(url);
    }
  });
})();
