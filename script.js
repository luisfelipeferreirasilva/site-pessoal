// Alterna entre tema claro e escuro ao clicar no botão
const botaoTema = document.getElementById("botao-tema");

botaoTema.addEventListener("click", function () {
  document.body.classList.toggle("tema-escuro");
});
