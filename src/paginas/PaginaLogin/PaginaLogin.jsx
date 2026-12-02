import "./PaginaLogin.css"
import Inicial from "../../componentes/Inicial/Inicial";
import InputCustomizado from "../../componentes/InputCustomizado/InputCustomizado";
import BotaoCusomizado from "../../componentes/BotaoCustomizado/BotaoCustomizado";
import { useState } from "react";
// import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { loginUsuario } from "../../servicos/usuarios.servico";

function PaginaLogin() {
  // const navigate = useNavigate();
  const [formLogin, setFormLogin] = useState({
    email: "",
    senha: "",
  });

  const entrar = () => {
    try {
      if (!formLogin.email || !formLogin.senha) {
        throw new Error("preencha todos os campos");
      }

      loginUsuario(formLogin);
      window.location.href = "/";
    } catch (error) {
      toast.error(error.message);
    }
  }

  return (
    <Inicial>
     <div className="PaginaLogin_root">
      <h1>área dos games</h1>
      <h2>login</h2>
     <div className="PaginaLogin_input">
      <InputCustomizado
        label="email"
        type="email"
        value={formLogin.email}
        onChange={(e) => setFormLogin({ ...formLogin, email: e.target.value })}
      />

      <InputCustomizado
        label="senha"
        type="password"
        value={formLogin.senha}
        onChange={(e) => setFormLogin({ ...formLogin, senha: e.target.value })}
      />

      <BotaoCusomizado tipo="primario" aoClicar={entrar}>
        entrar
      </BotaoCusomizado>
     </div>

      <span className="link_cadastro">
        não tem conta? <Link to="/cadastro-usuario">cadastre_se</Link>
      </span>
     </div>
    </Inicial>
  );
};

export default PaginaLogin;
