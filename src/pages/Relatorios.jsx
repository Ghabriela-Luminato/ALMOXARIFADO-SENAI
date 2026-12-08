import { useEffect, useState } from "react";

export default function Relatorios() {
  const [logs, setLogs] = useState([]);

  const carregarLogs = () => {
    const data = JSON.parse(localStorage.getItem("logs")) || [];

    const ordenado = data.sort(
      (a, b) => new Date(b.data) - new Date(a.data)
    );

    setLogs(ordenado);
  };

  useEffect(() => {
    // carga inicial
    carregarLogs();

    // atualiza quando outra aba altera
    const handleStorage = () => carregarLogs();
    window.addEventListener("storage", handleStorage);

    // atualização em tempo real (mesma aba)
    const interval = setInterval(carregarLogs, 1000);

    return () => {
      window.removeEventListener("storage", handleStorage);
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="relatorio-container">

      <h1>Relatórios do Sistema</h1>

      <p className="relatorio-subtitulo">
        Atualização em tempo real
      </p>

      <div className="relatorio-lista">

        {logs.length === 0 ? (
          <p>Nenhuma atividade registrada ainda.</p>
        ) : (
          logs.map((log, i) => (
            <div key={i} className="relatorio-card">

              <div className="relatorio-acao">
                {log.acao}
              </div>

              <div className="relatorio-info">
                Usuário: {log.usuario}
              </div>

        

              <div className="relatorio-data">
                {log.data}
              </div>

            </div>
          ))
        )}

      </div>

    </div>
  );
}