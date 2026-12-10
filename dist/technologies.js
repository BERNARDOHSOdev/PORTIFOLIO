// Áreas de conhecimento: lista minimalista; ícones neutros que ganham cor no hover.
const technologyGroups = [
  ['Linguagens', 'Linguagens que uso para desenvolver aplicações.', [['Java','java'],['JavaScript','javascript'],['Python','python'],['PHP','php']]],
  ['Frontend', 'Interfaces e experiências para a web.', [['HTML5','html5'],['CSS3','css3'],['JavaScript','javascript'],['React','react'],['Tailwind CSS','tailwindcss']]],
  ['Backend', 'Serviços e integração entre sistemas.', [['Node.js','nodejs'],['Express','express'],['APIs REST',null]]],
  ['Bancos de dados & BaaS', 'Armazenamento e serviços de dados.', [['MySQL','mysql'],['MongoDB','mongodb'],['PostgreSQL','postgresql'],['Supabase','supabase']]],
  ['Ferramentas', 'Ferramentas para desenvolvimento e controle de versão.', [['Git','git'],['GitHub','github'],['VS Code','vscode'],['Claude','claude']]],
  ['Atualmente estudando', 'Conhecimentos que estou aprofundando.', [['TypeScript','typescript'],['Spring Boot','spring'],['Row Level Security',null],['LGPD',null]]]
];
const technologyPanel = document.querySelector('#expertise-list');
if (technologyPanel) {
  const localIcons = ['java','javascript','python','php','html5','css3','react','nodejs','mysql','mongodb','git','github'];
  technologyPanel.replaceChildren();
  technologyPanel.className = 'stack-list';
  technologyGroups.forEach(([name, description, items], index) => {
    const row = document.createElement('article');
    row.className = 'stack-row' + (index === technologyGroups.length - 1 ? ' is-learning' : '');
    const intro = document.createElement('div'); intro.className = 'stack-intro';
    const title = document.createElement('h3'); title.textContent = name;
    const text = document.createElement('p'); text.textContent = description;
    intro.append(title, text);
    const list = document.createElement('ul'); list.className = 'stack-icons';
    items.forEach(([label, icon]) => {
      const item = document.createElement('li'); item.className = 'stack-item'; item.tabIndex = 0;
      const mark = document.createElement('span'); mark.className = 'stack-mark'; mark.setAttribute('aria-hidden', 'true');
      if (icon) {
        const img = document.createElement('img');
        img.src = icon === 'claude' ? 'https://cdn.simpleicons.org/claude/D97757' : localIcons.includes(icon) ? 'assets/technologies/' + icon + '.svg' : 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/' + icon + '/' + icon + '-original.svg';
        img.alt = ''; img.width = 40; img.height = 40; img.loading = 'lazy'; img.decoding = 'async';
        if (icon === 'github' || icon === 'express') item.classList.add('is-mono');
        mark.append(img);
      } else {
        mark.classList.add('is-symbol');
        mark.textContent = label === 'APIs REST' ? '{ }' : label === 'LGPD' ? '§' : '◇';
      }
      const caption = document.createElement('span'); caption.className = 'stack-label'; caption.textContent = label;
      item.append(mark, caption);
      list.append(item);
    });
    row.append(intro, list);
    technologyPanel.append(row);
  });
}
