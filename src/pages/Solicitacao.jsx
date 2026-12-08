import { useState, useEffect } from "react";

export default function Solicitacao() {
  const [form, setForm] = useState({
    material: "",
    codigo: "",
    quantidade: "",
    observacao: "",
    responsavel: "",
  });

  const [solicitacoes, setSolicitacoes] = useState([]);
  const [modalAberto, setModalAberto] = useState(false);
  const [editIndex, setEditIndex] = useState(null);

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

  // carregar
  useEffect(() => {
    const data =
      JSON.parse(localStorage.getItem("solicitacoes")) || [];

    setSolicitacoes(data);

    registrarLog("Acessou tela de solicitações");
  }, []);

  // validação
  const formularioValido =
    form.material &&
    form.codigo &&
    form.quantidade &&
    form.responsavel;

  // salvar
  const salvarSolicitacao = () => {
    if (!formularioValido) {
      alert("Preencha os campos obrigatórios");
      return;
    }

    const lista =
      JSON.parse(localStorage.getItem("solicitacoes")) || [];

    let novaLista;

    if (editIndex !== null) {
      novaLista = [...lista];

      novaLista[editIndex] = {
        ...novaLista[editIndex],
        ...form,
      };

      registrarLog(`Editou solicitação: ${form.material}`);

      setEditIndex(null);
    } else {
      novaLista = [
        ...lista,
        {
          ...form,
          data: new Date().toLocaleString(),
        },
      ];

      registrarLog(`Criou solicitação: ${form.material}`);
    }

    localStorage.setItem(
      "solicitacoes",
      JSON.stringify(novaLista)
    );

    setSolicitacoes(novaLista);

    setForm({
      material: "",
      codigo: "",
      quantidade: "",
      observacao: "",
      responsavel: "",
    });

    setModalAberto(false);
  };

  // excluir
  const excluirSolicitacao = (index) => {
    const item = solicitacoes[index];

    const novaLista = solicitacoes.filter(
      (_, i) => i !== index
    );

    localStorage.setItem(
      "solicitacoes",
      JSON.stringify(novaLista)
    );

    setSolicitacoes(novaLista);

    registrarLog(`Excluiu solicitação: ${item?.material}`);
  };

  // enviar para retirada
  const enviarParaRetirada = (index) => {
    const listaSolicitacoes = [...solicitacoes];

    const item = listaSolicitacoes[index];

    const registros =
      JSON.parse(localStorage.getItem("registros")) || [];

    const novoRegistro = {
      descricao: item.material,
      patrimonio: item.codigo,
      quantidade: item.quantidade,
      responsavel: item.responsavel,
      codigoBarras: item.codigo,
      devolvido: false,
      dataRetirada: new Date().toLocaleString(),
    };

    registros.push(novoRegistro);

    localStorage.setItem(
      "registros",
      JSON.stringify(registros)
    );

    listaSolicitacoes.splice(index, 1);

    localStorage.setItem(
      "solicitacoes",
      JSON.stringify(listaSolicitacoes)
    );

    setSolicitacoes(listaSolicitacoes);

    registrarLog(`Enviou para retirada: ${item.material}`);
  };

  // editar
  const editarSolicitacao = (index) => {
    setForm(solicitacoes[index]);
    setEditIndex(index);
    setModalAberto(true);

    registrarLog(`Entrou em edição de solicitação`);
  };

  return (
    <div className="content">

      {/* TOPO */}
      <div className="sol-topo">
        <div>
          <h1>Solicitações de Empréstimos de Itens</h1>
        </div>

        <button
          className="sol-btn-add"
          onClick={() => {
            setModalAberto(true);
            registrarLog("Abriu modal de nova solicitação");
          }}
        >
          + Nova Solicitação
        </button>
      </div>

      {/* LISTA */}
      <div className="sol-lista">

        {solicitacoes.length === 0 && (
          <div className="sol-vazio">
            Nenhuma solicitação encontrada
          </div>
        )}

        {solicitacoes.map((item, i) => (
          <div className="sol-card" key={i}>

            <div className="sol-header">
              <div>
                <h2>{item.material}</h2>
                <span className="sol-setor">
                  Código: {item.codigo}
                </span>
              </div>

              <div className="sol-status pendente">
                Pendente
              </div>
            </div>

            <div className="sol-info-grid">
              <div className="sol-info">
                <span>Responsável</span>
                <p>{item.responsavel}</p>
              </div>

              <div className="sol-info">
                <span>Quantidade</span>
                <p>{item.quantidade}</p>
              </div>

              <div className="sol-info">
                <span>Data</span>
                <p>{item.data}</p>
              </div>
            </div>

            {item.observacao && (
              <div className="sol-obs">
                <span>Observação</span>
                <p>{item.observacao}</p>
              </div>
            )}

            <div className="sol-actions">
              <button
                className="sol-btn retirada"
                onClick={() => enviarParaRetirada(i)}
              >
                Enviar para Retirada
              </button>

              <button
                className="sol-btn editar"
                onClick={() => editarSolicitacao(i)}
              >
                Editar
              </button>

              <button
                className="sol-btn excluir"
                onClick={() => excluirSolicitacao(i)}
              >
                Excluir
              </button>
            </div>

          </div>
        ))}

      </div>

      {/* MODAL */}
      {modalAberto && (
        <div className="sol-modal">
          <div className="sol-modal-box">

            <h2>
              {editIndex !== null
                ? "Editar Solicitação"
                : "Nova Solicitação"}
            </h2>

            <input
              className="sol-input"
              placeholder="Material"
              value={form.material}
              onChange={(e) =>
                setForm({
                  ...form,
                  material: e.target.value,
                })
              }
            />

            <input
              className="sol-input"
              placeholder="Código"
              value={form.codigo}
              onChange={(e) =>
                setForm({
                  ...form,
                  codigo: e.target.value,
                })
              }
            />

            <input
              className="sol-input"
              type="number"
              placeholder="Quantidade"
              value={form.quantidade}
              onChange={(e) =>
                setForm({
                  ...form,
                  quantidade: e.target.value,
                })
              }
            />

            <input
              className="sol-input"
              placeholder="Responsável"
              value={form.responsavel}
              onChange={(e) =>
                setForm({
                  ...form,
                  responsavel: e.target.value,
                })
              }
            />

            <textarea
              className="sol-textarea"
              placeholder="Observação"
              value={form.observacao}
              onChange={(e) =>
                setForm({
                  ...form,
                  observacao: e.target.value,
                })
              }
            />

            <div className="sol-modal-actions">
              <button
                className="sol-cancelar"
                onClick={() => {
                  setModalAberto(false);
                  setEditIndex(null);
                }}
              >
                Cancelar
              </button>

              <button
                className="sol-salvar"
                onClick={salvarSolicitacao}
              >
                Salvar
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}