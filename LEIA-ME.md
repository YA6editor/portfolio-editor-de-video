# Portfólio de edição de vídeo

Site do meu portfólio como editor de vídeo. É um site estático, feito só com HTML, CSS e JavaScript, sem instalar mais nada.

## Arquivos

```
portfolio-editor-de-video/
├── index.html      → o site em PORTUGUÊS: textos, seções, contatos
├── en.html         → o site em INGLÊS (mesma estrutura, textos traduzidos)
├── css/
│   └── style.css   → o visual: cores, fontes, tamanhos, espaçamentos
├── js/
│   ├── projetos.js → a lista de vídeos da seção "Trabalhos"
│   └── script.js   → o filtro de categorias e o relógio da timeline
└── imagens/        → coloque aqui sua foto e outras imagens
```

## Como abrir e editar

1. Abra o **VS Code**.
2. Vá em **File > Open Folder** (Arquivo > Abrir Pasta) e escolha esta pasta.
3. Para ver o site, dê dois cliques no `index.html` no Explorador de Arquivos e ele abre no navegador.
   Depois de salvar uma mudança no VS Code (`Ctrl + S`), aperte `F5` no navegador para atualizar.

Dica: instale a extensão **Live Server** no VS Code (ícone de quadradinhos na barra lateral, procure "Live Server").
Depois clique com o botão direito no `index.html` e escolha **Open with Live Server**: o navegador atualiza sozinho toda vez que você salva.

## O que trocar primeiro

| O quê | Onde |
|---|---|
| Seu nome | `index.html`: procure por `Seu Nome` (`Ctrl + F`) |
| Frase do topo | `index.html`: logo abaixo de `<h1>` |
| Seus vídeos | `js/projetos.js` (as instruções estão no começo do arquivo) |
| Texto "Sobre mim" e programas que usa | `index.html`: seção `id="sobre"` |
| E-mail, WhatsApp, Instagram | `index.html`: seção `id="contato"` |
| Cores | `css/style.css`: as primeiras linhas (`--rosa`, `--roxo`, `--lilas`, `--amarelo`) |

## Dois idiomas (português e inglês)

O site tem duas páginas: `index.html` (português) e `en.html` (inglês). O botão **EN / PT** no menu troca entre elas.

- **Mudou um texto?** Mude nos dois arquivos: o `index.html` e o `en.html`.
- **Os vídeos** ficam só no `js/projetos.js`, e cada um tem o título e o cliente nos dois idiomas (`titulo` e `titulo_en`, `cliente` e `cliente_en`).
- **As cores e o visual** ficam no `css/style.css`, compartilhado pelas duas páginas.

### Colocar sua foto

1. Salve a foto em `imagens/`, por exemplo `imagens/foto.jpg`.
2. No `index.html`, troque
   `<div class="photo"><span>Sua foto aqui</span></div>`
   por
   `<img class="photo" src="imagens/foto.jpg" alt="Foto de Seu Nome" style="object-fit:cover">`

### Link do WhatsApp

O formato é `https://wa.me/55` + DDD + número, só os números. Exemplo: `https://wa.me/5511912345678`.

## Colocar no ar (de graça)

O jeito mais simples é o **Netlify Drop**: acesse app.netlify.com/drop, crie uma conta e arraste esta pasta inteira para a página.
O site ganha um endereço na hora, e depois dá para ligar um domínio próprio (ex.: `seunome.com.br`, registrado no Registro.br).
