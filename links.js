/* ==========================================================
   EDITE SÓ ESTE ARQUIVO para mudar a sua página de links.
   ----------------------------------------------------------
   Cada link pode ser:
   - um BANNER (como na página do Rodrigo Silva): use  imagem: "img/arquivo.webp"
     (tamanho ideal 1200 x 500). O título e a descrição viram o texto
     alternativo, para leitores de tela.
   - um BOTÃO com ícone: use  icone: "fa-solid fa-book"  (qualquer ícone grátis
     do Font Awesome 6: https://fontawesome.com/search?o=r&m=free).
   A ordem aqui é a ordem na página: deixe o mais importante primeiro.
   ========================================================== */

window.LINKS_CONFIG = {
  perfil: {
    nome: "Guga",
    usuario: "guga-sites.com.br",
    bio: "Sites e apps que eu criei. Toque em um para acessar 👇",
    // Foto: coloque o arquivo na pasta img/ (ex.: img/foto.jpg) ou use um link.
    // Deixe vazio ("") para mostrar as iniciais.
    foto: "",
    verificado: false,
  },

  // Cor principal dos destaques (brilho do fundo, bordas, ícones).
  corDestaque: "#7c5cff",

  // Acrescenta utm_source / utm_medium em todos os links automaticamente.
  utm: {
    ativo: true,
    source: "instagram",
    medium: "bio",
  },

  // Ícones redondos no topo. Acrescente Instagram, WhatsApp etc. quando quiser:
  // { nome: "Instagram", icone: "fa-brands fa-instagram", url: "https://instagram.com/SEU_USUARIO" },
  // { nome: "WhatsApp", icone: "fa-brands fa-whatsapp", url: "https://wa.me/55DDDNUMERO" },
  redes: [
    { nome: "GitHub", icone: "fa-brands fa-github", url: "https://github.com/gugaftv01" },
  ],

  destaques: [],

  secoes: [
    {
      titulo: "", // sem título: só os banners, um embaixo do outro
      links: [
        {
          titulo: "AcessRun",
          descricao: "Corrida inclusiva: treinos, rotas acessíveis e provas com categoria PCD",
          imagem: "img/acessrun.webp",
          url: "https://acessrun.guga-sites.com.br/",
          campanha: "acessrun",
        },
        {
          titulo: "Chaveamento de futevôlei",
          descricao: "Chaves e jogos dos campeonatos ao vivo",
          imagem: "img/chaveamento.webp",
          url: "https://chaveamento.guga-sites.com.br/",
          campanha: "chaveamento",
        },
        {
          titulo: "IASD Primavera",
          descricao: "Site da Igreja Adventista do Primavera",
          imagem: "img/iasd.webp",
          url: "https://iasdprimavera.guga-sites.com.br/",
          campanha: "iasd-primavera",
        },
        {
          titulo: "Jander Venâncio, corretor de imóveis",
          descricao: "Imóveis à venda e atendimento no WhatsApp",
          imagem: "img/jander.webp",
          url: "https://jandervenanciocorretorimobiliario.guga-sites.com.br/",
          campanha: "jander",
        },
        {
          titulo: "Chá Rifa de Casa Nova: Marcela & V.Gustavo",
          descricao: "Escolha seu número da sorte",
          imagem: "img/rifa.webp",
          url: "https://rifa-gugaftv.web.app/",
          campanha: "rifa",
        },
        {
          titulo: "Liturgia",
          descricao: "Programação do culto, momento a momento",
          imagem: "img/liturgia.webp",
          url: "https://gugaftv01.github.io/LITURGIA_IGREJA/",
          campanha: "liturgia",
        },
        {
          titulo: "Dinâmicas Bíblicas",
          descricao: "7 dinâmicas para jogar com a igreja no telão",
          imagem: "img/dinamica.webp",
          url: "https://gugaftv01.github.io/DINAMICA_IGREJA/",
          campanha: "dinamica",
        },
      ],
    },
  ],

  rodape: "Feito por Guga · guga-sites.com.br",
};
