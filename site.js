const lightbox = document.getElementById('lightbox');
for (const link of document.querySelectorAll('[data-photo]')) {
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || typeof lightbox.showModal !== 'function') return;
    event.preventDefault();
    const figure = link.closest('figure');
    const fullPhoto = document.getElementById('full-photo');
    fullPhoto.src = link.href;
    fullPhoto.alt = figure?.querySelector('img')?.alt || '工作台中的政策原文';
    document.getElementById('photo-label').textContent = figure?.querySelector('strong')?.textContent || '引用原文';
    lightbox.showModal();
    lightbox.querySelector('.modal-image').scrollTo(0, 0);
  });
}
document.getElementById('close-photo').addEventListener('click', () => lightbox.close());
lightbox.addEventListener('click', event => {
  if (event.target === lightbox) lightbox.close();
});

const cases = [...document.querySelectorAll('[data-case]')];
function selectCase(key) {
  if (!cases.some(link => link.dataset.case === key)) return;
  for (const panel of document.querySelectorAll('[data-panel]')) panel.hidden = panel.dataset.panel !== key;
  for (const link of cases) link.setAttribute('aria-current', String(link.dataset.case === key));
}
for (const link of cases) {
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    selectCase(link.dataset.case);
    history.replaceState(null, '', link.hash);
  });
}
const initialCase = cases.find(link => link.hash === location.hash);
selectCase(initialCase ? initialCase.dataset.case : 'damage');
for (const link of document.querySelectorAll('[data-open]')) {
  link.addEventListener('click', event => {
    event.preventDefault();
    const details = document.getElementById(link.dataset.open);
    details.open = true;
    details.querySelector('summary').focus();
  });
}
