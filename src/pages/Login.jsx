import { useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";
import "../index.css";

export default function Login() {
  const [usuario, setUsuario] = useState("");
  const [senha, setSenha] = useState("");
  const navigate = useNavigate();

  function handleLogin(e) {
    e.preventDefault();

    if (!usuario || !senha) {
      alert("Preencha todos os campos");
      return;
    }

    // Apenas números
    const numeroRegex = /^\d+$/;
    if (!numeroRegex.test(usuario)) {
      alert("Digite apenas números");
      return;
    }
if (!usuario.trim()) {
  alert("Digite um RA ou código de barras");
  return;
}
    // Senha
    if (senha.length > 8) {
      alert("A senha deve ter no máximo 8 caracteres");
      return;
    }

    const userSalvo = JSON.parse(localStorage.getItem("userData"));

    if (
      userSalvo &&
      usuario === userSalvo.usuario &&
      senha === userSalvo.senha
    ) {
      localStorage.setItem("user", usuario);
      navigate("/home");
    } else {
      alert("Usuário ou senha inválidos");
    }
  }

  return (
    <div className="login-container">
      <form className="login-box" onSubmit={handleLogin}>
        
        <img src={logo} alt="logo" className="logo" />

        {/* RA ou Código de Barras */}
        <input
          type="text"
          placeholder="Insira ou escaneie seu RA "
          value={usuario}
          autoFocus
          onChange={(e) => {
            const value = e.target.value.replace(/\D/g, "");
            setUsuario(value);
          }}
        />

        {/* Senha */}
        <input
          type="password"
          placeholder="Senha"
          value={senha}
          maxLength={8}
          onChange={(e) => setSenha(e.target.value)}
        />

        <button type="submit">Entrar</button>

        <p className="link">
          Não tem conta?{" "}
          <span onClick={() => navigate("/register")}>
            Cadastrar
          </span>
        </p>

      </form>
    </div>
  );
}