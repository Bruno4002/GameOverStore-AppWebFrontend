export class SobreNos extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
    <link rel="stylesheet" href="${new URL('./Sobre-nos.css', import.meta.url).href}">
       <main class="main-container">

        <div class="main-logo">
            <img src="../../../assets/images/Logo.png" alt="Logo" width="200px">
        </div>


        <section class="history-card">

            <h1>
                Nossa História
            </h1>

            <p>
                A GameOver Store começou com um grupo de alunos.
                Com o propósito de fornecer uma lista ampla e acessível
                de jogos para gamers de todo lugar.
            </p>

            <div class="line"></div>
            
            <p class="mission">
            Missão: Sua loja de jogos favorita, onde você encontra
            tudo para jogar e se divertir!
            </p>

            <div class="line"></div>
            
            <div class="participantes">
                <h2>Participantes:</h2>
                <p>Alessandro Garcia Rocha</p>
                <p>Bruno Marquesi de Macedo</p>
                <p>Felipe Keller</p>
                <p>João Vinicius Oliveira de Farias</p>
                <p>Kayque Kaylan Sizerio da Cunha</p>
            </div>

        </section>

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