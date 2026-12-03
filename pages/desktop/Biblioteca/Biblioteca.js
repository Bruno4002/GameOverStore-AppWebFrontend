export class Biblioteca extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
    <link rel="stylesheet" href="${new URL('./Biblioteca.css', import.meta.url).href}">
      <main class="library-container">
        <div class="library-header">
          <h1>Minha Biblioteca</h1>

          <div class="sort-wrapper">
            <label for="sortSelect">Ordenar por:</label>
            <div class="select-pill">
              <select id="sortSelect">
                <option value="recentes">Recentes</option>
                <option value="az">A - Z</option>
                <option value="za">Z - A</option>
              </select>
            </div>
          </div>
        </div>

        <div class="games-grid" >
          <div class="card">
            <app-card class="card-game">

             <img class="img-card" src="../../../assets/images/GTA6.jpg" alt="Game banner" > 
             <h4>GTA IV</h4>
             <p>R$ 350,55</p>

           </app-card>

           <app-card class="card-game">

             <img class="img-card" src="../../../assets/images/GTA6.jpg" alt="Game banner" > 
             <h4>GTA VI</h4>
             <p>R$ 350,55</p>

           </app-card>

           <app-card class="card-game">

             <img class="img-card" src="../../../assets/images/GTA6.jpg" alt="Game banner" > 
             <h4>GTA VI</h4>
             <p>R$ 350,55</p>

           </app-card>
           <app-card class="card-game">

                <img class="img-card" src="../../../assets/images/GTA6.jpg" alt="Game banner" > 
                <h4>GTA VI</h4>
                <p>R$ 350,55</p>

           </app-card>
           <app-card class="card-game">

                <img class="img-card" src="../../../assets/images/GTA6.jpg" alt="Game banner" > 
                <h4>GTA VI</h4>
                <p>R$ 350,55</p>

            </app-card>
           </div>
           <div class="card">
             <app-card class="card-game">

               <img class="img-card" src="../../../assets/images/GTA6.jpg" alt="Game banner" > 
               <h4>GTA IV</h4>
               <p>R$ 350,55</p>

             </app-card>

             <app-card class="card-game">

              <img class="img-card" src="../../../assets/images/GTA6.jpg" alt="Game banner" > 
              <h4>GTA VI</h4>
              <p>R$ 350,55</p>

             </app-card>

             <app-card class="card-game">

               <img class="img-card" src="../../../assets/images/GTA6.jpg" alt="Game banner" > 
               <h4>GTA VI</h4>
               <p>R$ 350,55</p>

             </app-card>
             <app-card class="card-game">

               <img class="img-card" src="../../../assets/images/GTA6.jpg" alt="Game banner" > 
               <h4>GTA VI</h4>
               <p>R$ 350,55</p>

             </app-card>
             <app-card class="card-game">

               <img class="img-card" src="../../../assets/images/GTA6.jpg" alt="Game banner" > 
               <h4>GTA VI</h4>
               <p>R$ 350,55</p>

            </app-card>
           </div>
        </div>
      </main>
        `;
      const cards = this.querySelectorAll('.card-game');
      cards.forEach((card) => {
        card.addEventListener('click', () => {
        window.location.hash = '/produto-seu';
      });
    });
        
  }
}
