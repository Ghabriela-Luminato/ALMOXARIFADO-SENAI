import { useEffect, useState } from "react";

export default function Adicionar() {
  const [form, setForm] = useState({
    nome: "",
    quantidade: "",
    urgencia: "media",
    solicitante: "",
  });

  const [itens, setItens] = useState([]);
  const [editandoId, setEditandoId] = useState(null);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("compras")) || [];
    setItens(data);
  }, []);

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

  const salvar = () => {
    if (!form.nome || !form.quantidade || !form.solicitante) {
      alert("Preencha todos os campos");
      return;
    }

    // EDITAR
    if (editandoId) {
      const atualizados = itens.map((i) =>
        i.id === editandoId ? { ...i, ...form } : i
      );

      setItens(atualizados);
      localStorage.setItem("compras", JSON.stringify(atualizados));
      window.dispatchEvent(new Event("storage"));

      registrarLog(`Editou solicitação: ${form.nome}`);

      setEditandoId(null);
      setForm({
        nome: "",
        quantidade: "",
        urgencia: "media",
        solicitante: "",
      });

      return;
    }

    // NOVO
    const novo = {
      ...form,
      id: Date.now(),
      data: new Date().toLocaleDateString(),
    };

    const novos = [...itens, novo];

    setItens(novos);
    localStorage.setItem("compras", JSON.stringify(novos));
    window.dispatchEvent(new Event("storage"));

    registrarLog(`Adicionou solicitação: ${form.nome}`);

    setForm({
      nome: "",
      quantidade: "",
      urgencia: "media",
      solicitante: "",
    });
  };

  const excluir = (id) => {
    if (!window.confirm("Deseja excluir?")) return;

    const item = itens.find((i) => i.id === id);

    const novos = itens.filter((i) => i.id !== id);
    setItens(novos);
    localStorage.setItem("compras", JSON.stringify(novos));
    window.dispatchEvent(new Event("storage"));

    registrarLog(`Excluiu solicitação: ${item?.nome || id}`);
  };

  const editar = (item) => {
    setForm({
      nome: item.nome,
      quantidade: item.quantidade,
      urgencia: item.urgencia,
      solicitante: item.solicitante,
    });

    setEditandoId(item.id);

    registrarLog(`Entrou em edição: ${item.nome}`);
  };

  return (
    <div className="content">
      <h1>Solicitação de Compra</h1>

      <div className="form-add">
        <input
          placeholder="Nome do item"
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

        <select
          value={form.urgencia}
          onChange={(e) =>
            setForm({ ...form, urgencia: e.target.value })
          }
        >
          <option value="baixa">Baixa</option>
          <option value="media">Média</option>
          <option value="alta">Alta</option>
        </select>

        <input
          placeholder="Solicitante"
          value={form.solicitante}
          onChange={(e) =>
            setForm({ ...form, solicitante: e.target.value })
          }
        />

        <button onClick={salvar}>
          {editandoId ? "Salvar" : "Adicionar"}
        </button>
      </div>

      <div className="lista">
        {itens.map((item) => (
          <div key={item.id} className={`card ${item.urgencia}`}>
            <div className="card-top">
              <strong>{item.nome}</strong>
              <span className="badge">{item.urgencia}</span>
            </div>

            <p>Qtd: {item.quantidade}</p>
            <p>Solicitante: {item.solicitante}</p>
            <p>Data: {item.data}</p>

            <div className="acoes">
              <button
                className="btn-editar"
                onClick={() => editar(item)}
              >
                Editar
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
    </div>
  );
}