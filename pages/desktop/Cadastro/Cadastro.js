export class Cadastro extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
  <link rel="stylesheet" href="./pages/desktop/Cadastro/cadastro.css">

  <section class="cadastro-page">
  <main class="main">
  <img src="assets/images/Logo.png" alt="Logo da loja GameOverStore" class="logoloja" >
	<form>
	<label class="loginlabel" for="email" style="color:white">E-mail</label>
	<input class="logininput" type="email"  placeholder="Digite um email" id="email" required">
	<label class="loginlabel" for="senha" style="color:white">Senha</label>
	<input class="logininput" type="password" placeholder="Digite sua senha" id="senha" required>
    <input class="logininput" type="password" placeholder="Digite sua senha novamente" id="rSenha" required>
	<input class="submitinput" type="submit" value="Entrar">
  <a href="Cadastro" class="botao">Ir para outra página</a>
	</form>
  </main>
  </section>
    `;
  }
}

