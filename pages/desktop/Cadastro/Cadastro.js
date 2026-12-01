export class Cadastro extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
  <link rel="stylesheet" href="./pages/desktop/Cadastro/cadastro.css">

  <section class="cadastro-page">
  <main class="main">
  <img src="assets/images/Logo.png" alt="Logo da loja GameOverStore" class="logoloja" >
	<form>
	<label class="cadastrolabel" for="email" style="color:white">E-mail</label>
	<input class="cadastroinput" type="email" placeholder="Digite um email" id="email" autocomplete="email" required>
	<label class="cadastrolabel" for="senha" style="color:white">Senha</label>
	<input class="cadastroinput" type="password" placeholder="Digite sua senha" id="senha" autocomplete="new-password" required>
    <input class="cadastroinput" type="password" placeholder="Digite sua senha novamente" id="rSenha" autocomplete="new-password" required>
	<input class="submitinput" type="submit" value="Cadastrar-se" style="color:white">
    <p class="form-message" role="alert" aria-live="polite"></p>
    <p class="loginlabelB" style="color:white">Já possui uma conta?</p>
  <a href="#/login" class="botao">Logue em sua conta</a>
	</form>
  </main>
  </section>
    `;

    const form = this.querySelector('form');
    const password = this.querySelector('#senha');
    const confirmPassword = this.querySelector('#rSenha');
    const message = this.querySelector('.form-message');

    form.addEventListener('input', () => {
      message.textContent = '';
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();

      if (password.value !== confirmPassword.value) {
        message.textContent = 'As senhas não coincidem.';
        confirmPassword.focus();
        return;
      }

      window.location.hash = '#/login';
    });
  }
}

