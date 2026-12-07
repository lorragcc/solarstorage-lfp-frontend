async function enviarPredicao(payload) {
  const resp = await fetch(`${API_BASE_URL}/predict`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await resp.json();

  if (!resp.ok) {
    const detalhe = Array.isArray(data)
      ? data.map((e) => `${e.loc.join(".")}: ${e.msg}`).join(" | ")
      : data.message || "Erro na validação dos parâmetros.";
    throw new Error(detalhe);
  }
  return data;
}

async function buscarHistorico() {
  const resp = await fetch(`${API_BASE_URL}/predictions`);
  const data = await resp.json();
  return data.predictions || [];
}

async function limparHistoricoApi() {
  await fetch(`${API_BASE_URL}/predictions`, { method: "DELETE" });
}