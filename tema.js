// ACRIAN ChatBot: tema claro/escuro e campo de mensagem que cresce sozinho.
// O script.js original não precisa de nenhuma alteração.
(function () {
  const raiz = document.documentElement;
  const botao = document.getElementById("temaBtn");
  const metaCor = document.querySelector('meta[name="theme-color"]');
  const sistemaEscuro = window.matchMedia("(prefers-color-scheme: dark)");
  const CORES = { claro: "#176b45", escuro: "#0e1a14" };
  const CHAVE = "acrian-tema";

  function lerSalvo() {
    try { return localStorage.getItem(CHAVE); } catch (e) { return null; }
  }
  function salvar(tema) {
    try { localStorage.setItem(CHAVE, tema); } catch (e) {}
  }

  function aplicar(tema) {
    const escuro = tema === "escuro";
    raiz.dataset.tema = tema;
    if (metaCor) metaCor.content = CORES[tema];
    if (botao) {
      botao.textContent = escuro ? "☀️" : "🌙";
      const texto = escuro ? "Ativar tema claro" : "Ativar tema escuro";
      botao.setAttribute("aria-label", texto);
      botao.title = texto;
    }
  }

  aplicar(raiz.dataset.tema === "escuro" ? "escuro" : "claro");

  if (botao) {
    botao.addEventListener("click", () => {
      const novo = raiz.dataset.tema === "escuro" ? "claro" : "escuro";
      aplicar(novo);
      salvar(novo);
    });
  }

  // Se a pessoa nunca escolheu, acompanha o tema do aparelho.
  sistemaEscuro.addEventListener("change", e => {
    if (!lerSalvo()) aplicar(e.matches ? "escuro" : "claro");
  });

  // Campo de mensagem: cresce conforme o texto (até um limite).
  const campo = document.getElementById("mensagemInput");
  const form = document.getElementById("formChat");
  function ajustarAltura() {
    campo.style.height = "auto";
    campo.style.height = Math.min(campo.scrollHeight, 140) + "px";
  }
  if (campo) {
    campo.addEventListener("input", ajustarAltura);
    if (form) form.addEventListener("submit", () => setTimeout(ajustarAltura, 0));
    ajustarAltura();
  }
})();
