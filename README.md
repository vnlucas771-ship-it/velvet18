# Velvet18 — Template 18+ não explícito

Template estático responsivo em HTML/CSS/JavaScript.

## Como usar
1. Extraia o ZIP.
2. Envie a pasta para seu servidor de hospedagem.
3. Abra `index.html`.
4. Para produção, conecte autenticação, banco de dados, armazenamento de mídia, pagamentos e moderação.

## Importante
Este projeto é uma interface/demo. Os formulários não possuem backend real e os dados exibidos são fictícios.
Antes de operar uma plataforma 18+, implemente verificação de idade adequada, moderação, denúncia/remoção, proteção de menores, consentimento, direitos autorais, privacidade, segurança e conformidade legal da jurisdição onde o serviço será oferecido.

## Estrutura
- `index.html` — página inicial
- `pages/` — explorar, criadores, login, cadastro e páginas legais
- `assets/style.css` — design
- `assets/app.js` — dados demo e interações

## Próxima etapa
Para transformar em plataforma real, uma stack possível é Next.js + PostgreSQL + armazenamento S3 compatível + serviço de autenticação + provedor de pagamentos compatível com sua política e jurisdição.
