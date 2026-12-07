# links-do-guga01

Página de "link na bio" do Guga: todos os links em um só lugar, leve, rápida e sem Linktree.

![Prévia](img/preview.png)

## Como editar

Você só precisa mexer em **`links.js`**:

- **perfil**: nome, @, bio e foto (coloque a foto em `img/` e escreva `foto: "img/foto.jpg"`)
- **corDestaque**: a cor principal da página
- **redes**: os ícones redondos do topo
- **destaques**: os cards grandes coloridos (o que você mais quer que cliquem)
- **secoes**: grupos de botões ("Produtos", "Conteúdo grátis", "Suporte"...)
- **utm**: acrescenta `utm_source`/`utm_medium` automaticamente em todos os links

### Ícones
Use qualquer ícone gratuito do Font Awesome 6: https://fontawesome.com/search?o=r&m=free
Copie o nome da classe, por exemplo `fa-brands fa-instagram` ou `fa-solid fa-book`.

### Banners (estilo página do Rodrigo Silva)
Cada site aparece como um banner em `img/` (1200 × 500, `.webp`). Para um site novo, crie a arte
nesse tamanho (Canva serve), salve em `img/` e adicione no `links.js` com `imagem: "img/nome.webp"`.
Se não tiver arte, use `icone:` no lugar de `imagem:` e o link vira um botão.

### Sites na página hoje
| Site | Endereço |
|---|---|
| AcessRun | https://acessrun.guga-sites.com.br/ |
| Chaveamento (futevôlei) | https://chaveamento.guga-sites.com.br/ |
| IASD Primavera | https://iasdprimavera.guga-sites.com.br/ |
| Jander Venâncio | https://jandervenanciocorretorimobiliario.guga-sites.com.br/ |
| Chá Rifa | https://rifa-gugaftv.web.app/ |
| Liturgia | https://gugaftv01.github.io/LITURGIA_IGREJA/ |
| Dinâmicas Bíblicas | https://gugaftv01.github.io/DINAMICA_IGREJA/ |

## Firebase: alterações ao vivo em todos os aparelhos

A página lê os links do **Realtime Database do projeto `links-do-guga`**, no caminho **`/links`**
(configuração em `firebase-config.js`). Qualquer alteração ali aparece na hora em todos os
celulares com a página aberta, sem publicar nada no GitHub.

- Se `/links` estiver vazio ou o Firebase não carregar, a página usa o `links.js`.
- Cada aparelho guarda a última versão recebida, então abre rápido mesmo antes de conectar.
- Para esconder um link sem apagar, acrescente `oculto: true` nele.

### Regras do banco
Realtime Database → **Regras**:

```json
{
  "rules": {
    "links": { ".read": true, ".write": false }
  }
}
```

Qualquer pessoa pode ler os links; ninguém escreve pela internet. Pelo console do Firebase
você continua editando normalmente (o console não passa pelas regras). Quando existir um
painel de admin, a regra de escrita libera só a sua conta.

### Dados iniciais
`firebase-links.json` tem os links atuais. No Realtime Database → **Dados**, na raiz,
use **⋮ → Importar JSON**. (Importar na raiz substitui tudo o que houver no banco, por isso
só faça isso no banco do projeto `links-do-guga`, que é só desta página.)

## Publicar grátis (GitHub Pages)

1. No GitHub, abra **Settings → Pages**.
2. Em *Source*, escolha **Deploy from a branch**, branch `main`, pasta `/ (root)`.
3. Em ~1 minuto a página fica em `https://links.guga-sites.com.br/` (domínio no arquivo `CNAME`).
4. Coloque esse endereço na bio do Instagram.

## Estrutura

```
index.html      página
links.js            links padrão (usados se o Firebase estiver vazio)
firebase-config.js  conexão com o Firebase (projeto links-do-guga, caminho /links)
firebase-links.json links atuais para importar na raiz do banco links-do-guga
style.css       visual
script.js       monta a página a partir do links.js
img/            fotos e banners
vendor/         ícones Font Awesome (licença em vendor/fontawesome/LICENSE.txt)
```
