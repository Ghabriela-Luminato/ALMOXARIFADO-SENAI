import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Home from "./pages/Home";
import Estoque from "./pages/Estoque";
import Adicionar from "./pages/Adicionar";

import Retirada from "./pages/Retirada";
import Devolucao from "./pages/Devolucao";
import Busca from "./pages/Busca";

import Solicitacao from "./pages/Solicitacao";
import Alertas from "./pages/Alertas";
import Relatorios from "./pages/Relatorios";
import Responsavel from "./pages/Responsavel";
import Layout from "./components/Layout";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* App routes using persistent Layout mounted at /home */}
        <Route path="/home" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="estoque" element={<Estoque />} />
          <Route path="adicionar" element={<Adicionar />} />
      
          <Route path="retirada" element={<Retirada />} />
          <Route path="devolucao" element={<Devolucao />} />
          <Route path="busca" element={<Busca />} />
          <Route path="solicitacao" element={<Solicitacao />} />
          <Route path="alertas" element={<Alertas />} />
          <Route path="relatorios" element={<Relatorios />} />
          <Route path="responsavel" element={<Responsavel />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;