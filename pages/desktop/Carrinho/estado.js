const formatador = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

export function formatarPreco(centavos) {
  return formatador.format(centavos / 100);
}

export const jogoGtaVi = {
  nome: 'GTA VI',
  precoCentavos: 35055,
  get preco() {
    return formatarPreco(this.precoCentavos);
  },
  imagem: new URL('../../../assets/images/GTA6.jpg', import.meta.url).href,
};

let quantidade = 0;

export function adicionarGtaVi() {
  quantidade += 1;
}

export function removerGtaVi() {
  quantidade = Math.max(0, quantidade - 1);
}

export function obterQuantidadeGtaVi() {
  return quantidade;
}

export function esvaziarCarrinho() {
  quantidade = 0;
}
