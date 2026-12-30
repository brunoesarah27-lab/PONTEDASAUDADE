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

O cadastro ainda é um rascunho (nada é enviado ou guardado) e está escondido. Para mostrá-lo, mude `cadastroAberto` em `src/configuracao.ts`. Endereços e horários precisam ser confirmados com cada loja.

## Publicação

O site é publicado no Netlify. Com o repositório conectado lá, cada envio para `main` publica uma nova versão; as configurações ficam em `netlify.toml`.
