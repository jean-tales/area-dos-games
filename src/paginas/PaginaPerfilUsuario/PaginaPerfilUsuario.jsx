import Inicial from "../../componentes/Inicial/Inicial";
import InputCustomizado from "../../componentes/InputCustomizado/InputCustomizado";
import BotaoCustomizado from "../../componentes/BotaoCustomizado/BotaoCustomizado";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { buscarUsuarioLogado } from "../../servicos/usuarios.servico";
import { logoutUsuario } from "../../servicos/usuarios.servico";

function PaginaPerfilUsuario() {
  const navigate = useNavigate();
  const usuarioLogado = buscarUsuarioLogado();

  const sair = () => {
    if (confirm("Deseja realmente sair?")) {
      logoutUsuario();
      navigate("/login");
    }
  };

  return (
    <Inicial titulo="Meu perfil" voltarPara="/">
      <InputCustomizado label="nome" value={usuarioLogado.nome}/>
      <InputCustomizado label="email" value={usuarioLogado.email} disabled />
      <BotaoCustomizado tipo="primario" aoClicar={sair}>
        sair
      </BotaoCustomizado>
    </Inicial>
  );
}

export default PaginaPerfilUsuario;
