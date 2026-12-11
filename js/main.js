async function atualizarHistorico() {
  try {
    const lista = await buscarHistorico();
    renderizarHistorico(lista);
  } catch (err) {
    console.error("Falha ao carregar histórico:", err);
  }
}

document.getElementById("btnPresetHealthy").addEventListener("click", () => {
  preencherFormulario(DOM.form, PRESETS.healthy);
});

document.getElementById("btnPresetDegraded").addEventListener("click", () => {
  preencherFormulario(DOM.form, PRESETS.degraded);
});

DOM.form.addEventListener("submit", async (evento) => {
  evento.preventDefault();
  const payload = {};
  new FormData(DOM.form).forEach((valor, chave) => {
    payload[chave] = Number(valor);
  });

  try {
    const resultado = await enviarPredicao(payload);
    exibirResultado(resultado);
    await atualizarHistorico();
  } catch (err) {
    const msg = err instanceof TypeError
      ? "Não foi possível conectar à API Flask em http://127.0.0.1:5000."
      : err.message;
    exibirErro(msg);
  }
});

DOM.historyBody.addEventListener("click", async (evento) => {
  const btnEdit = evento.target.closest("[data-edit]");
  if (btnEdit) {
    abrirModalEdicao(Number(btnEdit.dataset.edit));
    return;
  }

  const btnDelete = evento.target.closest("[data-delete]");
  if (btnDelete) {
    const id = Number(btnDelete.dataset.delete);
    if (!confirm(`Deseja excluir o diagnóstico #${id}?`)) return;
    await excluirPredicaoApi(id);
    await atualizarHistorico();
  }
});

preencherFormulario(DOM.form, PRESETS.healthy);
atualizarHistorico();
