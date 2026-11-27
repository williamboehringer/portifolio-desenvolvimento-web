// Menu mobile: abre e fecha a navegação
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
});

// Fecha o menu depois que um link é selecionado em telas pequenas.
mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Alternância de tema claro/escuro.
const themeToggle = document.querySelector(".theme-toggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");
  const lightEnabled = document.body.classList.contains("light-theme");
  themeToggle.textContent = lightEnabled ? "☾ Tema" : "☼ Tema";
  themeToggle.setAttribute("aria-label", lightEnabled ? "Ativar tema escuro" : "Ativar tema claro");
});

// Atualiza automaticamente o ano exibido no rodapé.
document.querySelector("#current-year").textContent = new Date().getFullYear();

// Validação do formulário e simulação do envio.
const contactForm = document.querySelector("#contact-form");
const feedback = document.querySelector("#form-feedback");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.querySelector("#name").value.trim();
  const email = document.querySelector("#email").value.trim();
  const message = document.querySelector("#message").value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  feedback.className = "form-feedback";

  if (!name || !email || !message) {
    feedback.textContent = "Preencha todos os campos antes de enviar.";
    feedback.classList.add("error");
    return;
  }

  if (!emailPattern.test(email)) {
    feedback.textContent = "Informe um endereço de e-mail válido.";
    feedback.classList.add("error");
    return;
  }

  // Mensagem de sucesso(respaldo visual para o usuário)
  contactForm.reset();
  feedback.textContent = "Mensagem enviada com sucesso! (simulação)";
  feedback.classList.add("success");
});
