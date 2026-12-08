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

import { useEffect } from "react";
import { FiUser } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  const userLogado = localStorage.getItem("user");
  const userData = JSON.parse(localStorage.getItem("userData"));

  const nome =
    userData && userData.usuario === userLogado
      ? userData.nome
      : "Usuário";

  const estoque = JSON.parse(localStorage.getItem("estoque")) || [];
  const registros = JSON.parse(localStorage.getItem("registros")) || [];
  const solicitacoes = JSON.parse(localStorage.getItem("solicitacoes")) || [];

  const alertas = estoque.filter((i) => Number(i.quantidade) <= 5).length;
  const emUso = registros.filter((r) => !r.devolvido).length;

  useEffect(() => {
    if (!userLogado) {
      navigate("/");
    }
  }, [userLogado, navigate]);

  function logout() {
    localStorage.removeItem("user");
    localStorage.removeItem("userData");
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

  const COLORS = ["#4CAF50", "#FF9800"];

  return (
    <div className="dashboard-container">

      {/* HEADER IGUAL AO HOME */}
      <header className="home-header">

        <div>
          <h1>Gestão de Almoxarifado</h1>
          <p>Painel de controle</p>
        </div>

        <div className="user-area">

          <span className="user-info">
            <span className="user-icon-bg">
              <FiUser className="user-icon" />
            </span>

            Olá, <strong>{nome}</strong>
          </span>

          <button onClick={logout}>Sair</button>

        </div>

      </header>

      {/* CARDS RESUMO */}
      <div className="dashboard-stats">

        <div className="stat-card">
          <h2>{estoque.length}</h2>
          <p>Estoque</p>
        </div>

        <div className="stat-card">
          <h2>{solicitacoes.length}</h2>
          <p>Solicitações</p>
        </div>

        <div className="stat-card">
          <h2>{emUso}</h2>
          <p>Em uso</p>
        </div>

        <div className="stat-card alert">
          <h2>{alertas}</h2>
          <p>Alertas</p>
        </div>

      </div>

      {/* GRÁFICOS */}
      <div className="dashboard-charts">

        <div className="chart-box">
          <h3>Visão geral</h3>

          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={dataBar}>
              <XAxis dataKey="nome" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="valor" fill="#4F46E5" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-box">
          <h3>Uso de estoque</h3>

          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={dataPie} dataKey="value" outerRadius={90} label>
                {dataPie.map((_, index) => (
                  <Cell key={index} fill={COLORS[index]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>

      </div>

    </div>
  );
}