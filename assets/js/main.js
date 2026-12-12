/* =========================================================
   Portfólio · Larissa Silva
   Para adicionar um projeto, basta incluir um objeto na lista PROJETOS.
   ========================================================= */

const GITHUB = 'https://github.com/larissasilva04';
const PAGES = 'https://larissasilva04.github.io';

/*
  Campos de cada projeto:
  - titulo, descricao, tags
  - categorias: 'csharp' | 'ia' | 'web' | 'jogos' (pode ter mais de uma)
  - imagem: caminho da capa  OU  arte: { emoji, cor, codigo } para gerar uma capa ilustrada
  - demo / codigo: links (opcionais)
  - destaque: true deixa o cartão grande
*/
const PROJETOS = [
  {
    titulo: 'HUB IA',
    descricao: 'Ferramenta interna que apoia a revisão de código e preenche automaticamente, nos chamados do Jira, o que foi feito em cada entrega.',
    tags: ['C#', '.NET', 'React', 'IA'],
    categorias: ['csharp', 'ia'],
    arte: { emoji: '🤖', cor: 'linear-gradient(135deg, #ec4899, #8b5cf6 55%, #2563eb)', codigo: 'review(mergeRequest) → resumo no Jira ✓' },
    privado: true,
    selo: 'Em equipe',
    destaque: true,
  },
  {
    titulo: 'IA BMED',
    descricao: 'Estrutura que ensina a IA a compreender as regras de negócio do projeto, para apoiar o time no desenvolvimento.',
    tags: ['Claude CLI', 'Node.js', 'Python'],
    categorias: ['ia'],
    arte: { emoji: '🧠', cor: 'linear-gradient(135deg, #f59e0b, #ec4899)', codigo: 'claude › contexto das regras carregado' },
    privado: true,
    selo: 'Em equipe',
  },
  {
    titulo: 'MCP Fiscal',
    descricao: 'Leitura de documentos anexados aos tickets e envio automático das informações para o BMED. Em desenvolvimento.',
    tags: ['Python', 'Postgres', 'Ollama', 'Docker'],
    categorias: ['ia'],
    arte: { emoji: '🧾', cor: 'linear-gradient(135deg, #0ea5e9, #6366f1)', codigo: 'mcp › ticket.pdf → BMED' },
    privado: true,
    selo: 'Em equipe · em andamento',
  },
  {
    titulo: 'Cadastro de Metas',
    descricao: 'Sistema desktop para gerenciar e cadastrar metas de vendedores, desenvolvido em C# com Windows Forms.',
    tags: ['C#', '.NET', 'Windows Forms'],
    categorias: ['csharp'],
    arte: { emoji: '🎯', cor: 'linear-gradient(135deg, #7c3aed, #2563eb)', codigo: 'new Meta { Vendedor = "...", Valor = 50000m };' },
    codigo: `${GITHUB}/CadastroDeMetas`,
    selo: 'C# · .NET',
  },
  {
    titulo: 'Flugo · Cadastro de Colaboradores',
    descricao: 'Aplicação com listagem de colaboradores e cadastro em múltiplas etapas, com barra de progresso, validação por etapa e layout responsivo.',
    tags: ['React', 'TypeScript', 'Tailwind CSS'],
    categorias: ['web'],
    imagem: './assets/img/flugo.jpg',
    demo: `${PAGES}/Cadastro-de-Colaboradores/`,
    codigo: `${GITHUB}/Cadastro-de-Colaboradores`,
  },
  {
    titulo: 'AutoU · Classificador de Emails com IA',
    descricao: 'Classifica emails como produtivos ou improdutivos e sugere respostas automáticas. Aceita texto, .txt e .pdf.',
    tags: ['Python', 'Flask', 'OpenAI', 'NLTK', 'JavaScript'],
    categorias: ['ia'],
    arte: { emoji: '📧', cor: 'linear-gradient(135deg, #6366f1, #a855f7 60%, #ec4899)', codigo: 'classify(email) → "Produtivo"' },
    codigo: `${GITHUB}/autou-email-classifier`,
    selo: 'IA',
  },
  {
    titulo: 'Abrigo de Animais · Desafio técnico',
    descricao: 'Algoritmo que encontra a melhor combinação entre pessoas e animais do abrigo, com validações e testes automatizados.',
    tags: ['JavaScript', 'Node.js', 'Jest', 'Algoritmos'],
    categorias: ['ia'],
    arte: { emoji: '🐾', cor: 'linear-gradient(135deg, #f59e0b, #ec4899)', codigo: 'npm test ✓ todos passando' },
    codigo: `${GITHUB}/desafio-larissasilva04-2025`,
  },
  {
    titulo: 'Gerador de Senhas',
    descricao: 'Gera senhas fortes e personalizáveis, com indicador de força, controle de tamanho e botão de copiar.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    categorias: ['web'],
    imagem: './assets/img/gerador-senha.jpg',
    demo: `${PAGES}/Gerador-de-senha/`,
    codigo: `${GITHUB}/Gerador-de-senha`,
  },
  {
    titulo: 'Todo List com TypeScript',
    descricao: 'Lista de tarefas com alternância de tema, construída para praticar tipagem e manipulação do DOM.',
    tags: ['TypeScript', 'HTML'],
    categorias: ['web'],
    arte: { emoji: '✅', cor: 'linear-gradient(135deg, #0ea5e9, #8b5cf6)', codigo: 'type Todo = { done: boolean }' },
    demo: `${PAGES}/Todo-List---TS/`,
    codigo: `${GITHUB}/Todo-List---TS`,
  },
  {
    titulo: 'Elétrica Fonte de Energia',
    descricao: 'Site para um eletricista de Maringá, com serviços, portfólio de obras, FAQ e um simulador de orçamento que monta a mensagem e envia direto pelo WhatsApp.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Responsivo'],
    categorias: ['web'],
    imagem: './assets/img/eletrica.jpg',
    demo: `${PAGES}/Site-Eletrica-Fonte-de-Energia/`,
    codigo: `${GITHUB}/Site-Eletrica-Fonte-de-Energia`,
  },
  {
    titulo: 'Calculadora',
    descricao: 'Calculadora simples e responsiva para as operações do dia a dia.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    categorias: ['web'],
    imagem: './assets/img/calculadora.jpg',
    demo: `${PAGES}/Calculadora/`,
    codigo: `${GITHUB}/Calculadora`,
  },
  {
    titulo: 'Jogo Ping Pong',
    descricao: 'O clássico Ping Pong no navegador, com placar e movimentação da bola.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    categorias: ['jogos'],
    imagem: './assets/img/ping-pong.jpg',
    demo: `${PAGES}/Jogo-Ping-Pong/`,
    codigo: `${GITHUB}/Jogo-Ping-Pong`,
  },
  {
    titulo: 'Jogo Jokenpô',
    descricao: 'Pedra, papel e tesoura contra o computador.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    categorias: ['jogos'],
    imagem: './assets/img/jokenpo.jpg',
    demo: `${PAGES}/Jogo-Joken-Po/`,
    codigo: `${GITHUB}/Jogo-Joken-Po`,
  },
];

const reduzirMovimento = matchMedia('(prefers-reduced-motion: reduce)').matches;
document.documentElement.classList.add('js');

/* ---------- Projetos ---------- */
const ICONE_SETA = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const ICONE_GITHUB = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.58 9.58 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"/></svg>';

function capaDoProjeto(p) {
  if (p.imagem) {
    return `<img src="${p.imagem}" alt="Tela do projeto ${p.titulo}" loading="lazy" decoding="async" width="800" height="500">`;
  }
  const a = p.arte || {};
  return `<div class="capa-arte" style="--arte:${a.cor || 'var(--grad)'}"><span aria-hidden="true">${a.emoji || '💻'}</span>${a.codigo ? `<code>${a.codigo}</code>` : ''}</div>`;
}

function cartaoDoProjeto(p, i, filtro) {
  const destaque = p.destaque && filtro === 'todos';
  const links = [
    p.demo ? `<a href="${p.demo}" target="_blank" rel="noopener">Ver online ${ICONE_SETA}</a>` : '',
    p.codigo ? `<a href="${p.codigo}" target="_blank" rel="noopener">${ICONE_GITHUB} Código</a>` : '',
    p.privado ? '<span class="projeto__privado">🔒 Repositório privado</span>' : '',
  ].join('');

  return `
    <article class="projeto${destaque ? ' projeto--destaque' : ''}" style="animation-delay:${i * 60}ms">
      <div class="projeto__capa">
        ${p.selo ? `<span class="projeto__selo">${p.selo}</span>` : ''}
        ${capaDoProjeto(p)}
      </div>
      <div class="projeto__corpo">
        <h3>${p.titulo}</h3>
        <p>${p.descricao}</p>
        <ul class="tags">${p.tags.map((t) => `<li>${t}</li>`).join('')}</ul>
        <div class="projeto__links">${links}</div>
      </div>
    </article>`;
}

const listaProjetos = document.getElementById('lista-projetos');

function renderizarProjetos(filtro = 'todos') {
  const visiveis = filtro === 'todos' ? PROJETOS : PROJETOS.filter((p) => p.categorias.includes(filtro));
  listaProjetos.innerHTML = visiveis.map((p, i) => cartaoDoProjeto(p, i, filtro)).join('');
}

document.querySelectorAll('.filtro').forEach((botao) => {
  botao.addEventListener('click', () => {
    document.querySelectorAll('.filtro').forEach((b) => {
      b.classList.toggle('ativo', b === botao);
      b.setAttribute('aria-selected', b === botao);
    });
    renderizarProjetos(botao.dataset.filtro);
  });
});

// Efeito "spotlight": a luz do cartão acompanha o mouse
listaProjetos.addEventListener('pointermove', (e) => {
  const cartao = e.target.closest('.projeto');
  if (!cartao) return;
  const r = cartao.getBoundingClientRect();
  cartao.style.setProperty('--mx', `${e.clientX - r.left}px`);
  cartao.style.setProperty('--my', `${e.clientY - r.top}px`);
});

renderizarProjetos();

/* ---------- Tema claro/escuro ---------- */
document.getElementById('tema').addEventListener('click', () => {
  const novo = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = novo;
  localStorage.setItem('tema', novo);
});

/* ---------- Menu mobile ---------- */
const menu = document.getElementById('menu');
const menuToggle = document.getElementById('menu-toggle');

function alternarMenu(abrir) {
  menu.classList.toggle('aberto', abrir);
  menuToggle.setAttribute('aria-expanded', abrir);
  menuToggle.setAttribute('aria-label', abrir ? 'Fechar menu' : 'Abrir menu');
}
menuToggle.addEventListener('click', () => alternarMenu(!menu.classList.contains('aberto')));
menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => alternarMenu(false)));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') alternarMenu(false); });

/* ---------- Cabeçalho, barra de progresso e luz do cursor ---------- */
const cabecalho = document.querySelector('.cabecalho');
const raiz = document.documentElement;
let agendado = false;

function aoRolar() {
  const max = raiz.scrollHeight - innerHeight;
  raiz.style.setProperty('--progresso', max > 0 ? scrollY / max : 0);
  cabecalho.classList.toggle('rolou', scrollY > 20);
  agendado = false;
}
addEventListener('scroll', () => {
  if (!agendado) { agendado = true; requestAnimationFrame(aoRolar); }
}, { passive: true });
aoRolar();

const luz = document.querySelector('.luz-cursor');
if (!reduzirMovimento && matchMedia('(hover: hover)').matches) {
  addEventListener('pointermove', (e) => {
    luz.style.setProperty('--x', `${e.clientX}px`);
    luz.style.setProperty('--y', `${e.clientY}px`);
  }, { passive: true });
}

/* ---------- Link ativo no menu ---------- */
const linksMenu = [...document.querySelectorAll('.menu a[href^="#"]')];
const observadorSecoes = new IntersectionObserver((entradas) => {
  entradas.forEach((ent) => {
    if (ent.isIntersecting) {
      linksMenu.forEach((a) => a.classList.toggle('ativo', a.getAttribute('href') === `#${ent.target.id}`));
    }
  });
}, { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('main section[id]').forEach((s) => observadorSecoes.observe(s));

/* ---------- Revelar elementos ao rolar ---------- */
const observadorRevelar = new IntersectionObserver((entradas, obs) => {
  entradas.forEach((ent) => {
    if (!ent.isIntersecting) return;
    ent.target.classList.add('visivel');
    obs.unobserve(ent.target);
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.revelar').forEach((el) => {
  // pequeno atraso em cascata entre irmãos
  const irmaos = [...el.parentElement.children].filter((c) => c.classList.contains('revelar'));
  el.style.setProperty('--atraso', `${Math.min(irmaos.indexOf(el), 5) * 80}ms`);
  observadorRevelar.observe(el);
});

/* ---------- Contadores animados ---------- */
const observadorNumeros = new IntersectionObserver((entradas, obs) => {
  entradas.forEach((ent) => {
    if (!ent.isIntersecting) return;
    const el = ent.target;
    const alvo = Number(el.dataset.contar);
    if (reduzirMovimento) { el.textContent = alvo; return; }
    const inicio = performance.now();
    const duracao = 1400;
    (function passo(agora) {
      const t = Math.min((agora - inicio) / duracao, 1);
      el.textContent = Math.round(alvo * (1 - Math.pow(1 - t, 3)));
      if (t < 1) requestAnimationFrame(passo);
    })(inicio);
    obs.unobserve(el);
  });
}, { threshold: 0.6 });
document.querySelectorAll('[data-contar]').forEach((el) => observadorNumeros.observe(el));

/* ---------- Texto digitando ---------- */
const PAPEIS = ['C# & .NET', 'SAP Business One', 'SQL Server & SAP HANA', 'React & TypeScript'];
const alvoDigitando = document.getElementById('digitando');

if (!reduzirMovimento && alvoDigitando) {
  let iPapel = 0;
  let iLetra = PAPEIS[0].length;
  let apagando = true;
  let pausa = 1800;

  function digitar() {
    const palavra = PAPEIS[iPapel];
    iLetra += apagando ? -1 : 1;
    alvoDigitando.textContent = palavra.slice(0, iLetra);

    let espera = apagando ? 40 : 80;
    if (!apagando && iLetra === palavra.length) { apagando = true; espera = 1800; }
    else if (apagando && iLetra === 0) { apagando = false; iPapel = (iPapel + 1) % PAPEIS.length; espera = 300; }
    setTimeout(digitar, espera);
  }
  setTimeout(digitar, pausa);
}

/* ---------- Ano no rodapé ---------- */
document.getElementById('ano').textContent = new Date().getFullYear();
