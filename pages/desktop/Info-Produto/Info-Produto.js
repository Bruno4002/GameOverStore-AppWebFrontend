import { adicionarGtaVi, jogoGtaVi } from '../Carrinho/estado.js';

export class InfoProduto extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
    <link rel="stylesheet" href="${new URL('./Info-Produto.css', import.meta.url).href}">
    <main>

    <div class="main-content">
      <div class="container">
        <div class="carrossel">
          <app-carouselinfo>
            <img "carousel-item" src="../../../assets/images/GTA6.jpg" alt="Game banner">
            <img "carousel-item" src="../../../assets/images/GTA-6-Paisagem.png" alt="Spider Man 2 banner">
            <img "carousel-item" src="../../../assets/images/GTA-6-Prota.jpg" alt="Crimson Desert banner">
          </app-carouselinfo>
          <img class="logo" src="../../../assets/images/GTA-6-Logo.png" alt="Game Logo">
        </div>
        <div class="info-produto">
          <h1>${jogoGtaVi.nome}</h1>
          <div class="stats">
            <p>⭐ 4,8 | 1,2 mil avaliações | 🎮 Ação • Aventura • Mundo aberto</p>
          </div>
          <div class="container-desc">

            <h3>Explore o vasto continente de Pywel em uma aventura épica e inesquecível.</h3>
            <p>Embarque em uma jornada por um mundo aberto deslumbrante, repleto de histórias, batalhas épicas e
              escolhas
              que moldam o seu destino.</p>

          </div>
          <div class="valor">

            <p>${jogoGtaVi.preco}</p>
            <button type="button" class="button">Adicionar ao carrinho</button>

          </div>
          <div class="avaliacoes">

            <h2>AVALIAÇÃO DOS CLIENTES</h2>
            <div class="avaliacao">

              <h4>João S.⭐⭐⭐⭐⭐</h4>
              <p>“Gráficos incríveis e uma história muito envolvente. Excelente mundo aberto!”</p>

            </div>
            <div class="avaliacao">

              <h4>João S.⭐⭐⭐⭐⭐</h4>
              <p>“Gráficos incríveis e uma história muito envolvente. Excelente mundo aberto!”</p>

            </div>
            <div class="avaliacao">

              <h4>João S.⭐⭐⭐⭐⭐</h4>
              <p>“Gráficos incríveis e uma história muito envolvente. Excelente mundo aberto!”</p>

            </div>

          </div>
        </div>
      </div>
    </div>


  </main>
        `;

    this.querySelector('button.button').addEventListener('click', () => {
      adicionarGtaVi();
      window.location.hash = '/carrinho';
    });
  }
}

// <app-article>
//   <span slot="title">Web Components</span>
//   <span slot="meta">Publicado por: </span>

//   <p>Os Web Components são um conjunto de diferentes tecnologias que permitem a criação de elementos customizados e
//     reutilizáveis — com suas funcionalidades encapsuladas longe do resto do código — e a sua utilização em
//     aplicações web.</p>

//   <h2>Por que usar?</h2>
//   <p>Um dos maiores problemas no desenvolvimento front-end é a colisão de CSS e scripts. O <b>Shadow DOM</b> resolve
//     esse problema encapsulando a estrutura e os estilos.</p>

//   <h2>Templates e Slots</h2>
//   <p>Ao utilizarmos a tag <code>&lt;template&gt;</code>, garantimos que a marcação é processada de forma eficiente
//     na memória do navegador. Já os <code>&lt;slot&gt;</code> nos permitem injetar o conteúdo HTML desejado nos
//     componentes dinamicamente.</p>
// </app-article>
