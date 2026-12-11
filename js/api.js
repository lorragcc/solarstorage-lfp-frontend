async function extrairErroApi(resp, data) {
  const detalhe = Array.isArray(data)
    ? data.map((e) => `${e.loc.join(".")}: ${e.msg}`).join(" | ")
    : data.message || "Erro na validação dos parâmetros.";
  throw new Error(detalhe);
}

async function enviarPredicao(payload) {
  const resp = await fetch(`${API_BASE_URL}/predict`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await resp.json();
  if (!resp.ok) await extrairErroApi(resp, data);
  return data;
}

async function atualizarPredicaoApi(id, payload) {
  const resp = await fetch(`${API_BASE_URL}/predictions/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await resp.json();
  if (!resp.ok) await extrairErroApi(resp, data);
  return data;
}

async function excluirPredicaoApi(id) {
  const resp = await fetch(`${API_BASE_URL}/predictions/${id}`, {
    method: "DELETE",
  });
  const data = await resp.json();
  if (!resp.ok) await extrairErroApi(resp, data);
  return data;
}

async function buscarHistorico() {
  const resp = await fetch(`${API_BASE_URL}/predictions`);
  const data = await resp.json();
  return data.predictions || [];
}
