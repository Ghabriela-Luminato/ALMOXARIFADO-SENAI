import { useEffect, useState } from "react";
import produtosData from "../data/produtos.json";
import "../index.css";

export default function Alertas() {
  const [alertasVisiveis, setAlertasVisiveis] = useState([]);

  const carregarAlertas = () => {
    // 🔥 AGORA PEGA DO ESTOQUE ATUAL (não só JSON)
    const todosOsProdutos =
      JSON.parse(localStorage.getItem("estoque")) ||
      (Array.isArray(produtosData)
        ? produtosData
        : Object.values(produtosData).flat());

    // estoque baixo
    const baixoEstoque = todosOsProdutos.filter(
      (item) => Number(item.quantidade) <= 5
    );

    // já lidos
    const clicados = JSON.parse(localStorage.getItem("alertasLidos") || "[]");

    // filtra os não lidos
    const ativos = baixoEstoque.filter(
      (item) => !clicados.includes(item.patrimonio)
    );

    setAlertasVisiveis(ativos);
  };

  useEffect(() => {
    carregarAlertas();

    window.addEventListener("storage", carregarAlertas);
    return () => window.removeEventListener("storage", carregarAlertas);
  }, []);

  const removerAlerta = (patrimonio) => {
    const clicados = JSON.parse(localStorage.getItem("alertasLidos") || "[]");

    const novosClicados = [...clicados, patrimonio];
    localStorage.setItem("alertasLidos", JSON.stringify(novosClicados));

    window.dispatchEvent(new Event("storage"));

    setAlertasVisiveis((prev) =>
      prev.filter((i) => i.patrimonio !== patrimonio)
    );
  };

  return (
    <div className="alerta-container">
      <h2>Painel de Alertas</h2>

      {alertasVisiveis.length === 0 ? (
        <p className="sem-alerta">
          Nenhum alerta pendente no momento.
        </p>
      ) : (
        <div className="grid-alertas">
          {alertasVisiveis.map((item) => (
            <div
              key={item.patrimonio}
              className="alerta-card"
              onClick={() => removerAlerta(item.patrimonio)}
            >
              <div className="alerta-topo">⚠️ ESTOQUE BAIXO</div>

              <div className="alerta-info">
                <strong>{item.nome}</strong>
                <span>Patrimônio: {item.patrimonio}</span>
                <span className="qtd-critica">
                  Quantidade: {item.quantidade}
                </span>
              </div>

              <small>Clique para marcar como lido</small>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}