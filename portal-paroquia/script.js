const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const opened = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(opened));
    toggle.setAttribute('aria-label', opened ? 'Fechar menu' : 'Abrir menu');
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }));
}

// Aplica os textos editados no arquivo content.js.
if (typeof conteudo !== 'undefined') {
  document.querySelectorAll('[data-content]').forEach(el => {
    const key = el.dataset.content;
    if (Object.prototype.hasOwnProperty.call(conteudo, key)) el.innerHTML = conteudo[key];
  });
  // Aplica fotos: arquivos devem estar dentro da pasta assets.
  document.querySelectorAll('[data-image]').forEach(el => {
    const key = el.dataset.image;
    const caminho = conteudo[key];
    if (caminho) {
      el.style.backgroundImage = `url('${caminho}')`;
      el.classList.add('has-photo');
      const icon = el.querySelector('span');
      if (icon) icon.hidden = true;
    }
  });
}

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
