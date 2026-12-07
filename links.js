/* ==========================================================
   EDITE SÓ ESTE ARQUIVO para mudar a sua página de links.
   ----------------------------------------------------------
   Ícones: use o nome de qualquer ícone do Font Awesome 6
   (https://fontawesome.com/search?o=r&m=free), por exemplo:
     "fa-brands fa-instagram", "fa-brands fa-youtube",
     "fa-solid fa-cart-shopping", "fa-solid fa-book"
   Imagem: em vez de ícone, você pode usar  imagem: "img/arquivo.webp"
   (ou um link https://...) para mostrar um banner no card.
   ========================================================== */

window.LINKS_CONFIG = {
  perfil: {
    nome: "Guga",
    usuario: "@gugaftv01",
    bio: "Escreva aqui uma frase curta sobre você ✨",
    // Foto: coloque o arquivo na pasta img/ (ex.: img/foto.jpg) ou use um link.
    // Deixe vazio ("") para mostrar as iniciais.
    foto: "",
    verificado: false,
  },

  // Cor principal dos destaques (botões em destaque, bordas, brilho).
  corDestaque: "#7c5cff",

  // Acrescenta utm_source / utm_medium em todos os links automaticamente.
  utm: {
    ativo: true,
    source: "instagram",
    medium: "bio",
  },

  // Ícones redondos no topo (redes sociais / contato).
  redes: [
    { nome: "Instagram", icone: "fa-brands fa-instagram", url: "https://instagram.com/SEU_USUARIO" },
    { nome: "TikTok", icone: "fa-brands fa-tiktok", url: "https://tiktok.com/@SEU_USUARIO" },
    { nome: "YouTube", icone: "fa-brands fa-youtube", url: "https://youtube.com/@SEU_CANAL" },
    { nome: "WhatsApp", icone: "fa-brands fa-whatsapp", url: "https://wa.me/5500000000000" },
    { nome: "E-mail", icone: "fa-solid fa-envelope", url: "mailto:contato@exemplo.com" },
  ],

  // Cards grandes no topo: o que você mais quer que as pessoas cliquem.
  destaques: [
    {
      titulo: "Meu produto principal",
      descricao: "Uma frase que explica por que vale a pena clicar.",
      icone: "fa-solid fa-star",
      url: "https://exemplo.com",
      selo: "NOVO",
      campanha: "produto-principal",
    },
  ],

  // Seções com botões. Crie, apague ou reordene à vontade.
  secoes: [
    {
      titulo: "Produtos e serviços",
      links: [
        { titulo: "Loja", descricao: "Meus produtos", icone: "fa-solid fa-bag-shopping", url: "https://exemplo.com/loja" },
        { titulo: "Curso", descricao: "Aprenda comigo", icone: "fa-solid fa-graduation-cap", url: "https://exemplo.com/curso" },
        { titulo: "Parcerias e publicidade", descricao: "Fale comigo para fechar parceria", icone: "fa-solid fa-handshake", url: "mailto:contato@exemplo.com" },
      ],
    },
    {
      titulo: "Conteúdo grátis",
      links: [
        { titulo: "YouTube", descricao: "Vídeos novos toda semana", icone: "fa-brands fa-youtube", url: "https://youtube.com/@SEU_CANAL" },
        { titulo: "Podcast no Spotify", icone: "fa-brands fa-spotify", url: "https://open.spotify.com/" },
        { titulo: "Twitch", descricao: "Lives", icone: "fa-brands fa-twitch", url: "https://twitch.tv/SEU_USUARIO" },
      ],
    },
    {
      titulo: "Suporte",
      links: [
        { titulo: "Atendimento", descricao: "Dúvidas sobre compras", icone: "fa-solid fa-headset", url: "https://wa.me/5500000000000" },
      ],
    },
  ],

  rodape: "© Guga — todos os direitos reservados",
};
