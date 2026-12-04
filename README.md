# Chácara de Alto Padrão — Condomínio Recanto das Flores (Indaiatuba, SP)

Landing page estática bilíngue (**PT-BR** principal + **EN** secundário), otimizada com foco **mobile-first**, **SEO técnico** e **GEO** (AI Overviews, ChatGPT, Perplexity).

- **Repositório:** `https://github.com/luipradomkt-hash/chacara-indaiatuba`
- **Imóvel:** 5.000 m² de terreno | 360 m² construídos | R$ 4.000.000 | Condomínio R$ 1.750/mês | IPTU ~R$ 3.600/ano

## Estrutura do Projeto

```text
/
├── index.html          # Português (BR) — página principal (canonical)
├── en/
│   └── index.html      # English — versão secundária (hreflang="en")
├── css/
│   └── styles.css      # Mobile-first (320px -> 1440px+), zero dependências
├── js/
│   └── main.js         # Lightbox leve para galeria de fotos
├── assets/
│   └── images/         # Fotos otimizadas com nomes amigáveis para SEO
├── sitemap.xml         # Sitemap XML com hreflang PT-BR/EN e imagens
├── robots.txt          # Diretivas para buscadores + crawlers de IA
└── llms.txt            # Dossiê estruturado para GEO
```

## Pré-visualização Local

```bash
npx serve .
# ou
python -m http.server 8000
```

## Checklist Pós-Deploy (GitHub + Vercel + Domínio Próprio)

1. **Atualizar domínio final:** substitua `https://chacara-indaiatuba.vercel.app` pelo seu domínio oficial em:
   - `index.html` (canonical, hreflang, Open Graph e JSON-LD)
   - `en/index.html` (canonical, hreflang, Open Graph e JSON-LD)
   - `sitemap.xml`
   - `robots.txt`
   - `llms.txt`
2. **Atualizar valor exato do IPTU (quando confirmado):** busque por `IPTU_PLACEHOLDER` em `index.html`, `en/index.html` e atualize também em `llms.txt`.
3. **Indexação:** cadastre o domínio no Google Search Console e envie `https://SEU-DOMINIO/sitemap.xml`.
