const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.navigation');
if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const expanded = menuButton.getAttribute('aria-expanded') !== 'true';
    menuButton.setAttribute('aria-expanded', String(expanded));
    navigation.classList.toggle('is-open', expanded);
    menuButton.textContent = expanded ? 'Close' : 'Menu';
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
      menuButton.click();
      menuButton.focus();
    }
  });
}
const filterButtons = document.querySelectorAll('.filter-button');
const papers = document.querySelectorAll('.publication-list .paper');
const resultLabel = document.querySelector('.filter-results');
filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    const category = button.dataset.filter;
    filterButtons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    let visible = 0;
    papers.forEach(paper => {
      paper.hidden = category !== 'all' && paper.dataset.category !== category;
      if (!paper.hidden) visible += 1;
    });
    if (resultLabel) resultLabel.textContent = `${visible} research contribution${visible === 1 ? '' : 's'}`;
  });
});
document.querySelector('[data-print]')?.addEventListener('click', () => window.print());
