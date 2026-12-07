# ☀️ SolarStorage — LFP Battery Health ML (Front-End)

Interface web modular em **HTML5, CSS3 e JavaScript (ES6+)** para envio de telemetria operacional do BMS e diagnóstico preditivo do Estado de Saúde (*State of Health* — $\text{SoH}$) de baterias **LFP ($\text{LiFePO}_4$)**.

* **Repositório Back-End (API REST & ML):** [`solarstorage-lfp-backend`](https://github.com/lorragcc/solarstorage-lfp-backend)

## 1. Motivação Técnica e Indicadores BMS

Devido ao platô plano da curva de tensão ($\text{OCV}$) das células $\text{LiFePO}_4$ entre $20\%$ e $80\%$ de carga ($3,20\text{ V}$ a $3,35\text{ V}$), o diagnóstico preventivo ($\text{SoH} < 85,0\%$) avalia $6$ indicadores operacionais do BMS:

| Atributo | Unidade | Faixa Física | Descrição Operacional |
| :--- | :--- | :--- | :--- |
| **`cycle_count`** | $\text{ciclos}$ | $[0;\; 5000]$ | Contagem acumulada de ciclos de carga/descarga |
| **`battery_temp_c`** | $^\circ\text{C}$ | $[-30,0;\; 90,0]$ | Temperatura média operacional registrada pelo BMS |
| **`internal_resistance_mohm`** | $\text{m}\Omega$ | $[1,0;\; 250,0]$ | Resistência interna ôhmica/polarização do banco |
| **`fast_charge_pct`** | $\%$ | $[0,0;\; 100,0]$ | Percentual de sessões em recarga rápida (CC) |
| **`avg_c_rate`** | $\text{C-rate}$ | $[0,01;\; 5,00]$ | Taxa média de corrente normalizada pela capacidade |
| **`depth_of_discharge_pct`** | $\%$ | $[5,0;\; 100,0]$ | Profundidade média de descarga ($\text{DoD}$) por ciclo |

## 2. Estrutura Modular do Projeto

```text
solarstorage-lfp-frontend/
├── README.md            # Documentação e guia de execução
├── index.html           # Estrutura semântica do painel SolarStorage
├── css/
│   ├── layout.css       # Variáveis globais, reset, navbar e grid
│   ├── form.css         # Cards (.card-box), ícones, inputs e botões
│   ├── result.css       # Painel de diagnóstico, badges e alertas
│   └── table.css        # Tabela (.data-table) do histórico e responsividade
└── js/
    ├── config.js        # URL base da API e presets operacionais LFP
    ├── api.js           # Chamadas assíncronas (Fetch API) ao back-end
    ├── ui.js            # Manipulação do DOM, badges e tabela histórica
    └── main.js          # Inicialização e registro de eventos da página
