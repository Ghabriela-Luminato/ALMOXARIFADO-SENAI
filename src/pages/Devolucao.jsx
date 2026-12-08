import { useEffect, useState } from "react";

export default function Devolucao() {
  const [registros, setRegistros] = useState([]);

  // ✅ LOG SYSTEM
  const registrarLog = (acao) => {
    const user = JSON.parse(localStorage.getItem("userData"));

    const logs = JSON.parse(localStorage.getItem("logs")) || [];

    const novoLog = {
      acao,
      usuario: user?.nome || "Desconhecido",
      data: new Date().toLocaleString("pt-BR"),
    };

    logs.unshift(novoLog);
    localStorage.setItem("logs", JSON.stringify(logs));
  };

  // 🔄 carregar dados
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("registros")) || [];
    setRegistros(data);

    registrarLog("Acessou tela de devolução");
  }, []);

  // 🔁 DEVOLVER ITEM
  const devolverItem = (id) => {
    const atualizados = registros.map((r) =>
      r.id === id
        ? {
            ...r,
            devolvido: true,
            dataDevolucao: new Date().toLocaleString(),
          }
        : r
    );

    setRegistros(atualizados);
    localStorage.setItem("registros", JSON.stringify(atualizados));

    const item = registros.find((r) => r.id === id);
    registrarLog(`Devolveu item: ${item?.descricao || id}`);
  };

  // 🗑 LIMPAR DEVOLVIDOS
  const limparDevolvidos = () => {
    const confirmar = window.confirm(
      "Deseja limpar todos os itens devolvidos?"
    );
    if (!confirmar) return;

    const atualizados = registros.filter((r) => !r.devolvido);

    setRegistros(atualizados);
    localStorage.setItem("registros", JSON.stringify(atualizados));

    registrarLog("Limpou itens devolvidos");
  };

  return (
    <div className="content">
      <h1>Devolução de Itens</h1>

      {/* TOPO */}
      <div className="topo-devolucao">
        <h2>Itens em uso</h2>

        <div className="lado-direito-topo">
          <h2>Itens devolvidos</h2>

          <button className="btn-limpar" onClick={limparDevolvidos}>
            Limpar
          </button>
        </div>
      </div>

      {/* GRID */}
      <div className="grid-devolucao">

        {/* ================= EM USO ================= */}
        <div className="coluna">
          <div className="lista">

            {registros
              .filter((r) => !r.devolvido)
              .map((r) => (
                <div key={r.id} className="card">

                  <div className="card-header">
                    <div>
                      <strong>{r.descricao}</strong>
                      <p className="codigo">#{r.patrimonio}</p>
                    </div>

                    <span className="pendente">Em uso 📦</span>
                  </div>

                  <div className="card-body">
                    <p><b>Responsável:</b> {r.responsavel}</p>
                    <p><b>Quantidade:</b> {r.quantidade}</p>
                    <p><b>Retirada:</b> {r.dataRetirada}</p>
                  </div>

                  <div className="acoes">
                    <button
                      className="btn-devolver"
                      onClick={() => devolverItem(r.id)}
                    >
                      Devolver ↩
                    </button>
                  </div>

                </div>
              ))}
          </div>
        </div>

        {/* ================= DEVOLVIDOS ================= */}
        <div className="coluna">
          <div className="lista">

            {registros
              .filter((r) => r.devolvido)
              .map((r) => (
                <div key={r.id} className="card">

                  <div className="card-header">
                    <div>
                      <strong>{r.descricao}</strong>
                      <p className="codigo">#{r.patrimonio}</p>
                    </div>

                    <span className="ok">✔ Devolvido</span>
                  </div>

                  <div className="card-body">
                    <p><b>Responsável:</b> {r.responsavel}</p>
                    <p><b>Quantidade:</b> {r.quantidade}</p>
                    <p><b>Retirada:</b> {r.dataRetirada}</p>
                    <p><b>Devolução:</b> {r.dataDevolucao}</p>
                  </div>

                </div>
              ))}
          </div>
        </div>

      </div>
    </div>
  );
}