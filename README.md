# Passa na Ponte

Guia das lojas da Ponte da Saudade, em Nova Friburgo: mapa, catálogo, roteiro de excursão e ofertas.

Feito com React, TypeScript e Vite.

```bash
npm install
npm run dev      # desenvolvimento
npm run build    # verifica os tipos e gera dist/
```

- `src/telas`: uma tela por arquivo
- `src/componentes`: partes compartilhadas e ilustrações
- `src/dados`: lojas (`lojas.ts`) e posições no mapa (`mapa.ts`)

O cadastro ainda é um rascunho: nada é enviado ou guardado. Endereços e horários precisam ser confirmados com cada loja.

## Publicação

Cada envio para `main` publica o site no GitHub Pages (`.github/workflows/publicar.yml`). Na primeira vez, escolha **GitHub Actions** em Settings › Pages › Source.
