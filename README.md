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

## Publicar grátis (GitHub Pages)

1. No GitHub, abra **Settings → Pages**.
2. Em *Source*, escolha **Deploy from a branch**, branch `main`, pasta `/ (root)`.
3. Em ~1 minuto a página fica em `https://links.guga-sites.com.br/` (domínio no arquivo `CNAME`).
4. Coloque esse endereço na bio do Instagram.

## Estrutura

```
index.html      página
links.js        ← seus links (edite aqui)
style.css       visual
script.js       monta a página a partir do links.js
img/            fotos e banners
vendor/         ícones Font Awesome (licença em vendor/fontawesome/LICENSE.txt)
```
