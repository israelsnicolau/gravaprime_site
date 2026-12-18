import { useState } from "react";
import { User, LockKeyhole, Eye, EyeOff } from "lucide-react";
import "./Login.css";

function Login({ entrar }) {
  const [usuario, setUsuario] = useState("");
  const [senha, setSenha] = useState("");
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [erro, setErro] = useState("");

  function autenticar(evento) {
    evento.preventDefault();

    if (usuario === "gravaprime" && senha === "1234") {
      setErro("");
      entrar();
    } else {
      setErro("Usuário ou senha incorretos.");
    }
  }

  return (
    <main className="login">
      <div className="login-card">
        <img
          className="login-logo"
          src={`${import.meta.env.BASE_URL}logo.webp`}
          alt="GravaPrime"
        />

        <h1>Acesso administrativo</h1>

        <form className="login-formulario" onSubmit={autenticar}>
          <label htmlFor="usuario">Usuário</label>

          <div className="login-campo">
            <User aria-hidden="true" />

            <input
              id="usuario"
              type="text"
              placeholder="Digite seu usuário"
              autoComplete="username"
              value={usuario}
              onChange={(evento) => setUsuario(evento.target.value)}
              required
            />
          </div>

          <label htmlFor="senha">Senha</label>

          <div className="login-campo">
            <LockKeyhole aria-hidden="true" />

            <input
              id="senha"
              type={mostrarSenha ? "text" : "password"}
              placeholder="Digite sua senha"
              autoComplete="current-password"
              value={senha}
              onChange={(evento) => setSenha(evento.target.value)}
              required
            />

            <button
              type="button"
              className="login-mostrar-senha"
              aria-label={mostrarSenha ? "Ocultar senha" : "Mostrar senha"}
              onClick={() => setMostrarSenha(!mostrarSenha)}
            >
              {mostrarSenha ? <EyeOff /> : <Eye />}
            </button>
          </div>

          {erro && (
            <p className="login-erro" role="alert">
              {erro}
            </p>
          )}

          <button type="submit" className="login-entrar">
            Entrar
          </button>
        </form>
      </div>

      <p className="login-creditos">Desenvolvido por Corex Tecnologia</p>
    </main>
  );
}

export default Login;
