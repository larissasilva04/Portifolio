# Portfólio · Larissa Silva

Portfólio pessoal feito com HTML, CSS e JavaScript puros, sem framework e sem etapa de build. Funciona direto no GitHub Pages.

🔗 **https://larissasilva04.github.io/Portifolio/**

## Destaques

- Tema claro e escuro (segue o sistema e lembra a escolha)
- Hero com texto digitando, foto com anel animado e selos flutuantes
- Seções: Sobre (layout bento), Stack (C#, .NET, SAP Business One, SQL), Projetos com filtros, Trajetória profissional e Contato
- Animações ao rolar a página, contadores animados, barra de progresso e luz que segue o cursor
- Responsivo, com menu mobile
- Acessível: navegação por teclado, link "pular para o conteúdo", `aria-*` e respeito a `prefers-reduced-motion`
- Leve: ícones em SVG inline (sem Font Awesome), imagens otimizadas com `loading="lazy"` e fontes só com os pesos usados

## Estrutura

```
index.html
assets/
  css/style.css
  js/main.js      ← lista de projetos (PROJETOS) e interações
  img/
```

## Como adicionar um projeto

Abra `assets/js/main.js` e inclua um objeto na lista `PROJETOS`:

```js
{
  titulo: 'Meu novo projeto',
  descricao: 'O que ele faz, em uma ou duas frases.',
  tags: ['C#', '.NET'],
  categorias: ['csharp'],             // csharp | ia | web | jogos
  imagem: './assets/img/novo.jpg',    // ou: arte: { emoji: '🚀', cor: 'linear-gradient(...)', codigo: '...' }
  demo: 'https://...',
  codigo: 'https://github.com/larissasilva04/...',
  destaque: true,                     // opcional: cartão grande
}
```

## Rodar localmente

Abra o `index.html` no navegador ou use a extensão Live Server do VS Code.
