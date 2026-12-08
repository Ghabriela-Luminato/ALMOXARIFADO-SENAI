import { useState, useEffect, useRef } from "react";
import produtosData from "../data/produtos.json";
import "../index.css";

export default function Busca() {
  const [termo, setTermo] = useState("");
  const [resultados, setResultados] = useState([]);
  const [todos, setTodos] = useState([]);

  const inputRef = useRef(null);

  // CARREGA DADOS
  useEffect(() => {
    const storage = JSON.parse(localStorage.getItem("estoque"));

    const dadosGerais =
      storage ||
      (Array.isArray(produtosData)
        ? produtosData
        : Object.values(produtosData).flat());

    setTodos(dadosGerais);
  }, []);

  // FOCO AUTOMÁTICO
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // NORMALIZA TEXTO
  const normalizarTexto = (texto) => {
    return String(texto || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim();
  };

  // BUSCA
  useEffect(() => {
    const busca = normalizarTexto(termo);

    if (busca === "") {
      setResultados([]);
      return;
    }

    const ehNumero = /^\d+$/.test(busca);

    let filtro = [];

    if (ehNumero) {
      // BUSCA POR PATRIMÔNIO
      filtro = todos.filter((item) => {
        const patrimonio = String(item.patrimonio || "").trim();

        return patrimonio.includes(busca);
      });
    } else {
      // BUSCA POR NOME
      filtro = todos.filter((item) => {
        const nome = normalizarTexto(item.nome);

        // REMOVE ESPAÇOS DUPLOS
        const nomeLimpo = nome.replace(/\s+/g, " ");
        const buscaLimpa = busca.replace(/\s+/g, " ");

        return (
          nomeLimpo.includes(buscaLimpa) ||
          nomeLimpo === buscaLimpa
        );
      });
    }

    setResultados(filtro);
  }, [termo, todos]);

  // ENTER / LEITOR
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();

      setTermo(e.target.value);
    }
  };

  return (
    <div id="busca-page" className="busca-container">
      <div className="search-header">
        <h1>Buscar Item</h1>

        <div className="search-box">
          <input
            ref={inputRef}
            type="text"
            placeholder="Digite nome ou patrimônio..."
            value={termo}
            onChange={(e) => setTermo(e.target.value)}
            onKeyDown={handleKeyDown}
            className="input-shopee"
            autoFocus
          />
        </div>

        <p className="scanner-info">
          Digite ou utilize o leitor de código de barras.
        </p>
      </div>

      {termo.trim() !== "" && (
        <div className="lista-resultados">
          {resultados.length > 0 ? (
            <table className="tabelaEstoque">
              <thead>
                <tr>
                  <th>Patrimônio</th>
                  <th>Nome do Item</th>
                  <th>Quantidade</th>
                </tr>
              </thead>

              <tbody>
                {resultados.map((item, index) => (
                  <tr key={index}>
                    <td>
                      <strong>{item.patrimonio}</strong>
                    </td>

                    <td>{item.nome}</td>

                    <td>
                      <span
                        className={
                          Number(item.quantidade) <= 5
                            ? "alertaQtd"
                            : "quantidadeFinal"
                        }
                      >
                        {item.quantidade}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="sem-resultado">
              Nenhum item encontrado.
            </div>
          )}
        </div>
      )}
    </div>
  );
}