import { useState, useEffect } from "react";

export default function Retirada() {
  const [form, setForm] = useState({
    descricao: "",
    patrimonio: "",
    quantidade: "",
    responsavel: "",
  });

  const [registros, setRegistros] = useState([]);
  const [modalAberto, setModalAberto] = useState(false);
  const [editIndex, setEditIndex] = useState(null);

  const [responsavelTemp, setResponsavelTemp] = useState({
    ra: "",
  });

  const beep = new Audio(
    "https://www.soundjay.com/buttons/sounds/beep-07.mp3"
  );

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

  // carregar registros
  useEffect(() => {
    const data =
      JSON.parse(localStorage.getItem("registros")) || [];
    setRegistros(data);

    registrarLog("Acessou tela de retirada");
  }, []);

  const formularioValido =
    form.descricao &&
    form.patrimonio &&
    form.quantidade &&
    form.responsavel;

  // salvar
  const salvar = () => {
    if (!formularioValido) return alert("Preencha tudo!");

    const lista =
      JSON.parse(localStorage.getItem("registros")) || [];

    let novaLista;

    if (editIndex !== null) {
      novaLista = [...lista];
      novaLista[editIndex] = form;

      registrarLog(`Editou retirada: ${form.descricao}`);

      setEditIndex(null);
    } else {
      novaLista = [
        ...lista,
        {
          ...form,
          devolvido: false,
          dataRetirada: new Date().toLocaleString(),
        },
      ];

      registrarLog(`Registrou retirada: ${form.descricao}`);
    }

    localStorage.setItem("registros", JSON.stringify(novaLista));
    setRegistros(novaLista);

    setForm({
      descricao: "",
      patrimonio: "",
      quantidade: "",
      responsavel: "",
    });
  };

  // excluir
  const excluirItem = (index) => {
    const item = registros[index];

    const novaLista = registros.filter((_, i) => i !== index);

    localStorage.setItem("registros", JSON.stringify(novaLista));
    setRegistros(novaLista);

    registrarLog(`Excluiu retirada: ${item?.descricao}`);
  };

  // editar
  const editarItem = (index) => {
    setForm(registros[index]);
    setEditIndex(index);

    registrarLog(`Entrou em edição de retirada`);
  };

  // devolver
  const devolverItem = (index) => {
    const lista = [...registros];
    lista[index].devolvido = true;
    lista[index].dataDevolucao = new Date().toLocaleString();

    localStorage.setItem("registros", JSON.stringify(lista));
    setRegistros(lista);

    registrarLog(`Devolveu item: ${lista[index].descricao}`);
  };

  return (
    <div className="content">
      <h1>Registro de Empréstimo</h1>

      {/* FORM */}
      <div className="emp-form-grid">

        <input
          className="emp-input"
          placeholder="Descrição"
          value={form.descricao}
          onChange={(e) =>
            setForm({ ...form, descricao: e.target.value })
          }
        />

        <input
          className="emp-input"
          placeholder="Código Patrimônio"
          value={form.patrimonio}
          onChange={(e) =>
            setForm({ ...form, patrimonio: e.target.value })
          }
        />

        <input
          className="emp-input"
          type="number"
          placeholder="Quantidade"
          value={form.quantidade}
          onChange={(e) =>
            setForm({ ...form, quantidade: e.target.value })
          }
        />

        <button
          className="emp-btn-responsavel"
          onClick={() => {
            setModalAberto(true);
            registrarLog("Abriu modal de responsável");
          }}
        >
          {form.responsavel || "Selecionar Responsável"}
        </button>

        <button
          className="emp-btn-submit"
          onClick={salvar}
          disabled={!formularioValido}
        >
          {editIndex !== null ? "Atualizar" : "Registrar"}
        </button>
      </div>

      {/* LISTA */}
      <div className="lista">
        <h2>Retiradas</h2>

        {registros
          .filter((item) => !item.devolvido)
          .map((item, i) => (
            <div key={i} className="emp-card">

              <div className="emp-top-actions">
                <button
                  className="emp-btn-top emp-devolver"
                  onClick={() => devolverItem(i)}
                >
                  ↩ Devolver
                </button>

                <button
                  className="emp-btn-top emp-editar"
                  onClick={() => editarItem(i)}
                >
                  Editar
                </button>

                <button
                  className="emp-btn-top emp-excluir"
                  onClick={() => excluirItem(i)}
                >
                  Excluir
                </button>
              </div>

              <div className="emp-card-content">

                <div className="emp-col">
                  <h3>{item.descricao}</h3>
                  <span className="emp-codigo">#{item.patrimonio}</span>

                  <div className="emp-linha">
                    <span className="label">Responsável:</span>
                    <p>{item.responsavel}</p>
                  </div>
                </div>

                <div className="emp-col">

                  <div className="emp-linha">
                    <span className="label">Quantidade:</span>
                    <p>{item.quantidade}</p>
                  </div>

                  <div className="emp-linha">
                    <span className="label">Retirada:</span>
                    <p>{item.dataRetirada}</p>
                  </div>

                </div>

              </div>

            </div>
          ))}
      </div>

      {/* MODAL */}
      {modalAberto && (
        <div className="modal">
          <div className="modal-box">
            <h2>Insira o RA</h2>

            <input
              placeholder="Insira ou escaneie o RA"
              value={responsavelTemp.ra}
              autoFocus
              onChange={(e) =>
                setResponsavelTemp({ ra: e.target.value })
              }
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  const codigo = e.target.value.trim();

                  const lista =
                    JSON.parse(
                      localStorage.getItem("responsaveis")
                    ) || [];

                  const encontrado = lista.find(
                    (r) =>
                      String(r.ra).trim() === String(codigo).trim()
                  );

                  if (encontrado) {
                    beep.play();

                    setForm({
                      ...form,
                      responsavel: encontrado.nome,
                    });

                    registrarLog(`Selecionou responsável: ${encontrado.nome}`);

                    setModalAberto(false);
                    setResponsavelTemp({ ra: "" });
                  } else {
                    alert("Responsável não encontrado");
                  }
                }
              }}
            />

            <div className="modal-acoes">
              <button onClick={() => setModalAberto(false)}>
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}