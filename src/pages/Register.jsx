import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaUser } from "react-icons/fa";

import "../index.css";

export default function Register() {
  const [nome, setNome] = useState("");
  const [usuario, setUsuario] = useState("");
  const [senha, setSenha] = useState("");
  const navigate = useNavigate();

  function handleRegister(e) {
    e.preventDefault();

    if (!nome || !usuario || !senha) {
      alert("Preencha todos os campos");
      return;
    }

    // Apenas números (RA ou código)
    const numeroRegex = /^\d+$/;
    if (!numeroRegex.test(usuario)) {
      alert("RA ou código deve conter apenas números");
      return;
    }

    // Senha
    if (senha.length > 8) {
      alert("A senha deve ter no máximo 8 caracteres");
      return;
    }

    const userData = {
      nome,
      usuario,
      senha,
    };

    // ⚠️ ainda salva só 1 usuário (se quiser depois melhoramos)
    localStorage.setItem("userData", JSON.stringify(userData));

    alert("Cadastro realizado com sucesso!");
    navigate("/");
  }

  return (
    <div className="login-container">
      <form className="login-box" onSubmit={handleRegister}>

        <h2 className="title">
          Cadastrar Usuário <FaUser className="icon" />
        </h2>

        {/* NOME */}
        <input
          type="text"
          placeholder="Nome do responsável"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />

        {/* RA ou Código */}
        <input
          type="text"
          placeholder="Insira RA ou código (apenas números)"
          value={usuario}
          autoFocus
          onChange={(e) => {
            const value = e.target.value.replace(/\D/g, "");
            setUsuario(value);
          }}
        />

        {/* SENHA */}
        <input
          type="password"
          placeholder="Senha (até 8 caracteres)"
          value={senha}
          maxLength={8}
          onChange={(e) => setSenha(e.target.value)}
        />

        <button type="submit">Cadastrar</button>

        <p className="link">
          Já tem conta?{" "}
          <span onClick={() => navigate("/")}>
            Entrar
          </span>
        </p>

      </form>
    </div>
  );
}