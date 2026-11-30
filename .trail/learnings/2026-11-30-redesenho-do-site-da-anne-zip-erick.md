---
title: Redesenho do site da Anne (ZIP de 30/11)
author: Erick
date: 2026-11-30
branch: feat/redesenho-30-11
cost: { minutes: 4, tokens: 116439 }
touches:
  - wrangler.jsonc
  - a-agencia/index.html
  - area-do-aluno/index.html
  - assets/site.css
  - assets/site.js
  - cadastro/index.html
  - castings/index.html
  - contato/index.html
  - cursos/index.html
  - cursos/integracao-profissional/index.html
---

## Decided
- annemodels-redesenho.zip (HTML puro, assets/site.css + site.js, sem dc) foi copiado por cima das 18 rotas + /cadastro/ novo (PR #10, branch feat/redesenho-30-11).
- Apostila, privacidade, termos, 404, /documentos/ e arquivos/ ficaram no formato antigo (dc): o ZIP não traz, mas linka para elas.
- Canonical e og:* repostos por script (o ZIP não tinha); /cadastro/ no sitemap.
## Tried and ruled out
- Servidor local (python -m http.server, até em background) e file:// no Playwright: bloqueados nesta sessão; conferência foi estática (script de links, 0 quebrados).
## Watch out
- Nomes do ZIP colidem com os antigos (assets/site.css, site.js, img/logo-an.png, img/hero.jpg); só logo-an.png é usado pelas páginas dc antigas e é o mesmo AN redimensionado.
- O redesenho tem bem menos texto (ficha do Método, valores, cartilhas, Plenitude 40+) e mais links wa.me; revisar antes do merge.
- wrangler.jsonc com alteração local só de formatação (tabs): não commitar.
- Publicar = merge + npx wrangler deploy (Erick).
