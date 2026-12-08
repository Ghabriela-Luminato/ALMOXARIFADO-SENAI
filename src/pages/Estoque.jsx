import { useEffect, useState } from "react";
import produtosData from "../data/produtos.json";
import "../index.css";

export default function Estoque() {
  const dadosBrutos = Array.isArray(produtosData)
    ? produtosData
    : Object.values(produtosData).flat();

  const [produtos, setProdutos] = useState(() => {
    const storage = localStorage.getItem("estoque");
    if (storage) return JSON.parse(storage);

    return dadosBrutos.map((item) => ({
      ...item,
      id: item.patrimonio,
      editando: false,
    }));
  });

  const [modalOpen, setModalOpen] = useState(false);
  const setor = "CONFIGURADO";

  const [form, setForm] = useState({
    patrimonio: "",
    nome: "",
    quantidade: 1,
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

  // SALVAR NO LOCALSTORAGE
  const salvar = (lista) => {
    localStorage.setItem("estoque", JSON.stringify(lista));
  };

  // ALTERAR QUANTIDADE
  const alterarQtd = (id, valor) => {
    setProdutos((prev) => {
      const updated = prev.map((p) =>
        p.id === id
          ? { ...p, quantidade: Math.max(0, p.quantidade + valor) }
          : p
      );

      salvar(updated);
      registrarLog(`Alterou quantidade do item: ${id}`);

      return updated;
    });
  };

  // EDITAR
  const toggleEditar = (id) => {
    setProdutos((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, editando: !p.editando } : p
      )
    );

    registrarLog(`Entrou em edição do item: ${id}`);
  };

  // APAGAR ITEM
  const deletarItem = (id) => {
    setProdutos((prev) => {
      const item = prev.find((p) => p.id === id);

      const updated = prev.filter((p) => p.id !== id);
      salvar(updated);

      registrarLog(`Removeu item: ${item?.nome || id}`);

      return updated;
    });
  };

  // ADICIONAR ITEM
  const handleAddItem = () => {
    if (!form.patrimonio || !form.nome) return;

    const novoItem = {
      id: form.patrimonio,
      patrimonio: form.patrimonio,
      nome: form.nome,
      quantidade: Number(form.quantidade),
      editando: false,
    };

    setProdutos((prev) => {
      const updated = [...prev, novoItem];
      salvar(updated);

      registrarLog(`Adicionou item: ${form.nome}`);

      return updated;
    });

    setForm({ patrimonio: "", nome: "", quantidade: 1 });
    setModalOpen(false);
  };

  useEffect(() => {
    document.body.style.overflow = modalOpen ? "hidden" : "auto";
  }, [modalOpen]);

  return (
    <div className="estoque">
      <h1>Controle de Estoque</h1>

      {/* BOTÃO TOPO */}
      <div className="topBar">
        <button
          className="btnAdd"
          onClick={() => {
            if (setor !== "CONFIGURADO") return;
            setModalOpen(true);

            registrarLog("Abriu modal de adicionar item");
          }}
        >
          + Adicionar Item
        </button>
      </div>

      {/* MODAL */}
      {modalOpen && (
        <div className="overlayEstoque">
          <div className="modalEstoque">
            <h2>Novo item</h2>

            <input
              placeholder="Código de barras / Patrimônio"
              value={form.patrimonio}
              onChange={(e) =>
                setForm({ ...form, patrimonio: e.target.value })
              }
              autoFocus
            />

            <input
              placeholder="Descrição do item"
              value={form.nome}
              onChange={(e) =>
                setForm({ ...form, nome: e.target.value })
              }
            />

            <input
              type="number"
              placeholder="Quantidade"
              value={form.quantidade}
              onChange={(e) =>
                setForm({ ...form, quantidade: e.target.value })
              }
            />

            <div className="modalActions">
              <button onClick={() => setModalOpen(false)}>
                Cancelar
              </button>
              <button onClick={handleAddItem}>
                Salvar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TABELA */}
      <table className="tabelaEstoque">
        <thead>
          <tr>
            <th>Patrimônio</th>
            <th>Nome do Item</th>
            <th>Qtd</th>
          </tr>
        </thead>

        <tbody>
          {produtos.map((item) => (
            <tr key={item.id}>
              <td>{item.patrimonio}</td>
              <td>{item.nome}</td>

              <td>
                <div className="acoes">

                  {!item.editando ? (
                    <>
                      <span
                        className={
                          item.quantidade <= 5
                            ? "alertaQtd"
                            : "quantidadeFinal"
                        }
                      >
                        {item.quantidade}
                      </span>

                      <button onClick={() => toggleEditar(item.id)}>
                        Editar
                      </button>

                      <button
                        className="btnApagar"
                        onClick={() => deletarItem(item.id)}
                      >
                        Apagar
                      </button>
                    </>
                  ) : (
                    <>
                      <div className="contador">
                        <button onClick={() => alterarQtd(item.id, -1)}>
                          -
                        </button>

                        <span>{item.quantidade}</span>

                        <button onClick={() => alterarQtd(item.id, 1)}>
                          +
                        </button>
                      </div>

                      <button onClick={() => toggleEditar(item.id)}>
                        Salvar
                      </button>
                    </>
                  )}

                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}