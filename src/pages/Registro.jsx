import { useEffect, useState } from "react";

export default function Itens() {
  const [itens, setItens] = useState([]);
  const [modal, setModal] = useState(false);
  const [editando, setEditando] = useState(null);

  const [form, setForm] = useState({
    nome: "",
    patrimonio: "",
    quantidade: "",
  });

  // carregar itens
  useEffect(() => {
    carregar();

    const sync = () => carregar();
    window.addEventListener("storage", sync);

    return () => window.removeEventListener("storage", sync);
  }, []);

  const carregar = () => {
    const data = JSON.parse(localStorage.getItem("itens")) || [];
    setItens(data);
  };

  const salvarStorage = (lista) => {
    localStorage.setItem("itens", JSON.stringify(lista));
    setItens(lista);
  };

  // salvar / editar
  const salvarItem = () => {
    if (!form.nome || !form.patrimonio || !form.quantidade) return;

    let novaLista;

    if (editando) {
      novaLista = itens.map((i) =>
        i.id === editando.id
          ? {
              ...i,
              nome: form.nome,
              patrimonio: form.patrimonio,
              quantidade: Number(form.quantidade),
            }
          : i
      );
    } else {
      const novo = {
        id: Date.now(),
        nome: form.nome,
        patrimonio: form.patrimonio,
        quantidade: Number(form.quantidade),
      };

      novaLista = [...itens, novo];
    }

    salvarStorage(novaLista);

    setForm({ nome: "", patrimonio: "", quantidade: "" });
    setEditando(null);
    setModal(false);
  };

  // abrir edição
  const abrirEditar = (item) => {
    setEditando(item);
    setForm({
      nome: item.nome,
      patrimonio: item.patrimonio,
      quantidade: item.quantidade,
    });
    setModal(true);
  };

  // + estoque
  const addEstoque = (id) => {
    const novaLista = itens.map((i) =>
      i.id === id
        ? { ...i, quantidade: Number(i.quantidade) + 1 }
        : i
    );

    salvarStorage(novaLista);
  };

  // excluir
  const excluir = (id) => {
    const novaLista = itens.filter((i) => i.id !== id);
    salvarStorage(novaLista);
  };

  return (
    <div className="itens-container">

      {/* TOPO */}
      <div className="itens-topo">
        <h1>Registro de Itens</h1>

        <button
          className="btn-registrar"
          onClick={() => setModal(true)}
        >
          + Registrar Item
        </button>
      </div>

      {/* LISTA */}
      <div className="itens-lista">

        {itens.map((item) => (
          <div key={item.id} className="itens-card">

            <h3>{item.nome}</h3>
            <span>#{item.patrimonio}</span>
            <p>Qtd: {item.quantidade}</p>

            <div className="acoes">

              <button
                className="btn-editar"
                onClick={() => abrirEditar(item)}
              >
                Editar
              </button>

              <button
                className="btn-estoque"
                onClick={() => addEstoque(item.id)}
              >
                + Estoque
              </button>

              <button
                className="btn-excluir"
                onClick={() => excluir(item.id)}
              >
                Excluir
              </button>

            </div>

          </div>
        ))}

      </div>

      {/* MODAL */}
      {modal && (
        <div className="itens-modal" onClick={() => setModal(false)}>
          <div
            className="itens-modal-box"
            onClick={(e) => e.stopPropagation()}
          >

            <h2>{editando ? "Editar Item" : "Registrar Item"}</h2>

            <input
              placeholder="Nome"
              value={form.nome}
              onChange={(e) =>
                setForm({ ...form, nome: e.target.value })
              }
            />

            <input
              placeholder="Patrimônio"
              value={form.patrimonio}
              onChange={(e) =>
                setForm({ ...form, patrimonio: e.target.value })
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

            <div className="itens-modal-acoes">
              <button onClick={() => setModal(false)}>
                Cancelar
              </button>

              <button onClick={salvarItem}>
                Salvar
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}