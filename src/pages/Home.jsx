import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { FiUser } from "react-icons/fi";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

export default function Home() {
  const navigate = useNavigate();

  const userLogado = localStorage.getItem("user");
  const userData = JSON.parse(localStorage.getItem("userData"));

  const nome =
    userData && userData.usuario === userLogado
      ? userData.nome
      : "Usuário";

  const estoque = JSON.parse(localStorage.getItem("estoque")) || [];
  const registros = JSON.parse(localStorage.getItem("registros")) || [];
  const solicitacoes =
    JSON.parse(localStorage.getItem("solicitacoes")) || [];

  const emUso = registros.filter((r) => !r.devolvido).length;
  const alertas = estoque.filter((i) => Number(i.quantidade) <= 5).length;

  useEffect(() => {
    if (!userLogado) navigate("/");
  }, [userLogado, navigate]);

  function logout() {
    localStorage.removeItem("user");
    navigate("/");
  }

  const dataBar = [
    { nome: "Estoque", valor: estoque.length },
    { nome: "Solicitações", valor: solicitacoes.length },
    { nome: "Em uso", valor: emUso },
    { nome: "Alertas", valor: alertas },
  ];

  const dataPie = [
    { name: "Disponível", value: estoque.length - emUso },
    { name: "Em uso", value: emUso },
  ];

  const COLORS = ["#22c55e", "#f97316"];

  return (
    <div className="home-container">

      {/* HEADER */}
      <header className="home-header">
        <h1>Painel de Controle</h1>

        <div className="user-area">
          <span className="user-info">
            <span className="user-icon-bg">
              <FiUser />
            </span>
            Olá, <strong>{nome}</strong>
          </span>

          <button onClick={logout}>Sair</button>
        </div>
      </header>

      {/* CARDS RESUMO */}
      <div className="stats-grid">

        <div className="stat-card">
          <h2>{estoque.length}</h2>
          <p>Itens em estoque</p>
        </div>

        <div className="stat-card">
          <h2>{solicitacoes.length}</h2>
          <p>Solicitações</p>
        </div>

        <div className="stat-card">
          <h2>{emUso}</h2>
          <p>Itens em uso</p>
        </div>

        <div className="stat-card alert">
          <h2>{alertas}</h2>
          <p>Alertas</p>
        </div>

      </div>

      {/* GRÁFICOS */}
      <div className="charts-grid">

        <div className="chart-box">
          <h3>Visão geral</h3>

          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={dataBar}>
              <XAxis dataKey="nome" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="valor" fill="#6366f1" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-box">
          <h3>Status do estoque</h3>

          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie
                data={dataPie}
                dataKey="value"
                outerRadius={90}
                label
              >
                {dataPie.map((_, i) => (
                  <Cell key={i} fill={COLORS[i]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>

      </div>

      {/* EXTRA INFO */}
      <div className="extra-panel">

        <div className="info-box">
          📦 <span>Itens cadastrados: {estoque.length}</span>
        </div>

        <div className="info-box">
          ⚠️ <span>Itens críticos: {alertas}</span>
        </div>

        <div className="info-box">
          🚚 <span>Em movimentação: {emUso}</span>
        </div>

      </div>

    </div>
  );
}