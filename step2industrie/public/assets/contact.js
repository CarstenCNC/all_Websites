const form = document.querySelector('#project-request');

form.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(form);
  const details = ['company', 'name', 'email'].map(name =>
    form.elements.namedItem(name).labels[0].textContent + ': ' + data.get(name)
  );
  const body = [...details, '', data.get('message')].join('\r\n');
  const subject = document.documentElement.lang === 'en' ? 'Project enquiry' : 'Projektanfrage';
  window.location.href = 'mailto:' + form.dataset.recipient +
    '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body.toWellFormed());
});

form.hidden = false;
