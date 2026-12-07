const display = document.querySelector('#traffic');
let browser = null;
try {
  browser = localStorage.getItem('blackthorn-browser') || crypto.randomUUID();
  localStorage.setItem('blackthorn-browser', browser);
} catch { browser = null; }
try {
  const response = await fetch('/api/visits', {
    method:'POST', headers:{'Content-Type':'application/json'},
    body:JSON.stringify({view:crypto.randomUUID(), browser})
  });
  if (!response.ok) throw Error();
  const {opens, visitors} = await response.json();
  if (display) display.textContent = visitors.toLocaleString() + ' unique browsers · ' + opens.toLocaleString() + ' page opens';
} catch {
  if (display) display.textContent = 'Visitor count unavailable';
}
