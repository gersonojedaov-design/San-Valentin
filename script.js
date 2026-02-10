const heartsContainer = document.querySelector('.hearts');
const letter = document.getElementById('letter');
const content = document.getElementById('content');
const yesBtn = document.getElementById('yes');
const noBtn = document.getElementById('no');
const response = document.getElementById('response');

// Corazones flotando
setInterval(() => {
  const heart = document.createElement('span');
  heart.innerHTML = '💖';
  heart.style.left = Math.random() * 100 + 'vw';
  heart.style.animationDuration = (3 + Math.random() * 3) + 's';
  heartsContainer.appendChild(heart);

  setTimeout(() => heart.remove(), 6000);
}, 300);

// Abrir carta
letter.addEventListener('click', () => {
  letter.style.display = 'none';
  content.classList.remove('hidden');
});

// Click Sí
yesBtn.addEventListener('click', () => {
  response.style.opacity = 1;
  response.innerHTML = 'Sabía que dirías que sí 💕<br>Te amo 💖';
});

// Botón No escapa
noBtn.addEventListener('mouseover', () => {
  const x = Math.random() * 200 - 100;
  const y = Math.random() * 200 - 100;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
});