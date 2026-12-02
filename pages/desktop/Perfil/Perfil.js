export class Perfil extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
    <link rel="stylesheet" href="${new URL('./Perfil.css', import.meta.url).href}">
      <main class="container">

        <h1>Perfil do Jogador</h1>


        <section class="profile-card">

            <div class="avatar">
                <img src="../../../assets/images/perfil_jogador.png" alt="Avatar do jogador">
            </div>

            <div class="player-info">

                <div class="player-name">
                    PlayerOne_BR

                    <span class="level">
                        NÍVEL 42 — MESTRE
                    </span>
                </div>


                <div class="stats">

                    <div class="stat">
                        <strong>127</strong>
                        <span>Jogos</span>
                    </div>

                    <div class="stat">
                        <strong>89</strong>
                        <span>Conquistas</span>
                    </div>

                    <div class="stat">
                        <strong>1.2k</strong>
                        <span>Horas</span>
                    </div>

                </div>

            </div>

        </section>


        <section class="bottom">

            <div class="recent-games">

                <h2>Meus Jogos Recentes</h2>

                <div class="games">

                    <div class="game-card">

                        <img src="../../../assets/images/CrimsonDesert.jpg"
                            alt="Crimson Desert">

                        <p>Crimson Desert</p>

                    </div>


                    <div class="game-card">

                      <img src="../../../assets/images/SpiderMan2.webp" alt="Spider Man 2">


                      <p>Spider Man 2</p>

                    </div>


                    <div class="game-card">

                        <img src="../../../assets/images/GTA6.jpg"
                            alt="GTA V1">

                        <p>GTA VI</p>

                    </div>

                </div>

            </div>


            <div class="account">

                <h2>Informações da Conta</h2>

                <div class="account-card">

                    <div class="row">
                        <span>Email</span>
                        <strong>playerone@game.com</strong>
                    </div>

                    <div class="line"></div>

                    <div class="row">
                        <span>Membro desde</span>
                        <strong>Dezembro 2023</strong>
                    </div>

                    <div class="line"></div>

                    <div class="row">
                        <span>Plano</span>
                        <strong class="premium">Premium</strong>
                    </div>

                </div>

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