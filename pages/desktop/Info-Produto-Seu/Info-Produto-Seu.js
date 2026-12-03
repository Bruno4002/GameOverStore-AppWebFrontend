export class InfoProdutoSeu extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
    <link rel="stylesheet" href="${new URL('./Info-Produto-Seu.css', import.meta.url).href}">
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
          <h1>GTA VI</h1>
          <div class="stats">
            <p>Aventura • Mundo Aberto • RPG de Ação</p>
          </div>
          <div class="container-desc">

            <h3>Explore o vasto continente de Pywel em uma aventura épica e inesquecível.</h3>
            <p>Embarque em uma jornada por um mundo aberto deslumbrante, repleto de histórias, batalhas épicas e
              escolhas
              que moldam o seu destino.</p>

          </div>
          <div class="secao-inicial">

            <button type="button" class="button">Jogar</button>
            <button type="button" class="button" id="conf">Configurações</button>

          </div>
        </div>
      </div>
      <h1>Minhas estatísticas</h1>
      <div class="container-dados">
      
          <div class="dado">
            <h4>Horas jogadas</h4>
            <p>150.2h</p>
          </div>
          <div class="dado">
            <h4>Conclusão</h4>
            <p>52%</p>
          </div>
          <div class="dado">
            <h4>último acesso</h4>
            <p>Há 2 dias</p>
          </div>
      </div>
    </div>


  </main>
        `;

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
