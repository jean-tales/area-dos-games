import "./Cabecalho.css";
import AvatarUsuario from "../AvatarUsuario/AvatarUsuario";
import { buscarUsuarioLogado } from "../../servicos/usuarios.servico";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Cabecalho() {
  const [usuarioLogado, setUsuarioLogado] = useState()

   useEffect(() => {
    const buscar = () => {
      if (!usuarioLogado) {
        const usuario = buscarUsuarioLogado();
        setUsuarioLogado(usuario);
      }
    };

    buscar();
  }, [usuarioLogado]);

  return (
    <header className="cabecalho_root">
      {usuarioLogado && (<Link to="/perfil-usuario"> <AvatarUsuario nome={usuarioLogado.nome}/> </Link>)}
     
    </header>
  );
}

export default Cabecalho;
