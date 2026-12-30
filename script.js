const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
menuToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});
mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  mainNav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));
document.getElementById('tributeForm').addEventListener('submit', event => {
  event.preventDefault();
  const name = document.getElementById('visitorName').value.trim();
  const message = document.getElementById('visitorMessage').value.trim();
  if (!name || !message) return;
  const output = document.getElementById('tributeOutput');
  output.hidden = false;
  output.replaceChildren();
  const text = document.createElement('p');
  text.textContent = `${name} shares this tribute:\n\n${message}`;
  const copy = document.createElement('button');
  copy.type = 'button';
  copy.textContent = 'Copy tribute';
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(text.textContent);
      copy.textContent = 'Copied';
    } catch {
      copy.textContent = 'Select the message above to copy';
    }
  });
  output.append(text, copy);
});
