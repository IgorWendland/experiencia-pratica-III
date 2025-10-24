export function renderFormPage() {
  const content = document.getElementById("content");
  content.innerHTML = `
    <h2>Formulário de Cadastro</h2>
    <form id="userForm">
      <label>Nome:</label>
      <input type="text" id="nome" placeholder="Digite seu nome" required />
      <label>Email:</label>
      <input type="email" id="email" placeholder="Digite seu email" required />
      <button type="submit">Enviar</button>
      <p id="mensagem"></p>
    </form>
  `;

  document.getElementById("userForm").addEventListener("submit", (e) => {
    e.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensagem = document.getElementById("mensagem");

    if (nome === "" || email === "") {
      mensagem.textContent = "Por favor, preencha todos os campos!";
      mensagem.style.color = "red";
      return;
    }

    if (!email.includes("@")) {
      mensagem.textContent = "Digite um email válido!";
      mensagem.style.color = "red";
      return;
    }

    mensagem.textContent = `Obrigado, ${nome}! Seus dados foram enviados com sucesso.`;
    mensagem.style.color = "green";
  });
}