export class Login extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
  <link rel="stylesheet" href="./pages/desktop/Login/login.css">

  <section class="login-page">
  <main class="main">
  <img src="assets/images/Logo.png" alt="Logo da loja GameOverStore" class="logoloja" >
	<form>
	<label class="loginlabel" for="email" style="color:white">E-mail</label>
	<input class="logininput" type="email" placeholder="Digite um email" id="email" autocomplete="email" required>
	<label class="loginlabel" for="senha" style="color:white">Senha</label>
	<input class="logininput" type="password" placeholder="Digite sua senha" id="senha" autocomplete="current-password" required>
	<input class="submitinput" type="submit" value="Entrar" style="color:white">
  <a href="#/cadastro" class="botao">Cadastre-se</a>
	</form>
  </main>
  </section>
    `;

    this.querySelector('form').addEventListener('submit', (event) => {
      event.preventDefault();
      window.location.hash = '#/';
    });
  }
}

