const lucyLines = [
  '“Oh, hi! I wasn’t expecting anyone today...”',
  '“You can look around. Just... don’t mind the odd things.”',
  '“Sometimes this place feels like it remembers people.”',
  '“I think you’ll like it here. I hope I’m right.”'
];
const novaLines = [
  '“I have absolutely no idea what is happening. Excellent.”',
  '“I was going to do something useful. I forgot what.”',
  '“Important announcement: I have found a button.”',
  '“Was that supposed to make a noise? Interesting.”',
  '“I have a plan. It is still loading.”'
];
let lucyIndex = 0;
let novaIndex = 0;
document.querySelectorAll('[data-character="lucy"]').forEach(button => {
  button.addEventListener('click', () => {
    lucyIndex = (lucyIndex + 1) % lucyLines.length;
    document.getElementById('lucy-dialogue').textContent = lucyLines[lucyIndex];
  });
});
document.querySelectorAll('[data-character="nova"]').forEach(button => {
  button.addEventListener('click', () => {
    novaIndex = (novaIndex + 1) % novaLines.length;
    document.getElementById('nova-dialogue').textContent = novaLines[novaIndex];
  });
});
document.getElementById('nova-more').addEventListener('click', () => {
  novaIndex = (novaIndex + 1) % novaLines.length;
  document.getElementById('nova-bottom-line').textContent = novaLines[novaIndex];
});
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();


// The archive is hidden until a visitor opens the transmission divider.
const secretTrigger = document.getElementById('secret-trigger');
const secretArchive = document.getElementById('secret-archive');
secretTrigger.addEventListener('click', () => {
  const opening = secretArchive.hidden;
  secretArchive.hidden = !opening;
  secretTrigger.setAttribute('aria-expanded', String(opening));
  if (opening) secretArchive.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});
