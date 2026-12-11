const MODAL = {
  box: document.getElementById("editModal"),
  title: document.getElementById("editModalTitle"),
  form: document.getElementById("editForm"),
  errorAlert: document.getElementById("editErrorAlert"),
};

function abrirModalEdicao(id) {
  const item = historicoCache.find((reg) => reg.id === id);
  if (!item) return;

  MODAL.title.textContent = `Editar Diagnóstico #${item.id}`;
  MODAL.errorAlert.classList.add("hidden");
  preencherFormulario(MODAL.form, item);
  MODAL.box.classList.remove("hidden");
}

function fecharModalEdicao() {
  MODAL.box.classList.add("hidden");
}

document.getElementById("btnCancelEdit").addEventListener("click", fecharModalEdicao);

MODAL.box.addEventListener("click", (evento) => {
  if (evento.target === MODAL.box) fecharModalEdicao();
});

MODAL.form.addEventListener("submit", async (evento) => {
  evento.preventDefault();
  const formData = new FormData(MODAL.form);
  const id = Number(formData.get("id"));
  const payload = {};

  formData.forEach((valor, chave) => {
    if (chave !== "id") payload[chave] = Number(valor);
  });

  try {
    const atualizado = await atualizarPredicaoApi(id, payload);
    fecharModalEdicao();
    exibirResultado(atualizado);
    await atualizarHistorico();
  } catch (err) {
    MODAL.errorAlert.textContent = err.message;
    MODAL.errorAlert.classList.remove("hidden");
  }
});

