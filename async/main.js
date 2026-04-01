function mostrarCarregando(callback) {
  const app = document.getElementById("app");
  const loading = criarElemento("Carregando...");
  app.appendChild(loading);

  setTimeout(() => {
    loading.textContent = "Terminou!";
    const result = callback();
    app.appendChild(result);
  }, 3000);
}

mostrarCarregando(() => criarElemento("Pode usar!"));

function criarElemento(texto) {
  const elemento = document.createElement("span");
  elemento.textContent = texto;
  return elemento;
}
