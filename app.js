const draft = document.querySelector('#draft');
const preview = document.querySelector('#preview');

draft.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(draft);
  const extras = data.getAll('extra').join(', ');
  preview.textContent = [
    data.get('topic') + ' · ' + data.get('terrain'),
    data.get('rider') + ' <' + data.get('email') + '>',
    extras, data.get('message').trim()
  ].filter(Boolean).join('\n');
});
draft.addEventListener('reset', () => { preview.textContent = ''; });
draft.addEventListener('input', () => { preview.textContent = ''; });

const result = document.querySelector('#response');
document.querySelector('#request').addEventListener('click', async () => {
  result.textContent = 'Requesting wheel.svg…';
  try {
    const response = await fetch('wheel.svg', {cache:'no-store'});
    const file = await response.blob();
    result.textContent = [
      'GET ' + response.url,
      'Status ' + response.status + ' ' + response.statusText,
      'Content-Type ' + response.headers.get('Content-Type'),
      'Body ' + file.size + ' bytes'
    ].join('\n');
  } catch {
    result.textContent = 'Open the site over HTTP or HTTPS and check your connection.';
  }
});
