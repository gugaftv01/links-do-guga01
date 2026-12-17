(function () {
  let cfg = window.LINKS_CONFIG;
  if (!cfg) return;
  const CHAVE_CACHE = "links-guga-cache";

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

  // Só aceita endereços seguros vindos do links.js ou do Firebase:
  // links em http(s), mailto: e tel:; imagens em http(s) ou arquivos do próprio site.
  // Bloqueia javascript:, data: e outros esquemas que poderiam rodar código.
  function urlSegura(url, esquemas) {
    if (typeof url !== "string" || !url.trim()) return null;
    try {
      const u = new URL(url.trim(), location.href);
      return esquemas.includes(u.protocol) ? url.trim() : null;
    } catch {
      return null;
    }
  }
  const linkSeguro = (url) => urlSegura(url, ["https:", "http:", "mailto:", "tel:"]) || "#";
  const imagemSegura = (url) => urlSegura(url, ["https:", "http:"]);
  const corSegura = (c) => (typeof c === "string" && /^#[0-9a-f]{3,8}$/i.test(c.trim()) ? c.trim() : "#7c5cff");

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
    const url = linkSeguro(item.url);
    const imagem = imagemSegura(item.imagem);
    const externo = /^https?:\/\//i.test(url);
    const attrs = {
      class: ("link " + extraClass + (imagem ? " banner" : "")).trim(),
      href: comUtm(url, item.campanha),
      target: externo ? "_blank" : null,
      rel: externo ? "noopener noreferrer" : null,
    };

    const texto = el("span", { class: "texto" }, [
      el("span", { class: "titulo", text: item.titulo }),
      item.descricao ? el("span", { class: "desc", text: item.descricao }) : null,
    ]);
    const seta = el("span", { class: "seta" }, icon("fa-solid fa-arrow-right"));
    const selo = item.selo ? el("span", { class: "selo", text: item.selo }) : null;

    if (imagem) {
      // Card só com a arte (igual à página do Rodrigo Silva). O texto fica no alt.
      return el("a", attrs, [
        selo,
        el("img", {
          src: imagem,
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

  // Firebase guarda listas como objetos ({0: ..., 1: ...}) e apaga listas vazias.
  // Isto devolve sempre uma lista, na ordem certa, sem buracos.
  function lista(x) {
    if (!x) return [];
    if (Array.isArray(x)) return x.filter(Boolean);
    return Object.keys(x)
      .sort((a, b) => (isNaN(a) || isNaN(b) ? a.localeCompare(b) : a - b))
      .map((k) => x[k])
      .filter(Boolean);
  }

  function render(dados) {
    cfg = dados;
    for (const id of ["avatar", "nome", "redes", "destaques", "secoes"]) $(id).replaceChildren();

    // Cor de destaque
    document.documentElement.style.setProperty("--accent", corSegura(cfg.corDestaque));

    // Perfil
    const p = cfg.perfil || {};
    document.title = p.nome ? `Links do ${p.nome}` : document.title;
    const avatar = $("avatar");
    const foto = imagemSegura(p.foto);
    if (foto) {
      avatar.append(el("img", { src: foto, alt: `Foto de ${p.nome || "perfil"}` }));
    } else {
      const iniciais = (p.nome || "?").split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
      avatar.append(el("span", { text: iniciais, "aria-hidden": "true" }));
    }
    $("nome").append(p.nome || "");
    if (p.verificado) $("nome").append(el("i", { class: "fa-solid fa-circle-check", title: "Verificado" }));
    $("usuario").textContent = p.usuario || "";
    $("bio").textContent = p.bio || "";

    // Redes
    for (const r of lista(cfg.redes)) {
      const url = linkSeguro(r.url);
      const externo = /^https?:\/\//i.test(url);
      $("redes").append(
        el("a", {
          href: comUtm(url),
          "aria-label": r.nome,
          title: r.nome,
          target: externo ? "_blank" : null,
          rel: externo ? "noopener noreferrer" : null,
        }, icon(r.icone))
      );
    }

    // Destaques
    for (const d of lista(cfg.destaques)) if (!d.oculto) $("destaques").append(card(d, "destaque"));

    // Seções
    let atraso = 0;
    for (const s of lista(cfg.secoes)) {
      const itens = el("div", { class: "lista" });
      for (const l of lista(s.links)) {
        if (l.oculto) continue; // oculto: true esconde o link sem apagar
        const c = card(l);
        c.style.animationDelay = `${(atraso += 40)}ms`;
        itens.append(c);
      }
      $("secoes").append(el("section", { class: "secao" }, [s.titulo ? el("h2", { text: s.titulo }) : null, itens]));
    }

    $("rodape").textContent = cfg.rodape || "";
  }

  // 1) Mostra na hora: a última versão vista neste aparelho, ou o links.js.
  let inicial = window.LINKS_CONFIG;
  try {
    const salvo = JSON.parse(localStorage.getItem(CHAVE_CACHE) || "null");
    if (salvo && salvo.secoes) inicial = salvo;
  } catch {}
  render(inicial);

  // 2) Depois liga no Firebase e atualiza ao vivo em todos os aparelhos.
  // Impressão digital (SRI) das bibliotecas do Firebase 10.12.2: se o arquivo
  // vier diferente do original, o navegador não roda e a página usa o links.js.
  // Ao trocar a versão do Firebase, troque também estes códigos.
  const SRI = {
    "firebase-app-compat.js": "sha384-AQ3POAMqIhwS81FrUH95ekxqBZHeP5tG2JfEL3+7GuTtfRLWnrRh32UxwzM+//A9",
    "firebase-database-compat.js": "sha384-1/m+A1jVWbD3yiK3/vtFvm1+LjK1WLpSoDY+Kaxppwn/yP9BVSgdHTNQVOjrzUO5",
  };
  function carregarScript(src) {
    return new Promise((ok, erro) => {
      const s = document.createElement("script");
      const hash = SRI[src.split("/").pop()];
      if (hash) { s.integrity = hash; s.crossOrigin = "anonymous"; }
      s.src = src;
      s.onload = ok;
      s.onerror = erro;
      document.head.append(s);
    });
  }

  const fb = window.FIREBASE_LINKS;
  if (fb && fb.config && window.location.protocol !== "file:") {
    const v = "10.12.2";
    carregarScript(`https://www.gstatic.com/firebasejs/${v}/firebase-app-compat.js`)
      .then(() => carregarScript(`https://www.gstatic.com/firebasejs/${v}/firebase-database-compat.js`))
      .then(() => {
        const app = firebase.apps.length ? firebase.app() : firebase.initializeApp(fb.config);
        app.database().ref(fb.caminho || "links").on(
          "value",
          (snap) => {
            const dados = snap.val();
            if (!dados || !dados.secoes) return; // banco vazio: continua com o links.js
            render(dados);
            try { localStorage.setItem(CHAVE_CACHE, JSON.stringify(dados)); } catch {}
          },
          (e) => console.warn("Firebase: sem permissão para ler os links", e)
        );
      })
      .catch((e) => console.warn("Firebase não carregou; usando links.js", e));
  }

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
