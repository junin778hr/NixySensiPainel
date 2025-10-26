// Notificações de compra dinâmica
const nomes = ["Lucas", "Vitinho", "Nayara", "Pedro", "Sara", "Breno", "Gabriel", "Ana", "Matheus", "Camila"];
const produtos = [
  {nome: "Painel Android", link: "https://pay.cakto.com.br/rd6foaz_622943"},
  {nome: "Painel IOS", link: "https://pay.cakto.com.br/i6gbfvg_622952"}
];
const notificacao = document.getElementById("notificacao-compra");

function mostrarNotificacao() {
  const pessoa = nomes[Math.floor(Math.random() * nomes.length)];
  const produto = produtos[Math.floor(Math.random() * produtos.length)];
  notificacao.innerHTML = `<span class="notificacao-icone">💳</span> <b>${pessoa}</b> <span class="notificacao-titulo">acaba de comprar</span> <b>${produto.nome}</b>`;
  notificacao.classList.add("ativa");
  setTimeout(() => {
    notificacao.classList.remove("ativa");
  }, 4200);
}

setTimeout(mostrarNotificacao, 1500);
setInterval(mostrarNotificacao, Math.floor(Math.random()*5000)+8000);