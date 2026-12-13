const menuButton = document.querySelector('.nav-toggle');
const menu = document.getElementById('main-nav');
const mobile = window.matchMedia('(max-width: 920px)');
const network = document.querySelector('.s2g-switch');

function setMenu(open) {
  if (open) network.open = false;
  menu.hidden = mobile.matches && !open;
  menuButton.setAttribute('aria-expanded', String(mobile.matches && open));
}

function resetMenu() {
  menuButton.hidden = !mobile.matches;
  setMenu(false);
}

menuButton.addEventListener('click', () => setMenu(menu.hidden));
network.addEventListener('toggle', () => {
  if (network.open && mobile.matches) setMenu(false);
});
network.addEventListener('focusout', event => {
  if (event.relatedTarget && !network.contains(event.relatedTarget)) network.open = false;
});
document.addEventListener('click', event => {
  if (network.open && !network.contains(event.target)) network.open = false;
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && network.open) {
    network.open = false;
    network.querySelector('summary').focus();
  }
});
menuButton.closest('header').addEventListener('keydown', event => {
  if (event.key === 'Escape' && mobile.matches && !menu.hidden) {
    setMenu(false);
    menuButton.focus();
  }
});
mobile.addEventListener('change', resetMenu);
resetMenu();

const enquiry = document.getElementById('project-request');
if (enquiry) {
  enquiry.addEventListener('submit', event => {
    event.preventDefault();
    const lines = [...new FormData(enquiry)].map(([key, value]) => {
      const field = enquiry.elements.namedItem(key);
      const label = field.labels[0].textContent.replace(/\s*\*$/, '');
      return label + ': ' + value;
    });
    const target = enquiry.action + '?subject=' + encodeURIComponent(enquiry.dataset.title) +
      '&body=' + encodeURIComponent(lines.join('\r\n'));
    window.location.href = target;
  });
}
