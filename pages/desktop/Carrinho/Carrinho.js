import {
  adicionarGtaVi,
  esvaziarCarrinho,
  formatarPreco,
  jogoGtaVi,
  obterQuantidadeGtaVi,
  removerGtaVi,
} from './estado.js';

export class Carrinho extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <link rel="stylesheet" href="${new URL('./Carrinho.css', import.meta.url).href}">
      <section class="pagina-carrinho" aria-labelledby="titulo-carrinho">
        <h1 id="titulo-carrinho">Meu carrinho</h1>
        <div class="conteudo-carrinho">
          <div class="itens-carrinho">
            <div class="resumo-carrinho">
              <img class="miniatura-jogo" src="${jogoGtaVi.imagem}" alt="" width="96" height="64" hidden>
              <p class="estado-carrinho" role="status"></p>
            </div>
            <div class="acoes-carrinho" hidden>
              <button type="button" class="adicionar-jogo" aria-label="Adicionar uma unidade de ${jogoGtaVi.nome}">Adicionar</button>
              <button type="button" class="remover-jogo" aria-label="Remover uma unidade de ${jogoGtaVi.nome}">Remover</button>
            </div>
          </div>
          <div class="finalizacao-carrinho" hidden>
            <p>Total <strong class="total-carrinho"></strong></p>
            <button type="button" class="finalizar-compra">Finalizar compra</button>
          </div>
        </div>
        <a href="#/">Continuar comprando</a>
      </section>
    `;

    const estado = this.querySelector('.estado-carrinho');
    const miniatura = this.querySelector('.miniatura-jogo');
    const acoes = this.querySelector('.acoes-carrinho');
    const botaoAdicionar = this.querySelector('.adicionar-jogo');
    const botaoRemover = this.querySelector('.remover-jogo');
    const finalizacao = this.querySelector('.finalizacao-carrinho');
    const total = this.querySelector('.total-carrinho');
    const botaoFinalizar = this.querySelector('.finalizar-compra');
    const linkContinuar = this.querySelector('a');

    const atualizarTela = (mensagemVazio = 'Seu carrinho está vazio.') => {
      const quantidade = obterQuantidadeGtaVi();
      const vazio = quantidade === 0;
      estado.textContent = vazio
        ? mensagemVazio
        : `${jogoGtaVi.nome} × ${quantidade} · ${jogoGtaVi.preco} por unidade`;
      acoes.hidden = vazio;
      miniatura.hidden = vazio;
      finalizacao.hidden = vazio;
      total.textContent = formatarPreco(jogoGtaVi.precoCentavos * quantidade);
    };

    botaoAdicionar.addEventListener('click', () => {
      adicionarGtaVi();
      atualizarTela();
    });

    botaoRemover.addEventListener('click', () => {
      removerGtaVi();
      atualizarTela();
      if (acoes.hidden) linkContinuar.focus();
    });

    botaoFinalizar.addEventListener('click', () => {
      if (finalizacao.hidden) return;

      esvaziarCarrinho();
      atualizarTela('Compra simulada concluída. Seu carrinho está vazio.');
      linkContinuar.focus();
    });

    atualizarTela();
  }
}
