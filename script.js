/* ======================================================
   CONFIGURAÇÃO DOS DADOS
====================================================== */

// DADOS DO CARROSSEL PRINCIPAL (Hero) - Muda Cor e Imagem
const heroProducts = [
  { image: "img/bolocenoura.jpeg", color: "#d98e04" },
  { image: "img/cafe.jpg", color: "#4e342e" },
  { image: "img/pao.jpeg", color: "#e6b800" },
  { image: "img/sonho.jpeg", color: "#ff8f00" },
];

// DADOS DO CARROSSEL "SAÍRAM DO FORNO" - Muda apenas Imagem
// (Crie essas imagens com fundo transparente!)
const ovenProducts = [
  { image: "img/doce1.jpeg" },
  { image: "img/doce2.jpeg" },
  { image: "img/doce3.jpeg" },
];

const root = document.documentElement; // Acessa o :root do CSS

/* ======================================================
   FUNÇÃO GENÉRICA DE CARROSSEL
====================================================== */
/**
 * Cria um carrossel animado.
 * @param {string} containerSel - Seletor do container visual (.visual-container)
 * @param {string} imageSel - ID da imagem (#main-cup)
 * @param {Array} dataArray - Lista de produtos
 * @param {boolean} changeGlobalColor - Se deve alterar a cor principal do site
 * @param {number} interval - Tempo em ms
 */
function setupCarousel(
  containerSel,
  imageSel,
  dataArray,
  changeGlobalColor,
  interval
) {
  const container = document.querySelector(containerSel);
  const imgElement = document.querySelector(imageSel);
  let currentIndex = 0;

  // Função que executa a troca
  function cycleItems() {
    // 1. Animação de saída
    container.classList.add("hide-down");

    setTimeout(() => {
      // 2. Atualiza dados
      currentIndex = (currentIndex + 1) % dataArray.length;
      const nextItem = dataArray[currentIndex];

      // Troca imagem
      imgElement.src = nextItem.image;

      // Troca cor global (apenas se for o carrossel principal)
      if (changeGlobalColor && nextItem.color) {
        root.style.setProperty("--main-color", nextItem.color);
      }

      // 3. Animação de entrada
      container.classList.remove("hide-down");
    }, 600); // Tempo da transição CSS
  }

  // Inicia o loop
  setInterval(cycleItems, interval);
}

/* ======================================================
   INICIALIZAÇÃO DOS CARROSSÉIS
====================================================== */

// 1. Inicia o Carrossel Principal (Hero)
// Ele muda a imagem E a cor global (true) a cada 4 segundos
setupCarousel(".visual-container", "#main-cup", heroProducts, true, 4000);

// 2. Inicia o Carrossel "Saíram do Forno"
// Ele muda APENAS a imagem (false) e usa seletores diferentes.
// Roda em um tempo diferente (5s) para não ficar sincronizado demais.
setupCarousel(".visual-container-oven", "#oven-img", ovenProducts, false, 5000);
