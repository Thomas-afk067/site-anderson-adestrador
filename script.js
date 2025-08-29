// Animação fade-in ao rolar a página
const sections = document.querySelectorAll('.fade-in');

function showOnScroll() {
  const trigger = window.innerHeight * 0.85;
  sections.forEach(sec => {
    const top = sec.getBoundingClientRect().top;
    if (top < trigger) {
      sec.classList.add('show');
    }
  });
}
window.addEventListener('scroll', showOnScroll);
showOnScroll();

// Avaliações
const stars = document.querySelectorAll('.star');
const comentario = document.getElementById('comentario');
const enviarBtn = document.getElementById('enviarAvaliacao');
const lista = document.getElementById('listaAvaliacoes');

let notaSelecionada = 0;

// Selecionar estrelas
stars.forEach(star => {
  star.addEventListener('click', () => {
    notaSelecionada = star.getAttribute('data-value');
    stars.forEach(s => s.classList.remove('ativo'));
    for (let i = 0; i < notaSelecionada; i++) {
      stars[i].classList.add('ativo');
    }
  });
});

// Enviar avaliação
enviarBtn.addEventListener('click', () => {
  if (notaSelecionada === 0 || comentario.value.trim() === "") {
    alert("Por favor, selecione as estrelas e escreva um comentário!");
    return;
  }

  const avaliacao = document.createElement('div');
  avaliacao.classList.add('avaliacao');

  let estrelas = "";
  for (let i = 0; i < notaSelecionada; i++) {
    estrelas += "⭐";
  }

  avaliacao.innerHTML = `
    <div class="stars">${estrelas}</div>
    <p>${comentario.value}</p>
  `;

  lista.prepend(avaliacao); // adiciona em cima
  comentario.value = "";
  stars.forEach(s => s.classList.remove('ativo'));
  notaSelecionada = 0;
});
