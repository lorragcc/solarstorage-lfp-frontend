async function atualizarHistorico() {
  try {
    const lista = await buscarHistorico();
    renderizarHistorico(lista);
  } catch (err) {
    console.error("Falha ao carregar histórico:", err);
  }
}

document.getElementById("btnPresetHealthy").addEventListener("click", () => {
  preencherFormulario(PRESETS.healthy);
});

document.getElementById("btnPresetDegraded").addEventListener("click", () => {
  preencherFormulario(PRESETS.degraded);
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

document.getElementById("btnClearHistory").addEventListener("click", async () => {
  await limparHistoricoApi();
  await atualizarHistorico();
});

preencherFormulario(PRESETS.healthy);
atualizarHistorico();