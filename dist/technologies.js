// Áreas de conhecimento: grade de cards escuros com os ícones de cada tecnologia.
const technologyGroups = [
  ['Linguagens', 'Linguagens que uso para desenvolver aplicações.', [['Java','java'],['JavaScript','javascript'],['Python','python'],['PHP','php'],['Lua','lua']]],
  ['Frontend', 'Interfaces e experiências para a web.', [['HTML5','html5'],['CSS3','css3'],['JavaScript','javascript'],['React','react'],['Vite','vitejs'],['Tailwind CSS','tailwindcss']]],
  ['Backend', 'Serviços e integração entre sistemas.', [['Node.js','nodejs'],['Express','express'],['APIs REST',null]]],
  ['Bancos de dados & BaaS', 'Armazenamento e serviços de dados.', [['MySQL','mysql'],['MongoDB','mongodb'],['PostgreSQL','postgresql'],['Supabase','supabase']]],
  ['Ferramentas', 'Ferramentas para desenvolvimento e controle de versão.', [['Git','git'],['GitHub','github'],['VS Code','vscode']]],
  ['Atualmente estudando', 'Conhecimentos que estou aprofundando.', [['TypeScript','typescript'],['Spring Boot','spring'],['Row Level Security',null],['LGPD',null]]]
];
const technologyPanel = document.querySelector('#expertise-list');
if (technologyPanel) {
  const localIcons = ['java','javascript','python','php','html5','css3','react','nodejs','mysql','mongodb','git','github'];
  technologyPanel.replaceChildren();
  technologyPanel.className = 'tech-grid';
  technologyGroups.forEach(([name, description, items], index) => {
    const card = document.createElement('article');
    card.className = 'tech-card' + (index === technologyGroups.length - 1 ? ' is-learning' : '');
    const top = document.createElement('div'); top.className = 'tech-card-top';
    const number = document.createElement('span'); number.className = 'tech-card-index'; number.textContent = String(index + 1).padStart(2, '0');
    top.append(number);
    const title = document.createElement('h3'); title.textContent = name;
    const text = document.createElement('p'); text.textContent = description;
    const list = document.createElement('ul'); list.className = 'tech-chips';
    items.forEach(([label, icon]) => {
      const chip = document.createElement('li');
      if (icon) {
        const img = document.createElement('img');
        img.src = localIcons.includes(icon) ? 'assets/technologies/' + icon + '.svg' : 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/' + icon + '/' + icon + '-original.svg';
        img.alt = ''; img.width = 18; img.height = 18; img.loading = 'lazy';
        if (icon === 'github' || icon === 'express') img.className = 'is-mono';
        chip.append(img);
      } else {
        const symbol = document.createElement('span'); symbol.className = 'tech-symbol'; symbol.setAttribute('aria-hidden', 'true');
        symbol.textContent = label === 'APIs REST' ? '{ }' : label === 'LGPD' ? '§' : '◇';
        chip.append(symbol);
      }
      const caption = document.createElement('span'); caption.textContent = label; chip.append(caption);
      list.append(chip);
    });
    card.append(top, title, text, list);
    // Brilho suave que acompanha o mouse.
    card.addEventListener('pointermove', event => {
      const box = card.getBoundingClientRect();
      card.style.setProperty('--mx', ((event.clientX - box.left) / box.width * 100).toFixed(1) + '%');
      card.style.setProperty('--my', ((event.clientY - box.top) / box.height * 100).toFixed(1) + '%');
    });
    technologyPanel.append(card);
  });
}
