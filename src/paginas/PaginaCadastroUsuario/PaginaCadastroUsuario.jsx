import "./PaginaCadastroUsuatio.css";
import Inicial from "../../componentes/Inicial/Inicial";
import InputCustomizado from "../../componentes/InputCustomizado/InputCustomizado";
import BotaoCusomizado from "../../componentes/BotaoCustomizado/BotaoCustomizado";
import { useState } from "react";
import validarEmail from "../../utils/validarEmail";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { novoUsuario } from "../../servicos/usuarios.servico";

function PaginaCadastroUsuario() {
  const navigate = useNavigate();
  const [formUsuario, setFormUsuario] = useState({
    nome: "",
    email: "",
    senha: "",
    confirmarSenha: "",
  });

  const salvar = () => {
    try {
      if (
        !formUsuario.nome.trim() ||
        !formUsuario.email.trim() ||
        !formUsuario.senha.trim()
      ) {
        toast.error("Preencha todos os campos.");
        return;
      }

      if (!validarEmail(formUsuario.email)) {
        toast.error("email invalido");
      }

      if (formUsuario.senha !== formUsuario.confirmarSenha) {
        toast.error("As senhas não coincidem.");
        return;
      }

      novoUsuario(formUsuario);
      toast.success("Usuário cadastrado com sucesso!");
      navigate("/login");
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <Inicial voltarPara="/login">
      <div className="PaginaCadastroUsuario_root">
        <h2>cadastro</h2>
        <div className="PaginaCadastroUsuario_input">
          <InputCustomizado
            label="nome"
            type="text"
            value={formUsuario.nome}
            onChange={(e) =>
              setFormUsuario({ ...formUsuario, nome: e.target.value })
            }
          />

          <InputCustomizado
            label="email"
            type="email"
            value={formUsuario.email}
            onChange={(e) =>
              setFormUsuario({ ...formUsuario, email: e.target.value })
            }
          />

          <InputCustomizado
            label="senha"
            type="password"
            value={formUsuario.senha}
            onChange={(e) =>
              setFormUsuario({ ...formUsuario, senha: e.target.value })
            }
          />

          <InputCustomizado
            label="confirmar senha"
            type="password"
            value={formUsuario.confirmarSenha}
            onChange={(e) =>
              setFormUsuario({ ...formUsuario, confirmarSenha: e.target.value })
            }
          />

          <BotaoCusomizado tipo="primario" aoClicar={salvar}>
            salvar
          </BotaoCusomizado>
        </div>
      </div>
    </Inicial>
  );
}

export default PaginaCadastroUsuario;
