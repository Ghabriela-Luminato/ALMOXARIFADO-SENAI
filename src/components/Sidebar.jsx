import { useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { 
  FiHome, FiBox, FiPlus, FiSearch, FiUpload, 
  FiDownload, FiAlertTriangle, FiBarChart2, 
  FiShoppingCart, FiUser 
} from "react-icons/fi";

// Importa o JSON que contém todos os materiais
import produtosData from "../data/produtos.json"; 

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  const [compras, setCompras] = useState(0);
  const [retiradas, setRetiradas] = useState(0);
  const [alertas, setAlertas] = useState(0);
  const [solicitacoes, setSolicitacoes] = useState(0);

  const isActive = (path) => {
    return location.pathname === path || location.pathname.startsWith(path + "/");
  };

  useEffect(() => {
    const carregar = () => {
      // 1. Dados do LocalStorage
      const comprasData = JSON.parse(localStorage.getItem("compras")) || [];
      const registros = JSON.parse(localStorage.getItem("registros")) || [];
      const solicitacoesData = JSON.parse(localStorage.getItem("solicitacoes")) || [];
      
      // 2. Lógica para o Contador de Alertas (Puxando de tudo)
      const baseProdutos = Array.isArray(produtosData) ? produtosData : Object.values(produtosData).flat();
      
      // Pegamos os alertas que o usuário já "limpou" na tela de alertas
      const alertasLidos = JSON.parse(localStorage.getItem("alertasLidos") || "[]");

      // Filtra estoque baixo que ainda não foi lido
      const ativos = baseProdutos.filter(p => 
        p.quantidade <= 5 && !alertasLidos.includes(p.patrimonio)
      );

      // 3. Atualiza apenas os números (Contadores)
      setCompras(comprasData.length);
      setRetiradas(registros.filter((r) => !r.devolvido).length);
      setAlertas(ativos.length); 
      setSolicitacoes(solicitacoesData.length);
    };

    carregar();

    // Atualiza se houver mudança no storage (quando o alerta é removido)
    window.addEventListener("storage", carregar);
    const interval = setInterval(carregar, 1000);

    return () => {
      clearInterval(interval);
      window.removeEventListener("storage", carregar);
    };
  }, []);

  return (
    <aside className="sidebar">
      <button className={isActive("/home") ? "active" : ""} onClick={() => navigate("/home")}>
        <FiHome /> Início
      </button>

      <p className="menu-title">Estoque</p>

      <button className={isActive("/home/estoque") ? "active" : ""} onClick={() => navigate("/home/estoque")}>
        <FiBox /> Estoque
      </button>

      <button className={isActive("/home/busca") ? "active" : ""} onClick={() => navigate("/home/busca")}>
        <FiSearch /> Buscar Item
      </button>

      <button className={isActive("/home/adicionar") ? "active" : ""} onClick={() => navigate("/home/adicionar")}>
        <FiShoppingCart /> Itens para compra
        {compras > 0 && <span className="badge-circulo">{compras}</span>}
      </button>


      <p className="menu-title">Movimentação</p>

      <button className={isActive("/home/retirada") ? "active" : ""} onClick={() => navigate("/home/retirada")}>
        <FiUpload /> Retirada
        {retiradas > 0 && <span className="badge-circulo">{retiradas}</span>}
      </button>

      <button className={isActive("/home/devolucao") ? "active" : ""} onClick={() => navigate("/home/devolucao")}>
        <FiDownload /> Devolução
      </button>

      <button className={isActive("/home/solicitacao") ? "active" : ""} onClick={() => navigate("/home/solicitacao")}>
        <FiPlus /> Solicitações
        {solicitacoes > 0 && <span className="badge-circulo">{solicitacoes}</span>}
      </button>

      <p className="menu-title">Controle</p>

      <button className={isActive("/home/alertas") ? "active" : ""} onClick={() => navigate("/home/alertas")}>
        <FiAlertTriangle /> Alertas
        {alertas > 0 && <span className="badge-circulo">{alertas}</span>}
      </button>

      <button className={isActive("/home/relatorios") ? "active" : ""} onClick={() => navigate("/home/relatorios")}>
        <FiBarChart2 /> Relatórios
      </button>

      <p className="menu-title">Responsáveis</p>

      <button className={isActive("/home/responsavel") ? "active" : ""} onClick={() => navigate("/home/responsavel")}>
        <FiUser /> Registrar Instrutor
      </button>

      <div className="sidebar-footer">
        Desenvolvido por <strong>Ghabriela</strong>
      </div>
    </aside>
  );
}