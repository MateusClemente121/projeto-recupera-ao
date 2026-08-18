document.addEventListener('DOMContentLoaded', () => {

  const curtidas = {
    1: 0,
    2: 0
  };

  const jaCurtido = {
    1: false,
    2: false
  };

  const botoesCurtir = document.querySelectorAll('.btn-curtir');

  botoesCurtir.forEach(botao => {
    botao.addEventListener('click', () => {
      const postId = botao.getAttribute('data-post');

      if (!jaCurtido[postId]) {
        curtidas[postId]++;
        jaCurtido[postId] = true;

        const contador = document.getElementById(`likes-${postId}`);
        contador.textContent = `${curtidas[postId]} ${curtidas[postId] === 1 ? 'curtida' : 'curtidas'}`;

        botao.textContent = '❤️ Curtido';
        botao.disabled = true;
      }
    });
  });

  const btnTema = document.getElementById('btn-tema');

  btnTema.addEventListener('click', () => {
    document.body.classList.toggle('escuro');
  });

  let tamanhoAtual = 16;
  const limiteMin = 12;
  const limiteMax = 22;

  const btnAumentar = document.getElementById('btn-aumentar');
  const btnDiminuir = document.getElementById('btn-diminuir');

  function ajustarFonte(passo) {
    const novoTamanho = tamanhoAtual + passo;
    if (novoTamanho >= limiteMin && novoTamanho <= limiteMax) {
      tamanhoAtual = novoTamanho;
      document.documentElement.style.setProperty('--tamanho-fonte', `${tamanhoAtual}px`);
    }
  }

  btnAumentar.addEventListener('click', () => ajustarFonte(1));
  btnDiminuir.addEventListener('click', () => ajustarFonte(-1));

});