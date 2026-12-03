import { Header } from '../components/header/index.js';
import { Footer } from '../components/footer/index.js';
import { Card } from '../components/card/index.js';
import { Carousel } from '../components/carousel/index.js';
import { Carouselinfo } from '../components/carousel-info/index.js';
import { Article } from '../components/article/index.js';
import { Login } from '../pages/desktop/Login/Login.js';
import { Cadastro } from '../pages/desktop/Cadastro/Cadastro.js'
import { Home } from '../pages/desktop/Home/index.js';
import { InfoProduto } from '../pages/desktop/Info-Produto/Info-Produto.js';
import { Perfil } from '../pages/desktop/Perfil/Perfil.js';
import { SobreNos } from '../pages/desktop/sobre-nos/Sobre-nos.js';
import { Biblioteca } from '../pages/desktop/Biblioteca/Biblioteca.js';
import { Carrinho } from '../pages/desktop/Carrinho/index.js';
import { InfoProdutoSeu } from '../pages/desktop/Info-Produto-Seu/Info-Produto-Seu.js';
// Central Registration of Web Components
customElements.define('app-header', Header);
customElements.define('app-footer', Footer);
customElements.define('app-card', Card);
customElements.define('app-carousel', Carousel);
customElements.define('app-carouselinfo', Carouselinfo);
customElements.define('app-article', Article);

// Pages
customElements.define('page-login', Login);
customElements.define('page-cadastro', Cadastro);
customElements.define('page-home', Home);
customElements.define('info-produto', InfoProduto);
customElements.define('perfil-teste', Perfil);
customElements.define('sobre-nos', SobreNos);
customElements.define('minha-biblioteca', Biblioteca);
customElements.define('page-carrinho', Carrinho);
customElements.define('info-produto-seu', InfoProdutoSeu);
// Roteador
const app = document.getElementById('app');
const header = document.querySelector('app-header');
const footer = document.querySelector('app-footer');

const routes = {
  '': {component: '<page-login></page-login>', hideLayout: true},
  '#/login': {component: '<page-login></page-login>', hideLayout: true},
  '#/cadastro': {component: '<page-cadastro></page-cadastro>', hideLayout: true},
  '#/': {component: '<page-home></page-home>', hideLayout: false},
  '#/produto': {component: '<info-produto></info-produto>', hideLayout: false},
  '#/perfil': {component:'<perfil-teste></perfil-teste>' ,hideLayout: false},
  '#/sobre-nos': {component:'<sobre-nos></sobre-nos>' ,hideLayout: false},
  '#/biblioteca': {component:'<minha-biblioteca></minha-biblioteca>' ,hideLayout: false},
  '#/carrinho': {component:'<page-carrinho></page-carrinho>' ,hideLayout: false},
  '#/produto-seu': {component: '<info-produto-seu></info-produto-seu>', hideLayout: false},
};
function router() {  
  const route = routes[window.location.hash] || {
    component: '<page-home></page-home>',
    hideLayout: false
  };

  app.innerHTML = route.component;

  header.style.display = route.hideLayout ? 'none' : 'block';
  footer.style.display = 'block';
//   window.scrollTo(0, 0);
}

window.addEventListener('hashchange', router);
router();
