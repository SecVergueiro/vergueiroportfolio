# Isaque Vergueiro — Portfólio

Portfólio pessoal desenvolvido em **React + Vite**.  
Tema visual: **Bleach × Shadow the Hedgehog** — dark, gótico, numetal.

---

## Como rodar localmente

```bash
npm install
npm run dev
```

Acesse `http://localhost:5173`

---

## Como fazer o build para produção

```bash
npm run build
```

Os arquivos ficam na pasta `dist/` prontos para deploy.

---

## Deploy na Vercel

1. Suba o projeto para um repositório GitHub
2. Acesse [vercel.com](https://vercel.com) e importe o repositório
3. A Vercel detecta Vite automaticamente — só clique em **Deploy**

---

## Estrutura de pastas

```
portfolio/
├── index.html                  # SEO, fontes e preload da foto
├── public/
│   ├── isaquevergueiropic.png  # foto original (usada no Open Graph)
│   ├── curriculo-isaque-vergueiro.pdf
│   ├── icons/                  # SVG do devicon, pintados por máscara CSS
│   └── img/opt/                # WebP em 800 e 1600 px (gerados da imagem original)
└── src/
    ├── App.jsx                 # ordem das seções
    ├── styles/global.css       # tokens, botões, chips, seções
    ├── data/index.js           # links, imagens e tecnologias de cada projeto
    ├── data/translations.js    # todos os textos em PT e EN
    ├── context/LangContext.jsx # idioma, <html lang> e ?lang=en na URL
    ├── hooks/useReveal.js      # entrada suave ao rolar (respeita movimento reduzido)
    └── components/
        ├── Nav, Hero           # topo: quem é, nível, cidade, formação, currículo
        ├── Projetos, Modal     # seis projetos com desafio e prova; projetos de curso recolhidos
        ├── Experiencia, Stack, Formacao
        ├── Contato             # links diretos + mensagem que abre no WhatsApp
        └── Icones              # ícones de interface em SVG
```

## Adicionando um projeto

1. Converta o print para WebP em 800 e 1600 px de largura e ponha em `public/img/opt/` como `<nome>-800.webp` e `<nome>-1600.webp`.
2. Acrescente o projeto em `DESTAQUES` (`src/data/index.js`) com links e tecnologias.
3. Escreva os textos (`contexto`, `resumo`, `desafio`, `solucao`, `prova`) em `projetos_data` nos dois idiomas, em `src/data/translations.js`. Número de testes ou medida só depois de conferir no repositório.

---

## Atualizando o link do SISVAC

Quando o deploy do SISVAC estiver pronto, edite `src/data/index.js`:

```js
export const SISVAC = {
  // ...
  linkHospedagem: 'https://SEU-LINK-AQUI.vercel.app',
  // ...
}
```
