import { useState, useEffect } from "react";

export default function Responsavel() {
  const [responsaveis, setResponsaveis] = useState([]);
  const [form, setForm] = useState({
    nome: "",
    ra: "",
  });

  // LOG SYSTEM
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

  // carregar responsáveis
  useEffect(() => {
    const data =
      JSON.parse(localStorage.getItem("responsaveis")) || [];

    setResponsaveis(data);

    registrarLog("Acessou tela de responsáveis");
  }, []);

  // salvar responsável
  const salvarResponsavel = () => {
    if (!form.nome || !form.ra) {
      alert("Preencha nome e RA");
      return;
    }

    const novaLista = [...responsaveis, form];

    localStorage.setItem(
      "responsaveis",
      JSON.stringify(novaLista)
    );

    setResponsaveis(novaLista);

    registrarLog(`Adicionou responsável: ${form.nome}`);

    setForm({
      nome: "",
      ra: "",
    });
  };

  // excluir
  const excluirResponsavel = (index) => {
    const item = responsaveis[index];

    const novaLista = responsaveis.filter(
      (_, i) => i !== index
    );

    localStorage.setItem(
      "responsaveis",
      JSON.stringify(novaLista)
    );

    setResponsaveis(novaLista);

    registrarLog(`Removeu responsável: ${item?.nome}`);
  };

  return (
    <div className="content">
      <h1>Registro de Instrutores</h1>

      <div className="resp-form">

        <input
          className="resp-input"
          placeholder="Nome do Instrutor"
          value={form.nome}
          onChange={(e) =>
            setForm({
              ...form,
              nome: e.target.value,
            })
          }
        />

        <input
          className="resp-input"
          placeholder="Insira o RA"
          value={form.ra}
          autoFocus
          onChange={(e) =>
            setForm({
              ...form,
              ra: e.target.value,
            })
          }
        />

        <button
          className="resp-btn"
          onClick={salvarResponsavel}
        >
          + Adicionar Responsável
        </button>
      </div>

      <div className="resp-lista">
        <h2>Responsáveis Registrados</h2>

        {responsaveis.map((item, index) => (
          <div key={index} className="resp-card">

            <div>
              <h3>{item.nome}</h3>
              <p>RA: {item.ra}</p>
            </div>

            <button
              className="resp-delete"
              onClick={() => excluirResponsavel(index)}
            >
              Excluir
            </button>

          </div>
        ))}
      </div>
    </div>
  );
}