# Livena — site

Site estático da Livena (velas e home sprays artesanais). Sem build: a Vercel publica os arquivos como estão.

## Estrutura

```
index.html            estrutura da página (só HTML)
assets/
  css/
    base.css          cores, unidades e base
    hero.css          abertura: vídeo do topo, menu, textos e cards
    panel.css         painel "Nosso ritual" e grade de fotos
    story.css         "Como nasce uma vela" e vitrine de aromas
    spray.css         "Como nasce um home spray"
    aromas.css        seção "Cinco aromas" (velas e home spray)
    kit-footer.css    kit ritual e rodapé
    insta.css         card do Instagram
  js/
    main.js           abertura, painel, aromas, links e rolagem suave (Lenis)
    story.js          filme da vela na rolagem e vitrine
    spray.js          filme do home spray na rolagem
  img/                fotos, logos e capas dos vídeos
  video/              vídeos (.mp4, sem som)
```

## Onde mudar o quê

- Aromas (nome, notas, cores, fotos): lista `AR` em `assets/js/main.js`.
- Cards da vitrine: lista `C` em `assets/js/story.js`.
- Textos das seções: direto no `index.html`.

## Publicação

O ramo `main` do repositório `livena` publica sozinho na Vercel. Os commits precisam estar assinados pelo dono da conta da Vercel (diegolimacorporativo-png), senão o deploy é bloqueado.
