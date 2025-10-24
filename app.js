import { navigateTo } from "./navigation.js";
import { renderFormPage } from "./validation.js";

const content = document.getElementById("content");

function renderHome() {
  content.innerHTML = `
    <h2>Bem-vindo!</h2>
    <p>Esta é uma aplicação de página única (SPA) feita em JavaScript puro.</p>
    <p>Use os botões acima para navegar entre as seções.</p>
  `;
}

function renderSobre() {
  content.innerHTML = `
    <h2>Sobre o Projeto</h2>
    <p>Esta atividade demonstra manipulação do DOM, eventos e validação de formulários.</p>
  `;
}

document.querySelectorAll("nav button").forEach((btn) => {
  btn.addEventListener("click", () => {
    navigateTo(btn.dataset.page, {
      home: renderHome,
      form: renderFormPage,
      sobre: renderSobre,
    });
  });
});

renderHome();