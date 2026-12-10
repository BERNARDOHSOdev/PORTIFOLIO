(() => {
  // Estudos de caso (MedScan e DollarTrack): mesmo layout, conteúdo próprio de cada projeto.
  const cases = {
    medscan: {
      base: 'assets/medscan-case/',
      theme: '#080e10',
      metaDescription: 'MedScan: estudo de caso da plataforma de saúde digital desenvolvida pela equipe MEDTECH.',
      tagline: 'Uma plataforma para aproximar<br>informação e cuidado.',
      lead: ['inicio-nova', 'Página inicial do MedScan no computador', 'celular-inicio', 'Página inicial do MedScan no celular'],
      facts: [['Projeto', 'MedScan'], ['Equipe', 'MEDTECH · FUNEC Riacho'], ['Formato', 'Aplicação web responsiva'], ['Ano', '2026']],
      overviewTitle: 'Saúde mais organizada, do primeiro relato ao acompanhamento.',
      liveLabel: 'Abrir demonstração',
      storyTitle: 'Informação de saúde com um caminho mais claro.',
      storyIntro: 'O MedScan nasceu para aproximar dados que normalmente ficam espalhados: um exame em um arquivo, uma medição anotada em outro lugar, um medicamento lembrado só na hora da consulta. A proposta é reunir esse contexto para que a pessoa consiga acompanhar a própria rotina e chegar mais preparada à próxima conversa com um profissional.',
      points: [
        ['Começar pelo que a pessoa sente', 'O fluxo de orientação permite descrever sintomas e anexar exames ou imagens. A resposta da IA organiza informações iniciais para leitura; ela não fecha diagnósticos nem substitui atendimento médico.'],
        ['Guardar o histórico no mesmo lugar', 'No prontuário, a pessoa pode buscar registros e consultar uma linha do tempo com medicamentos, consultas, alergias, vacinação e medições. Perfis de familiares ajudam a separar o cuidado de cada um.'],
        ['Acompanhar a rotina', 'O monitoramento mostra sinais vitais, gráficos, alertas e dispositivos conectados. As capturas desta página usam dados de demonstração para mostrar a interface e seus caminhos de navegação.']
      ],
      workCopy: 'Da página inicial às notificações, as telas seguem o percurso de quem usa a plataforma.',
      builtTitle: 'Uma experiência conectada.',
      next: ['dollartrack', 'DollarTrack'],
      chapters: [
        { title: 'O cuidado começa na visão geral.', copy: 'A página inicial reúne a rotina, o acesso ao prontuário e os sinais vitais em um só lugar.',
          screens: [['inicio-nova', 'Início', 'Rotina do dia, medicamentos, consultas e vacinação'], ['lead-desktop', 'Boas-vindas', 'Página de entrada com acesso à conta']] },
        { title: 'Uma conversa para organizar o primeiro passo.', copy: 'A orientação começa com o relato de sintomas e permite enviar exames ou imagens para análise inicial.',
          screens: [['conversar-ia', 'Conversar com IA', 'Escolha da pessoa, envio de arquivos e relato de sintomas'], ['orientacao', 'Sua orientação', 'Leitura do relato com prioridade orientativa'], ['orientacao-detalhes', 'Orientação · detalhes', 'O que a pessoa contou e os pontos relevantes']] },
        { title: 'Um histórico que dá para encontrar.', copy: 'O prontuário organiza pessoas acompanhadas, registros de saúde, agenda e medições em uma estrutura pesquisável.',
          screens: [['prontuario', 'Prontuário', 'Busca, pessoas acompanhadas e categorias de saúde'], ['linha-do-tempo', 'Linha do tempo', 'Relatos, consultas e vacinas em ordem cronológica'], ['medicamentos', 'Medicamentos', 'Rotina semanal, doses e horários']] },
        { title: 'Os dados do dia em perspectiva.', copy: 'Medições, alertas e aparelhos conectados aparecem juntos no monitoramento. Os valores mostrados são de demonstração.',
          screens: [['monitoramento', 'Monitoramento', 'Sinais vitais e gráficos de demonstração']] },
        { title: 'Cuidado para mais de uma pessoa.', copy: 'O perfil reúne familiares acompanhados e preferências da conta; a central de notificações mantém as atualizações acessíveis.',
          screens: [['perfil', 'Perfil', 'Conta e familiares acompanhados'], ['notificacoes', 'Notificações', 'Resultados recentes das orientações']] },
        { title: 'Pensado para o celular.', copy: 'A mesma experiência se reorganiza em telas menores, com navegação por abas na parte de baixo.', phones: true,
          screens: [['celular-inicio', 'Início', 'Meu dia no celular'], ['celular-orientacao', 'Orientação', 'Resultado da conversa com IA'], ['celular-medicamentos', 'Medicamentos', 'Rotina e horários'], ['celular-monitoramento', 'Monitoramento', 'Sinais vitais']] }
      ]
    },
    dollartrack: {
      base: 'assets/dollartrack-case/',
      theme: '#0a0a0a',
      accent: 'dollartrack',
      metaDescription: 'DollarTrack: estudo de caso do painel de câmbio com cotações, conversor, histórico e simulador.',
      tagline: 'O câmbio do dia, explicado<br>em um só painel.',
      lead: ['inicio', 'Visão geral do DollarTrack no computador', 'celular-inicio', 'Visão geral do DollarTrack no celular'],
      facts: [['Projeto', 'DollarTrack'], ['Dados', 'Frankfurter API · BCE'], ['Formato', 'Aplicação web responsiva'], ['Stack', 'HTML, CSS e JavaScript']],
      overviewTitle: 'Cotações, conversão e histórico sem sair da mesma tela.',
      storyTitle: 'Acompanhar o real frente a outras moedas, com contexto.',
      storyIntro: 'O DollarTrack reúne o que normalmente fica espalhado entre sites de cotação, conversores e planilhas: a taxa de referência do dia, a variação da semana, o histórico desde 1999 e simulações com valores reais da fonte. Tudo roda no navegador, sem framework e sem backend.',
      points: [
        ['Ver o mercado de relance', 'A visão geral mostra o dólar do dia, uma cesta de oito moedas, o gráfico de evolução e um mapa com a variação semanal. O mercado separa as moedas em alta, estáveis e em queda.'],
        ['Converter e comparar', 'O conversor cruza qualquer par de moedas da fonte. O histórico permite escolher períodos, comparar duas moedas, normalizar em percentual e exportar os dados em CSV ou JSON.'],
        ['Simular e organizar', 'O simulador reconstrói uma compra passada ou aportes mensais com as cotações de cada data. A carteira guarda, só no navegador, quanto a pessoa tem de cada moeda.']
      ],
      workCopy: 'Da visão geral à carteira, as telas mostram os dados de referência do dia da captura.',
      builtTitle: 'Um painel completo de câmbio.',
      next: ['medscan', 'MedScan'],
      chapters: [
        { title: 'O dia do câmbio em uma tela.', copy: 'Dólar hoje, cesta de moedas, evolução cambial e mapa de variação semanal aparecem juntos na visão geral.',
          screens: [['inicio', 'Visão geral', 'Dólar hoje, cesta de moedas, gráfico e mapa']] },
        { title: 'Quem sobe, quem cai.', copy: 'O mercado organiza as moedas em colunas pela variação da semana, e o conversor calcula qualquer par com a cotação de referência.',
          screens: [['mercado', 'Mercado', 'Moedas em alta, estáveis e em queda'], ['conversor', 'Conversor', 'Par de moedas, valores rápidos e variação em 30 dias']] },
        { title: 'O passado, com números.', copy: 'O histórico mostra a série diária com indicadores do período; o simulador mostra quanto uma compra antiga valeria hoje.',
          screens: [['historico', 'Histórico', 'Série diária, indicadores do período e exportação'], ['simulador', 'Simulador', 'Compra única com evolução do valor simulado']] },
        { title: 'A carteira de cada pessoa.', copy: 'A carteira soma as moedas registradas e mostra a alocação em reais. Os valores da captura são um exemplo.',
          screens: [['carteira', 'Carteira', 'Total em reais, alocação e posições']] },
        { title: 'Também no celular.', copy: 'No celular, o painel vira uma coluna única com menu lateral recolhido e atalhos no topo.', phones: true,
          screens: [['celular-inicio', 'Visão geral', 'Dólar hoje e cesta de moedas'], ['celular-mercado', 'Mercado', 'Moedas em alta'], ['celular-conversor', 'Conversor', 'Conversão e variação'], ['celular-carteira', 'Carteira', 'Total e alocação']] }
      ]
    }
  };
  window.caseStudies = cases;

  window.renderCaseStudy = (project) => {
    const data = cases[project.id];
    const { base, chapters } = data;
    document.body.classList.add('medscan-case');
    if (data.accent) document.body.classList.add('case-' + data.accent);
    document.querySelector('meta[name="theme-color"]').content = data.theme;
    document.querySelector('meta[name="color-scheme"]').content = 'dark';
    document.querySelector('meta[name="description"]').content = data.metaDescription;
    const links = [
      project.liveUrl ? `<a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer">${data.liveLabel || 'Abrir projeto'} ↗</a>` : '',
      project.repoUrl ? `<a href="${project.repoUrl}" target="_blank" rel="noopener noreferrer">Ver código ↗</a>` : ''
    ].join('');
    const main = document.querySelector('.case-main');
    main.replaceChildren();
    main.innerHTML = `
      <section class="medscan-intro" aria-labelledby="medscan-title">
        <div class="medscan-intro-top"><a href="index.html#portfolio">← Voltar aos projetos</a><span>${project.title} / Estudo de caso</span></div>
        <h1 id="medscan-title">${project.title}<span class="medscan-title-mark">.</span></h1>
        <div class="medscan-intro-bottom">
          <p>${data.tagline}</p>
          <div class="medscan-intro-side"><p>${project.summary}</p><a href="#medscan-work">Explorar as telas ↓</a></div>
        </div>
      </section>
      <figure class="medscan-lead" aria-label="${project.title} nas versões para computador e celular">
        <img class="medscan-lead-desktop" src="${base}${data.lead[0]}.webp" alt="${data.lead[1]}" fetchpriority="high">
        <div class="medscan-lead-phone"><img src="${base}${data.lead[2]}.webp" alt="${data.lead[3]}" fetchpriority="high"></div>
      </figure>
      <section class="medscan-overview" aria-label="Sobre o projeto">
        <div class="medscan-facts">${data.facts.map(([k, v]) => `<div><span>${k}</span><strong>${v}</strong></div>`).join('')}</div>
        <div class="medscan-overview-body"><h2>${data.overviewTitle}</h2><div><p>${project.description}</p>${project.role ? `<p>${project.role}</p>` : ''}<div class="medscan-links">${links}</div></div></div>
        ${project.award && project.award.certificate ? `<figure class="medscan-award">
          <button type="button" class="medscan-award-thumb" aria-label="Ampliar o certificado: ${project.award.caption}"><img src="${project.award.certificateThumb || project.award.certificate}" alt="Certificado de campeão do ${project.title}: ${project.award.caption}" loading="lazy" decoding="async" width="1536" height="1024"></button>
          <figcaption><span>Reconhecimento</span><strong>${project.award.caption}</strong><small>Clique no certificado para ampliar.</small></figcaption>
        </figure>` : ''}
      </section>
      <section class="medscan-story" aria-labelledby="medscan-story-title">
        <div class="medscan-story-intro"><span>A ideia por trás do produto</span><h2 id="medscan-story-title">${data.storyTitle}</h2><p>${data.storyIntro}</p></div>
        <div class="medscan-story-points">${data.points.map(([h, p], i) => `<article><span>${String(i + 1).padStart(2, '0')}</span><div><h3>${h}</h3><p>${p}</p></div></article>`).join('')}</div>
      </section>
      <section class="medscan-work" id="medscan-work" aria-label="Telas do ${project.title}"><div class="medscan-work-heading"><span>O produto</span><h2>Por dentro do<br>${project.title}.</h2><p>${data.workCopy}</p></div></section>
      <section class="medscan-built" aria-labelledby="medscan-built-title"><span>O que foi desenvolvido</span><h2 id="medscan-built-title">${data.builtTitle}</h2><ul></ul><p class="medscan-note">${project.note || ''}</p></section>
      <section class="medscan-next"><span>Próximo projeto</span><a href="project.html?id=${data.next[0]}">${data.next[1]} <span aria-hidden="true">↗</span></a></section>`;

    const work = main.querySelector('.medscan-work');
    chapters.forEach((chapter, chapterIndex) => {
      const section = document.createElement('section');
      section.className = 'medscan-chapter';
      const heading = document.createElement('div');
      heading.className = 'medscan-chapter-heading';
      heading.innerHTML = `<span>${String(chapterIndex + 1).padStart(2, '0')} / ${String(chapters.length).padStart(2, '0')}</span><h3></h3><p></p>`;
      heading.querySelector('h3').textContent = chapter.title;
      heading.querySelector('p').textContent = chapter.copy;
      section.append(heading);
      const gallery = document.createElement('div');
      gallery.className = `medscan-screen-grid${chapter.phones ? ' is-phones' : chapter.screens.length === 1 ? ' is-single' : ''}`;
      chapter.screens.forEach(([name, label, detail], index) => {
        const figure = document.createElement('figure');
        figure.className = 'medscan-screen';
        if (!chapter.phones && chapter.screens.length > 2 && index === 0) figure.classList.add('is-featured');
        const path = `${base}${name}.webp`;
        const link = document.createElement('a');
        link.href = path;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.setAttribute('aria-label', `Abrir imagem completa: ${label}`);
        const image = document.createElement('img');
        image.src = path;
        image.alt = `${label}: ${detail}`;
        image.loading = 'lazy';
        image.decoding = 'async';
        link.append(image);
        const caption = document.createElement('figcaption');
        caption.innerHTML = '<strong></strong><span></span>';
        caption.querySelector('strong').textContent = label;
        caption.querySelector('span').textContent = detail;
        figure.append(link, caption);
        gallery.append(figure);
      });
      section.append(gallery);
      work.append(section);
    });
    const features = main.querySelector('.medscan-built ul');
    project.features.forEach(feature => {
      const item = document.createElement('li');
      item.textContent = feature;
      features.append(item);
    });

    // Certificado: abre ampliado numa caixa de diálogo (Esc ou clique fora para fechar).
    const awardThumb = main.querySelector('.medscan-award-thumb');
    if (awardThumb) {
      const dialog = document.createElement('dialog');
      dialog.className = 'medscan-award-dialog';
      dialog.innerHTML = `<img src="${project.award.certificate}" alt="Certificado de campeão do ${project.title}: ${project.award.caption}"><button type="button" class="medscan-award-close" aria-label="Fechar">✕</button>`;
      document.body.append(dialog);
      awardThumb.addEventListener('click', () => dialog.showModal());
      dialog.addEventListener('click', event => { if (event.target === dialog || event.target.closest('.medscan-award-close')) dialog.close(); });
    }

    const lead = main.querySelector('.medscan-lead');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let framePending = false;
    const updateLead = () => {
      framePending = false;
      if (reduceMotion.matches) {
        lead.style.transform = 'none';
        return;
      }
      const naturalTop = lead.offsetTop - window.scrollY;
      const start = window.innerHeight * 1.02;
      const end = window.innerHeight * 0.12;
      const progress = Math.max(0, Math.min(1, (start - naturalTop) / (start - end)));
      lead.style.transform = `scale(${(0.72 + progress * 0.28).toFixed(4)})`;
    };
    const requestLeadUpdate = () => {
      if (framePending) return;
      framePending = true;
      requestAnimationFrame(updateLead);
    };
    window.addEventListener('scroll', requestLeadUpdate, { passive: true });
    window.addEventListener('resize', requestLeadUpdate);
    reduceMotion.addEventListener('change', requestLeadUpdate);
    requestLeadUpdate();
  };
  window.renderMedscanCase = window.renderCaseStudy;
})();
